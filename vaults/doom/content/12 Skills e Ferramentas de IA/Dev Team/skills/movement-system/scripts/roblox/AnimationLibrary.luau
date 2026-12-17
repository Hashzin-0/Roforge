-- AnimationLibrary: every movement animation as key poses (see PoseLib for the angle conventions).
-- Build() turns them into KeyframeSequences that Eclipse Animator, or any keyframe editor, can open, polish and export.
local PoseLib = require(script.Parent.PoseLib)

local M, W = PoseLib.Mirror, PoseLib.With
local IDLE, MOVE, ACTION = Enum.AnimationPriority.Idle, Enum.AnimationPriority.Movement, Enum.AnimationPriority.Action

local Defs = {}

local function def(name, loop, priority, keys, markers)
	Defs[name] = { name = name, loop = loop, priority = priority, keys = keys, markers = markers }
end

local function keys(list)
	local out = {}
	for _, k in ipairs(list) do
		table.insert(out, { t = k[1], pose = k[2], ease = k[3] })
	end
	return out
end

-- Gait cycle: author the right-leg half, the left half is the mirror, the loop closes on the first pose.
local function cycle(name, period, priority, half, markers)
	local list = {}
	for _, k in ipairs(half) do
		table.insert(list, { k[1], k[2] })
	end
	for _, k in ipairs(half) do
		table.insert(list, { k[1] + period / 2, M(k[2]) })
	end
	table.insert(list, { period, half[1][2] })
	def(name, true, priority, keys(list), markers)
end

-- Root rotation around the body's centre instead of the hip pivot, for rolls and flips.
-- centerY is the centre's height relative to the HumanoidRootPart, radius its distance above the hips.
local function spin(pose, pitch, centerY, radius, r6Y)
	local a = math.rad(pitch)
	return W(pose, {
		root = { pitch, 0, 0 },
		rootPos = { 0, centerY + 1 - radius * math.cos(a), -radius * math.sin(a) },
		rootPos6 = { 0, r6Y, 0 },
	})
end

-- Style: anime-RPG staging on real anatomy, tuned on R6 first. On R6 an arm points along shoulder pitch + elbow/2
-- and a leg along hip pitch - knee/2; root pitch also swings the legs, waist pitch only tips the torso,
-- so big leans live in the waist and the legs keep a real stride.

-- IDLE: ready stance. Feet wider than the hips, chest turned 12 degrees off the hips, lead hand loose in front,
-- weight settles on a 2.4 s breath (chest and shoulders rise, knees soften).
local idleA = {
	lock = true, root = { -3, 0, -1 }, waist = { -3, 12, 1 }, neck = { 6, -11, 0 },
	lHip = { 8, 0, -9 }, lKnee = 14, rHip = { -4, 0, 9 }, rKnee = 10, rAnkle = -4,
	lShoulder = { 12, 0, -12 }, lElbow = 34, lWrist = { 10, 0, 0 }, rShoulder = { -8, 0, 14 }, rElbow = 18,
}
local idleB = W(idleA, { root = { -4, 0, -1 }, waist = { -1, 13, 1 }, neck = { 5, -12, 0 }, lKnee = 18, rKnee = 14,
	lShoulder = { 10, 0, -15 }, rShoulder = { -10, 0, 17 }, lElbow = 38 })
def("Idle", true, IDLE, keys({ { 0, idleA }, { 1.2, idleB }, { 2.4, idleA } }))

