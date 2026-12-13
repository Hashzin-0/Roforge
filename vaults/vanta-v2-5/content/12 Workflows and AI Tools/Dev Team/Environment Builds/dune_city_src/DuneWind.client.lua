local RunService = game:GetService("RunService")
local city = workspace:WaitForChild("DuneCity")
local fx = game:GetService("ReplicatedStorage"):WaitForChild("DuneFX")
local cam = workspace.CurrentCamera

local TEX = "rbxassetid://103147954492976"
local SAND = Color3.fromRGB(240, 218, 178)
local SAND_LIGHT = Color3.fromRGB(252, 238, 206)
local SAND_DARK = Color3.fromRGB(214, 178, 128)
local BASE_ANGLE = math.rad(-70)
local CLOTH_RANGE = 230
local SWAY_RANGE = 260
local SLOPE = {CL_canopy = true, CL_awning = true}

local wind = {dir = Vector3.new(1, 0, 0), strength = 0.35, gust = 0}
local gustStart, gustLen, nextGust = -100, 4, os.clock() + 6
workspace:GetAttributeChangedSignal("DuneGust"):Connect(function() nextGust = os.clock() end)

local function updateWind(t)
	local a = BASE_ANGLE + math.noise(t * 0.03, 1.3) * 0.7
	wind.dir = Vector3.new(math.sin(a), 0, math.cos(a))
	if t >= nextGust then
		gustStart, gustLen = t, 3.5 + math.random() * 1.5
		nextGust = t + 12 + math.random() * 13
	end
	local g = math.clamp((t - gustStart) / gustLen, 0, 1)
	wind.gust = g > 0 and g < 1 and math.sin(g * math.pi) ^ 2 or 0
	wind.strength = 0.32 + (math.noise(t * 0.2, 7.7) * 0.5 + 0.5) * 0.12 + wind.gust * 0.62
	workspace.GlobalWind = wind.dir * (6 + 34 * wind.strength)
end

local function restWorld(bone, mesh)
	local cf = bone.CFrame
	local p = bone.Parent
	while p ~= mesh do
		cf = p.CFrame * cf
		p = p.Parent
	end
	return mesh.CFrame * cf
end

local cloths = {}
local function addCloth(m)
	if m:GetAttribute("WindReg") then return end
	m:SetAttribute("WindReg", true)
	for _, a in m:GetDescendants() do if a:IsA("Animator") or a:IsA("AnimationController") then a:Destroy() end end
	local mesh = m:FindFirstChildWhichIsA("MeshPart", true)
	if mesh then
		local bones, rows, cols, tops = {}, 0, 0, {}
		for _, b in mesh:GetDescendants() do
			if b:IsA("Bone") then
				local i, j = b.Name:match("_W_(%d+)_(%d+)$")
				if i then
					i, j = tonumber(i), tonumber(j)
					rows, cols = math.max(rows, j), math.max(cols, i)
					local rw = restWorld(b, mesh)
					if j == 0 then tops[i] = rw.Position end
					table.insert(bones, {bone = b, i = i, j = j, rest = rw})
				end
			end
		end
		if #bones > 0 then
			local c = mesh.CFrame.Position
			local first = tops[0] or c
			local last = tops[cols] or c
			local width = (last - first).Magnitude > 0 and (last - first).Unit or mesh.CFrame.RightVector
			table.insert(cloths, {pos = c, bones = bones, rows = math.max(rows, 1), slope = SLOPE[m.Name], wall = m.Name == "CL_banner" or m.Name == "CL_valance", width = width, phase = math.random() * 10})
		end
	end
end

local swayers = {}
local function addSwayer(m)
	if m:GetAttribute("WindReg") then return end
	m:SetAttribute("WindReg", true)
	if m:IsA("Model") and (m.Name == "PR_tree" or m.Name == "PR_cypress" or m.Name == "PR_parasol") then
		table.insert(swayers, {model = m, base = m:GetPivot(), amp = m.Name == "PR_parasol" and 0.25 or (m.Name == "PR_cypress" and 1.2 or 1), phase = math.random() * 10})
	end
end

local function watch(name, add)
	local folder = city:WaitForChild(name, 30)
	if not folder then return end
	folder.ChildAdded:Connect(function(m) task.defer(add, m) end)
	for _, m in folder:GetChildren() do add(m) end
end
task.spawn(watch, "Cloth", addCloth)
task.spawn(watch, "Decor", addSwayer)
task.spawn(watch, "Props", addSwayer)

