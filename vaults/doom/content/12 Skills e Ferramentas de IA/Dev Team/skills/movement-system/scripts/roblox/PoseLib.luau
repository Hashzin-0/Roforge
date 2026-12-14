-- PoseLib: anatomical pose tables -> joint transforms -> KeyframeSequences, for R15 and R6.
--
-- A pose is a table of joint angles in degrees, in character space:
--   pitch + swings a hanging limb forward and leans the spine back,
--   yaw   + turns left,
--   roll  + raises the right side (right limb out, left limb in, spine leans left).
-- Joints: root, waist, neck, lShoulder/rShoulder, lWrist/rWrist, lHip/rHip = {pitch, yaw, roll};
-- lElbow/rElbow, lKnee/rKnee = bend in degrees; lAnkle/rAnkle = toe-up pitch or {pitch, yaw, roll}.
-- rootPos = {x, y, z} studs from the rig's root pivot (R15: hips, R6: torso centre); rootPos6 overrides it on R6.
-- Flags: lock = put the lowest sole on the floor, lift = studs above that (flight frames),
-- flat = false stops unspecified ankles from auto-levelling the feet.
local PoseLib = {}

local rad = math.rad

local function rot(t)
	if t == nil then
		return CFrame.identity
	end
	return CFrame.fromEulerAnglesYXZ(rad(t[1] or 0), rad(t[2] or 0), rad(t[3] or 0))
end

local function bend(deg, sign)
	return CFrame.Angles(rad((deg or 0) * sign), 0, 0)
end

local function ankleRot(v)
	if typeof(v) == "number" then
		return CFrame.Angles(rad(v), 0, 0)
	end
	return rot(v)
end

-- Default rig geometry in studs, measured from Players:CreateHumanoidModelFromDescription.
local GEO = {
	R15 = { pivot = Vector3.new(0, -1, 0), hipX = 0.5, hipY = 0, thigh = 0.92, shin = 1.01, sole = 0.262, toe = 0.5, heel = 0.45 },
	R6 = { pivot = Vector3.zero, hipX = 0.5, hipY = -1, thigh = 2, shin = 0, sole = 0, toe = 0.5, heel = 0.5 },
}

-- R6 Motor6D C0 rotations. Transforms are conjugated through them so R6 poses stay in character space.
local Q_SPINE = CFrame.new(0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 1, 0)
local Q_RIGHT = CFrame.new(0, 0, 0, 0, 0, 1, 0, 1, 0, -1, 0, 0)
local Q_LEFT = CFrame.new(0, 0, 0, 0, 0, -1, 0, 1, 0, 1, 0, 0)

local function conj(q, m)
	return q:Inverse() * m * q
end
PoseLib.Conjugate = conj

local function legRotations(spec, rig, rootR, waistR)
	local legs = {}
	for _, s in ipairs({ "l", "r" }) do
		local hip, knee = spec[s .. "Hip"] or {}, spec[s .. "Knee"] or 0
		if rig == "R6" then
			-- One-piece leg: aim it along the average of thigh and shin, in torso space.
			legs[s] = { waistR:Inverse() * rot({ (hip[1] or 0) - knee / 2, hip[2], hip[3] }), CFrame.identity, CFrame.identity }
		else
			local hipR, kneeR = rot(hip), bend(knee, -1)
			local ankle = spec[s .. "Ankle"]
			local ankleR
			if ankle == nil and spec.flat ~= false then
				local chain = rootR * hipR * kneeR
				local look = chain.LookVector * Vector3.new(1, 0, 1)
				local level = if look.Magnitude > 1e-3 then CFrame.lookAt(Vector3.zero, look) else CFrame.identity
				ankleR = chain:Inverse() * level
			else
				ankleR = ankleRot(ankle or 0)
			end
			legs[s] = { hipR, kneeR, ankleR }
		end
	end
	return legs
end

local function lowestSole(torsoCF, legs, g)
	local low = math.huge
	for s, leg in pairs(legs) do
		local cf = torsoCF
			* CFrame.new(if s == "l" then -g.hipX else g.hipX, g.hipY, 0)
			* leg[1] * CFrame.new(0, -g.thigh, 0)
			* leg[2] * CFrame.new(0, -g.shin, 0)
			* leg[3]
		low = math.min(low, (cf * Vector3.new(0, -g.sole, -g.toe)).Y, (cf * Vector3.new(0, -g.sole, g.heel)).Y)
	end
	return low
end

