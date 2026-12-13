local M = {}
local rad = math.rad

local BASE = { fwd = 0, drop = 0, lean = 0, yaw = 0, roll = 0, legFwd = "R", splay = 6,
	ra = { raise = 0, out = 0, yaw = 0 }, la = { raise = 0, out = 0, yaw = 0 }, neck = { x = 0, y = 0 },
	wr = { x = 0, y = 0, z = 0 } }

local function with(p, o)
	local n = table.clone(p)
	for k, v in pairs(o) do
		if type(v) == "table" and type(p[k]) == "table" then
			local t = table.clone(p[k]); for kk, vv in pairs(v) do t[kk] = vv end; n[k] = t
		else n[k] = v end
	end
	return n
end
M.with = with

local function rc(cf) return cf - cf.Position end
local C0 = {
	Torso = rc(CFrame.new(0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 1, 0)),
	Head = rc(CFrame.new(0, 1, 0, -1, 0, 0, 0, 0, 1, 0, 1, 0)),
	["Right Arm"] = rc(CFrame.new(1, 0.5, 0, 0, 0, 1, 0, 1, 0, -1, 0, 0)),
	["Left Arm"] = rc(CFrame.new(-1, 0.5, 0, 0, 0, -1, 0, 1, 0, 1, 0, 0)),
	["Right Leg"] = rc(CFrame.new(1, -1, 0, 0, 0, 1, 0, 1, 0, -1, 0, 0)),
	["Left Leg"] = rc(CFrame.new(-1, -1, 0, 0, 0, -1, 0, 1, 0, 1, 0, 0)),
}
local function xf(part, cf) return C0[part]:Inverse() * cf * C0[part] end
local function eul(x, y, z) return CFrame.fromEulerAnglesYXZ(rad(x), rad(y), rad(z)) end

function M.legAngle(drop, lean)
	local c = (3 - drop - math.cos(rad(lean))) / 2
	return math.deg(math.acos(math.clamp(c, -1, 1)))
end

local function arm(a, side)
	local s = side == "R" and 1 or -1
	return eul(a.raise, s * a.yaw, s * a.out)
end

function M.solve(p)
	local a = M.legAngle(p.drop, p.lean)
	local fr = p.fr or (p.legFwd == "R" and 1 or -1)
	return {
		Torso = xf("Torso", CFrame.new(0, -p.drop, -p.fwd) * eul(-p.lean, p.yaw, p.roll)),
		Head = xf("Head", eul(p.neck.x, p.neck.y, 0)),
		["Right Arm"] = xf("Right Arm", arm(p.ra, "R")),
		["Left Arm"] = xf("Left Arm", arm(p.la, "L")),
		["Right Leg"] = xf("Right Leg", eul(fr * a + p.lean, 0, p.splay)),
		["Left Leg"] = xf("Left Leg", eul(-fr * a + p.lean, 0, -p.splay)),
		Hilt = eul(p.wr.x, p.wr.y, p.wr.z),
	}
end

local P = {}
P.A_READY = with(BASE, { drop = 0.4, lean = 8, legFwd = "L", ra = { raise = 60, yaw = 20 }, la = { raise = 30, out = 10, yaw = 30 }, neck = { x = 5 } })
P.A_RAISE = with(BASE, { drop = 0.5, lean = 4, yaw = -8, legFwd = "L", ra = { raise = 60, out = 10, yaw = 5 }, la = { raise = 50, yaw = 40 }, neck = { x = 8, y = 8 } })
P.A_GUARD = with(BASE, { fwd = 0.3, drop = 0.7, yaw = -15, legFwd = "L", splay = 10, ra = { raise = 80, out = 15, yaw = 5 }, la = { raise = 70, yaw = 45 }, neck = { x = 10, y = 15 } })
P.A_HIT = with(P.A_GUARD, { fwd = 0.15, drop = 0.85, lean = -5, yaw = -22, ra = { raise = 78 } })
P.A_SINK = with(P.A_GUARD, { drop = 0.9, yaw = -20, ra = { raise = 76 } })
P.A_HEAVE = with(P.A_GUARD, { fwd = 0.5, drop = 0.5, lean = 5, yaw = -5, ra = { raise = 85 } })
P.A_SWEEP = with(BASE, { fwd = 1.0, drop = 0.9, lean = 25, yaw = 45, legFwd = "L", splay = 12, ra = { raise = 95, out = -10, yaw = 80 }, wr = { x = -90 }, la = { raise = -20, out = 35 }, neck = { x = 20, y = -40 } })
P.A_FOLLOW = with(P.A_SWEEP, { drop = 1.0, lean = 28, yaw = 55, ra = { raise = 70, yaw = 90 } })
P.A_SETTLE = with(P.A_READY, { fwd = 0.6 })
P.B_READY = with(BASE, { fwd = -1.8, drop = 0.4, lean = 8, legFwd = "L", ra = { raise = 50, yaw = 15 }, la = { raise = 30, out = 10 }, neck = { x = 5 } })
P.B_STEP = with(BASE, { fwd = -1.0, drop = 0.4, yaw = -35, legFwd = "R", ra = { raise = 150, out = 40, yaw = -40 }, wr = { x = -140 }, la = { raise = 40, yaw = 30 }, neck = { x = 8, y = 30 } })
P.B_TOP = with(P.B_STEP, { fwd = 0.2, drop = 0.5, yaw = -45, ra = { raise = 160, out = 50, yaw = -70 }, wr = { x = -150 }, neck = { x = 8, y = 40 } })
P.B_CHOP = with(BASE, { fwd = 1.2, drop = 0.6, lean = 15, yaw = 20, legFwd = "R", splay = 10, ra = { raise = 165, yaw = 40 }, wr = { x = -150 }, la = { raise = 40, out = 20 }, neck = { x = 10, y = -15 } })
P.B_PRESS = with(P.B_CHOP, { fwd = 1.0, lean = 20, ra = { yaw = 50 } })
P.B_EASE = with(P.B_CHOP, { fwd = 0.8, lean = 12 })
P.B_STRAIN = with(P.B_CHOP, { fwd = 0.4, lean = 10, drop = 0.5 })
P.B_THROWN = with(BASE, { drop = 0.4, lean = -25, yaw = -25, legFwd = "L", ra = { raise = 150, out = 50 }, wr = { x = 30 }, la = { raise = 100, out = 60 }, neck = { x = 30 } })
P.B_KNOCK = with(P.B_THROWN, { fwd = -3, drop = 0.6, lean = -15 })
P.SKID = with(BASE, { fwd = -6, drop = 1.0, lean = 25, legFwd = "L", splay = 14, ra = { raise = -20, out = 40 }, la = { raise = 40, out = 40 }, neck = { x = 30 } })
P.GET_UP = with(BASE, { fwd = -6, drop = 0.4, lean = 12, legFwd = "L", ra = { raise = 30, out = 15, yaw = 20 }, la = { raise = 20, out = 15 }, neck = { x = 10 } })
P.B_SETTLE = with(BASE, { fwd = -6, drop = 0.3, lean = 8, legFwd = "L", ra = { raise = 70, yaw = 25 }, la = { raise = 25, out = 10, yaw = 30 }, neck = { x = 5 } })
M.Poses = P

