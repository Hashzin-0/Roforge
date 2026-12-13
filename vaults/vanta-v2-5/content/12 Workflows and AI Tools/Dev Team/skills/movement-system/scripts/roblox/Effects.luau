-- Effects: client-side movement VFX/SFX. Play() runs an effect locally and asks the server to relay it to everyone else.
-- Every relayed effect takes a position, CFrame or the caller's character as its first argument (the server checks it).
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")
local Debris = game:GetService("Debris")
local Workspace = game:GetService("Workspace")

local Root = script.Parent
local Remote = Root:WaitForChild("FX")

local SMOKE = "rbxasset://textures/particles/smoke_main.dds"
local SPARKLE = "rbxasset://textures/particles/sparkles_main.dds"
local SOUNDS = {
	Jump = "rbxasset://sounds/action_jump.mp3",
	Land = "rbxasset://sounds/action_jump_land.mp3",
	Step = "rbxasset://sounds/action_footsteps_plastic.mp3",
	Swoosh = "rbxasset://sounds/action_get_up.mp3", -- swoosh.wav is not shipped any more
	Wind = "rbxasset://sounds/action_falling.mp3",
}
local WHITE = Color3.new(1, 1, 1)

local Effects = {}

local folder
local function fxFolder()
	if not folder or not folder.Parent then
		folder = Instance.new("Folder")
		folder.Name = "MovementFX"
		folder.Parent = Workspace
	end
	return folder
end
Effects.Folder = fxFolder

local function anchorPart(cf)
	local p = Instance.new("Part")
	p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch = true, false, false, false
	p.Transparency = 1
	p.Size = Vector3.one * 0.2
	p.CFrame = cf
	p.Parent = fxFolder()
	return p
end

local function fade(inst, props, time, style)
	TweenService:Create(inst, TweenInfo.new(time, style or Enum.EasingStyle.Quad, Enum.EasingDirection.Out), props):Play()
end

-- Puff of dust spraying around `normal` (up = ring along the floor).
function Effects.Dust(pos, normal, amount, size, color)
	local holder = anchorPart(CFrame.lookAt(pos, pos + normal))
	local e = Instance.new("ParticleEmitter")
	e.Texture = SMOKE
	e.EmissionDirection = Enum.NormalId.Front
	e.SpreadAngle = Vector2.new(80, 80)
	e.Speed = NumberRange.new(4 * size, 10 * size)
	e.Drag = 5
	e.Lifetime = NumberRange.new(0.35, 0.7)
	e.Rotation = NumberRange.new(0, 360)
	e.RotSpeed = NumberRange.new(-90, 90)
	e.Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0.6 * size), NumberSequenceKeypoint.new(1, 2 * size) })
	e.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0.45), NumberSequenceKeypoint.new(1, 1) })
	e.Color = ColorSequence.new(color or Color3.fromRGB(215, 210, 200))
	e.Acceleration = Vector3.new(0, 3, 0)
	e.Enabled = false
	e.Parent = holder
	e:Emit(amount)
	Debris:AddItem(holder, 1.5)
end

-- Expanding shockwave disc; its face points along cf.LookVector.
function Effects.Ring(cf, size0, size1, time, color)
	local p = Instance.new("Part")
	p.Shape = Enum.PartType.Cylinder
	p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CastShadow = true, false, false, false, false
	p.Material = Enum.Material.ForceField
	p.Color = color or WHITE
	p.Size = Vector3.new(0.15, size0, size0)
	p.CFrame = cf * CFrame.Angles(0, math.pi / 2, 0)
	p.Parent = fxFolder()
	fade(p, { Size = Vector3.new(0.05, size1, size1), Transparency = 1 }, time)
	Debris:AddItem(p, time + 0.05)
end

-- Sparkle pop with a quick light flash.
function Effects.Burst(pos, color)
	local holder = anchorPart(CFrame.new(pos))
	local e = Instance.new("ParticleEmitter")
	e.Texture = SPARKLE
	e.Speed = NumberRange.new(8, 18)
	e.SpreadAngle = Vector2.new(180, 180)
	e.Drag = 6
	e.Lifetime = NumberRange.new(0.25, 0.45)
	e.LightEmission = 1
	e.Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0.5), NumberSequenceKeypoint.new(1, 0) })
	e.Color = ColorSequence.new(color or WHITE)
	e.Enabled = false
	e.Parent = holder
	e:Emit(24)
	local light = Instance.new("PointLight")
	light.Color = color or WHITE
	light.Range = 14
	light.Brightness = 3
	light.Parent = holder
	fade(light, { Brightness = 0 }, 0.3)
	Debris:AddItem(holder, 0.8)