-- WALK / JOG (authored for 16 studs/s): athletic jog. Contact, down, passing, up. Pelvis turns with the leading
-- leg, chest counter-turns, upper arms swing from the shoulder with ~65 degree elbows (arm swing about half the leg swing).
cycle("Walk", 0.6, MOVE, {
	{ 0, { lock = true, root = { -4, 8, 0 }, waist = { -6, -14, 0 }, neck = { 10, 6, 0 },
		rHip = { 34, 0, 3 }, rKnee = 12, rAnkle = 10, lHip = { -22, 0, -3 }, lKnee = 34, lAnkle = -28,
		lShoulder = { -2, 0, -8 }, lElbow = 70, rShoulder = { -50, 0, 10 }, rElbow = 55 } },
	{ 0.075, { lock = true, root = { -5, 5, 3 }, waist = { -6, -9, -4 }, neck = { 11, 4, 1 },
		rHip = { 22, 0, 3 }, rKnee = 32, lHip = { -8, 0, -3 }, lKnee = 70, lAnkle = -30,
		lShoulder = { -10, 0, -8 }, lElbow = 70, rShoulder = { -40, 0, 10 }, rElbow = 60 } },
	{ 0.15, { lock = true, root = { -4, 0, 2 }, waist = { -6, 0, -2 }, neck = { 10, 0, 0 },
		rHip = { 0, 0, 3 }, rKnee = 12, lHip = { 30, 0, -3 }, lKnee = 90, lAnkle = -10,
		lShoulder = { -25, 0, -8 }, lElbow = 65, rShoulder = { -25, 0, 10 }, rElbow = 65 } },
	{ 0.225, { lock = true, lift = 0.15, root = { -4, -5, 0 }, waist = { -6, 8, 0 }, neck = { 10, -3, 0 },
		rHip = { -22, 0, 3 }, rKnee = 20, rAnkle = -30, lHip = { 40, 0, -3 }, lKnee = 50, lAnkle = 0,
		lShoulder = { -45, 0, -8 }, lElbow = 55, rShoulder = { -5, 0, 10 }, rElbow = 70 } },
}, { { 0, "Footstep", "R" }, { 0.3, "Footstep", "L" } })

-- RUN / SPRINT (authored for 26 studs/s): anime ninja sprint. Torso pitched ~30 degrees from the waist, head up,
-- arms swept straight back and fluttering, long stride with knee drive and the heel kicking up behind at toe-off.
-- Arm angles add to the ~30 degree torso lean, so -48 local trails the hands just below horizontal.
local function sprintArms(spread, back)
	return { lShoulder = { back, 4, -spread }, rShoulder = { back + 6, -4, spread }, lElbow = 12, rElbow = 12,
		lWrist = { -25, 0, 0 }, rWrist = { -25, 0, 0 } }
end
local runContact = W({ lock = true, root = { -10, 6, 0 }, waist = { -20, -6, 0 }, neck = { 30, 4, 0 },
	rHip = { 58, 0, 4 }, rKnee = 24, rAnkle = 10, lHip = { -30, 0, -4 }, lKnee = 60, lAnkle = -40 }, sprintArms(18, -48))
cycle("Run", 0.46, MOVE, {
	{ 0, runContact },
	{ 0.0575, W({ lock = true, root = { -12, 4, 3 }, waist = { -21, -4, -3 }, neck = { 32, 3, 1 },
		rHip = { 40, 0, 4 }, rKnee = 50, lHip = { -10, 0, -4 }, lKnee = 105, lAnkle = -35 }, sprintArms(15, -52)) },
	{ 0.115, W({ lock = true, root = { -11, 0, 2 }, waist = { -20, 0, -2 }, neck = { 31, 0, 0 },
		rHip = { -10, 0, 4 }, rKnee = 20, rAnkle = -35, lHip = { 55, 0, -4 }, lKnee = 115, lAnkle = -15 }, sprintArms(19, -46)) },
	{ 0.1725, W({ lock = true, lift = 0.4, root = { -10, -4, 0 }, waist = { -19, 4, 0 }, neck = { 30, -2, 0 },
		rHip = { -38, 0, 4 }, rKnee = 70, rAnkle = -45, lHip = { 62, 0, -4 }, lKnee = 60, lAnkle = 0 }, sprintArms(21, -44)) },
}, { { 0, "Footstep", "R" }, { 0.23, "Footstep", "L" } })

-- CROUCH: ninja ready-crouch. Front foot planted (thigh 56 degrees forward), back leg kneels with the knee
-- hovering ~0.6 studs off the floor and the heel up, chest over the front knee, head level, hands ready.
local crouchA = { lock = true, root = { -14, 8, 0 }, waist = { -14, -10, 0 }, neck = { 26, 2, 0 },
	lHip = { 70, 0, -12 }, lKnee = 100, rHip = { 20, 0, 12 }, rKnee = 120, rAnkle = -40,
	lShoulder = { 30, 0, -14 }, lElbow = 70, rShoulder = { 10, 0, 18 }, rElbow = 45, lWrist = { 10, 0, 0 }, rWrist = { 10, 0, 0 } }
