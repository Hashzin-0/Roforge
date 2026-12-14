--!nocheck
-- SkyDive: red "sky dive" ultimate. SkyDive.play(caster, landPart, opts) -> handle
-- Toon flipbook layers (each glow over a black ink twin) fire by EmitCount on one clock;
-- camera, lights, beams and rock meshes are functions of the same clock, so setTimeScale(0)
-- freezes everything for captures. opts: camera (bool), sound (bool).
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local SkyDive = {}
SkyDive.LENGTH = 4.7

-- uploaded textures (greyscale, two values, hard edges; Color tints them)
local TEX = {
	Star = "rbxassetid://138413272342921", -- 4x4 impact star: grow, tear, specks
	Ring = "rbxassetid://101804033813464", -- 4x4 ragged shockwave ring
	Smoke = "rbxassetid://135391317750017", -- 4x4 toon smoke puff
	Ink = "rbxassetid://116674820238194", -- 4x4 ink splash (dark twin)
	Bolt = "rbxassetid://79062861164853", -- 2x2, four lightning bolts
	Arc = "rbxassetid://137576417368516", -- vertical strip: thick head at the top, tapering tail
	Glint = "rbxassetid://85712313968311", -- anime 4-point glint
	Cracks = "rbxassetid://127023032513065", -- ground cracks
	Rock = "rbxassetid://78884421577535", -- 4x4 rock chips (Random)
	Streak = "rbxassetid://76612912683831", -- 4x4 launch streaks
}

-- palette sampled from the reference video frames
local C = {
	red = Color3.fromRGB(251, 14, 13), -- #fb0e0d impact red
	blood = Color3.fromRGB(200, 0, 1), -- #c80001
	deep = Color3.fromRGB(117, 1, 3), -- #750103
	dark = Color3.fromRGB(65, 0, 1), -- #410001
	core = Color3.fromRGB(253, 204, 212), -- #fdccd4 hot core
	orange = Color3.fromRGB(253, 90, 38), -- #fd5a26 hot spots
	amber = Color3.fromRGB(253, 112, 55), -- #fd7037
	crater = Color3.fromRGB(192, 23, 35), -- #c01723
	smoke = Color3.fromRGB(60, 18, 24), -- #2b0911 lifted a step so it reads as smoke, not ink
	smokeEnd = Color3.fromRGB(78, 58, 66),
	rock = Color3.fromRGB(40, 34, 44),
	white = Color3.new(1, 1, 1),
	black = Color3.new(0, 0, 0),
}

local T_HIT, T_CUT = 1.35, 1.6 -- impact frame from T_HIT, cut to the crater at T_CUT

-- free Creator Store sounds (ProSoundEffects), layered on the beats
local SOUNDS = {
	{ at = 0.0, id = 9120718689, volume = 2.5 }, -- launch whoosh
	{ at = 0.6, id = 9114239952, volume = 2, speed = 1.15 }, -- rising whine: sky charge
	{ at = 1.0, id = 9119057924, volume = 3 }, -- dive whoosh
	{ at = T_HIT, id = 9113220677, volume = 5 }, -- big impact boom
	{ at = 1.8, id = 9114221327, volume = 3.5 }, -- rock rumble
	{ at = 1.9, id = 9118690959, volume = 2 }, -- falling rocks
}

local current

local function ramp(t, a, b)
	return math.clamp((t - a) / (b - a), 0, 1)
end
local function outQuad(u)
	return 1 - (1 - u) * (1 - u)
end
local function smooth(u)
	return u * u * (3 - 2 * u)
end
-- transparency of a layer shown from a to d, fading in over a..b and out over c..d
local function window(t, a, b, c, d)
	if t < a or t > d then
		return 1
	end
	return 1 - math.min(ramp(t, a, b), 1 - ramp(t, c, d))
end
local function ns(...)
	local k = { ... }
	if #k == 1 then
		return NumberSequence.new(k[1])
	end
	local kp = {}
	for i = 1, #k, 2 do
		table.insert(kp, NumberSequenceKeypoint.new(k[i], k[i + 1]))
	end
	return NumberSequence.new(kp)
end
-- a transparency profile along a beam, faded by alpha (1 = gone)
local function fade(profile, tr)
	local kp = {}
	for i = 1, #profile, 2 do
		table.insert(kp, NumberSequenceKeypoint.new(profile[i], 1 - (1 - profile[i + 1]) * (1 - tr)))
	end
	return NumberSequence.new(kp)
end
-- constant size with a random spread (envelope)
local function spread(v, e)
	return NumberSequence.new({ NumberSequenceKeypoint.new(0, v, e), NumberSequenceKeypoint.new(1, v, e) })
end
local function cs(...)
	local k = { ... }
	if #k == 1 then
		return ColorSequence.new(k[1])
	end
	local kp = {}
	for i = 1, #k, 2 do
		table.insert(kp, ColorSequenceKeypoint.new(k[i], k[i + 1]))
	end
	return ColorSequence.new(kp)
end
local function new(class, props, parent)
	local o = Instance.new(class)
	for k, v in props do
		o[k] = v
	end
	o.Parent = parent
	return o
end
local function part(props, parent)
	local p = new("Part", { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false }, nil)
	for k, v in props do
		p[k] = v
	end
	p.Parent = parent
	return p
end
local function merge(a, b)
	local o = table.clone(a)
	for k, v in b do
		o[k] = v
	end
	return o
end

function SkyDive.current()
	return current