end

-- Chunks of floor kicked up by a slide or a hard landing.
function Effects.Debris(pos, normal, count, color)
	local f = fxFolder()
	for _ = 1, math.min(count, 16) do
		local p = Instance.new("Part")
		local s = 0.2 + math.random() * 0.35
		p.Size = Vector3.new(s, s * 0.8, s)
		p.Color = color or Color3.fromRGB(120, 115, 110)
		p.Material = Enum.Material.Slate
		p.CanQuery, p.CanTouch, p.CastShadow = false, false, false
		p.CFrame = CFrame.new(pos + normal * 0.3) * CFrame.Angles(math.random() * 6, math.random() * 6, math.random() * 6)
		local out = Vector3.new(math.random() - 0.5, 0, math.random() - 0.5).Unit
		p.AssemblyLinearVelocity = out * (8 + math.random() * 10) + normal * (12 + math.random() * 14)
		p.AssemblyAngularVelocity = Vector3.new(math.random() * 20, math.random() * 20, math.random() * 20)
		p.Parent = f
		task.delay(0.8, fade, p, { Transparency = 1 }, 0.5)
		Debris:AddItem(p, 1.4)
	end
end

-- Ghost copy of the character's current pose that fades out.
function Effects.Afterimage(character, color)
	local f = fxFolder()
	for _, part in ipairs(character:GetDescendants()) do
		if part:IsA("BasePart") and part.Name ~= "HumanoidRootPart" and part.Transparency < 1 then
			local ok, ghost = pcall(part.Clone, part)
			if ok and ghost then
				ghost:ClearAllChildren()
				ghost.Anchored, ghost.CanCollide, ghost.CanQuery, ghost.CanTouch, ghost.CastShadow = true, false, false, false, false
				ghost.Material = Enum.Material.Neon
				ghost.Color = color or Color3.fromRGB(170, 200, 255)
				ghost.Transparency = 0.55
				if ghost:IsA("MeshPart") then
					ghost.TextureID = ""
				end
				ghost.CFrame = part.CFrame
				ghost.Parent = f
				fade(ghost, { Transparency = 1 }, 0.35)
				Debris:AddItem(ghost, 0.4)
			end
		end
	end
end

local LIMBS = {
	R15 = { "LeftFoot", "RightFoot", "LeftHand", "RightHand" },
	R6 = { "Left Leg", "Right Leg", "Left Arm", "Right Arm" },
}

-- Streaks behind hands and feet.
function Effects.Trails(character, on)
	local set = character:FindFirstChild("MovementTrails")
	if not set then
		if not on then
			return
		end
		set = Instance.new("Folder")
		set.Name = "MovementTrails"
		local hum = character:FindFirstChildOfClass("Humanoid")
		local names = LIMBS[if hum and hum.RigType == Enum.HumanoidRigType.R6 then "R6" else "R15"]
		for _, n in ipairs(names) do
			local limb = character:FindFirstChild(n)
			if limb then
				local half = limb.Size.Y / 2
				local a0 = Instance.new("Attachment")
				a0.Position = Vector3.new(0, -half + 0.05, 0.15)
				a0.Parent = limb
				local a1 = Instance.new("Attachment")
				a1.Position = Vector3.new(0, -half + 0.05, -0.15)
				a1.Parent = limb
				local t = Instance.new("Trail")
				t.Attachment0, t.Attachment1 = a0, a1
				t.Lifetime = 0.18
				t.MinLength = 0.05
				t.FaceCamera = true
				t.LightEmission = 0.6
				t.Color = ColorSequence.new(WHITE)
				t.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0.35), NumberSequenceKeypoint.new(1, 1) })
				t.WidthScale = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(1, 0) })
				t.Enabled = false
				t.Parent = set
			end
		end
		set.Parent = character
	end
	for _, t in ipairs(set:GetChildren()) do
		t.Enabled = on
	end
end

