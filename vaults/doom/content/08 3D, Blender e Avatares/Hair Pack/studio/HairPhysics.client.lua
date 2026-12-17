local CollectionService = game:GetService("CollectionService")
local RunService = game:GetService("RunService")

local TAG = "DynamicHair"
local MAX_DIST = 140
local HALF_RATE_DIST = 60
local DRAG = 1.0
local INERTIA = 0.11
local GRAVITY = 14
local TURN = 1.0
local IDLE = 2.4
local GAIN = 0.055
local GAIT_SIDE = 7
local GAIT_BOUNCE = 6
local FLARE = 0.07
local WAVE = 0.45
local MAX_BONE_ANGLE = math.rad(38)
local K_BASE = 95
local DAMP_RATIO = 0.32

local hairs = {}
local camera = workspace.CurrentCamera

local function stripAnimators(inst)
	for _, d in inst:GetDescendants() do
		if d:IsA("Animator") or d:IsA("AnimationController") then
			d:Destroy()
		end
	end
end

local function firstBoneChild(b)
	for _, c in b:GetChildren() do
		if c:IsA("Bone") then
			return c
		end
	end
	return nil
end

local function build(part)
	local model = part.Parent
	if model then
		stripAnimators(model)
	end
	local root
	for _, d in part:GetDescendants() do
		if d:IsA("Bone") and d.Name:sub(-5) == "_Root" then
			root = d
			break
		end
	end
	if not root then
		return nil
	end
	local pcf = part.CFrame
	local chains = {}
	local idx = 0
	for _, start in root:GetChildren() do
		if start:IsA("Bone") then
			local list = {}
			local b = start
			while b do
				b.Transform = CFrame.identity
				table.insert(list, b)
				b = firstBoneChild(b)
			end
			if #list >= 1 then
				idx += 1
				local stiff = start:GetAttribute("Stiff") or 1
				local swing = start:GetAttribute("Swing") or 1
				local n = #list
				local bones = {}
				for i = 1, n do
					local bone = list[i]
					local rel = pcf:ToObjectSpace(bone.WorldCFrame)
					local tipW
					if list[i + 1] then
						tipW = list[i + 1].WorldPosition
					elseif list[i - 1] then
						tipW = bone.WorldPosition + (bone.WorldPosition - list[i - 1].WorldPosition)
					else
						tipW = bone.WorldPosition + (bone.WorldPosition - root.WorldPosition).Unit * 0.4
					end
					local d = pcf:VectorToObjectSpace(tipW - bone.WorldPosition)
					if d.Magnitude < 1e-4 then
						d = Vector3.new(0, -0.1, 0)
					end
					local f = (n == 1) and 1 or (i - 1) / (n - 1)
					local k = K_BASE * stiff * stiff * (1 - 0.35 * f)
					table.insert(bones, {
						bone = bone,
						rot = rel.Rotation,
						dir = d.Unit,
						pos = rel.Position,
						gain = GAIN * swing / stiff / n * (0.75 + 0.6 * f),
						k = k,
						c = 2 * DAMP_RATIO * math.sqrt(k),
						th = Vector3.zero,
						w = Vector3.zero,
					})
				end
				table.insert(chains, { bones = bones, phase = idx * 1.7 + math.random() * 3 })
			end
		end
	end
	return {
		part = part,
		chains = chains,
		lastCF = part.CFrame,
		vel = Vector3.zero,
		acc = Vector3.zero,
		omega = Vector3.zero,
		frame = 0,
		kick = Vector3.zero,
	}
end

local function onAdded(part)
	if not part:IsA("BasePart") then
		return
	end
	task.defer(function()
		if part.Parent and not hairs[part] then
			local ok, h = pcall(build, part)
			if not ok then
				warn("HairPhysics build failed:", h)
			end
			if ok and h then
				hairs[part] = h
			end
		end
	end)
end

local function onRemoved(part)
	hairs[part] = nil
end

CollectionService:GetInstanceAddedSignal(TAG):Connect(onAdded)
CollectionService:GetInstanceRemovedSignal(TAG):Connect(onRemoved)
for _, p in CollectionService:GetTagged(TAG) do
	onAdded(p)
end

local function finite(v)
	return v.X == v.X and v.Y == v.Y and v.Z == v.Z and math.abs(v.X) < 1e6 and math.abs(v.Y) < 1e6 and math.abs(v.Z) < 1e6
end

local function angularVelocity(a, b, dt)
	local axis, ang = (a.Rotation:Inverse() * b.Rotation):ToAxisAngle()
	if ang ~= ang or math.abs(ang) < 1e-6 or not finite(axis) then
		return Vector3.zero
	end
	if ang > math.pi then
		ang -= 2 * math.pi
	end
	return axis * (ang / dt)