local function torsoFrame(rig, pos, rootR, waistR)
	if rig == "R6" then
		return CFrame.new(pos) * rootR * waistR
	end
	return CFrame.new(GEO.R15.pivot + pos) * rootR
end

local restSole = {}
local function rest(rig)
	if not restSole[rig] then
		local legs = legRotations({}, rig, CFrame.identity, CFrame.identity)
		restSole[rig] = lowestSole(torsoFrame(rig, Vector3.zero, CFrame.identity, CFrame.identity), legs, GEO[rig])
	end
	return restSole[rig]
end

local R15_HIP, R6_LEG = 2.19, 2 -- rest hip height above the floor

-- R6 legs can't bend, so a locked R6 pose copies the R15 hip height and splays each straight leg
-- just far enough for its foot to reach the floor, toward where the R15 foot is (thigh direction when ambiguous).
local function r6GroundedLegs(spec, legs, rootR, waistR, pos)
	local r15Legs = legRotations(spec, "R15", rootR, waistR)
	local p = spec.rootPos or {}
	local p15 = Vector3.new(p[1] or 0, p[2] or 0, p[3] or 0)
	local dy = p15.Y + rest("R15") - lowestSole(torsoFrame("R15", p15, rootR, waistR), r15Legs, GEO.R15)
	local hip = math.clamp(R6_LEG * (R15_HIP + dy) / R15_HIP, 1, R6_LEG) -- at most a 60 degree splay: lower reads as crawling
	local need = math.deg(math.acos(hip / R6_LEG))
	if need < 20 then
		return pos -- gaits and shallow bends: the normal lock reads better than splaying
	end
	local rootP = (spec.root or {})[1] or 0
	for _, s in ipairs({ "l", "r" }) do
		local h, knee = spec[s .. "Hip"] or {}, spec[s .. "Knee"] or 0
		local world = rootP + (h[1] or 0) - knee / 2
		if math.abs(world) < need then
			local toward = if math.abs(world) > 5 then world else rootP + (h[1] or 0)
			world = need * (if toward >= 0 then 1 else -1)
		end
		legs[s] = { waistR:Inverse() * rot({ world - rootP, h[2], h[3] }), CFrame.identity, CFrame.identity }
	end
	return Vector3.new(pos.X, hip - R6_LEG, pos.Z)
end

-- Returns { [poseName] = CFrame } joint transforms for one pose on one rig ("R15" or "R6").
function PoseLib.Solve(spec, rig)
	local rootR, waistR = rot(spec.root), rot(spec.waist)
	local p = (rig == "R6" and spec.rootPos6) or spec.rootPos or {}
	local pos = Vector3.new(p[1] or 0, p[2] or 0, p[3] or 0)
	local legs = legRotations(spec, rig, rootR, waistR)
	if spec.lock and rig == "R6" then
		pos = r6GroundedLegs(spec, legs, rootR, waistR, pos)
	end
	if spec.lock then
		local low = lowestSole(torsoFrame(rig, pos, rootR, waistR), legs, GEO[rig])
		pos += Vector3.new(0, rest(rig) - low + (spec.lift or 0), 0)
	end

	local out = {}
	if rig == "R15" then
		out.LowerTorso = CFrame.new(pos) * rootR
		out.UpperTorso = waistR
		out.Head = rot(spec.neck)
		out.LeftUpperArm, out.LeftLowerArm, out.LeftHand = rot(spec.lShoulder), bend(spec.lElbow, 1), rot(spec.lWrist)
		out.RightUpperArm, out.RightLowerArm, out.RightHand = rot(spec.rShoulder), bend(spec.rElbow, 1), rot(spec.rWrist)
		out.LeftUpperLeg, out.LeftLowerLeg, out.LeftFoot = legs.l[1], legs.l[2], legs.l[3]
		out.RightUpperLeg, out.RightLowerLeg, out.RightFoot = legs.r[1], legs.r[2], legs.r[3]
	else
		local function arm(sh, el)
			local t = sh or {}
			return rot({ (t[1] or 0) + (el or 0) / 2, t[2], t[3] })
		end
		out.Torso = conj(Q_SPINE, CFrame.new(pos) * rootR * waistR)
		out.Head = conj(Q_SPINE, rot(spec.neck))
		out["Left Arm"] = conj(Q_LEFT, arm(spec.lShoulder, spec.lElbow))
		out["Right Arm"] = conj(Q_RIGHT, arm(spec.rShoulder, spec.rElbow))
		out["Left Leg"] = conj(Q_LEFT, legs.l[1])
		out["Right Leg"] = conj(Q_RIGHT, legs.r[1])
	end
	return out
end

