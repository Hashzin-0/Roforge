> [!tip] Updated guide: [[Movement Systems Guide (2026)]]
# Physics and states

How the reference `Controller.luau` decides what the character is doing, and how each move is driven. Use it to build, extend or debug behaviour.

## Contents
1. Architecture and frame order
2. Humanoid facts that shape everything
3. The state machine
4. Move-by-move: detection and physics
5. Momentum, stamina, forgiveness
6. Animation playback rules
7. Procedural layer
8. Tunables (Config)
9. Edge cases and known limits
10. Debugging recipes

## 1. Architecture and frame order
```
StarterPlayerScripts.MovementClient ─ new Controller per character, Effects.Listen()
ReplicatedStorage.MovementSystem
  Config            tunables + AnimationIds
  PoseLib           poses → transforms → KeyframeSequences (R15/R6), SelfTest
  AnimationLibrary  every move's key poses; Build(rig)
  Animations/R15|R6 built KeyframeSequences (Eclipse edits these)
  Effects           VFX/SFX/HUD, Play() = local + relay
  Controller        state machine
  FX (RemoteEvent)
ServerScriptService.MovementServer  validates and relays FX
StarterCharacterScripts.Animate     empty: replaces the default Animate
```
Per frame:
1. `PreAnimation`: the Animator steps the tracks.
2. `PreSimulation`: `Controller:step` (state logic, sets constraint targets and velocities), then `Controller:procedural` (lean and head-look written on top of `Transform`).
3. Physics.
4. Render step at `Camera + 1`: FOV, roll, shake, CameraOffset, speed lines.

The client owns its character's network physics, so all movement runs locally with zero input latency. Other players see the physics and the Animator tracks replicate automatically. Only one-off effects need the remote.

## 2. Humanoid facts that shape everything
- **Air control is strong.** In Freefall the Humanoid pushes horizontal velocity toward `MoveDirection * WalkSpeed`. Any velocity you set higher gets dragged back. So carried speed goes into `WalkSpeed` (the momentum value), not just into `AssemblyLinearVelocity`.
- **`Physics` state switches the Humanoid off** (no walking force, no auto-upright, no jump). Use it whenever constraints own the body: wall run, climb, ledge, mantle, vault, launch. Leave it with `ChangeState(Freefall)`; Landed and Running follow by themselves.
- **`AutoRotate = false`** when you orient the body yourself (AlignOrientation, or CFrame on the dash).
- **Stand height:** `HipHeight + HRP.Size.Y/2` on R15. On R6 `HipHeight` is 0, so use `Left Leg.Size.Y + HRP.Size.Y/2` (3 studs).
- **`FloorMaterial ~= Air`** is the cheapest grounded test. **`MoveDirection`** is world-space and camera-relative already.
- **Jump:** `UseJumpPower = false`, `JumpHeight`. Jump speed = `sqrt(2·g·h)` (7.5 studs at g 196.2 gives 54 studs/s). `ChangeState(Jumping)` applies it and keeps horizontal velocity.
- **Default sounds** (RbxCharacterSounds) still play footsteps, jump and land from the Humanoid state. Keep them, or replace that script as well.
- **Network ownership:** never set the character's ownership from the server mid-move. The client must stay owner, or constraints stutter.

## 3. State machine
| State | Humanoid | Constraint | Enter | Exit |
|---|---|---|---|---|
| Normal | Running/Freefall/Jumping | none | default | other states |
| Dash | unchanged | LinearVelocity: Plane on the ground, Vector in the air (holds altitude) | Q, cooldown + stamina, one air dash | after DashTime: velocity kept + momentum |
| Slide | unchanged | LV Plane + AlignOrientation | slide key on the ground at speed ≥ 18, or landing with slide held/buffered | speed < 9, jump (slide-jump), slide key, floor lost |
| WallRun | Physics | LV Vector + AO | airborne, moving ≥ 12, side ray hits a near-vertical wall, not moving straight into it, not the last wall, not near the floor | jump (wall jump), wall lost, time > 1.5, stamina 0, input released, floor near, slide key |
| Climb | Physics | LV Vector + AO | airborne, front ray hits a wall, facing and pushing into it, once per airtime | ledge found → Ledge/Mantle, jump (kick), pull away, tired + 0.5 s |
| Ledge | Physics | LV pull-to-target + AO | ledge found while falling/climbing toward a wall | W hold or jump → Mantle, S or slide key → drop |
| Mantle / Vault | Physics | root placed on a quadratic Bézier | ledge or vault check | curve end → Normal with exit velocity |
| Glide | Freefall | velocity set per frame | E in the air | E, landing, wall run, ledge, dash |
| Launch | Physics | LV with manual gravity | wall jump, climb kick | after WallJumpLock (0.22 s) |