local PULSES = { 0.75, 0.92, 1.12, 1.29, 1.45 }

function M.timelines()
	local A = {
		{ 0, P.A_READY, "io" },
		{ 0.25, P.A_RAISE, "out" },
		{ 0.45, P.A_GUARD, "const" },
		{ 0.5, P.A_HIT, "out", "Clash" },
		{ 0.62, P.A_GUARD, "io" },
		{ 1.58, P.A_HEAVE, "in", "Clash" },
		{ 1.67, P.A_SWEEP, "out", "Win" },
		{ 1.85, P.A_FOLLOW, "io" },
		{ 2.2, P.A_SETTLE, "io" },
		{ 2.5, P.A_SETTLE, "const" },
	}
	local B = {
		{ 0, P.B_READY, "io" },
		{ 0.17, P.B_STEP, "in" },
		{ 0.42, P.B_TOP, "in" },
		{ 0.5, P.B_CHOP, "out" },
		{ 0.62, P.B_EASE, "io" },
		{ 1.58, P.B_STRAIN, "in" },
		{ 1.67, P.B_THROWN, "out" },
		{ 1.8, P.B_KNOCK, "out" },
		{ 1.97, P.SKID, "io" },
		{ 2.3, P.GET_UP, "io" },
		{ 2.55, P.B_SETTLE, "io" },
		{ 2.7, P.B_SETTLE, "const" },
	}
	for _, t in ipairs(PULSES) do
		table.insert(A, { t, P.A_SINK, "out", "Pulse" })
		table.insert(A, { t + 0.08, P.A_GUARD, "io" })
		table.insert(B, { t, P.B_PRESS, "out" })
		table.insert(B, { t + 0.08, P.B_EASE, "io" })
	end
	for _, tl in ipairs({ A, B }) do table.sort(tl, function(x, y) return x[1] < y[1] end) end
	return A, B
end

local EASE = {
	lin = { Enum.PoseEasingStyle.Linear, Enum.PoseEasingDirection.In },
	const = { Enum.PoseEasingStyle.Constant, Enum.PoseEasingDirection.In },
	["in"] = { Enum.PoseEasingStyle.Cubic, Enum.PoseEasingDirection.In },
	out = { Enum.PoseEasingStyle.Cubic, Enum.PoseEasingDirection.Out },
	io = { Enum.PoseEasingStyle.Cubic, Enum.PoseEasingDirection.InOut },
}

local FIELDS = { "fwd", "drop", "lean", "yaw", "roll", "splay", "fr",
	"ra.raise", "ra.out", "ra.yaw", "la.raise", "la.out", "la.yaw", "neck.x", "neck.y", "wr.x", "wr.y", "wr.z" }
local LAGGED = { ["la.raise"] = true, ["la.out"] = true, ["la.yaw"] = true, ["neck.x"] = true, ["neck.y"] = true }
local FPS, LAG = 30, 1 / 30

local function get(p, f)
	if f == "fr" then return p.legFwd == "R" and 1 or -1 end
	local a, b = f:match("^(%w+)%.(%w+)$")
	if a then return p[a][b] end
	return p[f]