-- One-shot sound at the character. Returns the Sound (looped ones must be stopped by the caller).
function Effects.Sound(character, name, volume, pitch, looped)
	local root = character:FindFirstChild("HumanoidRootPart")
	if not root or not SOUNDS[name] then
		return nil
	end
	local s = Instance.new("Sound")
	s.SoundId = SOUNDS[name]
	s.Volume = volume or 0.5
	s.PlaybackSpeed = pitch or 1
	s.Looped = looped == true
	s.RollOffMaxDistance = 80
	s.Parent = root
	s:Play()
	if not s.Looped then
		Debris:AddItem(s, 3)
	end
	return s
end

-- Screen-space speed lines; call every frame with 0..1.
local lines
function Effects.SpeedLines(alpha, dt)
	if not lines then
		if alpha <= 0 then
			return
		end
		local gui = Instance.new("ScreenGui")
		gui.Name = "SpeedLines"
		gui.IgnoreGuiInset = true
		gui.ResetOnSpawn = false
		gui.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")
		lines = { gui = gui, items = {} }
		for i = 1, 26 do
			local f = Instance.new("Frame")
			f.AnchorPoint = Vector2.new(0.5, 0.5)
			f.BackgroundColor3 = WHITE
			f.BorderSizePixel = 0
			f.BackgroundTransparency = 1
			f.Parent = gui
			lines.items[i] = { frame = f, angle = math.random() * math.pi * 2, t = math.random(), speed = 1.5 + math.random() * 1.5 }
		end
	end
	lines.gui.Enabled = alpha > 0.01
	if alpha <= 0.01 then
		return
	end
	for _, l in ipairs(lines.items) do
		l.t += dt * l.speed
		if l.t > 1 then
			l.t, l.angle = 0, math.random() * math.pi * 2
		end
		local r = 0.32 + l.t * 0.45
		local dir = Vector2.new(math.cos(l.angle), math.sin(l.angle))
		l.frame.Position = UDim2.fromScale(0.5 + dir.X * r * 0.75, 0.5 + dir.Y * r)
		l.frame.Size = UDim2.new(0, 3, 0.05 + 0.12 * alpha, 0)
		l.frame.Rotation = math.deg(l.angle) + 90
		l.frame.BackgroundTransparency = 1 - alpha * 0.55 * math.sin(math.pi * l.t)
	end
end

-- Stamina bar under the crosshair, hidden while full.
local bar
function Effects.Stamina(fraction)
	if not bar then
		local gui = Instance.new("ScreenGui")
		gui.Name = "MovementStamina"
		gui.ResetOnSpawn = false
		gui.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")
		local back = Instance.new("Frame")
		back.AnchorPoint = Vector2.new(0.5, 1)
		back.Position = UDim2.new(0.5, 0, 1, -110)
		back.Size = UDim2.fromOffset(220, 6)
		back.BackgroundColor3 = Color3.fromRGB(20, 20, 25)
		back.BackgroundTransparency = 0.4
		back.BorderSizePixel = 0
		back.Parent = gui
		Instance.new("UICorner", back).CornerRadius = UDim.new(1, 0)
		local fill = Instance.new("Frame")
		fill.BackgroundColor3 = Color3.fromRGB(120, 220, 255)
		fill.BorderSizePixel = 0
		fill.Parent = back
		Instance.new("UICorner", fill).CornerRadius = UDim.new(1, 0)
		bar = { gui = gui, fill = fill }
	end
	bar.gui.Enabled = fraction < 0.999
	bar.fill.Size = UDim2.fromScale(math.clamp(fraction, 0, 1), 1)
	bar.fill.BackgroundColor3 = if fraction < 0.25 then Color3.fromRGB(255, 110, 90) else Color3.fromRGB(120, 220, 255)
end

local RELAYED = { Dust = true, Ring = true, Burst = true, Debris = true, Afterimage = true, Trails = true, Sound = true }

function Effects.Play(name, ...)
	Effects[name](...)
	if RELAYED[name] then
		Remote:FireServer(name, ...)
	end
end

-- Plays effects other players' clients sent through the server.
function Effects.Listen()
	Remote.OnClientEvent:Connect(function(name, ...)
		if RELAYED[name] then
			pcall(Effects[name], ...)
		end
	end)
end

return Effects