def("CrouchIdle", true, MOVE, keys({ { 0, crouchA }, { 1.2, W(crouchA, { waist = { -11, 0, 0 }, neck = { 24, 0, 0 }, lShoulder = { 22, 0, -15 }, rShoulder = { 30, 0, 15 } }) }, { 2.4, crouchA } }))

cycle("CrouchWalk", 0.8, MOVE, {
	{ 0, { lock = true, root = { -16, 6, 0 }, waist = { -12, -8, 0 }, neck = { 26, 3, 0 },
		rHip = { 72, 0, 8 }, rKnee = 88, rAnkle = 10, lHip = { 22, 0, -8 }, lKnee = 105, lAnkle = -25,
		lShoulder = { 34, 0, -12 }, lElbow = 60, rShoulder = { 8, 0, 12 }, rElbow = 55 } },
	{ 0.2, { lock = true, root = { -16, 0, 2 }, waist = { -12, 0, -2 }, neck = { 26, 0, 0 },
		rHip = { 48, 0, 8 }, rKnee = 95, lHip = { 62, 0, -8 }, lKnee = 130, lAnkle = -10,
		lShoulder = { 20, 0, -12 }, lElbow = 58, rShoulder = { 22, 0, 12 }, rElbow = 58 } },
}, { { 0, "Footstep", "R" }, { 0.4, "Footstep", "L" } })

-- SLIDE: feet-first, leaning back, lead leg straight, other knee up, trailing hand skims the floor.
local slideA = { root = { 55, 15, -8 }, rootPos = { 0, -1.45, 0 }, rootPos6 = { 0, -1.6, 0 },
	waist = { -28, -10, 4 }, neck = { -20, -5, 0 },
	rHip = { 35, 0, 6 }, rKnee = 8, rAnkle = 25, lHip = { 65, 0, -20 }, lKnee = 130, lAnkle = -10,
	lShoulder = { -35, 0, -30 }, lElbow = 20, lWrist = { -30, 0, 0 }, rShoulder = { 60, 0, 22 }, rElbow = 40 }
def("Slide", true, MOVE, keys({ { 0, slideA }, { 0.4, W(slideA, { root = { 53, 13, -9 }, rShoulder = { 55, 0, 26 }, neck = { -18, -5, 0 } }) }, { 0.8, slideA } }))

-- JUMP: push-off leg extends, opposite knee and arm drive up, then settles into the fall pose.
-- Arms out above shoulder height for balance (abducted ~100 degrees, elbows soft), one knee up, the other leg trailing.
local fallA = { root = { 2, 0, 0 }, waist = { 4, 0, 0 }, neck = { -6, 0, 0 },
	lShoulder = { -10, 0, -100 }, rShoulder = { -4, 0, 106 }, lElbow = 25, rElbow = 20,
	rHip = { 48, 0, 6 }, rKnee = 70, rAnkle = -25, lHip = { -8, 0, -6 }, lKnee = 40, lAnkle = -35 }
local fallB = W(fallA, { lShoulder = { -4, 0, -108 }, rShoulder = { -10, 0, 98 }, rHip = { 38, 0, 6 }, rKnee = 55, lHip = { 2, 0, -6 }, lKnee = 50 })
def("Fall", true, MOVE, keys({ { 0, fallA }, { 0.45, fallB }, { 0.9, fallA } }))

-- JUMP: arms swing back on the push, then throw up and out as the lead knee drives to the chest.
def("Jump", false, ACTION, keys({
	{ 0, { root = { -6, 0, 0 }, waist = { -10, 0, 0 }, neck = { 14, 0, 0 },
		rHip = { -25, 0, 4 }, rKnee = 10, rAnkle = -45, lHip = { 80, 0, -4 }, lKnee = 100, lAnkle = -15,
		lShoulder = { -50, 0, -25 }, lElbow = 20, rShoulder = { -50, 0, 25 }, rElbow = 20 } },
	{ 0.12, { root = { 0, 0, 0 }, waist = { 4, 0, 0 }, neck = { -2, 0, 0 }, -- apex: knees tucked, arms thrown up in a V
		rHip = { 70, 0, 6 }, rKnee = 60, rAnkle = -30, lHip = { 30, 0, -6 }, lKnee = 70, lAnkle = -35,
		lShoulder = { 10, 0, -125 }, lElbow = 30, rShoulder = { 10, 0, 125 }, rElbow = 30 } },
	{ 0.32, fallA },
}))