Every exit goes through `exitDriven(velocity)` (or `endSlide`, or the dash end). That restores AutoRotate, disables constraints, sets the velocity, converts extra speed into momentum and enters Normal. `enter()` tears down state-owned trails and loop sounds, and writes `character:GetAttribute("MovementState")`.

## 4. Move-by-move

**Locomotion:**
- Target speed is crouch 8, walk 16 or sprint 26.
- WalkSpeed ramps **up** at 30/s but drops instantly (snappy stops), then adds momentum on top.
- Sprint comes from Shift held, a W double-tap (0.3 s window) or a mobile toggle. The toggle clears after 0.25 s without input.

**Jump and coyote:**
- A ground jump is the Humanoid's own.
- Walking off an edge sets `coyoteUntil = now + 0.12` on Freefall-without-jump. A jump press before then sets the Y velocity to the jump speed.
- A jump pressed up to 0.12 s before landing is replayed on Landed (jump buffer).

**Double jump:**
- Allowed in the air, more than 0.15 s after the jump, once.
- It refreshes on landing and on every wall jump or climb kick.
- It sets Y velocity to 52, keeping horizontal.

**Dash:**
- Direction is MoveDirection, else the camera look.
- The root is snapped to face the direction.
- Speed is 80 with an ease-out `1 − 0.35·a²` over 0.2 s, about 14 studs.
- Exit velocity is `dir · (base + 8)`, with +8 momentum.
- In the air, Vector mode with Y = 0 gives the level "air dash" seen in the reference videos.

**Slide:**
- Start velocity = current horizontal + 8, capped at sprint + MaxMomentum.
- Each frame:
  - floor ray: lost means end, keep velocity
  - downhill acceleration = `flat(−up + n·n.y) · 70` (gravity projected onto the slope)
  - friction 16/s, faded out on steep slopes
  - steering toward MoveDirection at rate 3
- Ends below 9 studs/s (into a crouch if the key is still held).
- **Slide-jump** keeps the full slide speed plus 6 and converts it to momentum.
- Landing with slide held, or pressed within 0.25 s before landing, turns 15% of the fall speed into slide speed.

**Wall run:**
- Side rays of 2.6 studs off the root.
- Wall accepted if `|normal.y| < 0.3` and `moveDir·(−normal) < 0.75` (running along it, not into it). Also no floor within stand height + 1.5, and not the same wall as last time (dot > 0.9) until grounded.
- Run direction = the move direction projected onto the wall plane, re-projected every frame (curved walls work).
- Vertical: start at max(0.4·vy, 10), minus 22/s (a rising-then-falling arc).
- Velocity = `dir·32 + up·vy − normal·3`. The −normal keeps contact.
- AlignOrientation faces the run direction. Camera roll is ±10°, away from the wall.
- **Wall jump:** Launch with `normal·38 + up·48 + dir·16` for 0.22 s of steering immunity.

**Climb:**
- Front ray 2.2 studs.
- Needs facing (`look·−n > 0.6`) and pushing (`move·−n > 0.5`).
- Up at 15 while pushing, otherwise slides down at 6. Sideways is `right·5`, with `right = (−n) × up`.
- Stamina 25/s. After ClimbTime (1.1 s) it slides, and drops 0.5 s later.
- Ledge check runs every frame first.
- **Kick:** Launch `n·30 + up·40`.

**Ledge detection (`findLedge(pos, look)`):**
1. Chest ray (pos + 0.3 up, along look, 2.4) must hit a near-vertical face.
2. A ray at pos + 3.4 up toward the wall must **miss** (the wall ends below the reach).
3. A down ray from 3.7 above pos, 0.5 behind the face, finds the top: normal.y > 0.7, between 0.8 and 3.4 above pos.
4. A ray up from the top must miss for stand height + 1.5 (room to stand).

Below 1.2 above the root: quick mantle. Above: hang.

