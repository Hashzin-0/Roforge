-- Controller: client-side movement state machine for the local character.
-- States: Normal (idle/walk/run/crouch/air), Dash, Slide, WallRun, Climb, Ledge, Mantle, Vault, Glide, Launch.
-- The client owns its character's physics, so movement runs here; Effects relays the visuals to other players.
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local ContextActionService = game:GetService("ContextActionService")
local KeyframeSequenceProvider = game:GetService("KeyframeSequenceProvider")
local Workspace = game:GetService("Workspace")

local Root = script.Parent
local Config = require(Root.Config)
local PoseLib = require(Root.PoseLib)
local AnimationLibrary = require(Root.AnimationLibrary)
local Effects = require(Root.Effects)

local UP = Vector3.yAxis
local AIR = Enum.Material.Air
local LOOPS = { "Idle", "Walk", "Run", "CrouchIdle", "CrouchWalk", "Fall", "Slide", "Glide",
	"WallRunL", "WallRunR", "WallClimb", "LedgeHang", "ShimmyL", "ShimmyR" }
local SYNC = { Walk = "Run", Run = "Walk", WallRunL = "WallRunR", WallRunR = "WallRunL" }
local ACTIONS = { MoveSprint = "Sprint", MoveDash = "Dash", MoveSlide = "Slide", MoveGlide = "Glide" }

local function flat(v)
	return Vector3.new(v.X, 0, v.Z)
end

local function unitOr(v, fallback)
	return if v.Magnitude > 1e-3 then v.Unit else fallback
end

local function approach(current, target, rate, dt)
	return current + (target - current) * (1 - math.exp(-rate * dt))
end

local registered = { R15 = {}, R6 = {} } -- registered temp ids survive respawns
local warned = false

local function animationId(rig, name)
	local id = Config.AnimationIds[name]
	if id and id ~= "" then
		return id
	end
	if not registered[rig][name] then
		if not RunService:IsStudio() and not warned then
			warned = true
			warn("[Movement] AnimationIds are empty: publish the animations from Eclipse and paste their IDs into Config.")
		end
		local saved = Root:FindFirstChild("Animations")
		saved = saved and saved:FindFirstChild(rig)
		local ks = (saved and saved:FindFirstChild(name)) or AnimationLibrary.BuildOne(name, rig)
		registered[rig][name] = KeyframeSequenceProvider:RegisterKeyframeSequence(ks)
	end
	return registered[rig][name]
end

local Controller = {}
Controller.__index = Controller

function Controller.new(character)
	local self = setmetatable({}, Controller)
	self.character = character
	self.humanoid = character:WaitForChild("Humanoid")
	self.root = character:WaitForChild("HumanoidRootPart")
	self.animator = self.humanoid:WaitForChild("Animator")
	self.rig = if self.humanoid.RigType == Enum.HumanoidRigType.R15 then "R15" else "R6"
	self.connections = {}

	self.state, self.stateTime = "Normal", 0
	character:SetAttribute("MovementState", "Normal")
	self.stamina, self.staminaUsedAt = Config.Stamina, 0
	self.baseSpeed, self.momentum = Config.WalkSpeed, 0
	self.fallVy, self.jumpedAt, self.lastJumpPress, self.lastMoveAt, self.lastW = 0, 0, -1, 0, -1
	self.dashReadyAt, self.wallRunReadyAt, self.climbReadyAt, self.ledgeReadyAt, self.landLockUntil = 0, 0, 0, 0, 0
	self.leanRoll, self.leanPitch, self.headYaw, self.headPitch = 0, 0, 0, 0
	self.camRoll, self.cameraRollTarget, self.fovKick, self.shake = 0, 0, 0, 0
	self.cameraOffsetTarget = Vector3.zero

	local hum = self.humanoid
	hum.UseJumpPower = false
	hum.JumpHeight = Config.JumpHeight
	hum.WalkSpeed = Config.WalkSpeed

	self.params = RaycastParams.new()
	self.params.FilterType = Enum.RaycastFilterType.Exclude
	self.params.FilterDescendantsInstances = { character, Effects.Folder() }
	self.params.IgnoreWater = true

	self:setupPhysics()
	self:loadTracks()
	self:findJoints()
	self:bindInput()

	table.insert(self.connections, hum.StateChanged:Connect(function(_, new)
		self:onHumanoidState(new)
	end))
	table.insert(self.connections, hum.Died:Connect(function()
		self:Destroy()
	end))
	table.insert(self.connections, RunService.PreSimulation:Connect(function(dt)
		self:step(dt)
		self:procedural(dt)
	end))
	self.renderName = "MovementCamera" .. tostring(self)
	RunService:BindToRenderStep(self.renderName, Enum.RenderPriority.Camera.Value + 1, function(dt)
		self:camera(dt)
	end)
	return self
end

function Controller:setupPhysics()
	local att = self.root:FindFirstChild("RootAttachment") or Instance.new("Attachment", self.root)
	local lv = Instance.new("LinearVelocity")
	lv.Name = "MovementVelocity"
	lv.Attachment0 = att
	lv.RelativeTo = Enum.ActuatorRelativeTo.World
	lv.MaxForce = 1e7
	lv.PrimaryTangentAxis, lv.SecondaryTangentAxis = Vector3.xAxis, Vector3.zAxis
	lv.Enabled = false
	lv.Parent = self.root
	local ao = Instance.new("AlignOrientation")
	ao.Name = "MovementOrientation"
	ao.Mode = Enum.OrientationAlignmentMode.OneAttachment
	ao.Attachment0 = att
	ao.MaxTorque = 1e7
	ao.Responsiveness = 60
	ao.Enabled = false
	ao.Parent = self.root
	self.lv, self.ao = lv, ao
end

function Controller:loadTracks()
	self.tracks = {}
	for name, def in pairs(AnimationLibrary.Defs) do
		local anim = Instance.new("Animation")
		anim.AnimationId = animationId(self.rig, name)
		self.tracks[name] = self.animator:LoadAnimation(anim)
		self:enforce(name)
	end
	for _, name in ipairs({ "Walk", "Run", "CrouchWalk", "WallRunL", "WallRunR" }) do
		table.insert(self.connections, self.tracks[name]:GetMarkerReachedSignal("Footstep"):Connect(function()
			self:onFootstep(name)
		end))
	end
	table.insert(self.connections, self.tracks.WallClimb:GetMarkerReachedSignal("Grab"):Connect(function()
		Effects.Play("Dust", self.root.Position + UP * 2 - (self.wall and self.wall.normal or Vector3.zero) * 0.6, UP, 3, 0.5)
	end))