-- DOUBLE JUMP: tucked front flip around the body's centre, opening out at the top.
local tuck = { waist = { -28, 0, 0 }, neck = { -15, 0, 0 }, lHip = { 95, 0, -8 }, rHip = { 95, 0, 8 }, lKnee = 125, rKnee = 125,
	lAnkle = -30, rAnkle = -30, lShoulder = { 70, 0, -10 }, rShoulder = { 70, 0, 10 }, lElbow = 95, rElbow = 95 }
local flipOpen = { waist = { 6, 0, 0 }, neck = { -2, 0, 0 }, lHip = { -15, 0, -18 }, rHip = { 55, 0, 14 }, lKnee = 20, rKnee = 50,
	lShoulder = { 0, 0, -115 }, rShoulder = { 0, 0, 115 }, lElbow = 15, rElbow = 15 } -- star pose hits as the flip opens
def("DoubleJump", false, ACTION, keys({
	{ 0, spin(tuck, -30, 0.2, 1.2, 0) },
	{ 0.1, spin(tuck, -140, 0.2, 1.2, 0) },
	{ 0.2, spin(tuck, -250, 0.2, 1.2, 0) },
	{ 0.3, spin(flipOpen, -345, 0.2, 1.2, 0) },
	{ 0.45, fallA },
}))

-- LANDINGS: soft absorbs through the knees, hard is a one-hand three-point landing.
local stand = { lock = true, root = { -3, 0, 0 }, waist = { -1, 0, 0 }, neck = { 3, 0, 0 }, lHip = { 6, 0, -3 }, rHip = { 6, 0, 3 },
	lKnee = 10, rKnee = 10, lShoulder = { 4, 0, -8 }, rShoulder = { 4, 0, 8 }, lElbow = 12, rElbow = 12 }
-- Soft landing absorbs through staggered feet (left forward, right back on the ball of the foot).
local softA = { lock = true, root = { -10, 6, 0 }, waist = { -10, -6, 0 }, neck = { 16, 0, 0 }, lHip = { 45, 0, -8 }, rHip = { 22, 0, 8 },
	lKnee = 70, rKnee = 80, rAnkle = -25, lShoulder = { 18, 0, -25 }, rShoulder = { 18, 0, 25 }, lElbow = 30, rElbow = 30 }
def("LandSoft", false, ACTION, keys({
	{ 0, softA },
	{ 0.1, W(softA, { root = { -12, 6, 0 }, waist = { -14, -6, 0 }, neck = { 20, 0, 0 }, lHip = { 58, 0, -8 }, rHip = { 30, 0, 8 }, lKnee = 88, rKnee = 100 }) },
	{ 0.32, stand },
}))

local hardA = { lock = true, root = { -18, 0, 4 }, waist = { -14, 5, 0 }, neck = { 30, -4, 0 },
	rHip = { 88, 0, 14 }, rKnee = 125, lHip = { 18, 0, -12 }, lKnee = 120, lAnkle = -35,
	rShoulder = { 52, 0, 14 }, rElbow = 8, rWrist = { -50, 0, 0 }, lShoulder = { -25, 0, -60 }, lElbow = 25 }
def("LandHard", false, ACTION, keys({
	{ 0, hardA },
	{ 0.35, W(hardA, { root = { -15, 0, 3 }, waist = { -12, 4, 0 }, neck = { 27, -3, 0 }, lShoulder = { -20, 0, -55 } }) },
	{ 0.65, stand },
}))

-- ROLL: dive, tuck, full forward rotation around the body's centre, come up running.
local rollTuck = { waist = { -30, 0, 0 }, neck = { -25, 0, 0 }, lHip = { 105, 0, -6 }, rHip = { 105, 0, 6 }, lKnee = 135, rKnee = 135,
	lShoulder = { 75, 0, -10 }, rShoulder = { 75, 0, 10 }, lElbow = 100, rElbow = 100 }