end

local clock = 0

local function kinematics(h, dt)
	local part = h.part
	local cf = part.CFrame
	local rawVel = (cf.Position - h.lastCF.Position) / dt
	if rawVel.Magnitude > 200 then
		rawVel = h.vel
	end
	local newVel = h.vel:Lerp(rawVel, math.min(1, dt * 18))
	local rawAcc = (newVel - h.vel) / dt
	h.acc = h.acc:Lerp(rawAcc, math.min(1, dt * 12))
	h.vel = newVel
	local om = angularVelocity(h.lastCF, cf, dt)
	if om.Magnitude > 40 then
		om = h.omega
	end
	h.omega = h.omega:Lerp(om, math.min(1, dt * 15))
	h.lastCF = cf

	local vL = cf:VectorToObjectSpace(h.vel)
	local aL = cf:VectorToObjectSpace(h.acc)
	local gL = cf:VectorToObjectSpace(Vector3.new(0, -1, 0))
	local impulse = part:GetAttribute("HairKick")
	if impulse then
		h.kick += cf:VectorToObjectSpace(impulse)
		part:SetAttribute("HairKick", nil)
	end
	h.kick *= math.exp(-dt * 6)
	local flat = Vector3.new(vL.X, 0, vL.Z).Magnitude
	local gait = Vector3.zero
	if flat > 1.5 then
		h.gaitPhase = (h.gaitPhase or 0) + dt * 2 * math.pi * (1.1 + flat * 0.045)
		local amt = math.min(flat / 16, 1.4)
		gait = Vector3.new(math.sin(h.gaitPhase) * GAIT_SIDE, (math.abs(math.sin(h.gaitPhase)) - 0.55) * GAIT_BOUNCE, 0) * amt
	end
	h.spin = h.omega.Y
	return -vL * DRAG - aL * INERTIA + (gL - Vector3.new(0, -1, 0)) * GRAVITY + h.kick + gait
end

local function springs(h, base, dt)
	for _, ch in h.chains do
		local ph = ch.phase
		local wind = Vector3.new(math.sin(clock * 1.3 + ph), 0.25 * math.sin(clock * 2.1 + ph * 0.7), math.sin(clock * 0.9 + ph * 1.3)) * IDLE
		local prev = nil
		for _, b in ch.bones do
			local turn = -h.omega:Cross(b.pos) * TURN
			local radial = Vector3.new(b.pos.X, 0, b.pos.Z)
			local flare = radial.Magnitude > 1e-3 and radial.Unit * ((h.spin or 0) ^ 2 * radial.Magnitude * FLARE * 10) or Vector3.zero
			local F = base + wind + turn + flare
			local target = b.dir:Cross(F) * b.gain
			if prev then
				target -= prev.th * WAVE
			end
			local m = target.Magnitude
			if m > MAX_BONE_ANGLE then
				target = target * (MAX_BONE_ANGLE / m)
			end
			if not finite(target) then
				target = Vector3.zero
			end
			b.w += ((target - b.th) * b.k - b.w * b.c) * dt
			b.th += b.w * dt
			if not finite(b.th) or not finite(b.w) then
				b.th, b.w = Vector3.zero, Vector3.zero
			end
			local a = b.th.Magnitude
			if a > MAX_BONE_ANGLE * 1.3 then
				b.th = b.th * (MAX_BONE_ANGLE * 1.3 / a)
				a = MAX_BONE_ANGLE * 1.3
			end
			if a > 1e-5 then
				local r = CFrame.fromAxisAngle(b.th / a, a)
				b.bone.Transform = b.rot:Inverse() * r * b.rot
			else
				b.bone.Transform = CFrame.identity
			end
			prev = b
		end
	end
end

RunService.PreSimulation:Connect(function(dt)
	dt = math.clamp(dt, 1 / 240, 1 / 20)
	clock += dt
	local camPos = camera.CFrame.Position
	for part, h in hairs do
		if not part.Parent then
			hairs[part] = nil
			continue
		end
		local pos = part.Position
		local dist = (pos - camPos).Magnitude
		if dist > MAX_DIST then
			h.lastCF = part.CFrame
			continue
		end
		local _, onScreen = camera:WorldToViewportPoint(pos)
		if not onScreen and dist > 12 then
			h.lastCF = part.CFrame
			continue
		end
		h.frame += 1
		if dist > HALF_RATE_DIST and h.frame % 2 == 1 then
			h.pending = (h.pending or 0) + dt
			continue
		end
		local sdt = dt + (h.pending or 0)
		h.pending = 0
		local base = kinematics(h, sdt)
		local steps = math.ceil(sdt / (1 / 60))
		local sub = sdt / steps
		for _ = 1, steps do
			springs(h, base, sub)
		end
	end
end)
