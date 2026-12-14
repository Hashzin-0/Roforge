---
title: Quickstep dodge
date: 2026-10-13
tags: [system, combat, animation, dodge]
---

# Quickstep dodge

**v3 round 2 (2026-10-15, user video + sketch):**

- **User feedback:**
  1. The A/D leg is "kinda buggy", and there's a small gap between leg and foot.
  2. The diagonals shouldn't be 45°: the user's sketch wants them closing in on the enemy, Bloodborne-like (somewhere in 45–75°).
- **Found:**
  - The trailing foot was pitched toe-down (12–40°) under a leg stretched out sideways. Seen from behind, the sole faced the camera and the foot looked folded back.
  - R15 feet are rigid blocks hinged at the ankle, so any angle between shin and foot opens a wedge. Even the idle stance has 12°/27° (left/right). In the old side steps the lead and trailing feet reached about 45–60°.
- **Fixed:**
  - New `apply()` option `P["ankle"] = [kL, kR]` (`_follow_shins`): after the IK solve, each foot turns k of the way to its shin's orientation. The ankle is lifted just enough that no corner goes under the floor, and a keyed air clearance is kept. If the foot would need a lift above 0.16, it turns less instead (a big lift flipped a knee at 161°/frame in one test).
  - The side steps use k 0.8–0.95, ramped to 0 at both ends so the clip still starts and ends on idle. None during the toe push-off.
  - Foot pitches are flatter (push 40→28°, trailing toe 12→4°, lead heel −10→−5°).
  - Hips about 0.1 higher in the stretch and brace (less knee bend = less wedge).
- **Diagonals:**
  - W+A / W+D now travel **65° off the side line** (25° off straight ahead). That's the steep line in the user's sketch, and it still reads as a sidestep rather than a forward dash. One constant on each side: `soulsanim.QS3_FWD_DIAG_DEG` and `LocomotionController.QS_FWD_DIAG_DEG`.
  - Back diagonals stay 45°.
  - Forward-left now uses the raised `dstepR` sword hold: at 65° the blade touched the floor.
- **Tested:**
  - **Blender:** ankle swing (shin vs foot up-axis) mean 23–32° over the clip (the idle is 20). Planted-foot slip at most 4.7 studs/s for a single frame. No sole under the floor. Thigh at most 57°/frame. Blade ≥ 0.32.
  - **Game, all 8 directions** (published clips):
    - the diagonals measured exactly 65° from the side;
    - distance 10 (back 8);
    - soles −0.02 to −0.04;
    - ankle gap mean 22–29° on the new clips (v2 Forward: 35, Back: 40);
    - no errors.
  - One Right test ran into the training dummies (9.44 studs); repeated in open ground it gave 9.98–10.14.
- **Ids:** re-published (12 new). The previous v3 clips are in `Backups.Quickstep_v3a`.
- **Recommendation:** the same shin-follow could close the gap on Forward/Back (35–40° mean, up to 108° on the Back clip) and the idle (27° on the right foot), but the user said those are good, so they're unchanged until the user asks.