end

-- Joints the procedural layer adds lean and head-look to. Works with Motor6D and AnimationConstraint rigs.
function Controller:findJoints()
	local names = if self.rig == "R15" then { root = "Root", waist = "Waist", neck = "Neck" } else { root = "RootJoint", neck = "Neck" }
	self.joints = {}
	for key, jointName in pairs(names) do
		for _, d in ipairs(self.character:GetDescendants()) do
			if d.Name == jointName and (d:IsA("Motor6D") or d:IsA("AnimationConstraint")) then
				local frame = if d:IsA("Motor6D") then d.C0 else (d.Attachment0 and d.Attachment0.CFrame or CFrame.identity)
				self.joints[key] = { joint = d, q = frame.Rotation }
				break
			end
		end
	end
end

-- Input --------------------------------------------------------------------------------------------

function Controller:bindInput()
	local function handle(action, inputState, input)
		local began = inputState == Enum.UserInputState.Begin
		local which = ACTIONS[action]
		if which == "Sprint" then
			if input.UserInputType == Enum.UserInputType.Touch then
				if began then
					self.sprintToggle = not self.sprintToggle
				end
			else
				self.sprintHeld = began
			end
			if began then
				self:setCrouch(false)
			end
			return Enum.ContextActionResult.Pass -- keep Shift Lock working
		end
		if which == "Slide" then
			self.slideHeld = began
		end
		if began then
			if which == "Dash" then
				self:tryDash()
			elseif which == "Slide" then
				self:onSlidePressed()
			elseif which == "Glide" then
				self:toggleGlide()
			end
		end
		return Enum.ContextActionResult.Sink
	end
	for action, which in pairs(ACTIONS) do
		ContextActionService:BindAction(action, handle, true, table.unpack(Config.Keys[which]))
		ContextActionService:SetTitle(action, which)
	end

	table.insert(self.connections, UserInputService.InputBegan:Connect(function(input, processed)
		if processed then
			return
		end
		if input.KeyCode == Enum.KeyCode.Space or input.KeyCode == Enum.KeyCode.ButtonA then
			self:onJumpPressed()
		elseif input.KeyCode == Enum.KeyCode.W then
			local now = os.clock()
			if now - self.lastW < Config.DoubleTapWindow then
				self.sprintToggle = true
				self:setCrouch(false)
			end
			self.lastW = now
		end
	end))
	-- The mobile jump button only reaches scripts through JumpRequest, which repeats while held.
	table.insert(self.connections, UserInputService.JumpRequest:Connect(function()
		if UserInputService:GetLastInputType() ~= Enum.UserInputType.Touch then
			return
		end
		local now = os.clock()
		if now - (self.lastTouchJump or 0) > 0.2 then
			self:onJumpPressed()
		end
		self.lastTouchJump = now
	end))
end

-- Helpers ------------------------------------------------------------------------------------------

function Controller:cast(origin, direction)
	return Workspace:Raycast(origin, direction, self.params)
end

-- Root centre height above the floor. R6 reports HipHeight 0 because its legs set the height.
function Controller:standHeight()
	local leg = if self.rig == "R6" then self.character:FindFirstChild("Left Leg") else nil
	return (if leg then leg.Size.Y else self.humanoid.HipHeight) + self.root.Size.Y / 2
end

function Controller:grounded()
	return self.humanoid.FloorMaterial ~= AIR
end

function Controller:jumpVelocity()
	return math.sqrt(2 * Workspace.Gravity * Config.JumpHeight)
end

function Controller:useStamina(amount)
	self.stamina = math.max(0, self.stamina - amount)
	self.staminaUsedAt = os.clock()
end

function Controller:fx(name, ...)
	Effects.Play(name, ...)
end

function Controller:feet()
	return self.root.Position - UP * (self:standHeight() - 0.1)
end

function Controller:enter(state)
	local old = self.state
	if old == "WallRun" or old == "Glide" or old == "Slide" or old == "Dash" then
		self:fx("Trails", self.character, false)
		if self.loopSound then
			self.loopSound:Destroy()
			self.loopSound = nil
		end
	end
	self.state, self.stateTime = state, 0
	self.character:SetAttribute("MovementState", state) -- readable by combat, UI and debugging
end

-- Eclipse exports every clip as a looping Action, and Roblox re-applies the clip's values once the asset
-- finishes loading, so the library's priority and loop flag are re-asserted whenever they drift.
function Controller:enforce(name)
	local track, def = self.tracks[name], AnimationLibrary.Defs[name]
	if track.Priority ~= def.priority then
		track.Priority = def.priority
	end
	if track.Looped ~= def.loop then
		track.Looped = def.loop
	end
end

function Controller:setLoops(weights, fade)
	for _, name in ipairs(LOOPS) do
		local track = self.tracks[name]
		local w = weights[name] or 0
		self:enforce(name)
		if w > 0.01 then
			if track.IsPlaying then
				track:AdjustWeight(w, fade)
			else
				track:Play(fade, w)
				local partner = self.tracks[SYNC[name] or ""]
				if partner and partner.IsPlaying then -- start in step with the gait already playing
					track.TimePosition = partner.TimePosition / partner.Length * track.Length
				end
			end
		elseif track.IsPlaying then
			track:Stop(fade)
		end
	end
end

function Controller:playAction(name, fade, speed)
	if self.action and self.action.IsPlaying and self.action ~= self.tracks[name] then
		self.action:Stop(fade or 0.1)
	end
	local track = self.tracks[name]
	self:enforce(name)
	track:Play(fade or 0.08, 1, speed or 1)
	self.action = track
	return track
end

-- Hands the body to constraints (wall run, climb, ledge, launches). Physics state stops the Humanoid fighting them.
function Controller:setDriven(mode)
	self.lv.VelocityConstraintMode = mode or Enum.VelocityConstraintMode.Vector
	self.lv.Enabled = true
	self.ao.Enabled = true
	self.humanoid.AutoRotate = false
	self.humanoid:ChangeState(Enum.HumanoidStateType.Physics)
end

