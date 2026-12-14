---
title: Lock-on and training dummies
date: 2026-10-13
tags: [system, combat, camera, lock-on]
---

# Lock-on and training dummies

Elden Ring style target lock. **Q** toggles it (gamepad: right-stick click).

## Behaviour

- **Q** locks the best target in front of the camera. The score is mostly the angle from the view direction, plus distance: up to 80 studs away (was 45; raised at the user's request) and within 70 deg of the view. The target must be visible (no walls in between).
- **Q** with nothing to lock swings the camera behind the character, like Elden Ring.
- **Q** while locked releases the lock. The camera stays where it was.
- **While locked:**
  - The camera keeps the target framed, looks slightly down so you stay in view, and follows moving targets smoothly (`LOCK_ROTATE_SMOOTHNESS` 9).
  - The character turns to face the target (540 deg/s) and strafes. The loops are StrafeLeft, StrafeRight, WalkBack and Walk, picked from the movement direction relative to the body.
  - Sprinting runs where you steer, without facing the target. The lock stays, and facing comes back when you stop sprinting (the user chose Elden Ring style).
  - Crouch-walking works the same way (user request, 2026-10-13): you sneak where you steer, and the lock stays. Standing still in a crouch faces the target again. The code is the `locked` check in `LocomotionController`.
  - Dodges become directional: a sideways input gives a side step and no input gives a backstep, because the body faces the target.
  - A white dot (a small dot with a soft glow, plus a pop when acquired) marks the target's chest.
- **Switching targets (v2):** works at any speed. Sideways mouse movement adds up in one direction; at 32 px it switches once to the next target on that side of the screen. That catches a slow push, a medium flick and a hard flick alike.
  - The next switch needs the mouse to rest for 0.08 s or turn around, so one long sweep = one switch.
  - Movement idle for more than 0.5 s is forgotten, so drift never adds up.
  - Mostly vertical movement does not count.
  - Gamepad: push the right stick past 0.6, let it return under 0.3 to switch again.
  - Slow pushes need much more distance (user, twice: avoid accidental switches). `need = 160 + (32 - 160) * clamp(speed / 900, 0, 1)^2` px: 32 px for a real flick (900 px/s or faster), about 160 px for slow camera nudges. Tested: 105 px slow, 120 px at 240 px/s and a 60 px medium move at 720 px/s don't switch; a quick 75 px flick at 1500 px/s, a hard flick and a deliberate 180 px slow push do.
  - v1 (70 px within 0.15 s) was too strict: only medium flicks worked.
  - Tested: hard 200 px flick, 1.5 px/frame slow sweeps, a 12 px x 5 medium flick and a 40 px x 12 long sweep each switched exactly once in the right direction. +-3 px jitter and a mostly vertical move did not switch.
  - Studio hook: player attribute `DebugLookDelta` (Vector2) fakes mouse movement. Attribute signals are deferred, so give each frame a unique value.
- **The lock breaks when:**
  - the target dies or is removed;
  - it gets further than 100 studs away;
  - it stays hidden behind walls for 1.5 s;
  - you die or respawn.

## Files

- `StarterPlayerScripts.LockOnController`: targeting, switching, breaking, the marker. Settings are at the top.
- `ReplicatedStorage.SoulsMovement.LockOnState`: shared state (`target`, `part`, `lookDelta`, `recenter`). The camera and the locomotion read it.
- `SoulsCamera`: aims at the target while locked. Mouse movement goes to flick detection instead of turning.
- `LocomotionController`:
  - faces the target;
  - chooses the strafe loops;
  - turns off pivot turns while locked;
  - the stop slide now follows your last movement direction, not the facing (bug fix: it used to slide toward the target).
- What can be locked: any Model with a living Humanoid and the CollectionService tag `LockOnTarget`. Future enemies only need that tag.

## Training dummies

- `workspace.TrainingDummies`: Dummy1 and Dummy2 stand still (x = -9 and x = 9, z = -30). Dummy3 walks a 6-stud circle next to them at 10 studs/s.
- They are default R15 rigs, with no name or health display.
- `ServerScriptService.TrainingDummies` plays the Blender Idle and Walk clips on them (Studio only until published). It drives the walker and respawns a dead dummy after 3 s.

## Strafe animations (Blender)

- **WalkBack:** the walk played backwards in time, so the feet stay planted.
- **StrafeLeft / StrafeRight:** the hips turn 45 deg toward the travel, the chest turns back so the shoulders face the target, and the feet are staggered front/back so the 1-stud blocky feet never cross (minimum separation 1.05 studs).

## Tested (2026-10-13, scripted input)

- Standing while the walking dummy circles: camera within 5 deg of the target, body within 2 deg.
- Strafing right, left, back and forward: camera within 5 deg, body within 4 deg, and the right loop played each time.
- Sprinting sideways: body follows the run direction and the lock stays; it faces the target again 0.8 s later.
- Crouch-walking right while locked (2026-10-13): the body faced the move direction (0° off, 99° from the target) and the lock held. When the character stopped, it faced the target again. Standing strafe was unchanged (StrafeRight, facing the target).
- Dodges while locked: QuickstepLeft and QuickstepBack, still facing the target afterwards.
- Lock breaks at 70 studs, when the target is killed (and it respawns in 3 s), and after hidden 2 s (still locked at 1 s).
- Q with nothing in range: camera behind the character (0 deg).
- Switching: right → Dummy2, left → Dummy3 → Dummy1, and it stays put when there is nothing on that side.
- Studio screenshots (CaptureService) do not draw BillboardGuis, so the white dot can only be checked in play.

## Ideas

- Strafe versions of crouch-walk.
- Show the marker only when the target's centre is on screen, and try a slightly larger dot at long range.
- Lock onto other players for PvP (tag their characters).