local flutterPhase = 0
local function updateCloth(t, dt)
	flutterPhase += dt * (5 + 3 * wind.strength)
	local w = wind.dir
	local camPos = cam.CFrame.Position
	for _, c in cloths do
		if (c.pos - camPos).Magnitude < CLOTH_RANGE then
			for _, b in c.bones do
				if b.j > 0 then
					local k = b.j / c.rows
					local axis, ang
					if c.slope then
						axis = c.width
						ang = math.sin(t * 6.5 - b.j * 1.4 + b.i * 0.6 + c.phase) * 0.045 * (0.35 + wind.strength) * k - wind.gust * 0.05 * k
					else
						local down = -Vector3.yAxis
						local ax = down:Cross(w)
						axis = ax.Magnitude > 1e-3 and ax.Unit or c.width
						local face = math.abs(c.width:Cross(down):Dot(w))
						local lean = (0.05 + 0.11 * wind.strength) * (0.35 + 0.65 * face)
						local flutter = math.sin(flutterPhase - b.j * 1.2 + b.i * 0.9 + c.phase) * (0.04 + 0.08 * wind.strength)
						if c.wall then lean, flutter = lean * 0.15, flutter * 0.5 end
						ang = lean + flutter * (0.5 + k)
					end
					b.bone.Transform = CFrame.fromAxisAngle(b.rest:VectorToObjectSpace(axis), ang)
				end
			end
		end
	end
end

local function updateSway(t)
	local camPos = cam.CFrame.Position
	local axis = Vector3.yAxis:Cross(wind.dir)
	if axis.Magnitude < 1e-3 then return end
	axis = axis.Unit
	for _, s in swayers do
		local p = s.base.Position
		if (p - camPos).Magnitude < SWAY_RANGE then
			local tilt = (wind.strength * 0.02 + math.sin(t * 1.7 + s.phase) * 0.01 * (0.5 + wind.strength) + math.sin(t * 4.3 + s.phase) * 0.004 * wind.gust) * s.amp
			s.model:PivotTo(CFrame.new(p) * CFrame.fromAxisAngle(axis, tilt) * (s.base - p))
		end
	end
end

local fxFolder = Instance.new("Folder")
fxFolder.Name = "DuneWindFX"
fxFolder.Parent = workspace

local box = Instance.new("Part")
box.Name = "SandVolume"
box.Anchored, box.CanCollide, box.CanQuery, box.CanTouch, box.CastShadow = true, false, false, false, false
box.Transparency = 1
box.Size = Vector3.new(170, 2, 170)
box.Parent = fxFolder

local function emitter(props)
	local e = Instance.new("ParticleEmitter")
	e.Texture = TEX
	e.Color = ColorSequence.new(SAND)
	e.LightInfluence = 1
	e.LightEmission = 0
	e.Rotation = NumberRange.new(0, 360)
	e.Shape = Enum.ParticleEmitterShape.Box
	e.ShapeStyle = Enum.ParticleEmitterShapeStyle.Volume
	for k, v in props do e[k] = v end
	e.Parent = box
	return e
end

local dust = emitter({
	Size = NumberSequence.new({NumberSequenceKeypoint.new(0, 3), NumberSequenceKeypoint.new(1, 10)}),
	Transparency = NumberSequence.new({NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.3, 0.74), NumberSequenceKeypoint.new(1, 1)}),
	Lifetime = NumberRange.new(4, 7),
	Speed = NumberRange.new(1, 3),
	EmissionDirection = Enum.NormalId.Front,
	SpreadAngle = Vector2.new(15, 15),
	RotSpeed = NumberRange.new(-20, 20),
	Drag = 0.3,
	Rate = 18,
})
local streaks = emitter({
	Size = NumberSequence.new({NumberSequenceKeypoint.new(0, 0.35), NumberSequenceKeypoint.new(1, 0.9)}),
	Transparency = NumberSequence.new({NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.2, 0.3), NumberSequenceKeypoint.new(1, 1)}),
	Squash = NumberSequence.new(2.5),
	Color = ColorSequence.new(SAND_LIGHT),
	LightEmission = 0.15,
	Orientation = Enum.ParticleOrientation.VelocityParallel,
	Lifetime = NumberRange.new(1.2, 2.2),
	Speed = NumberRange.new(30, 55),
	EmissionDirection = Enum.NormalId.Front,
	SpreadAngle = Vector2.new(6, 3),
	Rotation = NumberRange.new(0, 0),
	Rate = 0,
})
local puffs = emitter({
	Size = NumberSequence.new({NumberSequenceKeypoint.new(0, 5), NumberSequenceKeypoint.new(1, 16)}),
	Transparency = NumberSequence.new({NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.25, 0.5), NumberSequenceKeypoint.new(1, 1)}),
	Lifetime = NumberRange.new(2.5, 4),
	Speed = NumberRange.new(14, 26),
	EmissionDirection = Enum.NormalId.Front,
	SpreadAngle = Vector2.new(20, 8),
	RotSpeed = NumberRange.new(-30, 30),
	Drag = 0.6,
	Color = ColorSequence.new(SAND, SAND_DARK),
	Rate = 0,
})