-- Gives the body back to the Humanoid. Extra speed becomes momentum so air control keeps it.
function Controller:exitDriven(velocity)
	self.lv.Enabled = false
	self.ao.Enabled = false
	self.humanoid.AutoRotate = true
	self.humanoid:ChangeState(Enum.HumanoidStateType.Freefall)
	self.root.AssemblyLinearVelocity = velocity
	self:addMomentum(flat(velocity).Magnitude)
	self:enter("Normal")
end

function Controller:addMomentum(speed)
	self.momentum = math.clamp(math.max(self.momentum, speed - self.baseSpeed), 0, Config.MaxMomentum)
end

function Controller:launch(velocity, duration)
	self:enter("Launch")
	self.launchVel, self.launchTime = velocity, duration
	self:setDriven(Enum.VelocityConstraintMode.Vector)
end

-- Main loop ----------------------------------------------------------------------------------------

function Controller:step(dt)
	if not self.root.Parent then
		return
	end
	local now = os.clock()
	self.stateTime += dt
	if now - self.staminaUsedAt > Config.StaminaRegenDelay then
		self.stamina = math.min(Config.Stamina, self.stamina + Config.StaminaRegen * dt)
	end
	Effects.Stamina(self.stamina / Config.Stamina)
	local onGround = self:grounded()
	self.momentum = math.max(0, self.momentum - (if onGround then Config.MomentumDecay else Config.MomentumDecayAir) * dt)
	local vel = self.root.AssemblyLinearVelocity
	if not onGround then
		self.fallVy = vel.Y
	end
	local update = self["update" .. self.state]
	update(self, dt, now, vel)
end

function Controller:updateNormal(dt, now, vel)
	local hum = self.humanoid
	local move = flat(hum.MoveDirection)
	local moving = move.Magnitude > 0.1
	if moving then
		self.lastMoveAt = now
	elseif now - self.lastMoveAt > 0.25 then
		self.sprintToggle = false
	end
	local sprinting = (self.sprintHeld or self.sprintToggle) and moving and not self.crouching
	local target = if self.crouching then Config.CrouchSpeed elseif sprinting then Config.SprintSpeed else Config.WalkSpeed
	if now < self.landLockUntil then
		target = Config.CrouchSpeed * 0.5
	end
	self.baseSpeed = if target > self.baseSpeed then math.min(target, self.baseSpeed + Config.Acceleration * dt) else target
	hum.WalkSpeed = self.baseSpeed + self.momentum

	if self:grounded() then
		local speed = flat(vel).Magnitude
		if self.crouching then
			local m = math.clamp(speed / 3, 0, 1)
			self:setLoops({ Idle = 1, CrouchIdle = 1 - m, CrouchWalk = m }, 0.15)
			self.tracks.CrouchWalk:AdjustSpeed(math.clamp(speed / Config.CrouchSpeed, 0.4, 1.6))
		else
			-- Walk and Run share one cycle frequency so blending never desyncs the feet.
			local m = math.clamp(speed / 6, 0, 1)
			local run = math.clamp((speed - Config.WalkSpeed) / (Config.SprintSpeed - Config.WalkSpeed), 0, 1)
			local walkLen, runLen = self.tracks.Walk.Length, self.tracks.Run.Length
			local stride = (Config.WalkSpeed * walkLen) * (1 - run) + (Config.SprintSpeed * runLen) * run
			local freq = math.max(speed, 4) / stride
			self:setLoops({ Idle = 1, Walk = m * (1 - run), Run = m * run }, 0.15)
			self.tracks.Walk:AdjustSpeed(math.clamp(freq * walkLen, 0.4, 1.8))
			self.tracks.Run:AdjustSpeed(math.clamp(freq * runLen, 0.5, 1.6))
		end
		self.cameraOffsetTarget = if self.crouching then Vector3.new(0, -1.3, 0) else Vector3.zero
		return
	end

	if self.crouching then
		self:setCrouch(false)
	end
	if hum:GetState() == Enum.HumanoidStateType.Climbing then -- TrussPart ladders
		self:setLoops({ Idle = 1, WallClimb = 1 }, 0.15)
		self.tracks.WallClimb:AdjustSpeed(math.clamp(vel.Y / Config.ClimbSpeed, -1, 1.5))
		return
	end
	if self:tryLedgeGrab(false) or self:tryWallRun(now, vel) or self:tryClimb(now) then
		return
	end
	self:setLoops({ Idle = 1, Fall = 1 }, 0.2)
end

-- Locomotion modifiers -----------------------------------------------------------------------------

function Controller:setCrouch(on)
	if on and (self.state ~= "Normal" or not self:grounded()) then
		return
	end
	if on then
		self.sprintToggle = false
	end
	self.crouching = on
end

function Controller:onFootstep(trackName)
	local track = self.tracks[trackName]
	if track.WeightCurrent < 0.5 then
		return
	end
	if trackName == "Run" then
		self:fx("Dust", self:feet(), UP, 2, 0.45)
	elseif self.state == "WallRun" and self.wall then
		self:fx("Dust", self.root.Position - self.wall.normal * 1.2 - UP * 1.5, self.wall.normal, 3, 0.5)
	end
end

-- Jumping and landing ------------------------------------------------------------------------------

function Controller:onHumanoidState(new)
	local S = Enum.HumanoidStateType
	if new == S.Jumping then
		self.jumped, self.jumpedAt = true, os.clock()
		if self.state == "Normal" then
			self:playAction("Jump", 0.05)
			self:fx("Dust", self:feet(), UP, 4, 0.5)
		end
	elseif new == S.Freefall then
		if not self.jumped and self.state == "Normal" then
			self.coyoteUntil = os.clock() + Config.CoyoteTime
		end
	elseif new == S.Landed then
		self:onLanded()
	end
end

function Controller:onJumpPressed()
	local now = os.clock()
	self.lastJumpPress = now
	local s = self.state
	if s == "WallRun" then
		return self:endWallRun(true)
	elseif s == "Climb" then
		return self:climbKick()
	elseif s == "Ledge" then
		return self:startMantle(self.ledge, false)
	elseif s == "Slide" then
		return self:slideJump()
	elseif s ~= "Normal" then
		return
	end
	self:setCrouch(false)
	if self:grounded() then
		self:tryVault() -- otherwise the Humanoid does the normal jump
		return
	end
	if self.coyoteUntil and now < self.coyoteUntil and not self.jumped then
		local v = self.root.AssemblyLinearVelocity
		self.root.AssemblyLinearVelocity = Vector3.new(v.X, self:jumpVelocity(), v.Z)
		self.coyoteUntil = nil
		self:onHumanoidState(Enum.HumanoidStateType.Jumping)
		return
	end
	if now - self.jumpedAt > 0.15 and not self.doubleJumpUsed then
		self:doubleJump()
	end