end

local function flatten(p) local v = {}; for i, f in ipairs(FIELDS) do v[i] = get(p, f) end; return v end

local function unflatten(v)
	local p = with(BASE, {})
	p.ra, p.la, p.neck, p.wr = table.clone(BASE.ra), table.clone(BASE.la), table.clone(BASE.neck), table.clone(BASE.wr)
	for i, f in ipairs(FIELDS) do
		local a, b = f:match("^(%w+)%.(%w+)$")
		if a then p[a][b] = v[i] else p[f] = v[i] end
	end
	return p
end

local function sample(tl, vecs, t)
	local n = #tl
	if t <= tl[1][1] then return vecs[1] end
	if t >= tl[n][1] then return vecs[n] end
	local i = 1
	while tl[i + 1][1] <= t do i += 1 end
	if tl[i][3] == "const" then return vecs[i] end
	local t0, t1 = tl[i][1], tl[i + 1][1]
	local dt = t1 - t0
	local u = (t - t0) / dt
	local h00, h10 = 2 * u ^ 3 - 3 * u ^ 2 + 1, u ^ 3 - 2 * u ^ 2 + u
	local h01, h11 = -2 * u ^ 3 + 3 * u ^ 2, u ^ 3 - u ^ 2
	local out = {}
	for c = 1, #FIELDS do
		local p0, p1 = vecs[i][c], vecs[i + 1][c]
		local m0, m1
		if i > 1 and tl[i - 1][3] ~= "const" and not tl[i][4] then
			m0 = (p1 - vecs[i - 1][c]) / (t1 - tl[i - 1][1]) * dt
		else
			m0 = tl[i][4] and 0.3 * (p1 - p0) or 0
		end
		if tl[i + 1][4] then
			m1 = 1.5 * (p1 - p0)
		elseif i + 1 < n and tl[i + 1][3] ~= "const" then
			m1 = (vecs[i + 2][c] - p0) / (tl[i + 2][1] - t0) * dt
		else
			m1 = 0
		end
		out[c] = h00 * p0 + h10 * m0 + h01 * p1 + h11 * m1
	end
	return out
end

function M.toKS(name, tl)
	local vecs = {}
	for i, k in ipairs(tl) do vecs[i] = flatten(k[2]) end
	local times, markers = {}, {}
	local last = tl[#tl][1]
	for f = 0, math.floor(last * FPS + 0.5) do times[math.round(f / FPS * 600) / 600] = true end
	for _, k in ipairs(tl) do
		local kt = math.round(k[1] * 600) / 600
		times[kt] = true
		if k[4] then markers[kt] = k[4] end
	end
	local sorted = {}
	for t in pairs(times) do table.insert(sorted, t) end
	table.sort(sorted)
	local smoothed = {}
	for _, t in ipairs(sorted) do
		local v = sample(tl, vecs, t)
		local lv = sample(tl, vecs, math.max(0, t - LAG))
		for c, f in ipairs(FIELDS) do if LAGGED[f] then v[c] = lv[c] end end
		table.insert(smoothed, { t, unflatten(v), "lin", markers[t] })
	end
	return M.toKSRaw(name, smoothed)
end

function M.toKSRaw(name, tl)
	local ks = Instance.new("KeyframeSequence")
	ks.Name = name; ks.Loop = false; ks.Priority = Enum.AnimationPriority.Action4
	for _, k in ipairs(tl) do
		local t, pose, ease, marker = k[1], k[2], k[3], k[4]
		local kf = Instance.new("Keyframe"); kf.Time = t
		local tr = M.solve(pose)
		local e = EASE[ease]
		local function mk(name, cf, parent)
			local p = Instance.new("Pose"); p.Name = name; p.CFrame = cf
			p.EasingStyle, p.EasingDirection = e[1], e[2]
			p.Parent = parent
			return p
		end
		local root = Instance.new("Pose"); root.Name = "HumanoidRootPart"; root.Weight = 0
		local torso = mk("Torso", tr.Torso, root)
		for _, part in ipairs({ "Head", "Left Arm", "Right Leg", "Left Leg" }) do mk(part, tr[part], torso) end
		mk("Hilt", tr.Hilt, mk("Right Arm", tr["Right Arm"], torso))
		root.Parent = kf
		if marker then
			local m = Instance.new("KeyframeMarker"); m.Name = marker; m.Value = marker; m.Parent = kf
		end
		kf.Parent = ks
	end
	return ks
end

function M.selfTest()
	for name, p in pairs(P) do
		if p.drop >= 0 and p.drop < 2 then
			local a = M.legAngle(p.drop, p.lean)
			local foot = 3 - p.drop - math.cos(rad(p.lean)) - 2 * math.cos(rad(a))
			assert(math.abs(foot) < 0.05, name .. " foot off ground by " .. foot)
		end
	end
	local A, B = M.timelines()
	for _, tl in ipairs({ A, B }) do
		for i = 2, #tl do assert(tl[i][1] > tl[i - 1][1], "duplicate key time " .. tl[i][1]) end
	end
	return true
end

return M
