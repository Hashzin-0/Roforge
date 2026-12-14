---
title: Movement animations
date: 2026-10-12
tags: [animation, movement, system]
aliases: [Locomotion]
---

# Movement animations

Since 2026-10-13 every clip comes from Blender: [[Blender-Animation-Pipeline|Blender animation pipeline]]. The code-built IK clips in AnimLibrary are only a fallback.

Original souls-style movement (heavy, grounded, slight forward lean), inspired by the feel of Elden Ring but not copied from it.

## Clips (13)

| Clip | Type | What it does |
|---|---|---|
| Idle | loop, full body | slow breathing: chest rises, shoulders lift, weight on one leg; plays 1.8x faster when stamina is under 35% |
| Walk | loop, Blender | slow deliberate walk-paced steps (0.67 s cycle) at speed 13; feet slide a little by the user's choice |
| Sprint | loop, Blender | 26 studs/s, deep lean, big arm pump, high knee recovery |
| WalkStart / SprintStart | upper body only | push-off lean and arm swing layered on top of the gait |
| PivotLeft / PivotRight | upper body only | hard 180 turn: torso leans into the turn and leads with the shoulders |
| WalkStop | full body | brace step, catch step, settle into idle |
| SprintStop | full body | skid with the lead leg braced, absorb, heavy breath |
| CrouchEnter / CrouchExit | full body | drop into the crouch with a small overshoot / push back up |
| CrouchIdle | loop | low stance with breathing |
| CrouchWalk | loop, Blender | calm low sneak (0.8 s cycle) at speed 8; feet slide a little by choice |

## How it works

- Gaits are generated with two-bone leg IK (see [[2026-10-12-ik-generated-gaits|the decision]]). A planted foot is pinned to the ground; a swinging foot follows a curve that lands already moving back (leg retraction); the foot rolls heel, flat, toe.
- Every size scales with the character's measured leg length, so any R15 avatar works.
- Playback rate = actual speed / design speed, so feet stay planted at any speed.
- Starts and pivots only drive the upper body, so the legs never stop stepping while Roblox moves the character at full speed.
- Jump, fall, climb and swim are left to Roblox's default animations.

## Turning and stopping

- Turning is Roblox's normal turning in every state (a limited sprint turn rate was tried and removed on request, 2026-10-12). Measured: 90 deg in 0.10 s, about 180 deg in 0.27 s.
- Letting go of the keys does not stop dead: the character slides along its facing and brakes (`SLIDE_DECEL` = 120 walk, 59 sprint, 70 crouch, studs/s per second; lower = longer slide). Measured: 5.6 studs in 0.43 s from a sprint, about 1 stud from a walk. The stop animation plays the moment the keys are released.
- Input comes from Roblox's PlayerModule when it exists, otherwise from WASD / arrows / gamepad directly (some Studio test sessions have no PlayerModule; waiting for it used to freeze the whole controller).

## Controls

- C: crouch toggle. Left Shift: sprint (also stands up from crouch). Jumping or falling cancels crouch.
- Other scripts can crouch with `humanoid:SetAttribute("RequestCrouch", true)` (for a mobile button).

## Files in Studio

- `ReplicatedStorage.SoulsMovement.AnimLibrary`: poses, gait settings (`AnimLibrary.Gaits`), IK and builder.
- `StarterPlayerScripts.LocomotionController`: state machine, crouch, footstep sounds, `PUBLISHED_IDS`.
- `ServerStorage.SoulsAnimSaves`: ready-to-publish copies of all clips.
- `ServerStorage.Backups.Crouch_v2_backup`: the old crouch script, disabled.

## Tuning

- Gait feel: `AnimLibrary.Gaits` (cycle time `T`, hip height `h`, `lift`, `lean`, arm swing).
- Turn sensitivity: `PIVOT_ANGLE` (130) and `PIVOT_COOLDOWN` in the controller.
- Crouch speed: `CROUCH_SPEED` (8). Walk speed 13 (`StatsService`).
- Spamming Shift or C no longer restarts clips: ground loops keep running at zero weight and crossfade; transitions do not restart themselves; crouch toggles instantly; when toggled again within 0.4 s it skips the enter/exit clip and blends straight to the pose (a cooldown felt laggy to the user).

Related: [[Movement-Test-Results|Movement test results]], [[Publishing-Animations|Publishing the animations]], [[Game-Scripts|Game scripts]]

## Bug fixes 2026-10-21 (user video: "A→W or D→W stops sprinting"; "attacking while walking, the animation freezes")
- **Key swap stopped the sprint:** letting go of A a moment before pressing W gave a few frames with no input, so LocomotionController played SprintStop and then SprintStart. Now a stop only plays after `STOP_GRACE = 0.12` s without input (`inputLostAt`, `stopWanted`); input back sooner keeps running with no transitions. Test: left → 3 frames nothing → forward: no transitions, speed 25–26 throughout; a real release still plays SprintStop at 0.15 s.
- **Frozen recovery while walking:** after an attack's `cancel` time the lock ends and you walk again, but the attack clip (Action3) kept playing its recovery pose over the walk until its end. CombatController now stops the attack (0.2 s fade) once `cancel` has passed, no next hit is buffered and the player is steering (`MoveDirection` > 0.1). Test: Light1 and Heavy1 while holding forward: the walk takes over at ~0.9–1.0 s at speed 12–13; light combo and heavy chains unchanged. Moving out of the recovery ends the combo (Elden Ring does the same).

### Bug fix 2026-10-22: sword drops off the shoulder when tapping WASD fast (greatsword)
- **Cause:** in quick start/stop crossfades our tracks' weights briefly sum to < 1 (or all stop for a frame), and Roblox fills the rest from lower priorities: the default `Animate` script's idle/walk (Core/Idle priority, arm hanging). The Grip sits straight in that bare hand, so the greatsword swung down to the ground (the longsword's rest looks like that anyway, so it never showed).
- **Fix (LocomotionController):** (1) a `BaseHold` track = this weapon's Idle at **Core** priority, always playing, rebuilt on weapon swap: any gap now shows the held pose; (2) the character's default `Animate` LocalScript is disabled on spawn and its tracks stopped (its face "mood" track stays: face only).
- **Test (real key presses through the Studio input tool, 12 s of WASD taps):** before, 7 frames with the blade below 10° (lowest −10°, only Animate's Core track playing); after, 0 frames (lowest 31°).
- Side effect to watch: the default Animate also did climbing/swimming/tool poses; our controller has no climb/swim clips.
