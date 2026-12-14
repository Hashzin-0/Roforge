-- Movement tunables. Speeds are studs/s, times are seconds, angles radians unless named *Deg.
return {
	-- Paste the ID Eclipse gives you (Export Animation -> Save to Roblox) to ship an animation.
	-- Empty means "register the KeyframeSequence in MovementSystem.Animations", which only works in Studio.
	AnimationIds = {
		Idle = "", Walk = "", Run = "", CrouchIdle = "", CrouchWalk = "", Slide = "", Fall = "", Jump = "",
		DoubleJump = "", LandSoft = "", LandHard = "", Roll = "", Dash = "", WallRunL = "", WallRunR = "",
		WallClimb = "", LedgeHang = "", ShimmyL = "", ShimmyR = "", Mantle = "", Vault = "", Glide = "", WallJump = "",
	},

	Keys = {
		Sprint = { Enum.KeyCode.LeftShift, Enum.KeyCode.ButtonL3 },
		Dash = { Enum.KeyCode.Q, Enum.KeyCode.ButtonX },
		Slide = { Enum.KeyCode.LeftControl, Enum.KeyCode.C, Enum.KeyCode.ButtonB }, -- slides when fast, crouches when slow
		Glide = { Enum.KeyCode.E, Enum.KeyCode.ButtonY },
	},

	-- Locomotion
	WalkSpeed = 16,
	SprintSpeed = 26,
	CrouchSpeed = 8,
	Acceleration = 30, -- how fast WalkSpeed ramps up to the target
	DoubleTapWindow = 0.3, -- W+W to sprint
	MomentumDecay = 8, -- extra speed lost per second on the ground
	MomentumDecayAir = 2,
	MaxMomentum = 30,

	-- Jumping
	JumpHeight = 7.5,
	CoyoteTime = 0.12,
	JumpBuffer = 0.12,
	DoubleJumpVelocity = 52,

	-- Dash
	DashSpeed = 80,
	DashTime = 0.2,
	DashCooldown = 0.6,
	DashStamina = 20,
	DashMomentum = 8,

	-- Slide
	SlideMinSpeed = 18,
	SlideBoost = 8,
	SlideFriction = 16,
	SlideSlopeAccel = 70,
	SlideSteer = 3,
	SlideMinExit = 9,
	SlideJumpBoost = 6,
	SlideBuffer = 0.25, -- slide pressed this long before landing still slides
	FallToSlide = 0.15, -- share of landing speed turned into slide speed

	-- Wall run
	WallCheckDistance = 2.6,
	WallRunMinSpeed = 12,
	WallRunMaxFall = 45,
	WallRunSpeed = 32,
	WallRunTime = 1.5,
	WallRunGravity = 22,
	WallRunStartUp = 10,
	WallRunStamina = 12, -- per second
	WallRunMinStamina = 10,
	WallJumpOut = 38,
	WallJumpUp = 48,
	WallJumpLock = 0.22, -- seconds the jump arc ignores steering
	WallRollDeg = 10, -- camera tilt

	-- Climb
	ClimbReach = 2.2,
	ClimbSpeed = 15,
	ClimbSideSpeed = 5,
	ClimbSlideSpeed = 6,
	ClimbTime = 1.1,
	ClimbStamina = 25, -- per second
	ClimbMinStamina = 15,
	ClimbKickOut = 30,
	ClimbKickUp = 40,

	-- Ledges (heights are above the HumanoidRootPart centre)
	LedgeReach = 2.4,
	LedgeMinHeight = 0.8,
	LedgeMaxHeight = 3.4,
	LedgeMantleBelow = 1.2, -- lower ledges are climbed straight over without hanging
	LedgeHangDrop = 2.4,
	LedgeHangOut = 0.75,
	LedgeMaxRiseSpeed = 12,
	ShimmySpeed = 6,
	MantleTime = 0.5,
	MantleQuickTime = 0.32,

	-- Vault (heights are above the feet)
	VaultMinSpeed = 10,
	VaultReach = 5.5, -- about 0.2 s of sprinting: tighter windows feel like missed inputs
	VaultMinHeight = 1,
	VaultMaxHeight = 3.6,
	VaultMaxDepth = 5,

	-- Glide
	GlideFallSpeed = 8,
	GlideSpeed = 34,
	GlideTurnRate = 2.5,

	-- Landing (fall speeds)
	SoftLandSpeed = 55,
	HardLandSpeed = 95,
	RollMinSpeed = 14,
	HardLandLock = 0.45,

	-- Stamina
	Stamina = 100,
	StaminaRegen = 30,
	StaminaRegenDelay = 0.7,

	-- Camera and procedural body lean
	BaseFov = 70,
	SprintFov = 80,
	DashFovKick = 16,
	TurnLean = 0.006,
	MaxLean = 0.3,
	AccelLean = 0.004,
	HeadLook = true,
}