local rollDive = { waist = { -25, 0, 0 }, neck = { -20, 0, 0 }, lHip = { 80, 0, -6 }, rHip = { 80, 0, 6 }, lKnee = 100, rKnee = 100,
	lShoulder = { 110, 0, -12 }, rShoulder = { 110, 0, 12 }, lElbow = 30, rElbow = 30 }
def("Roll", false, ACTION, keys({
	{ 0, spin(rollDive, -40, -1.5, 1.2, -1.2) },
	{ 0.12, spin(rollTuck, -120, -1.5, 1.2, -1.3) },
	{ 0.24, spin(rollTuck, -210, -1.5, 1.2, -1.3) },
	{ 0.36, spin(rollTuck, -300, -1.5, 1.2, -1.2) },
	{ 0.46, spin(W(rollTuck, { lHip = { 80, 0, -6 }, rHip = { 75, 0, 6 }, lKnee = 120, rKnee = 110, neck = { 10, 0, 0 } }), -350, -1.5, 1.2, -1) },
	{ 0.6, W(runContact, { root = { -14, 4, 0 }, rKnee = 50, lKnee = 60 }) },
}))

-- DASH: hard forward lean, arms swept back, legs split in a gliding lunge.
local dashA = { root = { -14, 0, 0 }, waist = { -26, 0, 0 }, neck = { 36, 0, 0 },
	lShoulder = { -82, 0, -20 }, lElbow = 6, rShoulder = { -78, 0, 20 }, rElbow = 6, lWrist = { -30, 0, 0 }, rWrist = { -30, 0, 0 },
	rHip = { 55, 0, 4 }, rKnee = 80, rAnkle = -20, lHip = { -38, 0, -4 }, lKnee = 25, lAnkle = -50 }
def("Dash", false, ACTION, keys({
	{ 0, dashA },
	{ 0.18, W(dashA, { root = { -16, 0, -3 }, lShoulder = { -88, 0, -18 }, rShoulder = { -84, 0, 18 } }) }, -- held streak pose
	{ 0.3, { root = { -10, 0, 0 }, waist = { -4, 0, 0 }, neck = { 10, 0, 0 }, lShoulder = { 10, 0, -12 }, rShoulder = { 10, 0, 12 },
		lElbow = 40, rElbow = 40, rHip = { 20, 0, 3 }, rKnee = 30, lHip = { -10, 0, -3 }, lKnee = 30 } },
}))

-- WALL RUN (wall on the right): body tilts away from the wall, feet push into it, wall-side hand reaches out.
local wrBase = { root = { -10, 0, 22 }, waist = { -4, 0, -4 }, neck = { 10, 0, -12 } }
local wallRunR = {
	{ 0, W(wrBase, { root = { -10, 8, 22 }, waist = { -4, -10, -4 }, neck = { 10, 4, -12 },
		rHip = { 40, 0, 18 }, rKnee = 25, rAnkle = 10, lHip = { -25, 0, 18 }, lKnee = 55, lAnkle = -30,
		rShoulder = { 20, 0, 75 }, rElbow = 35, lShoulder = { -62, 0, -22 }, lElbow = 14 }) },
	{ 0.11, W(wrBase, { rHip = { -5, 0, 18 }, rKnee = 20, rAnkle = -25, lHip = { 45, 0, 18 }, lKnee = 100, lAnkle = -10,
		rShoulder = { 30, 0, 80 }, rElbow = 30, lShoulder = { -66, 0, -20 }, lElbow = 12 }) },
	{ 0.22, W(wrBase, { root = { -10, -6, 22 }, waist = { -4, 8, -4 }, neck = { 10, -3, -12 },
		lHip = { 40, 0, 18 }, lKnee = 25, lAnkle = 10, rHip = { -25, 0, 18 }, rKnee = 55, rAnkle = -30,
		rShoulder = { 10, 0, 70 }, rElbow = 40, lShoulder = { -60, 0, -24 }, lElbow = 16 }) },
	{ 0.33, W(wrBase, { lHip = { -5, 0, 18 }, lKnee = 20, lAnkle = -25, rHip = { 45, 0, 18 }, rKnee = 100, rAnkle = -10,
		rShoulder = { 25, 0, 78 }, rElbow = 32, lShoulder = { -64, 0, -21 }, lElbow = 12 }) }, -- outer arm trails like the sprint
}
table.insert(wallRunR, { 0.44, wallRunR[1][2] })
local wallRunL = {}
for _, k in ipairs(wallRunR) do
	table.insert(wallRunL, { k[1], M(k[2]) })
