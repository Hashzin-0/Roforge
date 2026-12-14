--!strict
-- InteriorKit: fake shading, light fixtures, lighting presets, cutaway and a layout audit
-- for Roblox interiors. Run it from the Studio command bar or the Studio MCP:
--   local K = loadstring(<this file's source>)()   -- or paste into a ModuleScript and require it
--   K.Images already holds the uploaded texture ids (see below)
--   K.selfTest()
-- Everything it creates is tagged "FakeShading" or "InteriorLight" so it can be found and removed.

local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")
local CollectionService = game:GetService("CollectionService")

local K = {}

-- assets/*.png (white, tintable), uploaded 2026-10-24 from rbs1's Place; all four load (PreloadAsync Success).
-- Re-upload and replace these if a place can't load them.
K.Images = {
	ShadowSquare = "rbxassetid://93482843730494",
	ShadowCircle = "rbxassetid://103147954492976",
	ShadowRing = "rbxassetid://113624785401783",
	Vignette = "rbxassetid://128629773301432",
}

-- Room lights are only faintly warm; deep orange is for flames only (Ice Guy).
K.WARM_WHITE = Color3.fromRGB(255, 236, 214)
K.FLAME = Color3.fromRGB(255, 160, 70)

--------------------------------------------------------------------------- pure helpers

-- Touching the floor = darkest; the higher the object's underside, the fainter its shadow (DatBoiEle).
function K.aoTransparency(gap: number): number
	return math.clamp(0.35 + gap * 0.08, 0.35, 0.92)
end

-- Shadows are pushed a little away from the light source, more for raised objects.
function K.shadowOffset(objPos: Vector3, lightPos: Vector3?, gap: number): Vector3
	if not lightPos then
		return Vector3.zero
	end
	local away = Vector3.new(objPos.X - lightPos.X, 0, objPos.Z - lightPos.Z)
	if away.Magnitude < 1e-3 then
		return Vector3.zero
	end
	return away.Unit * math.min(0.15 + gap * 0.25, 2)
end

-- World-space half extents of an oriented box.
function K.halfExtents(cf: CFrame, size: Vector3): Vector3
	local h = size / 2
	local x, y, z = cf.XVector, cf.YVector, cf.ZVector
	return Vector3.new(
		math.abs(x.X) * h.X + math.abs(y.X) * h.Y + math.abs(z.X) * h.Z,
		math.abs(x.Y) * h.X + math.abs(y.Y) * h.Y + math.abs(z.Y) * h.Z,
		math.abs(x.Z) * h.X + math.abs(y.Z) * h.Y + math.abs(z.Z) * h.Z
	)
end

-- AABB overlap; touching boxes (within margin) do not count.
function K.boxesOverlap(cfA: CFrame, sizeA: Vector3, cfB: CFrame, sizeB: Vector3, margin: number?): boolean
	local d = cfA.Position - cfB.Position
	local e = K.halfExtents(cfA, sizeA) + K.halfExtents(cfB, sizeB) - Vector3.one * (margin or 0.1)
	return math.abs(d.X) < e.X and math.abs(d.Y) < e.Y and math.abs(d.Z) < e.Z
end

-- True when box B's AABB sits fully inside box A's AABB (items on a shelf, a lamp on a desk).
function K.boxContains(cfA: CFrame, sizeA: Vector3, cfB: CFrame, sizeB: Vector3): boolean
	local ea, eb = K.halfExtents(cfA, sizeA), K.halfExtents(cfB, sizeB)
	local d = cfB.Position - cfA.Position
	return math.abs(d.X) + eb.X <= ea.X + 0.05 and math.abs(d.Y) + eb.Y <= ea.Y + 0.05 and math.abs(d.Z) + eb.Z <= ea.Z + 0.05
end

-- B sits on a raised surface inside A (book on a shelf board, lamp in a cabinet niche): not a clipping bug.
-- A crate sunk into a sofa at floor level is contained too, but its bottom is not raised, so it still counts.
function K.restsInside(cfA: CFrame, sizeA: Vector3, cfB: CFrame, sizeB: Vector3): boolean
	local bottomA = cfA.Position.Y - K.halfExtents(cfA, sizeA).Y
	local bottomB = cfB.Position.Y - K.halfExtents(cfB, sizeB).Y
	return K.boxContains(cfA, sizeA, cfB, sizeB) and bottomB > bottomA + 0.5
end

-- The side face of a wall that looks into the room.
function K.innerFace(wallCf: CFrame, roomCenter: Vector3): Enum.NormalId
	local toCenter = roomCenter - wallCf.Position
	local best, bestDot = Enum.NormalId.Front, -math.huge
	for _, id in { Enum.NormalId.Front, Enum.NormalId.Back, Enum.NormalId.Left, Enum.NormalId.Right } do
		local dot = wallCf:VectorToWorldSpace(Vector3.FromNormalId(id)):Dot(toCenter)
		if dot > bestDot then
			best, bestDot = id, dot
		end
	end
	return best
end

-- Two stacked lights fake a soft falloff: short+brighter and long+dimmer (Ice Guy, BONES).
function K.lightPair(range: number, brightness: number): { { suffix: string, range: number, brightness: number } }
	return {
		{ suffix = "Near", range = range * 0.5, brightness = brightness },
		{ suffix = "Far", range = range, brightness = brightness * 0.4 },
	}
end

function K.isOversaturated(c: Color3, isFlame: boolean?): boolean
	local _, s, v = c:ToHSV()
	return not isFlame and s > 0.35 and v > 0.3
end

-- Direction toward the sun so it enters through windowPos and lands on roomPoint, elevationDeg above horizon.
function K.sunDirFor(windowPos: Vector3, roomPoint: Vector3, elevationDeg: number): Vector3
	local flat = Vector3.new(windowPos.X - roomPoint.X, 0, windowPos.Z - roomPoint.Z)
	assert(flat.Magnitude > 1e-3, "window and room point are vertically aligned")
	local e = math.rad(elevationDeg)
	return (flat.Unit * math.cos(e) + Vector3.yAxis * math.sin(e)).Unit
end

--------------------------------------------------------------------------- instance helpers

local function decor(p: BasePart)
	p.Anchored = true
	p.CanCollide = false
	p.CanTouch = false
	p.CanQuery = false
	p.CastShadow = false
end

local function boundsOf(target: Instance): (CFrame, Vector3)
	if target:IsA("Model") then
		return target:GetBoundingBox()
	end
	local p = target :: BasePart
	return p.CFrame, p.Size
end

local function folderUnder(parent: Instance, name: string): Instance
	local f = parent:FindFirstChild(name)
	if not f then
		f = Instance.new("Folder")
		f.Name = name
		f.Parent = parent
	end
	return f :: Instance
end

local function flatDecal(name: string, cf: CFrame, sizeX: number, sizeZ: number, image: string, color: Color3, transparency: number, parent: Instance): Part
	assert(image ~= "", "InteriorKit: upload assets/*.png and set K.Images first (see SKILL.md)")
	local p = Instance.new("Part")
	p.Name = name
	p.Size = Vector3.new(sizeX, 0.05, sizeZ)
	p.CFrame = cf
	p.Transparency = 1
	decor(p)
	local d = Instance.new("Decal")
	d.Face = Enum.NormalId.Top
	d.Texture = image
	d.Color3 = color
	d.Transparency = transparency
	d.Parent = p
	p.Parent = parent
	CollectionService:AddTag(p, "FakeShading")
	return p
end

export type ShadowOpts = {
	image: string?,
	round: boolean?,
	lightPos: Vector3?,
	color: Color3?,
	spread: number?,
	parent: Instance?,
}

-- Fake ambient occlusion: a blurred, tinted decal on the floor under a model or part.
function K.shadowUnder(target: Instance, opts: ShadowOpts?): Part?
	local o: ShadowOpts = opts or {}
	local cf, size = boundsOf(target)
	local he = K.halfExtents(cf, size)
	local bottom = cf.Position - Vector3.new(0, he.Y, 0)
	local params = RaycastParams.new()
	params.FilterType = Enum.RaycastFilterType.Exclude
	params.FilterDescendantsInstances = { target }
	local hit = Workspace:Raycast(bottom + Vector3.new(0, 0.05, 0), Vector3.new(0, -60, 0), params)
	if not hit then
		return nil
	end
	local gap = math.max(0, bottom.Y - hit.Position.Y)
	local spread = o.spread or 1.25
	local pos = Vector3.new(cf.Position.X, hit.Position.Y + 0.03, cf.Position.Z) + K.shadowOffset(cf.Position, o.lightPos, gap)
	local sx, sz, rot
	if cf.YVector.Y > 0.9 then -- upright: follow the object's yaw
		sx, sz = size.X * spread, size.Z * spread
		local look = Vector3.new(cf.LookVector.X, 0, cf.LookVector.Z)
		rot = CFrame.lookAt(Vector3.zero, if look.Magnitude > 1e-3 then look else Vector3.zAxis)
	else
		sx, sz, rot = he.X * 2 * spread, he.Z * 2 * spread, CFrame.identity
	end
	local image = o.image or (if o.round then K.Images.ShadowCircle else K.Images.ShadowSquare)
	local parent = o.parent or folderUnder(target.Parent or Workspace, "FakeShading")
	return flatDecal("AO_" .. target.Name, CFrame.new(pos) * rot, sx, sz, image, o.color or Color3.new(0, 0, 0), K.aoTransparency(gap), parent)
end

-- Fake light pool: the same blurred circle, tinted pale warm, on the floor under a lamp.
function K.lightPool(floorPoint: Vector3, radius: number, color: Color3?, transparency: number?, parent: Instance?): Part
	return flatDecal("LightPool", CFrame.new(floorPoint + Vector3.new(0, 0.03, 0)), radius * 2, radius * 2, K.Images.ShadowCircle, color or Color3.fromRGB(255, 240, 200), transparency or 0.75, parent or folderUnder(Workspace, "FakeShading"))
end

local function strip(gui: SurfaceGui, edge: string, px: number, color: Color3, darkest: number)
	local f = Instance.new("Frame")
	f.Name = "Edge_" .. edge
	f.BorderSizePixel = 0
	f.BackgroundColor3 = color
	f.BackgroundTransparency = 0
	if edge == "top" then
		f.Size, f.Position = UDim2.new(1, 0, 0, px), UDim2.new(0, 0, 0, 0)
	elseif edge == "bottom" then
		f.Size, f.Position = UDim2.new(1, 0, 0, px), UDim2.new(0, 0, 1, -px)
	elseif edge == "left" then
		f.Size, f.Position = UDim2.new(0, px, 1, 0), UDim2.new(0, 0, 0, 0)
	else
		f.Size, f.Position = UDim2.new(0, px, 1, 0), UDim2.new(1, -px, 0, 0)
	end
	local g = Instance.new("UIGradient")
	-- gradient starts opaque at the named edge and fades inward
	g.Rotation = if edge == "top" then 90 elseif edge == "bottom" then -90 elseif edge == "left" then 0 else 180
	g.Transparency = NumberSequence.new({
		NumberSequenceKeypoint.new(0, darkest),
		NumberSequenceKeypoint.new(0.45, darkest + (1 - darkest) * 0.7),
		NumberSequenceKeypoint.new(1, 1),
	})
	g.Parent = f
	f.Parent = gui
end

local function edgeGui(part: BasePart, face: Enum.NormalId): SurfaceGui
	local gui = Instance.new("SurfaceGui")
	gui.Name = "EdgeShade"
	gui.Face = face
	gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	gui.PixelsPerStud = 20
	gui.LightInfluence = 1
	gui.Parent = part
	CollectionService:AddTag(gui, "FakeShading")
	return gui
end

export type EdgeOpts = { width: number?, darkest: number?, color: Color3?, ceiling: BasePart? }

-- Gradient shadow where floor meets walls (and walls meet the ceiling). No images needed.
-- floor: the room's floor part (its top face is the room footprint). walls: the room's wall parts.
function K.edgeShade(floor: BasePart, walls: { BasePart }, opts: EdgeOpts?)
	local o: EdgeOpts = opts or {}
	local px = math.floor((o.width or 2.5) * 20)
	local color, darkest = o.color or Color3.new(0, 0, 0), o.darkest or 0.45
	local g = edgeGui(floor, Enum.NormalId.Top)
	for _, e in { "top", "bottom", "left", "right" } do
		strip(g, e, px, color, darkest)
	end
	if o.ceiling then
		local c = edgeGui(o.ceiling, Enum.NormalId.Bottom)
		for _, e in { "top", "bottom", "left", "right" } do
			strip(c, e, px, color, math.min(1, darkest + 0.15))
		end
	end
	for _, w in walls do
		local wg = edgeGui(w, K.innerFace(w.CFrame, floor.Position))
		strip(wg, "bottom", px, color, darkest)
		if o.ceiling then
			strip(wg, "top", px, color, math.min(1, darkest + 0.15))
		end
	end
end

export type FixtureOpts = { color: Color3?, brightness: number?, range: number?, shadows: boolean? }

local function floorDistance(from: Vector3, ignore: Instance): number
	local params = RaycastParams.new()
	params.FilterType = Enum.RaycastFilterType.Exclude
	params.FilterDescendantsInstances = { ignore }
	local hit = Workspace:Raycast(from, Vector3.new(0, -80, 0), params)
	return if hit then (from - hit.Position).Magnitude else 16
end

local function light(class: string, name: string, parent: Instance, props: { [string]: any }): Instance
	local l = Instance.new(class)
	l.Name = name
	for k, v in props do
		(l :: any)[k] = v
	end
	l.Parent = parent
	CollectionService:AddTag(l, "InteriorLight")
	return l
end

-- Named, layered light fixture on a lamp/bulb/tube part.
-- kind: "bulb" (bare bulb, 2 point lights), "ceiling" (covered ceiling lamp: 2 point + 2 spot to the floor),
--       "tube" (fluorescent/panel/TV: SurfaceLight down), "candle" (one small flame-coloured point light).
function K.fixture(host: BasePart, kind: string, opts: FixtureOpts?): { Instance }
	local o: FixtureOpts = opts or {}
	local color = o.color or (if kind == "candle" then K.FLAME else K.WARM_WHITE)
	local made = {}
	local base = host.Name
	local downY = -host.Size.Y / 2
	if kind == "bulb" or kind == "ceiling" or kind == "candle" then
		local att = Instance.new("Attachment")
		att.Name = "PointAtt"
		-- point lights sit a bit low so they light the walls, not the ceiling
		att.Position = Vector3.new(0, if kind == "ceiling" then downY - 0.75 else 0, 0)
		att.Parent = host
		local pairs_ = if kind == "candle" then { { suffix = "Flame", range = o.range or 8, brightness = o.brightness or 0.8 } } else K.lightPair(o.range or 16, o.brightness or 0.6)
		for i, cfg in pairs_ do
			table.insert(made, light("PointLight", base .. "_Point" .. cfg.suffix, att, {
				Range = cfg.range,
				Brightness = cfg.brightness,
				Color = color,
				Shadows = if o.shadows ~= nil then o.shadows else i == 1, -- far fill light stays shadowless
			}))
		end
	end
	if kind == "ceiling" or kind == "tube" then
		local reach = floorDistance(host.Position + Vector3.new(0, downY - 0.1, 0), host) + 0.5 -- just touching the floor
		if kind == "ceiling" then
			local att = Instance.new("Attachment")
			att.Name = "SpotAtt"
			att.Position = Vector3.new(0, downY, 0)
			att.Parent = host
			table.insert(made, light("SpotLight", base .. "_SpotMain", att, { Face = Enum.NormalId.Bottom, Angle = 90, Range = reach, Brightness = (o.brightness or 0.6) * 2.5, Color = color, Shadows = if o.shadows ~= nil then o.shadows else true }))
			table.insert(made, light("SpotLight", base .. "_SpotSoft", att, { Face = Enum.NormalId.Bottom, Angle = 140, Range = reach, Brightness = (o.brightness or 0.6), Color = color, Shadows = false }))
		else
			table.insert(made, light("SurfaceLight", base .. "_Surface", host, { Face = Enum.NormalId.Bottom, Angle = 120, Range = reach, Brightness = o.brightness or 1.5, Color = color, Shadows = if o.shadows ~= nil then o.shadows else true }))
		end
	end
	assert(#made > 0, "InteriorKit.fixture: unknown kind " .. kind)
	return made
end

--------------------------------------------------------------------------- lighting presets

local function child(className: string): Instance
	local c = Lighting:FindFirstChildOfClass(className)
	if not c then
		c = Instance.new(className)
		c.Parent = Lighting
	end
	return c :: Instance
end

local function set(inst: Instance, props: { [string]: any })
	for k, v in props do
		pcall(function()
			(inst :: any)[k] = v -- pcall: LightingStyle/Technology are not settable everywhere
		end)
	end
end

local rgb = Color3.fromRGB
K.Presets = {
	-- BONES abandoned hospital + Ice Guy horror setup
	horror = {
		Lighting = { ClockTime = 0, Brightness = 1, Ambient = rgb(14, 16, 18), OutdoorAmbient = rgb(20, 22, 26), ColorShift_Top = rgb(170, 190, 200), EnvironmentDiffuseScale = 0, EnvironmentSpecularScale = 0, ExposureCompensation = -0.4, ShadowSoftness = 0.2 },
		Atmosphere = { Density = 0.45, Offset = 0, Color = rgb(0, 0, 0), Decay = rgb(0, 0, 0), Glare = 5, Haze = 5 },
		ColorCorrectionEffect = { Brightness = 0, Contrast = 0.1, Saturation = -0.15, TintColor = rgb(235, 245, 245) },
		BloomEffect = { Intensity = 0.2, Size = 24, Threshold = 0.8 },
	},
	-- sunlit room: hard sun patches through windows, lifted ambient as fake bounce
	dayInterior = {
		Lighting = { ClockTime = 14, Brightness = 4.5, Ambient = rgb(80, 86, 98), OutdoorAmbient = rgb(120, 128, 140), ColorShift_Top = rgb(255, 240, 215), EnvironmentDiffuseScale = 0.3, EnvironmentSpecularScale = 0.6, ExposureCompensation = 0.1, ShadowSoftness = 0.15 },
		Atmosphere = { Density = 0.25, Offset = 0.1, Color = rgb(199, 199, 199), Decay = rgb(106, 112, 125), Glare = 0, Haze = 0 },
		ColorCorrectionEffect = { Brightness = 0, Contrast = 0.1, Saturation = -0.05, TintColor = rgb(255, 250, 240) },
		BloomEffect = { Intensity = 0.15, Size = 24, Threshold = 0.8 },
	},
	sunset = {
		Lighting = { ClockTime = 17.8, Brightness = 3, Ambient = rgb(90, 70, 80), OutdoorAmbient = rgb(120, 90, 100), ColorShift_Top = rgb(255, 160, 90), EnvironmentDiffuseScale = 0.3, EnvironmentSpecularScale = 0.6, ExposureCompensation = 0, ShadowSoftness = 0.2 },
		Atmosphere = { Density = 0.3, Offset = 0.1, Color = rgb(255, 190, 150), Decay = rgb(120, 80, 110), Glare = 0.5, Haze = 1.5 },
		ColorCorrectionEffect = { Brightness = 0, Contrast = 0.1, Saturation = 0, TintColor = rgb(255, 235, 215) },
		BloomEffect = { Intensity = 0.2, Size = 32, Threshold = 0.8 },
	},
	-- night outside, warm lamps inside; ambient kept high enough to see (bad gameplay otherwise)
	nightCozy = {
		Lighting = { ClockTime = 21, Brightness = 0.5, Ambient = rgb(38, 42, 62), OutdoorAmbient = rgb(42, 48, 72), ColorShift_Top = rgb(150, 170, 255), EnvironmentDiffuseScale = 0.3, EnvironmentSpecularScale = 0.6, ExposureCompensation = 0, ShadowSoftness = 0.2 },
		Atmosphere = { Density = 0.4, Offset = 0, Color = rgb(30, 36, 60), Decay = rgb(20, 22, 40), Glare = 0, Haze = 1 },
		ColorCorrectionEffect = { Brightness = 0, Contrast = 0.05, Saturation = -0.05, TintColor = rgb(250, 245, 255) },
		BloomEffect = { Intensity = 0.25, Size = 32, Threshold = 0.75 },
	},
	-- Ice Guy cartoon recipe
	cartoon = {
		Lighting = { ClockTime = 13, Brightness = 4.5, Ambient = rgb(110, 140, 190), OutdoorAmbient = rgb(110, 140, 190), ColorShift_Top = rgb(255, 230, 160), EnvironmentDiffuseScale = 1, EnvironmentSpecularScale = 1, ExposureCompensation = 0.2, ShadowSoftness = 0.1 },
		Atmosphere = { Density = 0.35, Offset = 0, Color = rgb(199, 220, 255), Decay = rgb(150, 180, 230), Glare = 0, Haze = 0 },
		ColorCorrectionEffect = { Brightness = 0.02, Contrast = 0.15, Saturation = 0.2, TintColor = rgb(240, 245, 255) },
		BloomEffect = { Intensity = 0.4, Size = 56, Threshold = 0.6 },
	},
}

-- Overwrites Lighting + its Atmosphere/ColorCorrection/Bloom. Only call when asked to restyle the place.
function K.applyPreset(name: string)
	local p = K.Presets[name]
	assert(p, "InteriorKit: unknown preset " .. name)
	set(Lighting, p.Lighting)
	set(Lighting, { Technology = Enum.Technology.Future })
	for className, props in p do
		if className ~= "Lighting" then
			set(child(className), props)
		end
	end
end

-- Rotate the sun (ClockTime + GeographicLatitude) to point along dir (toward the sun). Coarse-to-fine search.
function K.aimSun(dir: Vector3): number
	local best, bt, bl = -2, Lighting.ClockTime, Lighting.GeographicLatitude
	local function try(t: number, l: number)
		Lighting.ClockTime, Lighting.GeographicLatitude = t, l
		local d = Lighting:GetSunDirection():Dot(dir.Unit)
		if d > best then
			best, bt, bl = d, t, l
		end
	end
	for t = 6, 18, 0.25 do
		for l = -80, 80, 5 do
			try(t, l)
		end
	end
	local ct, cl = bt, bl
	for t = ct - 0.25, ct + 0.25, 0.025 do
		for l = cl - 5, cl + 5, 0.5 do
			try(t, l)
		end
	end
	Lighting.ClockTime, Lighting.GeographicLatitude = bt, bl
	return math.deg(math.acos(math.clamp(best, -1, 1))) -- remaining error in degrees
end

--------------------------------------------------------------------------- review tools

local function isCeiling(p: Instance): boolean
	-- "Ceiling", "Ceiling2", "Roof_3" count; "CeilingLamp" must stay visible. Tag anything else "Ceiling".
	local base = (p.Name:gsub("[%d_]+$", ""))
	return CollectionService:HasTag(p, "Ceiling") or base == "Ceiling" or base == "Roof"
end

-- Hide (on=true) or restore ceilings/roofs under root for a top-down cutaway capture.
function K.cutaway(root: Instance, on: boolean): number
	local n = 0
	for _, p in root:GetDescendants() do
		if p:IsA("BasePart") and isCeiling(p) then
			if on and p:GetAttribute("_CutawayT") == nil then
				p:SetAttribute("_CutawayT", p.Transparency)
				p.Transparency = 1
				n += 1
			elseif not on and p:GetAttribute("_CutawayT") ~= nil then
				p.Transparency = p:GetAttribute("_CutawayT") :: number
				p:SetAttribute("_CutawayT", nil)
				n += 1
			end
		end
	end
	return n
end

-- Collidable parts blocking a walk-line between two floor points (default 5 wide, 5 tall: R6 + margin).
function K.walkLineBlockers(from: Vector3, to: Vector3, width: number?, height: number?, ignore: { Instance }?): { BasePart }
	local w, h = width or 5, height or 5
	local flat = Vector3.new(to.X, from.Y, to.Z)
	local len = (flat - from).Magnitude
	local mid = (from + flat) / 2 + Vector3.new(0, 0.5 + h / 2, 0) -- start above the floor surface
	local params = OverlapParams.new()
	params.FilterType = Enum.RaycastFilterType.Exclude
	params.FilterDescendantsInstances = ignore or {}
	local out = {}
	for _, p in Workspace:GetPartBoundsInBox(CFrame.lookAt(mid, mid + (flat - from)), Vector3.new(w, h, len), params) do
		if p.CanCollide then
			table.insert(out, p)
		end
	end
	return out
end

export type AuditOpts = { door: Vector3?, focal: Vector3? }

-- Lists layout/lighting problems in a room (a Model or Folder holding its furniture models and lights).
function K.audit(room: Instance, opts: AuditOpts?): { string }
	local o: AuditOpts = opts or {}
	local issues = {}
	local function add(s: string)
		table.insert(issues, s)
	end
	for _, d in room:GetDescendants() do
		if d:IsA("Light") then
			if d.Name == d.ClassName then
				add("unnamed light: " .. d:GetFullName())
			end
			local flame = d.Name:lower():match("flame") or d.Name:lower():match("candle") or d.Name:lower():match("fire")
			if K.isOversaturated(d.Color, flame ~= nil) then
				add("oversaturated light colour (room lights are only faintly warm): " .. d:GetFullName())
			end
			if (d:IsA("SpotLight") or d:IsA("SurfaceLight")) and d.Parent then
				local at = if d.Parent:IsA("Attachment") then d.Parent.WorldPosition elseif d.Parent:IsA("BasePart") then d.Parent.Position else nil
				if at and d.Range > floorDistance(at, d.Parent) + 4 then
					add("light range punches through the floor (set it to just reach the floor): " .. d:GetFullName())
				end
			end
		elseif d:IsA("BasePart") and not d.Anchored then
			add("unanchored part: " .. d:GetFullName())
		elseif d:IsA("BasePart") and d.CanCollide and d.Size.Magnitude < 1.2 and not CollectionService:HasTag(d, "FakeShading") then
			add("tiny collidable prop (turn CanCollide/CanTouch off): " .. d:GetFullName())
		end
	end
	local models = {}
	for _, c in room:GetDescendants() do
		if c:IsA("Model") and c.Parent and not c.Parent:IsA("Model") and not c.Name:lower():match("rug") then
			table.insert(models, c)
		end
	end
	for i = 1, #models do
		local cfA, sA = models[i]:GetBoundingBox()
		for j = i + 1, #models do
			local cfB, sB = models[j]:GetBoundingBox()
			if K.boxesOverlap(cfA, sA, cfB, sB) and not K.restsInside(cfA, sA, cfB, sB) and not K.restsInside(cfB, sB, cfA, sA) then
				add(("props overlap: %s <> %s"):format(models[i].Name, models[j].Name))
			end
		end
	end
	if o.door and o.focal then
		for _, p in K.walkLineBlockers(o.door, o.focal) do
			add("walk-line blocked by " .. p:GetFullName())
		end
	end
	return issues
end

--------------------------------------------------------------------------- self-test (pure functions only; safe in any place)

function K.selfTest()
	assert(K.aoTransparency(0) == 0.35 and K.aoTransparency(100) == 0.92 and K.aoTransparency(2) > K.aoTransparency(1))
	local off = K.shadowOffset(Vector3.new(10, 0, 0), Vector3.new(0, 10, 0), 0)
	assert(off.X > 0 and off.Z == 0 and K.shadowOffset(Vector3.zero, nil, 1) == Vector3.zero)
	assert(K.innerFace(CFrame.new(10, 5, 0), Vector3.zero) == Enum.NormalId.Left) -- Left face normal is -X
	assert(K.innerFace(CFrame.new(0, 5, -10), Vector3.zero) == Enum.NormalId.Back) -- Back face normal is +Z
	local unit = Vector3.new(2, 2, 2)
	assert(K.boxesOverlap(CFrame.new(), unit, CFrame.new(1, 0, 0), unit))
	assert(not K.boxesOverlap(CFrame.new(), unit, CFrame.new(2, 0, 0), unit)) -- touching
	assert(K.boxesOverlap(CFrame.new(), unit, CFrame.new(2.3, 0, 0) * CFrame.Angles(0, math.rad(45), 0), unit)) -- rotated corner reaches in
	assert(K.boxContains(CFrame.new(), Vector3.new(6, 6, 6), CFrame.new(1, 1, 1), unit) and not K.boxContains(CFrame.new(), unit, CFrame.new(1, 0, 0), unit))
	assert(K.restsInside(CFrame.new(), Vector3.new(6, 6, 6), CFrame.new(1, 1, 1), unit)) -- raised 1 above the bottom
	assert(not K.restsInside(CFrame.new(), Vector3.new(6, 6, 6), CFrame.new(1, -2, 1), unit)) -- sunk at floor level
	local pair = K.lightPair(20, 1)
	assert(pair[1].range == 10 and pair[2].range == 20 and pair[2].brightness < pair[1].brightness)
	assert(K.isOversaturated(Color3.fromRGB(255, 200, 0)) and not K.isOversaturated(K.WARM_WHITE) and not K.isOversaturated(K.FLAME, true))
	local s = K.sunDirFor(Vector3.new(10, 5, 0), Vector3.zero, 45)
	assert(math.abs(s.X - s.Y) < 1e-6 and s.Z == 0 and s.X > 0)
	print("InteriorKit selfTest OK")
	return true
end

return K