end

function Controller:doubleJump()
	self.doubleJumpUsed = true
	local v = self.root.AssemblyLinearVelocity
	self.root.AssemblyLinearVelocity = Vector3.new(v.X, Config.DoubleJumpVelocity, v.Z)
	self:playAction("DoubleJump", 0.05)
	local feet = self:feet()
	self:fx("Ring", CFrame.lookAt(feet, feet - UP), 2, 9, 0.35)
	self:fx("Burst", feet, Color3.fromRGB(200, 230, 255))
	self:fx("Sound", self.character, "Jump", 0.6, 1.25)
end

function Controller:onLanded()
	local fall = -(self.fallVy or 0)
	self.fallVy = 0
	self.jumped, self.doubleJumpUsed, self.airDashUsed, self.climbUsed = false, false, false, false
	self.lastWallNormal = nil
	if self.state == "Glide" then
		self:endGlide()
	end
	if self.state ~= "Normal" then
		return
	end
	local now = os.clock()
	local vel = self.root.AssemblyLinearVelocity
	local speed = flat(vel).Magnitude
	local feet = self:feet()
	if (self.slideBufferedAt and now - self.slideBufferedAt < Config.SlideBuffer) or (self.slideHeld and speed > Config.SlideMinSpeed) then
		self.slideBufferedAt = nil
		self:startSlide(math.max(speed, Config.SlideMinSpeed), Config.SlideBoost + fall * Config.FallToSlide)
		return
	end
	if now - self.lastJumpPress < Config.JumpBuffer then
		self.humanoid:ChangeState(Enum.HumanoidStateType.Jumping)
		return
	end
	local floor = self:cast(self.root.Position, -UP * (self:standHeight() + 1))
	local floorColor = floor and floor.Instance.Color or nil
	if fall > Config.HardLandSpeed then
		if speed > Config.RollMinSpeed then
			self:playAction("Roll", 0.05)
			self:fx("Dust", feet, UP, 10, 0.8, floorColor)
			self.shake = 0.02
		else
			self:playAction("LandHard", 0.03)
			self.landLockUntil = now + Config.HardLandLock
			self:fx("Dust", feet, UP, 18, 1.1, floorColor)
			self:fx("Debris", feet, UP, 10, floorColor)
			self:fx("Ring", CFrame.lookAt(feet, feet + UP), 2, 14, 0.4)
			self.shake = 0.05
		end
		self:fx("Sound", self.character, "Land", 1, 0.7)
	elseif fall > Config.SoftLandSpeed then
		self:playAction("LandSoft", 0.05)
		self:fx("Dust", feet, UP, 8, 0.7, floorColor)
		self.shake = 0.012
	end
end

-- Dash ---------------------------------------------------------------------------------------------

function Controller:tryDash()
	local now = os.clock()
	if now < self.dashReadyAt or self.stamina < Config.DashStamina then
		return
	end
	if self.state == "Glide" then
		self:endGlide()
	elseif self.state == "Slide" then
		self:endSlide()
	end
	if self.state ~= "Normal" then
		return
	end
	local air = not self:grounded()
	if air and self.airDashUsed then
		return
	end
	self.airDashUsed = air
	self:useStamina(Config.DashStamina)
	self.dashReadyAt = now + Config.DashCooldown
	local cam = Workspace.CurrentCamera
	local dir = unitOr(flat(self.humanoid.MoveDirection), unitOr(flat(cam.CFrame.LookVector), Vector3.new(0, 0, -1)))
	self:setCrouch(false)
	self:enter("Dash")
	self.dashDir, self.dashAir, self.nextGhost = dir, air, 0
	self.lv.VelocityConstraintMode = if air then Enum.VelocityConstraintMode.Vector else Enum.VelocityConstraintMode.Plane
	self.lv.Enabled = true
	self.humanoid.AutoRotate = false
	local pos = self.root.Position
	self.root.CFrame = CFrame.lookAt(pos, pos + dir)
	self:playAction("Dash", 0.04)
	self:fx("Trails", self.character, true)
	self:fx("Ring", CFrame.lookAt(pos - dir, pos - dir * 2), 3, 8, 0.25)
	self:fx("Sound", self.character, "Swoosh", 0.8, 1.1)
	if not air then
		self:fx("Dust", self:feet(), UP, 8, 0.6)
	end
	self.fovKick = Config.DashFovKick
end

function Controller:updateDash(dt, now)
	local a = self.stateTime / Config.DashTime
	local v = self.dashDir * Config.DashSpeed * (1 - 0.35 * a * a)
	if self.dashAir then
		self.lv.VectorVelocity = v
	else
		self.lv.PlaneVelocity = Vector2.new(v.X, v.Z)
	end
	if self.stateTime >= self.nextGhost then
		self.nextGhost += 0.05
		self:fx("Afterimage", self.character)
	end
	self:setLoops({ Idle = 1, Fall = if self.dashAir then 1 else 0 }, 0.1)
	if a >= 1 then
		self.lv.Enabled = false
		self.humanoid.AutoRotate = true
		local keep = self.dashDir * (self.baseSpeed + Config.DashMomentum)
		self.root.AssemblyLinearVelocity = Vector3.new(keep.X, if self.dashAir then 0 else self.root.AssemblyLinearVelocity.Y, keep.Z)
		self.momentum = math.min(Config.MaxMomentum, self.momentum + Config.DashMomentum)
		self:enter("Normal")
	end
end

-- Slide --------------------------------------------------------------------------------------------

function Controller:onSlidePressed()
	if self.state == "WallRun" then
		return self:endWallRun(false)
	elseif self.state == "Ledge" then
		return self:dropLedge()
	elseif self.state == "Slide" then
		return self:endSlide()
	elseif self.state ~= "Normal" then
		return
	end
	if not self:grounded() then
		self.slideBufferedAt = os.clock()
		return
	end
	local speed = flat(self.root.AssemblyLinearVelocity).Magnitude
	if speed >= Config.SlideMinSpeed and not self.crouching then
		self:startSlide(speed, Config.SlideBoost)
	else
		self:setCrouch(not self.crouching)
	end
