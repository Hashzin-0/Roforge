-- body + wing + tail idle: one seamless 6.4 s loop (2 breaths), same motion as the Blender action "SegundaIdle".
-- Model attributes: IdleSpeed, IdleAmount, BodyIdle (false = leave the body to your own animations). The body part fades out while moving.
local RunService = game:GetService("RunService")
local model = script.Parent
if not model:IsDescendantOf(workspace) then return end
local J, B = {}, {}
local BODY = { RootJoint = "torso", Neck = "head", ["Left Shoulder"] = "armL", ["Right Shoulder"] = "armR", ["Left Hip"] = "legL", ["Right Hip"] = "legR" }
local function add(d)
	if not d:IsA("Motor6D") then return end
	if d.Name:sub(1, 2) == "J_" then J[d.Name] = { m = d, c0 = d:GetAttribute("RestC0") or d.C0 }
	elseif BODY[d.Name] then
		if not d:GetAttribute("RestC0") then d:SetAttribute("RestC0", d.C0) end
		B[BODY[d.Name]] = { m = d, c0 = d:GetAttribute("RestC0") }
	end
end
for _, d in model:GetDescendants() do add(d) end
model.DescendantAdded:Connect(add)
local hum = model:FindFirstChildOfClass("Humanoid")
local N, rad, sin, cos, exp, TAU = 10, math.rad, math.sin, math.cos, math.exp, math.pi * 2
local X = function(a) return CFrame.Angles(rad(-a), 0, 0) end          -- rig axes -> Studio: x -> -X, y (front-back) -> Z, z (up) -> Y
local Y = function(a) return CFrame.Angles(0, 0, rad(a)) end
local Z = function(a) return CFrame.Angles(0, rad(a), 0) end
local function breath(t) local a = 2 * TAU * t; return sin(a - 0.45 * sin(a)) end
local function ruffle(t) local x = ((t - 0.61 + 0.5) % 1 - 0.5) / 0.05; return exp(-x * x) * cos(x * 2.6) end
local function about(j, p, R) j.m.C0 = CFrame.new(p) * R * CFrame.new(-p) * j.c0 end
local t0, fade = os.clock() - math.random() * 6.4, 1
local con
con = RunService.PreSimulation:Connect(function(dt)
	if not model.Parent then con:Disconnect() return end
	local k = model:GetAttribute("IdleAmount") or 1
	local t = (os.clock() - t0) / 6.4 * (model:GetAttribute("IdleSpeed") or 1); local w = TAU * t
	local still = not hum or hum.MoveDirection.Magnitude < 0.05
	fade += ((still and 1 or 0) - fade) * math.min(dt * 8, 1)
	local bd = (model:GetAttribute("BodyIdle") == false) and 0 or k * fade
	local sway = 0.9 * sin(w)
	local T = Y(sway * 0.5 * bd) * X(1.1 * breath(t) * bd); local Ti = T:Inverse()
	if B.torso then about(B.torso, Vector3.new(0, -1, 0), T) end              -- leans at the waist...
	if B.legL then about(B.legL, Vector3.new(-0.5, -1, 0), Ti) end             -- ...and the legs undo it: feet stay planted
	if B.legR then about(B.legR, Vector3.new(0.5, -1, 0), Ti) end
	if B.head then about(B.head, Vector3.new(0, 1, 0), Z(2.2 * sin(w - 0.8) * bd) * X(-1.6 * breath(t - 0.05) * bd) * Y(-sway * 0.4 * bd)) end
	for n, a in { armL = { 1, 0.03 }, armR = { -1, 0.05 } } do
		if B[n] then about(B[n], Vector3.new(-a[1], 1, 0), Y(-a[1] * (1.6 + 1.3 * breath(t - a[2])) * bd) * X((1.6 * sin(w - 0.5 - a[2] * 9) + 0.7 * breath(t - 0.1)) * bd)) end
	end
	for n, a in { L = { 1, 0 }, R = { -1, 0.022 } } do
		local s, u = a[1], t - a[2]; local q = TAU * u
		local j = J["J_Wing" .. n]
		if j then j.m.C0 = j.c0 * Z(s * (3.2 + 1.6 * breath(u - 0.07) + 1.2 * sin(q) + 0.8 * ruffle(u)) * k) * Y(-s * (1 + 1.9 * breath(u - 0.04) + 0.8 * sin(q - 1.1)) * k) end
		j = J["J_WingMid" .. n]
		if j then j.m.C0 = j.c0 * CFrame.fromAxisAngle(j.m:GetAttribute("Axis"), rad((2 + 2.6 * breath(u - 0.11) + sin(q - 1.4) + 3 * ruffle(u - 0.012)) * k)) end
		j = J["J_WingTip" .. n]
		if j then j.m.C0 = j.c0 * CFrame.fromAxisAngle(j.m:GetAttribute("Axis"), rad((2.5 + 4.2 * breath(u - 0.16) + 1.6 * sin(q - 1.9) + 5 * ruffle(u - 0.026)) * k)) end
	end
	for i = 1, N do
		local j, f = J[("J_Tail%02d"):format(i)], i / N
		if j then j.m.C0 = j.c0 * Z(((1.2 + 4.2 * f) * sin(2 * w - 3.2 * f) + (0.6 + 1.6 * f) * sin(w - 1.5 * f)) * k) * X((0.5 + 1.9 * f) * sin(3 * w - 2 * f - 0.5) * k) end
	end
end)
