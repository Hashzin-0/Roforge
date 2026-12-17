local RS = game:GetService("RunService")
local shots = require(game.ReplicatedStorage.DuneCineShots)
local cam = workspace.CurrentCamera
local function ease(x) return x * x * (3 - 2 * x) end
local start = os.clock() + 2
local idx, shotStart = 1, nil
RS:BindToRenderStep("DuneCine", Enum.RenderPriority.Last.Value + 1, function()
	cam.CameraType = Enum.CameraType.Scriptable
	local now = os.clock()
	local s = shots[math.min(idx, #shots)]
	if now < start then
		cam.CFrame = CFrame.lookAt(s.p0, s.l0)
		cam.FieldOfView = s.fov0
		return
	end
	if idx > #shots then
		cam.CFrame = CFrame.lookAt(s.p1, s.l1)
		return
	end
	if not shotStart then
		shotStart = now
		if s.gust then workspace:SetAttribute("DuneGust", now) end
	end
	local k = math.clamp((now - shotStart) / s.dur, 0, 1)
	local e = ease(k)
	cam.CFrame = CFrame.lookAt(s.p0:Lerp(s.p1, e), s.l0:Lerp(s.l1, e))
	cam.FieldOfView = s.fov0 + (s.fov1 - s.fov0) * e
	if k >= 1 then
		idx += 1
		shotStart = nil
	end
end)