end

function Controller:startSlide(speed, bonus)
	local look = flat(self.root.CFrame.LookVector)
	local dir = unitOr(flat(self.root.AssemblyLinearVelocity), unitOr(look, Vector3.new(0, 0, -1)))
	self.crouching = false
	self:enter("Slide")
	self.slideVel = dir * math.min(speed + bonus, Config.SprintSpeed + Config.MaxMomentum)
	self.nextDust = 0
	self.lv.VelocityConstraintMode = Enum.VelocityConstraintMode.Plane
	self.lv.Enabled, self.ao.Enabled = true, true
	self.humanoid.AutoRotate = false
	self.cameraOffsetTarget = Vector3.new(0, -1.6, 0)
	local floor = self:cast(self.root.Position, -UP * (self:standHeight() + 1))
	local feet = self:feet()
	self:fx("Debris", feet, UP, 6, floor and floor.Instance.Color)
	self:fx("Dust", feet, UP, 10, 0.8)
	self:fx("Trails", self.character, true)
	self.loopSound = Effects.Sound(self.character, "Step", 0.35, 0.55, true)
	self.fovKick = 6
end

function Controller:updateSlide(dt, now)
	local floor = self:cast(self.root.Position, -UP * (self:standHeight() + 1))
	if not floor then
		return self:endSlide()
	end
	local v = self.slideVel
	local downhill = flat(-UP + floor.Normal * floor.Normal.Y)
	v += downhill * Config.SlideSlopeAccel * dt
	local speed = math.max(0, v.Magnitude - Config.SlideFriction * dt * (1 - math.min(downhill.Magnitude * 3, 1)))
	local move = flat(self.humanoid.MoveDirection)
	local dir = unitOr(v, flat(self.root.CFrame.LookVector).Unit)
	if move.Magnitude > 0.1 then
		dir = dir:Lerp(move.Unit, 1 - math.exp(-Config.SlideSteer * dt)).Unit
	end
	self.slideVel = dir * speed
	self.lv.PlaneVelocity = Vector2.new(self.slideVel.X, self.slideVel.Z)
	self.ao.CFrame = CFrame.lookAt(Vector3.zero, dir)
	self:setLoops({ Idle = 1, Slide = 1 }, 0.1)
	if self.stateTime >= self.nextDust then
		self.nextDust += 0.07
		self:fx("Dust", self:feet() + dir * 1.2, UP - dir * 0.5, 2, 0.55, floor.Instance.Color)
	end
	if speed < Config.SlideMinExit then
		self:endSlide()
	end
end

function Controller:endSlide()
	local v = self.slideVel or Vector3.zero
	self.lv.Enabled, self.ao.Enabled = false, false
	self.humanoid.AutoRotate = true
	self.root.AssemblyLinearVelocity = Vector3.new(v.X, self.root.AssemblyLinearVelocity.Y, v.Z)
	self:addMomentum(v.Magnitude)
	self.cameraOffsetTarget = Vector3.zero
	self:enter("Normal")
	if self.slideHeld and v.Magnitude < Config.SlideMinSpeed then
		self:setCrouch(true)
	end
end

function Controller:slideJump()
	local v = self.slideVel
	self:endSlide()
	local boosted = v + unitOr(v, Vector3.zero) * Config.SlideJumpBoost
	self.root.AssemblyLinearVelocity = Vector3.new(boosted.X, self:jumpVelocity(), boosted.Z)
	self:addMomentum(boosted.Magnitude)
	self.humanoid:ChangeState(Enum.HumanoidStateType.Jumping)
end

-- Wall run -----------------------------------------------------------------------------------------

function Controller:tryWallRun(now, vel)
	if now < self.wallRunReadyAt or self.stamina < Config.WallRunMinStamina then
		return false
	end
	local move = flat(self.humanoid.MoveDirection)
	if move.Magnitude < 0.3 or flat(vel).Magnitude < Config.WallRunMinSpeed or vel.Y < -Config.WallRunMaxFall then
		return false
	end
	local pos = self.root.Position
	if self:cast(pos, -UP * (self:standHeight() + 1.5)) then
		return false -- too close to the floor
	end
	local cf = self.root.CFrame
	for _, side in ipairs({ "R", "L" }) do
		local hit = self:cast(pos, cf.RightVector * (if side == "R" then 1 else -1) * Config.WallCheckDistance)
		if hit and math.abs(hit.Normal.Y) < 0.3 and move:Dot(-hit.Normal) < 0.75
			and not (self.lastWallNormal and hit.Normal:Dot(self.lastWallNormal) > 0.9) then
			local along = flat(move - hit.Normal * move:Dot(hit.Normal))
			if along.Magnitude > 0.2 then
				self:enter("WallRun")
				self.wall = { side = side, normal = hit.Normal, dir = along.Unit }
				self.wallVy = math.max(vel.Y * 0.4, Config.WallRunStartUp)
				self:setDriven(Enum.VelocityConstraintMode.Vector)
				self.cameraRollTarget = math.rad(Config.WallRollDeg) * (if side == "R" then 1 else -1)
				self:fx("Trails", self.character, true)
				self:fx("Dust", hit.Position, hit.Normal, 6, 0.6)
				self.loopSound = Effects.Sound(self.character, "Wind", 0.3, 1.2, true)
				return true
			end
		end
	end
	return false
end

function Controller:updateWallRun(dt, now)
	local w = self.wall
	local pos = self.root.Position
	local hit = self:cast(pos, -w.normal * (Config.WallCheckDistance + 0.6))
	if not hit or math.abs(hit.Normal.Y) > 0.3 then
		return self:endWallRun(false)
	end
	w.normal = hit.Normal
	w.dir = unitOr(flat(w.dir - w.normal * w.dir:Dot(w.normal)), w.dir)
	self.wallVy -= Config.WallRunGravity * dt
	self:useStamina(Config.WallRunStamina * dt)
	local move = flat(self.humanoid.MoveDirection)
	local nearFloor = self.stateTime > 0.2 and self:cast(pos, -UP * (self:standHeight() + 0.3))
	if self.stateTime > Config.WallRunTime or self.stamina <= 0 or move.Magnitude < 0.1 or nearFloor then
		return self:endWallRun(false)
	end
	self.lv.VectorVelocity = w.dir * Config.WallRunSpeed + UP * self.wallVy - w.normal * 3
	self.ao.CFrame = CFrame.lookAt(Vector3.zero, w.dir)
	self:setLoops({ Idle = 1, ["WallRun" .. w.side] = 1 }, 0.12)