end
def("WallRunR", true, MOVE, keys(wallRunR), { { 0, "Footstep", "R" }, { 0.22, "Footstep", "L" } })
def("WallRunL", true, MOVE, keys(wallRunL), { { 0, "Footstep", "L" }, { 0.22, "Footstep", "R" } })

-- WALL CLIMB: facing the wall, one hand reaches high while the opposite knee steps up.
cycle("WallClimb", 0.6, MOVE, {
	{ 0, { waist = { 4, 0, 0 }, neck = { 24, 0, 0 },
		rShoulder = { 165, 0, 8 }, rElbow = 20, rWrist = { 30, 0, 0 }, lShoulder = { 95, 0, -15 }, lElbow = 95, lWrist = { 20, 0, 0 },
		rHip = { 18, 0, 6 }, rKnee = 30, rAnkle = -20, lHip = { 78, 0, -6 }, lKnee = 105, lAnkle = 0 } },
	{ 0.15, { waist = { 4, 0, 0 }, neck = { 24, 0, 0 },
		rShoulder = { 135, 0, 10 }, rElbow = 50, lShoulder = { 130, 0, -10 }, lElbow = 55,
		rHip = { 45, 0, 6 }, rKnee = 70, lHip = { 50, 0, -6 }, lKnee = 75 } },
}, { { 0, "Grab", "R" }, { 0.3, "Grab", "L" } })

-- LEDGE: dead hang with fingers over the edge, legs relaxed; shimmy leads with the travelling hand.
local hang = { root = { 6, 0, 0 }, waist = { 2, 0, 0 }, neck = { 22, 0, 0 },
	lShoulder = { 170, 0, -14 }, rShoulder = { 170, 0, 14 }, lElbow = 14, rElbow = 14, lWrist = { 25, 0, 0 }, rWrist = { 25, 0, 0 },
	rHip = { 14, 0, 4 }, rKnee = 24, rAnkle = -35, lHip = { 4, 0, -4 }, lKnee = 12, lAnkle = -35 }
def("LedgeHang", true, MOVE, keys({ { 0, hang }, { 1, W(hang, { root = { 6, 0, 3 }, rHip = { 6, 0, 4 }, rKnee = 14, lHip = { 12, 0, -4 }, lKnee = 26 }) }, { 2, hang } }))

local shimmyA = W(hang, { root = { 6, 0, -5 }, rShoulder = { 165, 0, 34 }, lShoulder = { 172, 0, -6 }, rHip = { 10, 0, 14 }, lHip = { 8, 0, 4 } })
local shimmyB = W(hang, { root = { 6, 0, 4 }, rShoulder = { 170, 0, 16 }, lShoulder = { 168, 0, -22 }, rHip = { 8, 0, 2 }, lHip = { 10, 0, -10 } })
def("ShimmyR", true, MOVE, keys({ { 0, shimmyA }, { 0.25, shimmyB }, { 0.5, shimmyA } }))
def("ShimmyL", true, MOVE, keys({ { 0, M(shimmyA) }, { 0.25, M(shimmyB) }, { 0.5, M(shimmyA) } }))