end

function SkyDive.play(caster, landPart, opts)
	opts = opts or {}
	if current then
		current:stop()
	end
	local h = { time = 0, scale = 1, finished = false, emitters = {}, sounds = {} }
	current = h
	local events, updaters = {}, {}
	local function at(t, fn)
		table.insert(events, { t = t, fn = fn })
	end
	local function every(fn)
		table.insert(updaters, fn)
	end

	-- layout ---------------------------------------------------------------
	local home = caster:GetAttribute("Home") or caster:GetPivot()
	caster:SetAttribute("Home", home)
	caster:PivotTo(home)
	local up = Vector3.yAxis
	local f = (home.LookVector * Vector3.new(1, 0, 1)).Unit
	local right = f:Cross(up)
	local groundY = home.Position.Y - 3
	local homeG = Vector3.new(home.X, groundY, home.Z)
	local lp = landPart.Position
	local landG = Vector3.new(lp.X, groundY, lp.Z)
	local P0 = home.Position
	local Psky = P0 + up * 13 - f * 2
	local Pdive = Psky + up * 1.2
	local Pland = landG + up * 3
	local diveDir = (Pland - Pdive).Unit
	local skyG = Vector3.new(Psky.X, groundY, Psky.Z)

	local function casterCF(t)
		if t < 0.45 then
			local p = P0:Lerp(Psky, outQuad(t / 0.45))
			return CFrame.lookAt(p, p + f) * CFrame.Angles(math.rad(-15 * t / 0.45), 0, 0)
		elseif t < 0.88 then
			local p = Psky + up * (1.2 * (t - 0.45) / 0.43)
			return CFrame.lookAt(p, p + ((Pland - p) * Vector3.new(1, 0, 1)).Unit)
		elseif t < T_HIT then
			local u = (t - 0.88) / (T_HIT - 0.88)
			local p = Pdive:Lerp(Pland, u * u)
			-- head first along the dive line
			return CFrame.lookAt(p, p + diveDir) * CFrame.Angles(-math.pi / 2, 0, 0)
		end
		return CFrame.lookAt(Pland, Pland - f)
	end

	local root = new("Folder", { Name = "SkyDiveFX", Archivable = false }, workspace)
	h.root = root
	local anchor = part({ Name = "Anchor", Transparency = 1, Size = Vector3.one, CFrame = CFrame.new() }, root)
	local function att(cf)
		local a = new("Attachment", {}, anchor)
		a.WorldCFrame = if typeof(cf) == "Vector3" then CFrame.new(cf) else cf
		return a
	end
	local casterAtt = new("Attachment", { Name = "SkyDiveAtt" }, caster.HumanoidRootPart)
	local function pe(parent, props)
		local e = new("ParticleEmitter", { Rate = 0, LightInfluence = 0, Speed = NumberRange.new(0.001) }, parent)
		for k, v in props do
			e[k] = v
		end
		table.insert(h.emitters, { e = e, ts = e.TimeScale })
		return e
	end
	-- one burst: EmitCount particles at EmitDelay; lifetimes and the sheets do the rest of the timing
	local function burst(t, e, n)
		e:SetAttribute("EmitCount", n)
		e:SetAttribute("EmitDelay", t)
		at(t, function()
			e:Emit(n)
		end)
		return e
	end
	-- a glow layer plus its black ink twin just behind it (same sheet, LightEmission 0)
	local function twin(t, parent, props, n)
		local twinSize = props.TwinSize
		props.TwinSize = nil
		burst(t, pe(parent, merge(props, { Color = cs(C.black), LightEmission = 0, Brightness = 0, ZOffset = (props.ZOffset or 0) - 0.3,
			Lifetime = NumberRange.new(props.Lifetime.Min + 0.05, props.Lifetime.Max + 0.05), Size = twinSize or props.Size })), n)
		return burst(t, pe(parent, props), n)
	end
	local flat = { Orientation = Enum.ParticleOrientation.VelocityPerpendicular, EmissionDirection = Enum.NormalId.Top }
	local sheet = { FlipbookLayout = Enum.ParticleFlipbookLayout.Grid4x4, FlipbookMode = Enum.ParticleFlipbookMode.OneShot }
	local function chips(parent, props)
		return pe(parent, merge({ Texture = TEX.Rock, FlipbookLayout = Enum.ParticleFlipbookLayout.Grid4x4,
			FlipbookMode = Enum.ParticleFlipbookMode.Random, EmissionDirection = Enum.NormalId.Top, Color = cs(C.rock),
			LightInfluence = 1, LightEmission = 0, Rotation = NumberRange.new(0, 360), RotSpeed = NumberRange.new(-300, 300),
			Acceleration = Vector3.new(0, -60, 0), Transparency = ns(0, 0, 0.85, 0, 1, 1) }, props))
	end
	-- a beam textured with the vertical arc strip; Attachment1 is the head
	local function strip(a0, a1, props)
		return new("Beam", merge({ Attachment0 = a0, Attachment1 = a1, Texture = TEX.Arc, TextureMode = Enum.TextureMode.Stretch,
			FaceCamera = true, LightEmission = 1, Transparency = ns(1) }, props), anchor)
	end
	-- the uploaded low-poly rock meshes, scaled so their diagonal is `size` studs
	local rockKit = ReplicatedStorage.VFX.SkyDiveRocks
	local function rock(kind, size)
		local r = rockKit:FindFirstChild("Rock" .. kind, true):Clone()
		r.Size = r.Size.Unit * size
		r.Anchored, r.CanCollide, r.CanQuery, r.CanTouch, r.CastShadow = true, false, false, false, false
		r.Material, r.Color, r.Transparency = Enum.Material.SmoothPlastic, C.rock, 1
		r.Parent = root
		return r
	end

	-- bloom up for the effect so the glows bloom like the video
	local bloom = Lighting:FindFirstChildOfClass("BloomEffect")
	local ownBloom = bloom == nil
	bloom = bloom or new("BloomEffect", { Intensity = 1, Size = 24, Threshold = 2 }, Lighting)
	local oldBloom = { bloom.Intensity, bloom.Size, bloom.Threshold }
	bloom.Intensity, bloom.Size, bloom.Threshold = 1.6, 40, 1.15

	-- 0.0 launch: ragged ring flash, star pop and flipbook streak pillar from the ground ---------
	local launchAtt = att(homeG + up * 0.15)
	local launchBed = part({ Name = "LaunchBed", Transparency = 1, Size = Vector3.new(3, 0.4, 3), CFrame = CFrame.new(homeG + up * 0.4) }, root)
	twin(0, launchAtt, merge(flat, merge(sheet, { Texture = TEX.Ring, Color = cs(C.white), LightEmission = 1, Brightness = 3,
		Size = ns(0, 10, 1, 24), Lifetime = NumberRange.new(0.4) })), 1)
	twin(0, att(homeG + up * 3), merge(sheet, { Texture = TEX.Star, Orientation = Enum.ParticleOrientation.FacingCameraWorldUp,
		Color = cs(C.white), LightEmission = 1, Brightness = 3, Size = ns(9), Squash = ns(1.2), Lifetime = NumberRange.new(0.3), ZOffset = 0.3 }), 1)
	local pillar = pe(launchBed, merge(sheet, { Texture = TEX.Streak, Orientation = Enum.ParticleOrientation.FacingCameraWorldUp,
		EmissionDirection = Enum.NormalId.Top, Color = cs(0, C.white, 1, Color3.fromRGB(220, 225, 255)), LightEmission = 1, Brightness = 2,
		Size = spread(10, 3), Speed = NumberRange.new(14, 30), Drag = 2, Lifetime = NumberRange.new(0.4, 0.55),
		SpreadAngle = Vector2.new(6, 6), Transparency = ns(0, 0.35, 0.8, 0.45, 1, 1), ZOffset = 0.5 }))
	burst(0, pillar, 6)
	burst(0.05, pillar, 4)
	burst(0, pe(launchBed, { Texture = TEX.Arc, Orientation = Enum.ParticleOrientation.VelocityParallel, EmissionDirection = Enum.NormalId.Top,
		Rotation = NumberRange.new(90), Color = cs(C.white), LightEmission = 1, Brightness = 4, Size = ns(1.8), Squash = ns(2),
		Speed = NumberRange.new(60, 110), Drag = 4, Lifetime = NumberRange.new(0.25, 0.4), SpreadAngle = Vector2.new(12, 12),
		Transparency = ns(0, 0, 0.7, 0.2, 1, 1) }), 20)
	-- a short toon dust puff, gone before the sky beat
	burst(0.1, pe(launchBed, merge(sheet, { Texture = TEX.Smoke, EmissionDirection = Enum.NormalId.Top, Color = cs(Color3.fromRGB(215, 218, 232)),
		LightInfluence = 0.6, Brightness = 1.4, Size = spread(5, 1.5), Speed = NumberRange.new(10, 18), SpreadAngle = Vector2.new(80, 80), Drag = 4,
		Lifetime = NumberRange.new(0.45, 0.6), Rotation = NumberRange.new(0, 360), RotSpeed = NumberRange.new(-20, 20) })), 5)
	burst(0.02, chips(launchBed, { Size = spread(0.8, 0.3), Speed = NumberRange.new(18, 30), SpreadAngle = Vector2.new(50, 50),
		Lifetime = NumberRange.new(0.9, 1.2) }), 10)

	-- 0.5 sky: dark silhouette in a toon star burst, glint core, long cross flares ---------------
	local sky = { LockedToPart = true }
	twin(0.5, casterAtt, merge(sky, merge(sheet, { Texture = TEX.Star, Color = cs(C.red), LightEmission = 0.6, Brightness = 2.5,
		Size = ns(0, 18, 1, 24), TwinSize = ns(0, 19, 1, 25.5), Rotation = NumberRange.new(20), Lifetime = NumberRange.new(0.42), ZOffset = -2 })), 1)
	burst(0.56, pe(casterAtt, merge(sky, { Texture = TEX.Glint, Color = cs(C.core), LightEmission = 1, Brightness = 4,
		Size = ns(0, 6, 0.25, 14, 1, 10), Transparency = ns(0, 0, 0.8, 0.2, 1, 1), Lifetime = NumberRange.new(0.32), ZOffset = -1 })), 1)
	burst(0.58, pe(casterAtt, merge(sky, { Texture = TEX.Glint, Color = cs(0, C.core, 0.4, C.red, 1, C.blood), LightEmission = 1,
		Brightness = 5, Size = ns(0, 18, 0.2, 52, 1, 34), Squash = ns(-1.2), RotSpeed = NumberRange.new(60),
		Transparency = ns(0, 0, 0.7, 0.2, 1, 1), Lifetime = NumberRange.new(0.3), ZOffset = 1 })), 1)
	-- bigger two-value toon streaks bursting off the star
	burst(0.58, pe(casterAtt, { Texture = TEX.Arc, Orientation = Enum.ParticleOrientation.VelocityParallel, EmissionDirection = Enum.NormalId.Top,
		Rotation = NumberRange.new(90), Color = cs(0, C.core, 1, C.red), LightEmission = 0.7, Brightness = 3, Size = spread(4, 1),
		Speed = NumberRange.new(30, 55), Drag = 6, Lifetime = NumberRange.new(0.2, 0.3), SpreadAngle = Vector2.new(180, 180) }), 10)
	-- a strong red light pool on the ground right under the star
	local lamp = part({ Name = "SkyLamp", Transparency = 1, Size = Vector3.one, CFrame = CFrame.new(skyG + up * 14) }, root)
	local spot = new("SpotLight", { Face = Enum.NormalId.Bottom, Range = 40, Angle = 55, Color = C.blood, Brightness = 0, Shadows = false }, lamp)
	local poolPart = part({ Name = "SkyPool", Transparency = 1, Size = Vector3.one, CFrame = CFrame.new(skyG + up * 2) }, root)
	local pool = new("PointLight", { Color = C.blood, Range = 32, Brightness = 0, Shadows = false }, poolPart)
	every(function(t)
		local k = 1 - window(t, 0.45, 0.55, 0.95, 1.1)
		spot.Brightness, pool.Brightness = 20 * k, 15 * k
	end)

	-- red lightning: one billboard per bolt from the 2x2 bolt sheet (Random frame), with a red glow twin,
	-- each flash 1-2 frames
	local boltAtt = new("Attachment", { Name = "SkyDiveBolts" }, caster.HumanoidRootPart)
	local bolt = { Texture = TEX.Bolt, FlipbookLayout = Enum.ParticleFlipbookLayout.Grid2x2, FlipbookMode = Enum.ParticleFlipbookMode.Random,
		LockedToPart = true, Rotation = NumberRange.new(0, 360), Lifetime = NumberRange.new(0.05) }
	local boltCore = pe(boltAtt, merge(bolt, { Color = cs(C.core), LightEmission = 1, Brightness = 5, Size = spread(6, 1.5), ZOffset = 0.6 }))
	local boltGlow = pe(boltAtt, merge(bolt, { Color = cs(C.red), LightEmission = 1, Brightness = 2.5, Size = spread(8, 1.5), ZOffset = 0.3 }))
	for _, t in { 0.72, 0.8, 1.1, 1.22, T_HIT } do
		burst(t, boltCore, 3)
		burst(t, boltGlow, 3)
	end

	-- 0.88 dive: thin bright red line, a thick textured streak behind the caster, speed lines ----
	local diveLine = strip(att(landG + up * 0.2), casterAtt, { Color = cs(C.red), Brightness = 6, Width0 = 0.35, Width1 = 0.6 })
	local diveTail = att(Pdive)
	local diveStreak = strip(diveTail, casterAtt, { Color = cs(0, C.deep, 0.7, C.red, 1, C.core), Brightness = 4, Width0 = 0.4, Width1 = 4, Segments = 2 })
	local speedLines = pe(casterAtt, { Texture = TEX.Arc, Orientation = Enum.ParticleOrientation.VelocityParallel,
		EmissionDirection = Enum.NormalId.Bottom, Rotation = NumberRange.new(90), Color = cs(0, C.core, 1, C.red), LightEmission = 1,
		Brightness = 3, Size = spread(1.8, 0.6), Squash = ns(2), Speed = NumberRange.new(80, 130), Lifetime = NumberRange.new(0.12, 0.22),
		SpreadAngle = Vector2.new(30, 30), Transparency = ns(0, 0, 1, 1) })
	local rush = pe(casterAtt, merge(sheet, { Texture = TEX.Star, LockedToPart = true, Color = cs(C.red), LightEmission = 0.6, Brightness = 1.5,
		Size = spread(7, 2), Rotation = NumberRange.new(0, 360), Lifetime = NumberRange.new(0.15), ZOffset = -2 }))
	every(function(t)
		diveLine.Transparency = ns(window(t, 0.66, 0.7, T_HIT - 0.05, T_HIT))
		-- the streak's tail chases the caster so it stays a streak, not a wedge to the sky
		if t > 0.88 and t < T_HIT then
			diveTail.WorldPosition = casterCF(math.max(0.88, t - 0.12)).Position
		end
		diveStreak.Transparency = fade({ 0, 1, 0.5, 0.3, 1, 0 }, window(t, 0.9, 0.95, T_HIT - 0.02, T_HIT))
		speedLines.Rate = if t > 0.9 and t < T_HIT then 160 else 0
		rush.Rate = if t > 1.0 and t < T_HIT then 30 else 0
	end)

	-- caster colour: black silhouette, red glow, pink-white, then pure white impact frame
	local hl = new("Highlight", { Adornee = caster, Enabled = false, FillTransparency = 0, OutlineTransparency = 1 }, root)
	every(function(t)
		if t < 0.45 or t > T_CUT + 0.12 then
			hl.Enabled = false
			return
		end
		hl.Enabled = true
		hl.DepthMode = Enum.HighlightDepthMode.Occluded
		if t < 0.86 then
			hl.FillColor, hl.FillTransparency = C.black, 0
		elseif t < T_HIT then
			hl.FillColor, hl.FillTransparency = C.red:Lerp(C.core, ramp(t, 1.18, 1.3)), 0.05
		else
			hl.FillColor, hl.FillTransparency = C.white, ramp(t, T_CUT, T_CUT + 0.12)
			hl.DepthMode = Enum.HighlightDepthMode.AlwaysOnTop
		end
	end)

	-- red screen with depth: a red backdrop behind the caster with dark-red edges (four edge gradients).
	-- Partly see-through on the dive, solid for the impact frame.
	local cam = workspace.CurrentCamera
	local back = part({ Name = "Backdrop", Transparency = 1, Size = Vector3.new(600, 400, 0.1) }, root)
	local sg = new("SurfaceGui", { Face = Enum.NormalId.Front, LightInfluence = 0, Brightness = 1.1,
		SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud, PixelsPerStud = 2 }, back)
	local fill = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.red, BorderSizePixel = 0, BackgroundTransparency = 1 }, sg)
	local edges = {}
	for i, e in { { 0, 0.5, 0.5, 1, 90 }, { 0.5, 0, 1, 0.5, 0 }, { 1, 0.5, 0.5, 1, -90 }, { 0.5, 1, 1, 0.5, 180 } } do
		local fr = new("Frame", { AnchorPoint = Vector2.new(e[1], e[2]), Position = UDim2.fromScale(e[1], e[2]), Size = UDim2.fromScale(e[3], e[4]),
			BackgroundColor3 = C.dark, BorderSizePixel = 0, BackgroundTransparency = 1 }, fill)
		-- dark at the screen edge, clear toward the middle
		new("UIGradient", { Rotation = e[5], Transparency = ns(0, 0, 0.45, 0.35, 1, 1) }, fr)
		edges[i] = fr
	end
	every(function(t)
		local tr = if t >= T_HIT and t < T_CUT then 0 else 0.25 + 0.75 * window(t, 1.0, 1.08, T_HIT, T_HIT + 0.01)
		-- the red screen only works behind the scripted close-up; from the player's own camera it's a red wall
		if not opts.camera then
			tr = 1
		end
		fill.BackgroundTransparency = tr
		for _, fr in edges do
			fr.BackgroundTransparency = tr
		end
		if tr < 1 then
			local c = cam.CFrame
			local d = (casterCF(t).Position - c.Position).Magnitude + 14
			back.CFrame = CFrame.lookAt(c.Position + c.LookVector * d, c.Position)
		end
	end)

	-- 1.35 impact frame: red light burst on the ground, black cracks, ink burst and black streaks -----
	local impactAtt = att(landG + up * 2.5)
	-- streaks fire away from the camera side, so they radiate out behind the caster
	local awayAtt = att(CFrame.fromMatrix(landG + up * 2.5, right, (f + up * 0.7).Unit))
	local groundAtt = att(landG + up * 0.12)
	local flashPart = part({ Name = "ImpactLight", Transparency = 1, Size = Vector3.one, CFrame = CFrame.new(landG + up * 4) }, root)
	local flashLight = new("PointLight", { Color = C.red, Range = 45, Brightness = 0, Shadows = false }, flashPart)
	every(function(t)
		flashLight.Brightness = if t >= T_HIT and t < T_CUT then 18 else 0
	end)
	burst(T_HIT, pe(groundAtt, merge(flat, { Texture = TEX.Cracks, Color = cs(C.black), LightEmission = 0, Brightness = 0,
		Size = ns(0, 6, 0.15, 34, 1, 36), Rotation = NumberRange.new(0, 360), Transparency = ns(0, 0, 0.8, 0.1, 1, 1),
		Lifetime = NumberRange.new(1.2), ZOffset = 0.2 })), 1)
	twin(T_HIT, groundAtt, merge(flat, merge(sheet, { Texture = TEX.Ring, Color = cs(C.red), LightEmission = 1, Brightness = 3,
		Size = ns(0, 12, 1, 40), Lifetime = NumberRange.new(0.45), ZOffset = 0.3 })), 1)
	burst(T_HIT, pe(impactAtt, merge(sheet, { Texture = TEX.Ink, LockedToPart = true, Color = cs(C.black), LightEmission = 0, Brightness = 0,
		Size = ns(0, 8, 1, 13), Rotation = NumberRange.new(0, 360), Lifetime = NumberRange.new(0.32), ZOffset = -1.5 })), 1)
	burst(T_HIT, pe(awayAtt, { Texture = TEX.Arc, Orientation = Enum.ParticleOrientation.VelocityParallel, EmissionDirection = Enum.NormalId.Top,
		Rotation = NumberRange.new(90), Color = cs(C.black), LightEmission = 0, Brightness = 0, Size = ns(0, 2, 0.25, 5, 1, 4), Squash = ns(3),
		Speed = NumberRange.new(110, 190), Drag = 8, Lifetime = NumberRange.new(0.2, 0.3), SpreadAngle = Vector2.new(80, 80),
		Transparency = ns(0, 0, 0.8, 0, 1, 1), ZOffset = 3 }), 10)
	burst(T_HIT, pe(awayAtt, { Texture = TEX.Arc, Orientation = Enum.ParticleOrientation.VelocityParallel, EmissionDirection = Enum.NormalId.Top,
		Rotation = NumberRange.new(90), Color = cs(0, C.core, 1, C.red), LightEmission = 1, Brightness = 4, Size = spread(1.4, 0.4),
		Squash = ns(2), Speed = NumberRange.new(90, 160), Drag = 6, Lifetime = NumberRange.new(0.15, 0.25), SpreadAngle = Vector2.new(85, 85),
		ZOffset = 2 }), 18)
	twin(T_HIT, impactAtt, merge(sheet, { Texture = TEX.Star, LockedToPart = true, Color = cs(0, C.core, 1, C.red), LightEmission = 1,
		Brightness = 4, Size = ns(0, 7, 1, 12), TwinSize = ns(0, 7.5, 1, 12.8), Rotation = NumberRange.new(35), Lifetime = NumberRange.new(0.25), ZOffset = 1 }), 1)

	-- 1.6 crater: chunks flying up, smoke, glowing cracks with a light pool, arcs ------
	local bed = part({ Name = "CraterBed", Transparency = 1, Size = Vector3.new(12, 0.4, 12), CFrame = CFrame.new(landG + up * 0.5) }, root)
	burst(T_CUT, pe(groundAtt, merge(flat, { Texture = TEX.Cracks, Color = cs(0, C.amber, 1, C.red), LightEmission = 1, Brightness = 1.6,
		Size = ns(22), Rotation = NumberRange.new(0, 360), Transparency = ns(0, 0, 0.6, 0.3, 1, 1), Lifetime = NumberRange.new(2.4) })), 1)
	burst(T_CUT, pe(bed, merge(flat, { Texture = TEX.Cracks, Color = cs(C.orange), LightEmission = 1, Brightness = 2,
		Size = spread(7, 3), Rotation = NumberRange.new(0, 360), Transparency = ns(0, 0.1, 0.7, 0.3, 1, 1), Lifetime = NumberRange.new(2, 2.6) })), 4)
	burst(T_CUT, chips(bed, { Size = spread(1.2, 0.5), Speed = NumberRange.new(35, 65), SpreadAngle = Vector2.new(35, 35),
		Lifetime = NumberRange.new(1.6, 2.2), Acceleration = Vector3.new(0, -45, 0) }), 45)
	burst(T_CUT + 0.25, chips(bed, { Size = spread(0.8, 0.3), Speed = NumberRange.new(25, 45), SpreadAngle = Vector2.new(50, 50),
		Lifetime = NumberRange.new(1.2, 1.8) }), 25)
	burst(T_CUT, pe(bed, { Texture = TEX.Glint, EmissionDirection = Enum.NormalId.Top, Color = cs(0, C.amber, 1, C.red), LightEmission = 1,
		Brightness = 5, Size = ns(0, 0.7, 1, 0), Rotation = NumberRange.new(0, 360), Speed = NumberRange.new(15, 40), SpreadAngle = Vector2.new(50, 50),
		Drag = 1, Acceleration = Vector3.new(0, -6, 0), Lifetime = NumberRange.new(1, 2) }), 30)
	-- smoke: dark-red toon puffs behind a lit layer, drifting sideways and gone by 4.5 s
	local smokeDark = pe(bed, merge(sheet, { Texture = TEX.Smoke, EmissionDirection = Enum.NormalId.Top, Color = cs(0, C.smoke, 1, C.smokeEnd),
		LightInfluence = 0.5, LightEmission = 0, Brightness = 1.3, Size = spread(8, 2), Speed = NumberRange.new(6, 14), SpreadAngle = Vector2.new(70, 70),
		Drag = 2, Acceleration = Vector3.new(1.5, 1.2, 0.5), Lifetime = NumberRange.new(1.6, 1.9), TimeScale = 0.75, Rotation = NumberRange.new(0, 360),
		RotSpeed = NumberRange.new(-15, 15), Transparency = ns(0, 0.25, 1, 0.5), ZOffset = -6 }))
	local smokeGlow = pe(bed, merge(sheet, { Texture = TEX.Smoke, EmissionDirection = Enum.NormalId.Top, Color = cs(C.crater), LightInfluence = 0,
		LightEmission = 0.5, Brightness = 0.8, Size = spread(5, 1.2), Speed = NumberRange.new(8, 16), SpreadAngle = Vector2.new(70, 70), Drag = 2,
		Lifetime = NumberRange.new(1.0, 1.3), Rotation = NumberRange.new(0, 360), RotSpeed = NumberRange.new(-15, 15),
		Transparency = ns(0, 0.5, 1, 0.7), ZOffset = -5 }))
	burst(T_CUT, smokeDark, 8)
	burst(T_CUT, smokeGlow, 5)
	burst(2.1, smokeDark, 5)
	-- red rim lights behind the rocks (the camera stays on the -f side), orange pool at the floor
	local rimPart = part({ Name = "RimLight", Transparency = 1, Size = Vector3.one, CFrame = CFrame.new(landG + f * 10 + up * 3) }, root)
	local redLight = new("PointLight", { Color = C.blood, Range = 9, Brightness = 0, Shadows = false }, rimPart)
	local hotLight = new("PointLight", { Color = C.orange, Range = 6, Brightness = 0, Shadows = false }, bed)
	every(function(t)
		redLight.Brightness = if t < T_CUT then 0 else 7 - 3 * ramp(t, T_CUT, 2.6) - 4 * ramp(t, 3.4, 4.3)
		hotLight.Brightness = if t < T_CUT then 0 else 3 * (1 - ramp(t, 2.6, 3.6))
	end)

	-- rock meshes: small and medium chunks flung up close to the crater, and a ring that stays standing
	local rng = Random.new(42)
	local G = -75
	local rocks = {}
	for i = 1, 36 do
		local a = rng:NextNumber(0, math.pi * 2)
		local dir = Vector3.new(math.cos(a), 0, math.sin(a))
		table.insert(rocks, { t0 = T_CUT + rng:NextNumber(0, 0.35), p0 = landG + dir * rng:NextNumber(1.5, 6),
			v = dir * rng:NextNumber(3, 7) + up * rng:NextNumber(22, 42), rot = CFrame.Angles(rng:NextNumber(0, 6), rng:NextNumber(0, 6), 0),
			spin = Vector3.new(rng:NextNumber(-7, 7), rng:NextNumber(-7, 7), rng:NextNumber(-7, 7)),
			part = rock((i - 1) % 4 + 1, rng:NextNumber(1.2, 3.6)) })
	end
	local rim = {}
	for i = 1, 14 do
		local a = i / 14 * math.pi * 2 + rng:NextNumber(-0.15, 0.15)
		local dir = Vector3.new(math.cos(a), 0, math.sin(a))
		local p = rock(if i % 2 == 0 then 3 else 1, rng:NextNumber(4, 6))
		local pos = landG + dir * rng:NextNumber(8, 10) + up * (p.Size.Y * 0.3)
		-- standing upright, leaning a little outward
		table.insert(rim, { cf = CFrame.lookAt(pos, pos + dir) * CFrame.Angles(math.rad(-rng:NextNumber(8, 25)), rng:NextNumber(0, 6), 0),
			part = p })
	end
	every(function(t)
		local sink = math.max(0, t - 4.1) * 10
		local gone = ramp(t, 4.2, 4.6)
		for _, r in rocks do
			local dt = t - r.t0
			if dt < 0 then
				r.part.Transparency = 1
			else
				local rest = groundY + r.part.Size.Y * 0.4
				-- clamp the flight to its landing time, then it lies where it fell
				local land = (r.v.Y + math.sqrt(r.v.Y ^ 2 + 2 * -G * math.max(0, r.p0.Y - rest))) / -G
				local u = math.min(dt, land)
				r.part.CFrame = CFrame.new(r.p0 + r.v * u + Vector3.new(0, 0.5 * G * u * u, 0) - up * sink)
					* CFrame.Angles(r.spin.X * u, r.spin.Y * u, r.spin.Z * u) * r.rot
				r.part.Transparency = gone
			end
		end
		local rise = outQuad(ramp(t, T_CUT, T_CUT + 0.2))
		for _, r in rim do
			r.part.Transparency = if t < T_CUT then 1 else gone
			r.part.CFrame = r.cf - up * ((1 - rise) * r.part.Size.Y + sink)
		end
	end)

	-- 1.6-4.4 glowing red arcs swirling round the caster: one curved arc beam each (thin tail,
	-- thick white-orange head) over a black ink twin, with a glint on the head
	local arcs = {}
	for i = 1, 7 do
		local A = { r = rng:NextNumber(5.5, 11), h = rng:NextNumber(0.8, 4.5), w = rng:NextNumber(2.6, 4) * (if i % 2 == 0 then -1 else 1),
			a0 = rng:NextNumber(0, 6.28), tilt = math.rad(rng:NextNumber(-25, 25)), ph = rng:NextNumber(0, 6.28), span = rng:NextNumber(1.5, 2.1) }
		A.tail, A.head = att(Vector3.zero), att(Vector3.zero)
		A.ink = strip(A.tail, A.head, { Color = cs(C.black), LightEmission = 0, Brightness = 0, Width0 = 0.4, Width1 = 2.6, Segments = 40, ZOffset = -0.15 })
		A.core = strip(A.tail, A.head, { Color = cs(0, C.deep, 0.55, C.red, 0.85, C.amber, 1, C.white), Brightness = 4,
			Width0 = 0.25, Width1 = 2, Segments = 40 })
		A.spark = pe(A.head, { Texture = TEX.Glint, LockedToPart = true, Color = cs(Color3.fromRGB(255, 190, 120)), LightEmission = 1,
			Brightness = 2.5, Size = ns(1.3), Rotation = NumberRange.new(0, 90), Lifetime = NumberRange.new(0.08), Transparency = ns(0, 0.1, 1, 1) })
		table.insert(arcs, A)
	end
	local function arcPoint(A, ang, tau)
		local k = 1 - smooth(ramp(tau, 3.3, 4.3)) -- flatten onto the ground at the end
		local r = A.r * (1.4 - 0.4 * k)
		local p = CFrame.Angles(A.tilt * k, 0, A.tilt * 0.5 * k) * Vector3.new(math.cos(ang) * r, 0, math.sin(ang) * r)
		p = landG + p + up * (0.6 + (A.h + 1.2 * math.sin(2 * tau + A.ph)) * k)
		return Vector3.new(p.X, math.max(p.Y, groundY + 0.5), p.Z), r
	end
	-- an attachment on the arc whose X axis runs along the direction of travel
	local function along(A, ang, tau, s)
		local p, r = arcPoint(A, ang, tau)
		local tangent = ((arcPoint(A, ang + s * 0.02, tau)) - (arcPoint(A, ang - s * 0.02, tau))).Unit
		local side = tangent:Cross(up)
		return CFrame.fromMatrix(p, tangent, side:Cross(tangent).Unit), r
	end
	every(function(t)
		local tr = window(t, T_CUT, T_CUT + 0.1, 4.0, 4.45)
		for _, A in arcs do
			if tr < 1 then
				local s = math.sign(A.w)
				local headA = A.a0 + A.w * t
				local headCF, r = along(A, headA, t, s)
				A.head.WorldCFrame = headCF
				A.tail.WorldCFrame = along(A, headA - s * A.span, t, s)
				-- cubic handles for a circular arc of this span
				local handle = 4 / 3 * math.tan(A.span / 4) * r
				for _, b in { A.ink, A.core } do
					b.CurveSize0, b.CurveSize1 = handle, handle
				end
			end
			A.core.Transparency = fade({ 0, 1, 0.35, 0.5, 0.85, 0.05, 1, 0 }, tr)
			A.ink.Transparency = fade({ 0, 1, 0.5, 0.5, 1, 0.2 }, tr)
			A.spark.Rate = if tr < 0.8 then 40 else 0
		end
	end)

	-- camera: wide shot, close on the dive, impact, crater, pull out
	local cc = new("ColorCorrectionEffect", { Name = "SkyDiveCC" }, cam)
	local oldType = cam.CameraType
	local function shotD(t)
		local th = math.rad(-12 + 30 * ramp(t, T_CUT, 3.2))
		local eye = landG + CFrame.Angles(0, th, 0) * (-f * 16) + up * 5.5
		return CFrame.lookAt(eye, landG + up * 2.5)
	end
	local function camCF(t)
		if t < 0.86 then
			local eye = homeG - f * 32 + up * 5
			return CFrame.lookAt(eye, eye + f + up * 0.06)
		elseif t < T_HIT then
			-- ride along beside the caster, looking a little ahead down the dive
			local c = casterCF(t).Position
			return CFrame.lookAt(c - f * 10 - right * 3 + up * 2, c + diveDir * 2)
		elseif t < T_CUT then
			return CFrame.lookAt(landG - f * 11 - right * 2 + up * 6, landG + up * 2.8)
		elseif t < 3.2 then
			return shotD(t)
		end
		local eye = landG - f * 27 + up * 5
		return shotD(3.2):Lerp(CFrame.lookAt(eye, landG + up * 2.5), smooth(ramp(t, 3.2, 4.2)))
	end
	local function shake(t)
		local a = if t < 0.4 then 0.7 * math.exp(-t * 7) else 0
		if t >= T_HIT then
			a += 3 * math.exp(-(t - T_HIT) * 2.2)
		end
		local n = t * 22
		return CFrame.Angles(math.rad(a * math.noise(n, 1.3)), math.rad(a * math.noise(n, 5.7)), math.rad(a * 0.6 * math.noise(n, 9.1)))
	end
	-- caster and camera first, so the backdrop can face the camera
	table.insert(updaters, 1, function(t)
		caster:PivotTo(casterCF(t))
		if opts.camera then
			cam.CameraType = Enum.CameraType.Scriptable
			cam.CFrame = camCF(t) * shake(t)
		end
		-- tint multiplies, so value contrast survives; skipped without the scripted camera so the screen isn't washed red
		local tint, con, sat = C.white, 0, 0
		if not opts.camera then
			-- keep the defaults
		elseif t >= 0.9 and t < T_HIT then
			local u = ramp(t, 0.9, 1.05)
			tint, con, sat = C.white:Lerp(Color3.new(1, 0.3, 0.25), u), 0.35 * u, 0.3 * u
		elseif t >= T_CUT and t < 2.6 then
			con = 0.25 * (1 - ramp(t, T_CUT, 2.6)) -- contrast only: the caster keeps its own colour
		end
		cc.TintColor, cc.Contrast, cc.Saturation = tint, con, sat
	end)

	if opts.sound ~= false then
		for _, s in SOUNDS do
			local snd = new("Sound", { Name = "SFX_" .. s.at, SoundId = "rbxassetid://" .. s.id, Volume = s.volume, PlaybackSpeed = s.speed or 1 }, root)
			table.insert(h.sounds, { snd = snd, base = s.volume })
			at(s.at, function()
				snd:Play()
				snd:SetAttribute("PlayedAt", h.time)
			end)
		end
		every(function(t)
			local k = 1 - ramp(t, 3.4, 4.6)
			for _, s in h.sounds do
				s.snd.Volume = s.base * k
			end
		end)
	end

	-- clock -------------------------------------------------------------------
	table.sort(events, function(a, b)
		return a.t < b.t
	end)
	local fired = 1
	local function tick(dt)
		h.time += dt * h.scale
		local t = h.time
		while fired <= #events and events[fired].t <= t do
			events[fired].fn()
			fired += 1
		end
		for _, u in updaters do
			u(t)
		end
		if t >= SkyDive.LENGTH then
			h:stop()
		end
	end

	function h:setTimeScale(s)
		self.scale = s
		for _, x in self.emitters do
			x.e.TimeScale = x.ts * s
		end
	end
	function h:stop()
		if self.finished then
			return
		end
		self.finished = true
		self.conn:Disconnect()
		root:Destroy()
		cc:Destroy()
		casterAtt:Destroy()
		boltAtt:Destroy()
		if ownBloom then
			bloom:Destroy()
		else
			bloom.Intensity, bloom.Size, bloom.Threshold = table.unpack(oldBloom)
		end
		caster:PivotTo(home)
		if opts.camera then
			cam.CameraType = oldType
		end
		if current == self then
			current = nil
		end
	end
	h.conn = RunService.Heartbeat:Connect(tick)
	tick(0)
	return h
end

return SkyDive