end

function Controller:endWallRun(jump)
	local w = self.wall
	self.lastWallNormal = w.normal
	self.wallRunReadyAt = os.clock() + 0.2
	self.cameraRollTarget = 0
	if jump then
		local pos = self.root.Position
		self:launch(w.normal * Config.WallJumpOut + UP * Config.WallJumpUp + w.dir * Config.WallRunSpeed * 0.5, Config.WallJumpLock)
		self:playAction("WallJump", 0.05)
		self.doubleJumpUsed = false
		self:fx("Ring", CFrame.lookAt(pos - w.normal, pos - w.normal * 2), 2, 7, 0.3)
		self:fx("Dust", pos - w.normal * 1.2, w.normal, 8, 0.7)
		self:fx("Sound", self.character, "Jump", 0.6, 1.1)
	else
		self:exitDriven(w.dir * Config.WallRunSpeed * 0.8 + UP * math.max(self.wallVy, 0))
	end
end

function Controller:updateLaunch(dt)
	self.launchVel -= UP * Workspace.Gravity * dt
	self.lv.VectorVelocity = self.launchVel
	self.ao.CFrame = CFrame.lookAt(Vector3.zero, unitOr(flat(self.launchVel), flat(self.root.CFrame.LookVector).Unit))
	self:setLoops({ Idle = 1, Fall = 1 }, 0.2)
	if self.stateTime >= self.launchTime then
		self:exitDriven(self.launchVel)
	end
end

-- Climb --------------------------------------------------------------------------------------------

function Controller:tryClimb(now)
	if self.climbUsed or self.stamina < Config.ClimbMinStamina or now < self.climbReadyAt then
		return false
	end
	local look = unitOr(flat(self.root.CFrame.LookVector), Vector3.new(0, 0, -1))
	local move = flat(self.humanoid.MoveDirection)
	local hit = self:cast(self.root.Position, look * Config.ClimbReach)
	if hit and math.abs(hit.Normal.Y) < 0.3 and look:Dot(-hit.Normal) > 0.6 and move:Dot(-hit.Normal) > 0.5 then
		self.climbUsed = true
		self:enter("Climb")
		self.wall = { normal = hit.Normal }
		self:setDriven(Enum.VelocityConstraintMode.Vector)
		return true
	end
	return false
end

function Controller:updateClimb(dt, now)
	if self:tryLedgeGrab(true) then
		return
	end
	local n = self.wall.normal
	local hit = self:cast(self.root.Position, -n * (Config.ClimbReach + 0.6))
	if not hit or math.abs(hit.Normal.Y) > 0.3 then
		return self:exitDriven(UP * 6 - n * 2)
	end
	n = hit.Normal
	self.wall.normal = n
	local move = flat(self.humanoid.MoveDirection)
	local right = (-n):Cross(UP)
	self:useStamina(Config.ClimbStamina * dt)
	local tired = self.stateTime > Config.ClimbTime or self.stamina <= 0
	if (tired and self.stateTime > Config.ClimbTime + 0.5) or move:Dot(n) > 0.5 then
		self.climbReadyAt = now + 0.3
		return self:exitDriven(n * 6)
	end
	local up = if not tired and move:Dot(-n) > 0.3 then Config.ClimbSpeed else -Config.ClimbSlideSpeed
	self.lv.VectorVelocity = UP * up + right * move:Dot(right) * Config.ClimbSideSpeed - n * 3
	self.ao.CFrame = CFrame.lookAt(Vector3.zero, -n)
	self:setLoops({ Idle = 1, WallClimb = 1 }, 0.12)
	self.tracks.WallClimb:AdjustSpeed(if up > 0 then 1 else -0.4)
end

function Controller:climbKick()
	local n = self.wall.normal
	self.climbReadyAt = os.clock() + 0.3
	self:launch(n * Config.ClimbKickOut + UP * Config.ClimbKickUp, Config.WallJumpLock)
	self:playAction("WallJump", 0.05)
	self.doubleJumpUsed = false
	self:fx("Dust", self.root.Position - n * 1.2, n, 8, 0.7)
end

-- Ledges -------------------------------------------------------------------------------------------

-- A ledge in front of `pos` along `look`: { top, face, normal } or nil. Heights are relative to pos.
function Controller:findLedge(pos, look)
	local chest = self:cast(pos + UP * 0.3, look * Config.LedgeReach)
	if not chest or math.abs(chest.Normal.Y) > 0.3 then
		return nil
	end
	local n = unitOr(flat(chest.Normal), -look)
	if self:cast(pos + UP * Config.LedgeMaxHeight, -n * (Config.LedgeReach + 0.5)) then
		return nil -- the wall keeps going above the reach
	end
	local probe = Vector3.new(chest.Position.X, pos.Y + Config.LedgeMaxHeight + 0.3, chest.Position.Z) - n * 0.5
	local top = self:cast(probe, -UP * (Config.LedgeMaxHeight + 0.3 - Config.LedgeMinHeight))
	if not top or top.Normal.Y < 0.7 then
		return nil
	end
	if self:cast(top.Position + UP * 0.1, UP * (self:standHeight() + 1.5)) then
		return nil -- no room to stand up there
	end
	return { top = top.Position, face = chest.Position, normal = n }
end

function Controller:tryLedgeGrab(fromClimb)
	if os.clock() < self.ledgeReadyAt then
		return false
	end
	local look
	if fromClimb then
		look = -self.wall.normal
	else
		if self.root.AssemblyLinearVelocity.Y > Config.LedgeMaxRiseSpeed then
			return false
		end
		look = unitOr(flat(self.root.CFrame.LookVector), Vector3.new(0, 0, -1))
		if flat(self.humanoid.MoveDirection):Dot(look) < 0.2 then
			return false -- only grab what we're moving toward
		end
	end
	local ledge = self:findLedge(self.root.Position, look)
	if not ledge then
		return false
	end
	if ledge.top.Y - self.root.Position.Y < Config.LedgeMantleBelow then
		self:startMantle(ledge, true)
	else
		self:enter("Ledge")
		self.ledge = ledge
		self:setDriven(Enum.VelocityConstraintMode.Vector)
		self:fx("Dust", ledge.top - ledge.normal * 0.2, UP, 5, 0.5)
		self:fx("Sound", self.character, "Land", 0.4, 1.4)
	end
	return true