local rayParams = RaycastParams.new()
rayParams.FilterType = Enum.RaycastFilterType.Exclude
rayParams.FilterDescendantsInstances = {fxFolder}

local function groundY(pos)
	local hit = workspace:Raycast(pos + Vector3.new(0, 60, 0), Vector3.new(0, -200, 0), rayParams)
	return hit and hit.Position.Y or 0
end

local function updateParticles()
	local p = cam.CFrame.Position
	local gy = groundY(Vector3.new(p.X, math.min(p.Y, 40), p.Z))
	local c = Vector3.new(p.X, gy + 1.2, p.Z) - wind.dir * 25
	box.CFrame = CFrame.lookAt(c, c + wind.dir)
	local acc = wind.dir * (10 * wind.strength) + Vector3.new(0, 0.25, 0)
	dust.Acceleration = acc
	puffs.Acceleration = acc * 0.5
	streaks.Acceleration = Vector3.new(0, -1, 0)
	dust.Rate = 14 + 30 * wind.strength
	streaks.Rate = 160 * wind.gust
	puffs.Rate = 26 * wind.gust
end

local debris, alive = {}, 0
local templates = {paper = fx:WaitForChild("DB_paper"), leaf = fx:WaitForChild("DB_leaf"), weed = fx:WaitForChild("DB_tumbleweed")}
local WEED_OFF = CFrame.new(0, -1.48, 0)
local nextDebris, weedsThisGust, lastGustStart = 0, 0, -1

local function spawnDebris(kind)
	local p = cam.CFrame.Position
	local w = wind.dir
	local side = Vector3.new(-w.Z, 0, w.X)
	local pos = p - w * (35 + math.random() * 35) + side * (math.random() * 100 - 50)
	local gy = groundY(pos)
	local m = templates[kind]:Clone()
	m.Parent = fxFolder
	local d = {model = m, kind = kind, born = os.clock(), life = kind == "weed" and 9 or 6, phase = math.random() * 10}
	if kind == "weed" then
		d.pos = Vector3.new(pos.X, gy + 1.5, pos.Z)
		d.speed = 13 + math.random() * 7
		d.rot = CFrame.Angles(math.random() * 6, math.random() * 6, 0)
	else
		d.pos = Vector3.new(pos.X, gy + 1 + math.random() * 9, pos.Z)
		d.speed = 16 + math.random() * 14
		d.spin = Vector3.new(math.random() * 6 - 3, math.random() * 6 - 3, math.random() * 6 - 3)
		d.rot = CFrame.Angles(math.random() * 6, math.random() * 6, math.random() * 6)
	end
	debris[m] = d
	alive += 1
end

local function updateDebris(t, dt)
	if wind.gust > 0.25 and t >= nextDebris and alive < 40 then
		spawnDebris(math.random() < 0.55 and "leaf" or "paper")
		nextDebris = t + 0.12
	end
	if gustStart ~= lastGustStart then
		lastGustStart, weedsThisGust = gustStart, 0
	end
	if wind.gust > 0.5 and weedsThisGust < 2 and math.random() < dt * 0.8 then
		spawnDebris("weed")
		weedsThisGust += 1
	end
	local w = wind.dir
	for m, d in debris do
		local age = t - d.born
		if age > d.life then
			m:Destroy()
			debris[m] = nil
			alive -= 1
		else
			local v = d.speed * (0.45 + wind.strength)
			if d.kind == "weed" then
				d.pos += w * v * dt
				local gy = groundY(d.pos)
				local bounce = math.abs(math.sin(age * 3.2 + d.phase)) * 1.6
				d.pos = Vector3.new(d.pos.X, gy + 1.5 + bounce, d.pos.Z)
				local axis = Vector3.yAxis:Cross(w)
				d.rot = CFrame.fromAxisAngle(axis.Unit, v * dt / 1.5) * d.rot
				m:PivotTo(CFrame.new(d.pos) * d.rot * WEED_OFF)
			else
				local lift = math.sin(age * 2.4 + d.phase) * 2.2 + (wind.gust - 0.3) * 1.5
				d.pos += (w * v + Vector3.new(0, lift, 0)) * dt
				local gy = groundY(d.pos)
				if d.pos.Y < gy + 0.3 then d.pos = Vector3.new(d.pos.X, gy + 0.3, d.pos.Z) end
				d.rot = CFrame.Angles(d.spin.X * dt, d.spin.Y * dt, d.spin.Z * dt) * d.rot
				m:PivotTo(CFrame.new(d.pos) * d.rot)
			end
		end
	end
end

RunService.RenderStepped:Connect(function(dt)
	local t = os.clock()
	updateWind(t)
	updateCloth(t, dt)
	updateSway(t)
	updateParticles()
	updateDebris(t, dt)
end)