**Version 3: sides + diagonals (2026-10-15).** User request: remake the side steps, add diagonals (W+A, W+D, plus S+A, S+D). Forward and Back stay v2 (the user said they're good).

- **References** (user's links):
  - Main reference, the only one where the legs are readable: [Bloodborne dodge with lock-on](https://www.youtube.com/watch?v=QYmvA8cyjIg) (1080p, shirtless hunter). Side step at 3.0–4.1 s, back-right diagonal at 14.2–14.8 s.
  - [Bloodborne cool sidestep](https://www.youtube.com/watch?v=IK2PLE8kEdU): the video only goes up to 720p, and the fight is too busy to read.
  - [Bloodborne dash in Elden Ring](https://www.youtube.com/watch?v=RHSL3mu4oH4) and [Erdtree Avatar, modded](https://www.youtube.com/watch?v=KhQJewqeJ1o&t=31s): both are 1080p, but cinematic, heavy on FX and boss-framed, so the legs are hidden.
- **What the reference does:**
  1. A short hunched crouch.
  2. The body shoots out low and leans hard into the step.
  3. The **trailing leg stays long and straight, its toe skimming the floor**: it is dragged, not lifted.
  4. The trailing-side arm opens out level; the lead arm tucks in front.
  5. The lead foot lands wide with the knee deep, and **the wide stance holds about 0.3 s**. Then the trailing foot steps back in.
- **Built by** `quickstep3_pose_fn` in `soulsanim.py`, with these settings:
  - names: `QS3_NAMES`;
  - trailing foot 0.95 studs out, 0.71 on back diagonals, ×0.88 when the left foot trails;
  - toe touches down at 0.42 s, steps in 0.50–0.62 s;
  - same dash profile as v2 (`QS2`), so the game's dash code is shared;
  - trailing-arm angles solved for a world direction, because the chest roll (~40°) made "out 84°" point at the sky.
- **Sword:** right / forward-right steps lean onto the sword side, and the blade went 0.5 under the floor. New hold `dstepR` (forearm up) fixes it: every blade ≥ 0.26 above the floor, 0 samples inside the body.
- **Game:** `LocomotionController` picks the clip from 8 sectors of 45° (any clip that's missing falls back to the 4-way choice); diagonals dash 10 studs. Also updated:
  - `AnimLibrary.Priority` (Action);
  - `SoundLibrary` (the side-step pattern);
  - `PublishedAnims` (12 new ids).
- **Blender checks** (`SoulslikeAnim/qs_check.py`):
  - planted-foot slip at most 3.7 studs/s for a single frame (v2: 12–17);
  - no sole below the floor;
  - thigh at most 61°/frame, at the push-off only;
  - IK reach miss at most 0.09 (the trailing leg fully straight: the toe stops a little short).
- **Game test, all 8 directions:**
  - the right published clip each time;
  - distance exact (10, back 8), direction error 0°, body turn ≤ 0.3°;
  - soles −0.03 to −0.06 (same as v2);
  - thigh ≤ 56°/frame on the new clips;
  - no script errors.
- Comparison (Bloodborne left, ours right; top = side step, bottom = back-right diagonal): ![](../references/media/quickstep-v3_vs_bloodborne.webp)
- Old v2 side clips: `ServerStorage.Backups.Quickstep_v2_sides`.
- Known limits:
  - Roblox's blocky legs read shorter than a human's, so the stretch looks more crouched than Bloodborne's.
  - Back diagonals lean less than the reference.

**Version 2 (2026-10-13, user brief "deeper, more exaggerated"):** v1 was rejected because the dip was barely visible and the arms did nothing. The user picked every v2 setting:

- Dip: 0.10 s, hips drop 1.1 studs (22% of height). Weight moves onto the push foot, hips go back, knees bend deeply, and the torso tilts toward the dodge.
- Push: the push foot stays planted while the body leaves it, then lifts at 0.135 s. The pelvis travels far, low and compact.
- Arms ("lunge balance"): the outside arm sweeps wide and back to counterbalance; the inside arm guards low and forward. The two arms do different things.
- The lead foot lands heel first at 0.30 s, already moving back with the ground (no skid). The trail foot lands at 0.42 s.
- Low recovery: the body rises gradually back into idle at 0.66 s. Movement input cancels the recovery from 0.50 s.
- Distance: 10 studs forward and sideways, 8 back. Peak speed is about 74 studs/s at 0.15 s; the dash ends at 0.48 s. Cooldown 0.6 s, i-frames 0.4 s.
- Built by `quickstep2_pose_fn` in `soulsanim.py` (`QS2` holds the timing and distances). Old v1 clips are kept in the .blend as `Old_Quickstep*`.
- Comparison: ![](../references/media/quickstep-v1-vs-v2.webp)
- Game test, all four directions: distance exact, hip drop 0.97-0.99 studs (plus the idle crouch = 1.1), median foot slip 0, one-frame spikes of 12-17 studs/s (about 0.25 studs).

Lesson: a foot that lands while the body is moving must arrive already moving back with the ground. Interpolate it along the ground-locked track plus an offset that fades out with zero slope; plain easing to a fixed spot makes it skid on touchdown.

---

Q&A (2026-10-13): "Do I get invincibility?"

- Yes. The server marks the character `IFramesUntil` = server time + 0.4 s when it receives the dodge (and the stamina is paid).
- Nothing deals damage yet, so it does nothing until a combat system checks it.
- The window starts at the key press (plus network delay), so it covers the dip and the dash, about 0-0.4 s of the 0.66 s move.
- Timings: full move 0.66 s; dip 0.10 s; dash 0.10-0.48 s (fastest at 0.15 s); you can move again from 0.50 s; next dodge after 0.6 s.

(v1 notes below)

A Bloodborne-style quickstep, not a roll. Press **Ctrl** (or gamepad **B**).

- With a direction held, you dash that way. The animation (forward, back, left or right) is chosen from the dash direction relative to where the body faces. Diagonals use the closest one.
- With no direction held, you backstep.
- The body keeps facing the same way during the dash.

## Feel (from the reference sheet)

Fast, low, compact dash. A slight dip, then a hard push off the planted foot. Little upper-body movement: hands stay in a guard and the head stays level. The body leans into the dash; a backstep leans toward the enemy instead. The lead foot plants and brakes, then you are back in the combat stance. No floating, no foot skating.

## Settings

Client settings are at the top of LocomotionController; cost and i-frames are on the server in StatsService.

| Setting | Value | Notes |
|---|---|---|
| Distance | forward 8.5, sides 8, back 6.5 studs | `DODGE_DISTANCE` |
| Timing | dip 0.05 s, full speed at 0.09 s, dash ends 0.40 s, clip ends 0.55 s | movement input cancels the recovery from 0.42 s |
| Cooldown | 0.5 s | can chain after the recovery |
| Stamina | 18 | `StatsService.DodgeCost`; the client refuses a dodge you can't pay for |
| Leg check (2026-10-15) | no knee flips in any direction. The forward dodge's push leg turns ~66 deg in one frame at the launch: that's the planted foot staying put while the body leaves at ~74 studs/s (real, not a glitch). The reach clamp first sank the swing toe 0.04-0.06 into the floor in Forward/Left; fixed (pitch-aware floor guard), re-published Quickstep Forward/Left + Death in both sets |
| I-frames | 0.4 s (`Stats.DodgeIFrames`; this table said 0.3 until 2026-10-15) | the server sets character attribute `IFramesUntil` (server time). Damage code must skip the character while `workspace:GetServerTimeNow() < IFramesUntil` |

For comparison, Elden Ring gives i-frames of: backstep 7-8 frames, Quickstep 15, Bloodhound's Step 16 (at 30 fps).

## How it works

- Movement: a `LinearVelocity` in plane mode on the root (`DodgeVelocity`), driven every frame with a speed profile that ramps up, then eases out over the square. Peak speed is about 60-66 studs/s.
- The humanoid's own steering is muted and AutoRotate is off during the dash.
- The animations are timed to that profile, so the lead foot planted at 0.28 s ends under the body with no skating.
- Dodging out of a crouch stands you up. Jumping is blocked during a dodge. Dodging while sprinting keeps the sprint afterwards.
- Clips: QuickstepForward / QuickstepBack / QuickstepLeft / QuickstepRight, made by `quickstep_keys(dl, df)` in `soulsanim.py`.
- Studio test hook: humanoid attribute `DebugDodge` (Vector3 direction; zero = backstep).

## Tested (2026-10-13)

| Dodge | Distance | Direction | Body turn | Foot gap |
|---|---|---|---|---|
| Forward | 8.4 | exact | 0 deg | -0.06 |
| Back | 6.5 | exact | 0 deg | -0.07 |
| Left / Right | 7.9 | exact | 0 deg | -0.04 to -0.19 |

- Every dodge spent 17-18 stamina and set the i-frames.
- Spamming at 0 / 0.2 / 0.6 s gave 2 dodges (the cooldown works).
- Dodging while walking or sprinting returns to that gait.
- (A first measurement showed feet at -1.0: the test ray had hit the raised spawn pad, not a real error.)

Reference: [[Animation-References|Animation references]] (Bloodborne quickstep sheet).

Related: [[Movement-Animations|Movement animations]], [[Blender-Animation-Pipeline|Blender animation pipeline]]