end

function Controller:updateLedge(dt, now)
	local L = self.ledge
	local pos = self.root.Position
	local move = flat(self.humanoid.MoveDirection)
	if move:Dot(L.normal) > 0.6 then
		return self:dropLedge()
	end
	if move:Dot(-L.normal) > 0.6 and self.stateTime > 0.3 then
		return self:startMantle(L, false)
	end
	local right = (-L.normal):Cross(UP)
	local side = move:Dot(right)
	local anim = "LedgeHang"
	local target = Vector3.new(pos.X, L.top.Y - Config.LedgeHangDrop, pos.Z)
	if math.abs(side) > 0.4 then
		local dir = right * math.sign(side)
		local ahead = self:findLedge(target + dir * 0.9 + L.normal * 0.2, -L.normal)
		if ahead and math.abs(ahead.top.Y - L.top.Y) < 0.8 then
			self.ledge = ahead
			L = ahead
			target += dir * (Config.ShimmySpeed / 18) -- the pull below turns this offset into ShimmySpeed
			anim = if side > 0 then "ShimmyR" else "ShimmyL"
		end
	end
	target -= L.normal * ((target - L.face):Dot(L.normal) - Config.LedgeHangOut) -- hold a fixed gap to the wall
	local pull = (target - pos) * 18
	self.lv.VectorVelocity = if pull.Magnitude > 30 then pull.Unit * 30 else pull
	self.ao.CFrame = CFrame.lookAt(Vector3.zero, -L.normal)
	self:setLoops({ Idle = 1, [anim] = 1 }, 0.15)
end

function Controller:dropLedge()
	self.ledgeReadyAt = os.clock() + 0.4
	self:exitDriven(self.ledge.normal * 4)
end

-- Scripted paths (mantle, vault) ------------------------------------------------------------------

function Controller:startPath(state, points, time, face, exitVel, anim, animLength)
	self:enter(state)
	self:setDriven(Enum.VelocityConstraintMode.Vector)
	self.lv.Enabled = false -- the root is placed directly along the curve
	self.path, self.pathTime, self.pathFace, self.pathExit = points, time, face, exitVel
	self:playAction(anim, 0.06, animLength / time)
end

function Controller:followPath()
	local a = math.clamp(self.stateTime / self.pathTime, 0, 1)
	local p = self.path
	local pos = p[1] * (1 - a) ^ 2 + p[2] * (2 * (1 - a) * a) + p[3] * (a * a)
	self.root.CFrame = CFrame.lookAt(pos, pos + self.pathFace)
	self.root.AssemblyLinearVelocity = Vector3.zero
	self.ao.CFrame = CFrame.lookAt(Vector3.zero, self.pathFace)
	if a >= 1 then
		self:exitDriven(self.pathExit)
	end
end
Controller.updateMantle = Controller.followPath
Controller.updateVault = Controller.followPath

function Controller:startMantle(ledge, quick)
	local stand = self:standHeight()
	local p0 = self.root.Position
	local final = Vector3.new(ledge.top.X, ledge.top.Y + stand, ledge.top.Z) - ledge.normal * 1.3
	local control = Vector3.new(p0.X, final.Y + 1.2, p0.Z)
	local keep = if quick then math.max(flat(self.root.AssemblyLinearVelocity).Magnitude, 8) else 6
	self:startPath("Mantle", { p0, control, final }, if quick then Config.MantleQuickTime else Config.MantleTime,
		-ledge.normal, -ledge.normal * keep, "Mantle", 0.5)
	self:fx("Dust", ledge.top - ledge.normal * 0.3, UP, 6, 0.6)
end

function Controller:tryVault()
	local vel = self.root.AssemblyLinearVelocity
	local speed = flat(vel).Magnitude
	if speed < Config.VaultMinSpeed then
		return false
	end
	local look = unitOr(flat(vel), Vector3.new(0, 0, -1))
	local pos = self.root.Position
	local stand = self:standHeight()
	local footY = pos.Y - stand
	local origin = Vector3.new(pos.X, footY + Config.VaultMinHeight, pos.Z)
	local face = self:cast(origin, look * Config.VaultReach)
	if not face or math.abs(face.Normal.Y) > 0.3 then
		return false
	end
	local top = self:cast(Vector3.new(face.Position.X, footY + Config.VaultMaxHeight + 0.2, face.Position.Z) + look * 0.3,
		-UP * (Config.VaultMaxHeight + 0.2 - Config.VaultMinHeight + 0.1))
	if not top or top.Normal.Y < 0.7 then
		return false
	end
	local topY = top.Position.Y
	if self:cast(Vector3.new(pos.X, topY + 1, pos.Z), look * ((face.Position - pos):Dot(look) + Config.VaultMaxDepth)) then
		return false -- something in the way over the top
	end
	local depth
	for d = 0.6, Config.VaultMaxDepth, 0.6 do
		local probe = face.Position + look * d
		local hit = self:cast(Vector3.new(probe.X, topY + 0.5, probe.Z), -UP * 1.2)
		if not hit or math.abs(hit.Position.Y - topY) > 0.6 then
			depth = d
			break
		end
	end
	if not depth then
		return false -- a platform, not an obstacle: jump onto it instead
	end
	local land = face.Position + look * (depth + 1.6)
	local ground = self:cast(Vector3.new(land.X, topY + 0.5, land.Z), -UP * 14)
	local final = Vector3.new(land.X, (if ground then ground.Position.Y else footY) + stand, land.Z)
	local apexY = topY + 1.7
	local control = (face.Position + look * (depth / 2)) * Vector3.new(1, 0, 1) + UP * (2 * apexY - (pos.Y + final.Y) / 2)
	local time = math.clamp((final - pos).Magnitude / speed, 0.3, 0.55)
	self:startPath("Vault", { pos, control, final }, time, look, look * speed + UP * 0.1, "Vault", 0.45)
	self:fx("Dust", Vector3.new(face.Position.X, topY, face.Position.Z) + look * 0.4, UP, 5, 0.5)
	self:fx("Sound", self.character, "Swoosh", 0.5, 0.9)
	return true