**Hang:**
- Target = (current x/z, top − 2.4), corrected to hold a 0.75-stud gap from the wall face.
- `LV = (target − pos)·18`, capped at 30.
- **Shimmy:** probe `findLedge` 0.9 studs to the side from the hang height. If a ledge continues there at about the same height (< 0.8), move the target `ShimmySpeed/18` that way (the pull turns that offset into ShimmySpeed), and update the ledge (it follows corners and steps).
- W held more than 0.3 s or jump: mantle. S: drop, with a 0.4 s regrab cooldown.

**Mantle:**
- Bézier from the hang position, with the control point above the start, ending on the top 1.3 studs in at stand height.
- 0.5 s (quick 0.32 s keeping run speed).
- The Mantle animation is time-scaled to the path.

**Vault:**
1. Ray at foot + 1.0 along the velocity, 5.5 studs (about 0.2 s at sprint), hits a face.
2. Down ray finds the top 1.0–3.6 above the feet.
3. Nothing in the way at top + 1.
4. Depth probes every 0.6 studs find the far edge within 5 studs. No far edge means it's a platform: jump instead.
5. Landing = far edge + 1.6, ground ray.
6. Bézier with apex top + 1.7 (`control.y = 2·apex − (y0 + y1)/2`).
7. Time = distance/speed clamped 0.3–0.55. Exit keeps the full speed.

**Glide:**
- Humanoid stays in Freefall; WalkSpeed = 34 so air control agrees.
- Horizontal velocity lerps toward `(move or look)·34` at rate 2.5.
- Fall speed: when falling faster than 8, cancel that frame's gravity (`vy + g·dt`) and ease toward −8. Plain easing balances against gravity at about −41. Rising is untouched, so a glide out of a jump keeps its height.
- Wall run and ledge grab can interrupt a glide.

**Landing classification:** `fall = −vy` of the last airborne frame.
- Over 95: roll if horizontal speed is over 14, else a hard land (0.45 s movement lock, debris, shake 0.05).
- Over 55: soft land.
- Otherwise nothing.

**Truss ladders:** the Humanoid's own Climbing state; the controller plays WallClimb at `vy/15` speed.

## 5. Momentum, stamina, forgiveness
- `momentum` (studs/s above base): set by `addMomentum(speed)` = max(current, speed − base), capped at 30. It decays 8/s on the ground and 2/s in the air. `WalkSpeed = base + momentum`. That is the whole "fluid and momentum-based" feel: chain slide → jump → wall run → wall jump without losing speed.
- Stamina 100. Dash costs 20. Wall run 12/s. Climb 25/s (minimum 15 to start). Regen 30/s after 0.7 s idle. The HUD bar hides when full and turns red under 25%.
- Forgiveness windows:
  - coyote 0.12
  - jump buffer 0.12
  - slide buffer 0.25
  - double jump and air dash reset on landing
  - double jump resets on wall jump and climb kick

## 6. Animation playback rules
- **Loops** (Idle, Walk, Run, CrouchIdle, CrouchWalk, Fall, Slide, Glide, WallRunL/R, WallClimb, LedgeHang, ShimmyL/R) go through `setLoops(weights, fade)` every frame. Missing names fade out.
  - Idle sits at **Idle** priority, always weight 1, under everything.
  - Everything else is **Movement**.
- **One-shots** (Jump, DoubleJump, LandSoft, LandHard, Roll, Dash, Mantle, Vault, WallJump) are **Action** priority through `playAction` (the previous action stops).
  - Mantle and Vault are time-scaled to their physics path: `speed = animLength / pathTime`.
- Walk and Run share a cycle frequency, and start phase-synced (the SYNC table).
- Markers: `Footstep` on gait contacts (dust when running and on walls), `Grab` on climb reaches.

## 7. Procedural layer (PreSimulation, after the Animator)
- **Turn lean:**
  - `roll = clamp(yawRate · speed · 0.006, ±0.3)`
  - Accel lean: `pitch = clamp(−accel · 0.004, ±0.15)`
  - Both smoothed, and applied to the root joint only in Normal, Glide and Slide.
- **Head-look:** camera direction in root space gives yaw (±55°) and pitch (±30°), 65%/70% on the neck and 35%/30% on the waist (R15). Only grounded Normal; skipped when the camera faces the character (|yaw| > 110°).
- Applied as `Transform = conj(q, R) · Transform`, with `q` = Motor6D.C0 rotation or AnimationConstraint.Attachment0 rotation. Pre-multiplying rotates in the parent part's space, so the animation underneath is preserved.

