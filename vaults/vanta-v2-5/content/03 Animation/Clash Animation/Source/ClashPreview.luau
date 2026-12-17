local Debris = game:GetService("Debris")
local RunService = game:GetService("RunService")
local KSP = game:GetService("KeyframeSequenceProvider")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local IDS = { Clash_A = "rbxassetid://87603186453857", Clash_B = "rbxassetid://92703529721886" }
local rigs = workspace:WaitForChild("ClashRigs")
local vfx = ReplicatedStorage:WaitForChild("ClashVFX"):WaitForChild("!!")
local ui = ReplicatedStorage:WaitForChild("ClashUIEvent")

local function load(rig, clipName)
	local anim = Instance.new("Animation")
	local localClip = RunService:IsStudio() and game.ServerStorage:FindFirstChild("ClashAnim") and game.ServerStorage.ClashAnim:FindFirstChild(clipName)
	anim.AnimationId = localClip and KSP:RegisterKeyframeSequence(localClip) or IDS[clipName]
	local hum = rig:WaitForChild("Humanoid")
	local animator = hum:FindFirstChildOfClass("Animator") or Instance.new("Animator")
	animator.Parent = hum
	local track = animator:LoadAnimation(anim)
	track.Priority = Enum.AnimationPriority.Action4
	track.Looped = false
	return track
end

local function burst(template, cf)
	local c = template:Clone()
	c.Anchored, c.CanCollide, c.CanQuery, c.CanTouch, c.Transparency = true, false, false, false, 1
	c.CFrame = cf
	c.Parent = workspace
	for _, e in ipairs(c:GetDescendants()) do
		if e:IsA("ParticleEmitter") then
			e.Enabled = false
			local count = e:GetAttribute("EmitCount") or 0
			local dur = e:GetAttribute("EmitDuration") or 0
			task.delay(e:GetAttribute("EmitDelay") or 0, function()
				if count > 0 then e:Emit(count) end
				if dur > 0 then
					e.Enabled = true
					task.delay(dur, function() e.Enabled = false end)
				end
			end)
		end
	end
	Debris:AddItem(c, 5)
end

local A, B = rigs.RigA, rigs.RigB
local trackA, trackB = load(A, "Clash_A"), load(B, "Clash_B")

local function contact()
	return CFrame.new((A.Blade.Position + B.Blade.Position) / 2)
end

local function middle()
	return (A.HumanoidRootPart.Position + B.HumanoidRootPart.Position) / 2
end

trackA:GetMarkerReachedSignal("Clash"):Connect(function()
	burst(vfx.CLASH, contact())
	ui:FireAllClients("Clash", contact().Position + Vector3.new(0, 1.5, 0))
end)
trackA:GetMarkerReachedSignal("Pulse"):Connect(function()
	burst(vfx.CLASH, contact())
end)
trackA:GetMarkerReachedSignal("Win"):Connect(function()
	burst(vfx.CLASH, contact())
	local mid = middle()
	burst(vfx.endemit, CFrame.new(mid.X, 0.5, mid.Z))
	ui:FireAllClients("Winner", A.Head.Position + Vector3.new(0, 3, 0))
	task.delay(0.3, function()
		ui:FireAllClients("Loser", B.Head.Position + Vector3.new(0, 3, 0))
	end)
end)

task.wait(3)
while true do
	local side = middle() + A.HumanoidRootPart.CFrame.RightVector * 5 + Vector3.new(0, 4.5, 0)
	for _, state in ipairs({ "Count_3", "Count_2", "Count_1" }) do
		ui:FireAllClients(state, side)
		task.wait(0.6)
	end
	ui:FireAllClients("Go", middle() + Vector3.new(0, 5.5, 0))
	task.wait(0.35)
	trackA:Play(0.15); trackB:Play(0.15)
	task.wait(trackB.Length + 2.5)
end