end

-- Glide --------------------------------------------------------------------------------------------

function Controller:toggleGlide()
	if self.state == "Glide" then
		return self:endGlide()
	end
	if self.state ~= "Normal" or self:grounded() then
		return
	end
	self:enter("Glide")
	self:fx("Trails", self.character, true)
	self:fx("Burst", self.root.Position, Color3.fromRGB(220, 240, 255))
	self.loopSound = Effects.Sound(self.character, "Wind", 0.35, 1, true)
end

function Controller:endGlide()
	self:enter("Normal")
end

function Controller:updateGlide(dt, now, vel)
	if self:grounded() then
		return self:endGlide()
	end
	if self:tryLedgeGrab(false) or self:tryWallRun(now, vel) then
		return
	end
	local hum = self.humanoid
	hum.WalkSpeed = Config.GlideSpeed
	local move = flat(hum.MoveDirection)
	local look = unitOr(flat(self.root.CFrame.LookVector), Vector3.new(0, 0, -1))
	local h = flat(vel):Lerp((if move.Magnitude > 0.1 then move.Unit else look) * Config.GlideSpeed, 1 - math.exp(-Config.GlideTurnRate * dt))
	local vy = vel.Y
	if vy < -Config.GlideFallSpeed then -- cancel this frame's gravity, then ease to the glide fall speed
		vy = approach(vy + Workspace.Gravity * dt, -Config.GlideFallSpeed, 5, dt)
	end
	self.root.AssemblyLinearVelocity = Vector3.new(h.X, vy, h.Z)
	self:setLoops({ Idle = 1, Glide = 1 }, 0.25)
end

-- Procedural layer: lean into turns and acceleration, head follows the camera ---------------------

local function preRotate(j, r)
	j.joint.Transform = PoseLib.Conjugate(j.q, r) * j.joint.Transform
end

function Controller:procedural(dt)
	if dt <= 0 or not self.root.Parent then
		return
	end
	local look = unitOr(flat(self.root.CFrame.LookVector), Vector3.new(0, 0, -1))
	local yawRate = if self.prevLook then math.asin(math.clamp(self.prevLook:Cross(look).Y, -1, 1)) / dt else 0
	self.prevLook = look
	local speed = flat(self.root.AssemblyLinearVelocity).Magnitude
	local accel = (speed - (self.prevSpeed or speed)) / dt
	self.prevSpeed = speed
	local leans = self.state == "Normal" or self.state == "Glide" or self.state == "Slide"
	local onGround = self:grounded()
	self.leanRoll = approach(self.leanRoll, if leans then math.clamp(yawRate * speed * Config.TurnLean, -Config.MaxLean, Config.MaxLean) else 0, 8, dt)
	self.leanPitch = approach(self.leanPitch, if leans and onGround then math.clamp(-accel * Config.AccelLean, -0.15, 0.15) else 0, 6, dt)
	if self.joints.root then
		preRotate(self.joints.root, CFrame.Angles(self.leanPitch, 0, self.leanRoll))
	end

	local yaw, pitch = 0, 0
	if Config.HeadLook and self.state == "Normal" and onGround then
		local rel = self.root.CFrame:VectorToObjectSpace(Workspace.CurrentCamera.CFrame.LookVector)
		yaw = math.atan2(-rel.X, -rel.Z)
		pitch = math.asin(math.clamp(rel.Y, -1, 1))
		if math.abs(yaw) > math.rad(110) then
			yaw = 0 -- camera faces the character: don't twist the neck backwards
		end
		yaw = math.clamp(yaw, -math.rad(55), math.rad(55))
		pitch = math.clamp(pitch, -math.rad(30), math.rad(30))
	end
	self.headYaw = approach(self.headYaw, yaw, 6, dt)
	self.headPitch = approach(self.headPitch, pitch, 6, dt)
	if self.joints.neck then
		preRotate(self.joints.neck, CFrame.fromEulerAnglesYXZ(self.headPitch * 0.7, self.headYaw * 0.65, 0))
	end
	if self.joints.waist then
		preRotate(self.joints.waist, CFrame.fromEulerAnglesYXZ(self.headPitch * 0.3, self.headYaw * 0.35, 0))
	end
end

-- Camera: FOV from speed, roll on walls, shake, crouch/slide height, speed lines -----------------

function Controller:camera(dt)
	local cam = Workspace.CurrentCamera
	if not cam or not self.root.Parent then
		return
	end
	local speed = flat(self.root.AssemblyLinearVelocity).Magnitude
	local t = math.clamp((speed - Config.WalkSpeed) / (Config.SprintSpeed - Config.WalkSpeed), 0, 1.5)
	self.fovKick = approach(self.fovKick, 0, 4, dt)
	cam.FieldOfView = approach(cam.FieldOfView, Config.BaseFov + t * (Config.SprintFov - Config.BaseFov) + self.fovKick, 8, dt)
	self.camRoll = approach(self.camRoll, self.cameraRollTarget, 6, dt)
	self.shake = approach(self.shake, 0, 6, dt)
	local clock = os.clock() * 30
	local shake = CFrame.Angles(math.noise(clock, 1.3) * self.shake, math.noise(clock, 7.1) * self.shake, 0)
	cam.CFrame = cam.CFrame * CFrame.Angles(0, 0, self.camRoll) * shake
	local hum = self.humanoid
	hum.CameraOffset = hum.CameraOffset:Lerp(self.cameraOffsetTarget, 1 - math.exp(-10 * dt))
	Effects.SpeedLines(math.clamp((speed - Config.SprintSpeed) / 25, 0, 1), dt)
end

function Controller:Destroy()
	if self.destroyed then
		return
	end
	self.destroyed = true
	for _, c in ipairs(self.connections) do
		c:Disconnect()
	end
	for action in pairs(ACTIONS) do
		ContextActionService:UnbindAction(action)
	end
	RunService:UnbindFromRenderStep(self.renderName)
	if self.loopSound then
		self.loopSound:Destroy()
	end
	self.lv:Destroy()
	self.ao:Destroy()
	Effects.SpeedLines(0, 0)
	local cam = Workspace.CurrentCamera
	if cam then
		cam.FieldOfView = Config.BaseFov
	end
end

return Controller
