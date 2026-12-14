-- capture stepper: plays the effect to a time and freezes it there
local S = {}
-- view "cine" uses the effect's own camera; "player" holds a camera behind the player's spawn
function S.start(t, view)
	local SkyDive = require(game.ReplicatedStorage.VFX.SkyDive)
	local lab = workspace.SkyDiveLab
	local h = SkyDive.play(lab.Caster, lab.Land, { camera = view ~= "player", sound = false })
	if view == "player" then
		local cam = workspace.CurrentCamera
		cam.CameraType = Enum.CameraType.Scriptable
		cam.CFrame = CFrame.lookAt(Vector3.new(84, 8, 90), lab.Land.Position + Vector3.new(0, 7, 0))
	end
	h:setTimeScale(0)
	task.wait(1.5)
	return S.to(t)
end
function S.to(t)
	local h = require(game.ReplicatedStorage.VFX.SkyDive).current()
	if not h then return "no effect" end
	h:setTimeScale(1)
	while h.time < t - 0.5 do task.wait() end
	h:setTimeScale(0.1)
	while h.time < t do task.wait() end
	h:setTimeScale(0)
	return h.time
end
return S