local SWAP = {
	lShoulder = "rShoulder", rShoulder = "lShoulder", lElbow = "rElbow", rElbow = "lElbow",
	lWrist = "rWrist", rWrist = "lWrist", lHip = "rHip", rHip = "lHip",
	lKnee = "rKnee", rKnee = "lKnee", lAnkle = "rAnkle", rAnkle = "lAnkle",
}

-- Left/right mirror of a pose (second half of a cycle, WallRunL from WallRunR, ...).
function PoseLib.Mirror(spec)
	local m = {}
	for k, v in pairs(spec) do
		local key = SWAP[k] or k
		if k == "rootPos" or k == "rootPos6" then
			m[key] = { -(v[1] or 0), v[2] or 0, v[3] or 0 }
		elseif typeof(v) == "table" then
			m[key] = { v[1] or 0, -(v[2] or 0), -(v[3] or 0) }
		else
			m[key] = v
		end
	end
	return m
end

function PoseLib.With(base, changes)
	local t = table.clone(base)
	for k, v in pairs(changes) do
		t[k] = v
	end
	return t
end

local TREE = {
	R15 = { HumanoidRootPart = { LowerTorso = {
		UpperTorso = {
			Head = {},
			LeftUpperArm = { LeftLowerArm = { LeftHand = {} } },
			RightUpperArm = { RightLowerArm = { RightHand = {} } },
		},
		LeftUpperLeg = { LeftLowerLeg = { LeftFoot = {} } },
		RightUpperLeg = { RightLowerLeg = { RightFoot = {} } },
	} } },
	R6 = { HumanoidRootPart = { Torso = { Head = {}, ["Left Arm"] = {}, ["Right Arm"] = {}, ["Left Leg"] = {}, ["Right Leg"] = {} } } },
}

local function addPoses(parent, tree, cfs, style)
	for name, kids in pairs(tree) do
		local pose = Instance.new("Pose")
		pose.Name = name
		pose.CFrame = cfs[name] or CFrame.identity
		pose.Weight = if cfs[name] then 1 else 0
		pose.EasingStyle = style
		pose.EasingDirection = Enum.PoseEasingDirection.InOut
		addPoses(pose, kids, cfs, style)
		pose.Parent = parent
	end
end

-- def = { name, loop, priority, keys = {{ t, pose, ease? }}, markers = {{ time, name, value? }} }
function PoseLib.Build(def, rig)
	local ks = Instance.new("KeyframeSequence")
	ks.Name = def.name
	ks.Loop = def.loop == true
	ks.Priority = def.priority
	for _, key in ipairs(def.keys) do
		local kf = Instance.new("Keyframe")
		kf.Time = key.t
		addPoses(kf, TREE[rig], PoseLib.Solve(key.pose, rig), Enum.PoseEasingStyle[key.ease or "Cubic"])
		kf.Parent = ks
	end
	for _, mark in ipairs(def.markers or {}) do
		local kf
		for _, k in ipairs(ks:GetChildren()) do
			if math.abs(k.Time - mark[1]) < 1e-4 then
				kf = k
				break
			end
		end
		if not kf then
			kf = Instance.new("Keyframe")
			kf.Time = mark[1]
			kf.Parent = ks
		end
		local marker = Instance.new("KeyframeMarker")
		marker.Name = mark[2]
		marker.Value = mark[3] or ""
		kf:AddMarker(marker)
	end
	return ks
end

function PoseLib.SelfTest()
	for _, rig in ipairs({ "R15", "R6" }) do
		for name, cf in pairs(PoseLib.Solve({}, rig)) do
			assert(cf:FuzzyEq(CFrame.identity, 1e-4), rig .. " rest pose must be identity: " .. name)
		end
		local crouch = { lock = true, lHip = { 60 }, rHip = { 60 }, lKnee = 100, rKnee = 100 }
		local t = PoseLib.Solve(crouch, rig)
		local drop = if rig == "R15" then t.LowerTorso.Position.Y else (Q_SPINE * t.Torso * Q_SPINE:Inverse()).Position.Y
		assert(drop < -0.2, rig .. " ground lock must lower a crouch, got " .. drop)
	end
	local pose = { root = { 1, 2, 3 }, lHip = { 10, 20, 30 }, rootPos = { 1, 0, 0 }, lKnee = 5 }
	local back = PoseLib.Mirror(PoseLib.Mirror(pose))
	assert(back.lHip[3] == 30 and back.rootPos[1] == 1 and back.lKnee == 5, "mirror twice must round-trip")
	return true
end

return PoseLib
