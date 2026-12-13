---
title: Jump and landing
date: 2026-10-13
tags: [system, animation, movement, jump]
---

# Jump and landing

Jump animations authored in Blender (see [[Blender-Animation-Pipeline|Blender animation pipeline]]), played by `StarterPlayerScripts.LocomotionController`. References: two YouTube jump breakdowns (anticipation, stretch at takeoff, tuck at the top, reach before landing, absorb on impact). No Elden Ring animation data is used.

## Clips

| Clip | Priority | Used when |
|---|---|---|
| JumpStart | Action | standing or walking jump: crouch, then stretch up with arms rising |
| JumpAir | Movement (loop) | in the air after a normal jump: knees tucked, arms out |
| Fall | Movement (loop) | real drops only (falling faster than 58 studs/s, or 0.25 s after walking off a ledge) |
| LandPrep | Movement (loop) | the last 0.2 s before touchdown: legs reach for the ground, arms rise for balance |
| HardLand | Action | impact faster than 75 studs/s: deep squat, one hand reaches down, 1 s recovery, movement slowed to 35% for 0.55 s |
| Land | Action | contact on the toes, heels drop, knees and hips absorb (lowest at 0.15 s), arms balance, settles into the idle stance at 0.6 s |
| RunJumpStart | Action | jump at 19+ studs/s: knee drive, arms up and out at the top, legs cycle, front leg reaches forward (fills the whole flight; the old version froze on one pose) |
| RunJumpAir | Movement (loop) | in the air after a running jump: split stride |
| RunLand | Action | landing from a running jump: front leg lands heel first, deep absorb in stride, keeps sprinting |
| WalkJumpStart | Action | jump while walking: plant, knee drive, both arms up, tuck |
| WalkLand | Action | landing while still moving: absorb in stride, walk continues |

## Physics and settings (top of LocomotionController)

| Setting | Value | Effect |
|---|---|---|
| RUN_JUMP_SPEED | 19 | horizontal speed that counts as a running jump |
| RUN_JUMP_HEIGHT_BONUS | 0.12 | running jumps go 12% higher (vertical speed times sqrt(1.12)) |
| RUN_JUMP_AIR_SPEED_BONUS | 0.10 | WalkSpeed +10% while airborne, reset on landing |
| FALL_SPEED | -58 | below this vertical speed the Fall pose plays; a normal jump lands at about -53 |
| LAND_SKID_TIME | 0.12 | after a running jump you keep your landing direction this long (no steering) |
| LAND_SKID_DECEL | 35 | braking during that skid |
| LAND_SKID_MIN | 8 | skid never drops below this speed |

The skid starts at your sprint speed, not the boosted air speed. If you let go of the keys while skidding, the normal stop slide takes over, so a landing never slides farther than a plain sprint stop.

User's tuning wish (2026-10-13): the landing slide should be subtle, barely noticeable but there.

## Jump wind-up (v2, 2026-10-13)

Standing jumps sit down for 0.18 s before leaving the ground (`JUMP_WINDUP`, user's choice). Moving jumps (3-19 studs/s) plant a foot for 0.1 s (`MOVE_JUMP_WINDUP`) and use WalkJumpStart (knee drive, double arm swing) and land in stride with WalkLand. The Jumping state is disabled and only enabled for the moment the controller triggers the jump from `UserInputService.JumpRequest`. Running jumps (19+ studs/s) leave at once.

## Ground fix

On landing, Roblox physics pushes the HumanoidRootPart about 0.37 studs into the ground for a few frames, which made feet sink. The `SoulsGroundFix` RenderStep raycasts down, measures how far the root sits below `HipHeight + root.Size.Y/2`, and lifts the lower body by that amount. It rises at once and drops back at 6 studs/s (it used to linger and leave the feet hovering).

This character's root joint is an `AnimationConstraint`, not a Motor6D. Its C0 cannot be written, so the fix moves `HumanoidRootPart.RootRigAttachment` instead. The code handles both rig types.

## Measured (2026-10-13)

| Test | Height | Air time | Distance | Notes |
|---|---|---|---|---|
| Standing jump | 7.31 | 0.55 s | 0 | JumpStart > JumpAir > Land > Idle |
| Walking jump (16) | 7.31 | 0.55 s | 8.8 | |
| Sprint jump (26) | 8.09 | 0.58 s | 16.6 | +0.78 high; air speed 28.6 |

- Landing foot gap: -0.06 to -0.08 studs (was -0.43 before the ground fix). Idle: +0.02.
- Holding sprint through a landing: speed dips 26 > 21.3 for a moment, then recovers.
- Releasing keys on landing: slides 5.6 studs, the same as a plain sprint stop.
- Fall pose no longer plays at the end of normal jumps.
- No errors in output.

Related: [[Movement-Animations|Movement animations]], [[Learnings|Learnings]]

## User feedback v2 (2026-10-13)

- Jump looked too fast with unnatural arms: now a clear sit-then-jump with a double arm swing (user's jump reference sheets: standing, walking, running).
- Running jump got stuck in one pose and had no landing: fixed (see RunJumpStart / RunLand).