## 8. Tunables (Config defaults)
| Group | Key values |
|---|---|
| Locomotion | Walk 16, Sprint 26, Crouch 8, Acceleration 30, DoubleTap 0.3 |
| Momentum | decay 8 ground / 2 air, max 30 |
| Jump | height 7.5, coyote 0.12, buffer 0.12, double 52 |
| Dash | 80 for 0.2 s, cooldown 0.6, stamina 20, +8 momentum |
| Slide | min 18, boost 8, friction 16, slope 70, steer 3, exit 9, jump boost 6, buffer 0.25, fall share 0.15 |
| Wall run | ray 2.6, min speed 12, max fall 45, speed 32, time 1.5, gravity 22, start up 10, stamina 12/s, jump out 38 / up 48, lock 0.22, camera roll 10° |
| Climb | reach 2.2, up 15, side 5, slide 6, time 1.1, stamina 25/s (min 15), kick 30/40 |
| Ledge | reach 2.4, height 0.8–3.4 above root, quick mantle under 1.2, hang drop 2.4, gap 0.75, max rise 12, shimmy 6, mantle 0.5 / 0.32 |
| Vault | min speed 10, reach 5.5, height 1–3.6 above feet, depth ≤ 5 |
| Glide | fall 8, speed 34, turn 2.5 |
| Landing | soft 55, hard 95, roll min speed 14, hard lock 0.45 |
| Stamina | 100, regen 30/s after 0.7 s |
| Camera | FOV 70 → 80 sprint, dash kick +16, lean 0.006, max lean 0.3, accel lean 0.004 |

Tune for the game's genre:
- **Arcade/anime:** raise DashSpeed, WallRunSpeed and MaxMomentum, and lower the stamina costs.
- **Grounded/realistic:** Sprint 22, no double jump, WallRunTime 0.8, GlideSpeed 0.

## 9. Edge cases and known limits
- **Hitbox doesn't shrink** for crouch or slide. The HumanoidRootPart stays 2 studs tall, so you can't slide under low gaps yet. To add it, scale the HRP or use a crouch collision group plus `HipHeight` changes, and test the stand-up clearance.
- **Moving platforms:** wall run and ledge use world-space targets. On moving parts, add the part's velocity to the LV target.
- **Exploit surface:** a client can fake its own movement (as with any Roblox character). Add a server speed and teleport sanity check (the `security-qa` skill) if the game is competitive.
- **AnimationIds empty in a live game:** RegisterKeyframeSequence is Studio-only. The controller warns once. Publish from Eclipse.
- **Other players** only see temp-registered animations in Studio test sessions with real IDs.
- **Very small or large avatars:** ground lock uses default proportions. Raycast distances use `HipHeight + HRP.Size.Y/2`, so the physics adapts. The poses may need `rootPos` tweaks.
- `swoosh.wav` is no longer shipped. Built-in sounds that load: `action_jump.mp3`, `action_jump_land.mp3`, `action_footsteps_plastic.mp3`, `action_falling.mp3`, `action_get_up.mp3`, `action_swim.mp3`, `impact_water.mp3`, `snap.wav`, `button.wav`, `collide.wav`, `electronicpingshort.wav`.

## 10. Debugging recipes (Studio MCP)
- **State:** `execute_luau` on the Client: `game.Players.LocalPlayer.Character:GetAttribute("MovementState")`.
- **Sample a run:** loop 16 × 0.4 s printing the Humanoid state, velocity, WalkSpeed, `MovementVelocity.Enabled`, and the lengths of tracks with weight > 0.3 (lengths identify the animation: Walk 0.64, Run 0.5, WallRun 0.44, Climb 0.6, Fall 0.9, Slide 0.8, Hang 2.0).
- **Animations not playing:**
  - The default Animate isn't replaced.
  - AnimationIds are wrong.
  - It's a live server with empty IDs.
  - Something else plays at a higher priority (`GetPlayingAnimationTracks`).
- **Character tips over after a move:** exitDriven wasn't called (the Humanoid is stuck in Physics without AO). Every early `return` from an update must exit properly.
- **Wall run triggers on the floor:** raise the floor-proximity ray, or require `vel.Y > −WallRunMaxFall`.