-- MANTLE: pull up to the chest, press over the edge with straight arms, knee onto the ledge, rise into a crouch.
def("Mantle", false, ACTION, keys({
	{ 0, hang },
	{ 0.15, { root = { -8, 0, 0 }, waist = { -6, 0, 0 }, neck = { 20, 0, 0 },
		lShoulder = { 115, 0, -14 }, rShoulder = { 115, 0, 14 }, lElbow = 120, rElbow = 120, lWrist = { 40, 0, 0 }, rWrist = { 40, 0, 0 },
		rHip = { 70, 0, 6 }, rKnee = 95, lHip = { 20, 0, -4 }, lKnee = 40, lAnkle = -30 } },
	{ 0.3, { root = { -42, 0, 0 }, waist = { -18, 0, 0 }, neck = { 30, 0, 0 },
		lShoulder = { 35, 0, -12 }, rShoulder = { 35, 0, 12 }, lElbow = 25, rElbow = 25, lWrist = { -60, 0, 0 }, rWrist = { -60, 0, 0 },
		rHip = { 105, 0, 8 }, rKnee = 125, lHip = { 15, 0, -4 }, lKnee = 40, lAnkle = -40 } },
	{ 0.5, { lock = true, root = { -14, 0, 0 }, waist = { -10, 0, 0 }, neck = { 16, 0, 0 }, lHip = { 45, 0, -6 }, rHip = { 55, 0, 6 },
		lKnee = 75, rKnee = 85, lShoulder = { 20, 0, -15 }, rShoulder = { 20, 0, 15 }, lElbow = 40, rElbow = 40 } },
}))

-- VAULT: right hand plants, body leans left so both legs swing over to the right, land running.
def("Vault", false, ACTION, keys({
	{ 0, { root = { -28, 0, 0 }, waist = { -10, 0, 0 }, neck = { 20, 0, 0 },
		rShoulder = { 75, 0, 10 }, rElbow = 5, rWrist = { -60, 0, 0 }, lShoulder = { -10, 0, -45 }, lElbow = 30,
		rHip = { 60, 0, 6 }, rKnee = 85, rAnkle = -20, lHip = { 30, 0, -6 }, lKnee = 95, lAnkle = -30 } },
	{ 0.2, { root = { -15, -20, 35 }, waist = { -8, 10, -10 }, neck = { 12, 10, -25 },
		rShoulder = { 95, 0, 5 }, rElbow = 0, rWrist = { -70, 0, 0 }, lShoulder = { 10, 0, -80 }, lElbow = 25,
		rHip = { 70, 0, 40 }, rKnee = 30, rAnkle = -30, lHip = { 55, 0, 40 }, lKnee = 60, lAnkle = -30 } },
	{ 0.45, runContact },
}))

-- GLIDE: body near horizontal, back arched, arms spread and swept back, legs together with pointed toes.
local glideA = { root = { -55, 0, 0 }, waist = { 12, 0, 0 }, neck = { 38, 0, 0 },
	lShoulder = { 0, 15, -86 }, rShoulder = { 0, -15, 86 }, lElbow = 8, rElbow = 8, lWrist = { 0, 0, -10 }, rWrist = { 0, 0, 10 },
	lHip = { -6, 0, -4 }, rHip = { -6, 0, 4 }, lKnee = 18, rKnee = 12, lAnkle = -45, rAnkle = -45 }
def("Glide", true, MOVE, keys({ { 0, glideA }, { 0.6, W(glideA, { root = { -55, 0, 3 }, lShoulder = { 0, 10, -78 }, rShoulder = { 0, -10, 78 } }) }, { 1.2, glideA } }))

-- WALL JUMP: arms throw up and back, push leg extends off the wall.
def("WallJump", false, ACTION, keys({
	{ 0, { root = { -10, 0, 0 }, waist = { 6, 0, 0 }, neck = { -4, 0, 0 },
		lShoulder = { 120, 0, -35 }, rShoulder = { 120, 0, 35 }, lElbow = 40, rElbow = 40,
		rHip = { -30, 0, 6 }, rKnee = 55, rAnkle = -40, lHip = { 60, 0, -6 }, lKnee = 95, lAnkle = -20 } },
	{ 0.35, fallA },
}))

local AnimationLibrary = { Defs = Defs }

function AnimationLibrary.BuildOne(name, rig)
	return PoseLib.Build(Defs[name], rig)
end

-- Returns a Folder of KeyframeSequences for "R15" or "R6".
function AnimationLibrary.Build(rig)
	local folder = Instance.new("Folder")
	folder.Name = rig
	for name in pairs(Defs) do
		AnimationLibrary.BuildOne(name, rig).Parent = folder
	end
	return folder
end

return AnimationLibrary
