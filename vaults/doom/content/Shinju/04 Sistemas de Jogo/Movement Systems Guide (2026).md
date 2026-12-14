---
tags: [guide, systems]
updated: 2026-12-04
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/reference/engine/classes/ControllerManager
  - https://create.roblox.com/docs/reference/engine/classes/LinearVelocity
  - https://create.roblox.com/docs/reference/engine/classes/BodyVelocity
  - https://create.roblox.com/docs/input/input-action-system
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/scripting/security/network-ownership
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
  - https://devforum.roblox.com/t/studio-beta-avatarabilities-library-for-a-luau-based-character-controller/4403904
  - https://devforum.roblox.com/t/releasing-character-physics-controllers/2623426
  - https://devforum.roblox.com/t/full-release-input-action-manager/4965021/1
  - https://devforum.roblox.com/t/client-beta-input-action-system-is-now-available-to-publish-in-experiences/3890979
  - https://devforum.roblox.com/t/avatar-joint-upgrade-for-physically-simulated-character-movement-is-now-live/4298561
  - "[[Reference Breakdown - Movement, Flight, Water, Fishing and Ability Packs]]"
  - "[[Reference Breakdown - Gun Kits, Movement and Vehicle Systems]]"
  - "[[physics-and-states]]"
  - "[[effects-and-feel]]"
  - "[[movement-system]]"
  - https://www.youtube.com/watch?v=AmuKfijNh64
---
# Movement Systems Guide (2026)

This guide covers player movement in Roblox as of November 2026: Humanoid facts, physics movers, a state machine for advanced moves (sprint, dash, slide, wall run, climb, ledge, vault, glide, flight), exact tuning values, game feel, input, and server authority and anti-exploit. It merges five older vault notes: a tested reference controller and two breakdowns of third-party packs. Each researched claim links its source. Pack numbers are what those packs used, not engine rules. Read this first, then use "Go deeper" for full tables.

## 1. Pick the controller

| Option | Status (Nov 2026) | Use when |
|---|---|---|
| Default Humanoid + your own state machine on top | Stable | Most games. All values in this guide assume it |
| `ControllerManager` (physics controllers) | Released since 2023 | You want physics-true friction and momentum, custom gravity or wall walking |
| AvatarAbilities library (Luau controller on ControllerManager) | **Studio beta** since 18 Feb 2026 | Testing only. R15 only, input APIs will change, network ownership transfers can jitter |
| `Workspace.AuthorityMode = Server` | **Full release** 9 July 2026, opt-in | Competitive games where speed and fly hacks matter |

Sources: [ControllerManager](https://create.roblox.com/docs/reference/engine/classes/ControllerManager) · [Physics controllers release](https://devforum.roblox.com/t/releasing-character-physics-controllers/2623426) · [AvatarAbilities beta](https://devforum.roblox.com/t/studio-beta-avatarabilities-library-for-a-luau-based-character-controller/4403904) · [Server Authority release](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993)

ControllerManager basics: `RootPart`, `BaseMoveSpeed`, `BaseTurnSpeed`, `MovingDirection` (magnitude 0–1), `FacingDirection`, `UpDirection` (default 0,1,0), `GroundSensor` (SensorMode Floor), `ClimbSensor` (SensorMode Ladder), and `ActiveController` (nil disables it). Controllers: GroundController, AirController, ClimbController, SwimController. [ControllerManager](https://create.roblox.com/docs/reference/engine/classes/ControllerManager) The old "ControllerManager inside StarterHumanoid" override stopped working; you now turn off Humanoid physics and the state machine yourself (community report on the release thread, partly verified).

AvatarAbilities, for when it ships: an AbilityManager picks Abilities each frame by priority (example: FallingDown 60 beats Running 20). GroundController exposes Friction, FrictionWeight, TurnSpeedFactor. AirController exposes MoveMaxForce, TurnMaxTorque, MaintainLinearMomentum, MaintainAngularMomentum. ControllerManager runs at up to 240 Hz. Default test inputs: C crouch, Left Alt strafe, Left Shift sprint.

## 2. Humanoid facts that shape everything

| Fact | Value / rule | Source |
|---|---|---|
| WalkSpeed default | 16 | [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid) |
| JumpPower / JumpHeight | 50 / 7.2; `UseJumpPower` default true | same |
| MaxSlopeAngle | 89° | same |
| Jump speed | `sqrt(2·g·h)`; 7.5 studs at g 196.2 = about 54 studs/s | maths |
| Disable jumping | `SetStateEnabled(Jumping, false)`, not JumpPower 0 | same |
| `SetStateEnabled` | Does not replicate. Call it where the character is simulated (the owning client) | same |
| `ChangeState` | Works from the client if the client owns the character | same |
| `EvaluateStateMachine = false` | Stops forces, floor sensing and auto state changes; `Move()` still updates MoveDirection | same |
| `FloorMaterial == Air` | Cheapest airborne test | same |
| `MoveDirection` | World-space, camera-relative, unit or zero | same |
| R6 stand height | `HipHeight` is 0 on R6. Use `Left Leg.Size.Y + HRP.Size.Y/2` (3 studs) | vault test |
| R15 stand height | `HipHeight + HRP.Size.Y/2` | vault test |

Three rules from vault testing:
1. **Air control is strong.** In Freefall the Humanoid pulls horizontal velocity toward `MoveDirection * WalkSpeed`. Extra speed you set gets dragged back. Put carried speed into WalkSpeed (a momentum value), or top up velocity each frame.
2. **Use the `Physics` state when constraints own the body** (wall run, climb, ledge, mantle, vault, flight). It turns off walking force, auto-upright and jump. Leave with `ChangeState(Freefall)`.
3. **Set `AutoRotate = false`** whenever you orient the body yourself.

## 3. Movers: use the modern ones

`BodyVelocity` is deprecated. [BodyVelocity](https://create.roblox.com/docs/reference/engine/classes/BodyVelocity) Use `LinearVelocity` + `AlignOrientation`.

```lua
local lv = Instance.new("LinearVelocity")
lv.Attachment0 = rootAttachment
lv.VelocityConstraintMode = Enum.VelocityConstraintMode.Vector -- default; Plane for ground slides
lv.RelativeTo = Enum.ActuatorRelativeTo.World                   -- default
lv.ForceLimitsEnabled = false                                   -- infinite force for a short burst
lv.VectorVelocity = dir * 80
lv.Parent = root
task.delay(0.2, function() lv:Destroy() end)
```

- `LinearVelocity` defaults: mode Vector, RelativeTo World. [LinearVelocity](https://create.roblox.com/docs/reference/engine/classes/LinearVelocity)
- `AlignOrientation` in OneAttachment mode, Responsiveness 30 (normal) to 85 (fast rolls). From the flight pack.
- **Short-lived bursts are the core** of dashes, jumps and leaps. Create, run, destroy.
- Every exit path must restore AutoRotate, disable constraints, set the exit velocity and return the Humanoid to a normal state. A missed exit leaves the character tipping over in Physics.

## 4. State machine

Store the state in one character attribute (for example `MovementState`). Every state entry tears down the last state's trails and loop sounds.

| State | Humanoid | Mover | Enter | Exit |
|---|---|---|---|---|
| Normal | Running/Freefall | none | default | any other state |
| Dash | unchanged | LV (Plane on ground, Vector in air) | key, cooldown + stamina, one air dash | after dash time |
| Slide | unchanged | LV Plane + AO | key on ground at speed ≥ 18 | speed < 9, jump, floor lost |
| WallRun | Physics | LV Vector + AO | airborne, speed ≥ 12, side ray hits a wall | jump, wall lost, 1.5 s, stamina 0 |
| Climb | Physics | LV Vector + AO | airborne, front ray hits, facing and pushing | ledge found, jump kick, tired |
| Ledge | Physics | LV pull to target + AO | ledge found while falling or climbing | W or jump: mantle; S: drop |
| Mantle / Vault | Physics | root on a quadratic Bézier | ledge or vault check | curve end, keep speed |
| Glide | Freefall | velocity set per frame | key in air | key, land, wall, ledge |
| Launch | Physics | LV with manual gravity | wall jump, climb kick | after 0.22 s |

Source: the tested reference controller in [[physics-and-states]].

### Aquatic traversal and combat

Parallel DevTeam's January 2026 Shinsei showcase treats surface swimming, water walking, and diving as distinct modes. The footage shows surface swimming and, during the dive, an overhead bubble with **Water dash** and **Rush attack** prompts. [Surface swimming at 1:00](https://www.youtube.com/watch?v=AmuKfijNh64&t=60s) · [Water-walking chapter at 2:00](https://www.youtube.com/watch?v=AmuKfijNh64&t=120s) · [Underwater HUD at 7:19](https://www.youtube.com/watch?v=AmuKfijNh64&t=439s)

The developers describe these rules for the showcased build. Some abilities are blocked or behave differently underwater, earth abilities are blocked on the water surface, and swimmers are limited to light weapons. Water walking can also be disabled in some situations, particularly at low mastery. The bubble shrinks with oxygen, hits drain additional oxygen, and damage begins when oxygen runs out. The developers were still refining the oxygen feedback. [Developer showcase and description](https://www.youtube.com/watch?v=AmuKfijNh64)

For an original aquatic system, define ability and equipment permissions by movement mode. Recheck those permissions when a cast begins and when the player changes mode mid-cast. Test losing surface movement mid-fight, taking a hit near zero oxygen, and resurfacing. Give the local player a clear low-air warning that remains readable when the overhead indicator is obscured. See [[Tools, Abilities, and Cooldowns]].

## 5. Tuning values

Reference controller (tested in Studio, R6):

| Group | Values |
|---|---|
| Locomotion | Walk 16, Sprint 26, Crouch 8; ramp up 30/s, drop instantly; W double-tap window 0.3 s |
| Momentum | Added on top of WalkSpeed; max 30; decays 8/s ground, 2/s air |
| Jump | Height 7.5; coyote 0.12 s; buffer 0.12 s; double jump sets Y to 52, once, > 0.15 s after jump |
| Dash | 80 studs/s for 0.2 s with ease-out `1 − 0.35·a²` (about 14 studs); cooldown 0.6; stamina 20; +8 momentum |
| Slide | Start = horizontal + 8; slope accel 70; friction 16/s; steer 3; exit < 9; slide-jump +6; buffer 0.25 s |
| Wall run | Side rays 2.6; wall if `|normal.y| < 0.3`; speed 32; up start max(0.4·vy, 10), minus 22/s; push into wall −3; 1.5 s max; camera roll ±10° |
| Wall jump | `normal·38 + up·48 + dir·16`; 0.22 s steering lock |
| Climb | Ray 2.2; up 15, side 5, slide down 6; 1.1 s; stamina 25/s (min 15); kick `n·30 + up·40` |
| Ledge | Reach 2.4; top 0.8–3.4 above root; quick mantle under 1.2; hang 2.4 below top, 0.75 off the wall; mantle 0.5 s (quick 0.32) |
| Vault | Speed ≥ 10; ray 5.5 ahead; top 1.0–3.6 above feet; depth ≤ 5; Bézier apex top + 1.7; 0.3–0.55 s |
| Glide | Speed 34; fall capped at 8 by cancelling gravity each frame; turn 2.5 |
| Landing | Soft at fall speed > 55; hard > 95 (0.45 s lock); roll if horizontal > 14 |
| Stamina | 100; regen 30/s after 0.7 s idle |

Alternative values from the studied packs (pick by genre):

| Move | Pack values |
|---|---|
| Sprint | 27 → 42 after 2 s held; FOV +10 over 0.5 s |
| Dash split | Front 60 with a ×1.55 burst for 36% of the time, then ×0.72 carry; side 40; back 30; cooldown 0.5 |
| Slide | 25 studs in 0.4 s (62.5 studs/s), direction locked, project onto slope when `normal.Y < 0.99`, cooldown 1 s |
| Slide (arcade) | 70 + current speed, decaying to 0 over 1 s; top up velocity only when it drops below target; cancel within 0.3 s = 100 forward + 45 up |
| Wall jump chain | Forward 70, side 55, up 35, decaying per frame; 17-stud ray finds the next wall |
| Vault (two-ray) | Ray at HRP+1 forward 4 misses, ray at HRP−1.5 forward 2 hits = low obstacle |
| Flight | Cruise 100 / boost 200; bank max 38°; pitch max 55°; trails on at 35, off at 28 |
| Grapple | Range 185, speed 120, max 2 s |
| Ping compensation | `v × (1 + ping × 0.35)`, ping capped 0.2 s, then clamp horizontal 130, up 90, total 150 |

Genre presets: arcade/anime raises dash, wall-run speed and max momentum and lowers stamina costs. Grounded: sprint 22, no double jump, wall run 0.8 s, no glide.

## 6. Feel: camera, VFX, sound

| Layer | Rule |
|---|---|
| FOV | 70 base, 80 at sprint; dash kick +16 decaying exponentially. Never snap |
| Roll | Max 10–12°, eased at rate 6, away from the wall |
| Shake | Perlin rotation, 0.01 rad soft to 0.05 heavy, decay rate 6. Add a settings toggle |
| Camera height | Lerp `Humanoid.CameraOffset`: crouch −1.3, slide −1.6 |
| Camera order | `BindToRenderStep` at `Camera.Value + 1`, multiply on top of the default camera |
| Lean | Turn lean `clamp(yawRate·speed·0.006, ±0.3)` on the root joint `Transform` after the Animator |
| Dust | Emit once, `Debris` after 0.8–1.5 s, tint to the floor colour |
| Afterimages | Clone parts, Neon, transparency 0.55 → 1 over 0.35 s; 4 per dash |
| Sound pitch | Heavy 0.7, quick moves 1.1–1.25; RollOffMaxDistance 80 |
| Hysteresis | Every on/off threshold gets two values (on 35, off 28) to stop flicker |
| Springs | Drive velocity with a critically damped spring, not tweens |

Animation rules for movement clips (see [[Animation Guide (2026)]]): loops at Movement, idle at Idle, one-shots at Action. Time-scale mantle and vault clips to the physics path: `speed = clipLength / pathTime`. Match walk and run cycle frequency so they blend in phase.

## 7. Input: Input Action System

The Input Action System (IAS) replaces ContextActionService. Roblox plans to phase CAS out. [IAS client beta post](https://devforum.roblox.com/t/client-beta-input-action-system-is-now-available-to-publish-in-experiences/3890979) The Input Action Manager editor reached full release on 29 Oct 2026; that post links a separate IAS full-release post from 2026 (date unverified). [IAM release](https://devforum.roblox.com/t/full-release-input-action-manager/4965021/1)

| Piece | What it does |
|---|---|
| `InputContext` | Group of actions. `Enabled`, `Priority`, `Sink` (consume inputs at its priority) |
| `InputAction` | One mechanic. Types: Bool, Direction1D, Direction2D, Direction3D, ViewportPosition |
| `InputBinding` | One per device: keyboard, gamepad, touch. `UIButton` links a GuiButton for mobile |
| Composite binding | `Up/Down/Left/Right` (+ `Forward/Backward`) keys form a vector; leave `KeyCode` empty |
| Events | `Pressed` / `Released` (Bool only), `StateChanged` (all). For held analog input poll `GetState()` each frame |

Source: [Input Action System](https://create.roblox.com/docs/input/input-action-system). One context per mode (on foot, gliding, vehicle) and swap `Enabled` makes move sets clean. Under Server Authority, IAS is required.

## 8. Server authority and anti-exploit

The client owns its character's physics by default. It can fake position and speed. [Security tactics](https://create.roblox.com/docs/scripting/security/security-tactics)

**Option A: client-owned movement + server checks** (most games):
- Check horizontal (XZ) distance over time, not 3D, so jumps and falls do not flag. [Network ownership](https://create.roblox.com/docs/scripting/security/network-ownership)
- Average over time. A leaky-bucket counter absorbs lag bursts and catches sustained cheating.
- Exempt real teleports, dashes, grapples and vehicles explicitly. Allow for the max speed in your own config (dash 80, grapple 120).
- Never set the character's network owner from the server mid-move; constraints stutter.
- Remotes for movement VFX: allow-list effect names, rate-limit (12–40 per second per player), type-check every argument, cap numbers and strings, anchor positions within about 60 studs of the sender.
- Never let the client pick a server module or method to call, report a hit list, or set health.
- Cooldowns that matter (damage moves) live on the server, not in client `task.delay` flags.

**Option B: `Workspace.AuthorityMode = Server`** (competitive games). [Docs](https://create.roblox.com/docs/projects/server-authority)
- Setting it also enables NextGenerationReplication, PlayerScriptsUseInputActionSystem, StreamingEnabled, UseFixedSimulation, and sets SignalBehavior to Deferred.
- The client predicts and resimulates on misprediction; the server rejects invalid movement.
- Put movement logic in `RunService:BindToSimulation` in a ModuleScript that runs on both sides. Read input from InputActions, not `UserInputService` events.
- Do not use `tick()`, `os.time()` or `os.clock()` in simulation. Do not `Destroy()` or reparent inside bound functions; flag it in an attribute and act in PostSimulation.
- Sync custom state with attributes: first 64 per instance, names and strings up to 50 characters. A mismatch causes a full rollback.
- Camera data comes from `Player:GetCameraState()`.
- Constraint or BodyMover-based moves may need rework (community warning, unverified detail).
- Costs more server CPU. Mobile and console clients can lag desktop by a few days after updates.

## 9. Known limits and traps

- The HRP stays 2 studs tall during crouch and slide, so you cannot slide under low gaps without changing collision.
- Moving platforms: add the platform's velocity to wall-run and ledge targets.
- Studio-registered clip IDs do not work live. Upload every movement clip.
- Swim or move code that reads WASD keys directly breaks mobile and gamepad. Use `MoveDirection` or IAS.
- Per-frame logic uses `dt`. Frame-rate-dependent code breaks at 30 fps and on unlocked FPS.
- Third-party movement packs can hide server backdoors that only run on live servers. Read the security sections in the two breakdowns before opening any pack.
- The Avatar Joint Upgrade swaps R15 Motor6Ds for AnimationConstraints when enabled; lean code that edits `C0` will error. Write to `Transform` instead. [Joint upgrade](https://devforum.roblox.com/t/avatar-joint-upgrade-for-physically-simulated-character-movement-is-now-live/4298561)

## What changed / what's new in 2025-2026

- **Server Authority full release (9 July 2026).** Server-authoritative movement with client prediction. Opt-in. The docs page on network ownership still calls it beta; the release post is newer.
- **AvatarAbilities studio beta (18 Feb 2026, update 18 Mar 2026).** A Luau character controller on ControllerManager with crouch, strafe and sprint built in. R15 only. Not ready to ship.
- **Input Action System** moved from studio beta to publishable client beta to full release during 2025-2026. The Input Action Manager editor went fully live 29 Oct 2026. CAS is planned to be phased out.
- **Avatar Joint Upgrade (Jan 2026, Phase 1).** Default Disabled now, Enabled in Phase 2 (target H2 2026). Breaks Motor6D-based lean code.
- `BodyVelocity` and `BodyGyro` remain deprecated. Every pack that still uses them needs a LinearVelocity / AlignOrientation rewrite.

## Where the older notes disagreed

| Topic | Older claims | Which is right |
|---|---|---|
| Movers | Packs use BodyVelocity/BodyGyro; reference controller uses LinearVelocity | LinearVelocity + AlignOrientation. BodyVelocity is deprecated |
| Keeping speed in the air | "Put it in WalkSpeed" ([[physics-and-states]]) vs "top up AssemblyLinearVelocity" (Advanced Movement pack) | Both work with a Humanoid. WalkSpeed is simpler; top-up suits short bursts. With ControllerManager, use AirController momentum settings instead |
| Slide speed | 34 tested; 62.5; 70 + speed; 100 decaying | Genre choice, not a conflict. Start at the tested values |
| Jump height | 7.5 ([[physics-and-states]]) | 7.5 is that controller's config. The engine default is JumpHeight 7.2 with `UseJumpPower` true (JumpPower 50) |
| Who decides movement | "Client owns the character, never change it" ([[physics-and-states]]) | Still right in default mode. Server Authority mode now offers server-decided movement |
| Input binding | ContextActionService (Advanced Movement pack) vs Input Action System (Flight pack) | IAS. CAS is planned to be phased out |
| Eclipse resets priority and loop | Found in vault tests ([[movement-system]]) | Not documented by Roblox (unverified). Re-assert in code each play |

## Go deeper

- [[physics-and-states]] — full state machine, ledge and vault algorithms, debugging recipes
- [[effects-and-feel]] — per-move camera, VFX and sound beat sheet; remote checks
- [[movement-system]] — controls, tested results, bugs fixed
- [[Reference Breakdown - Movement, Flight, Water, Fishing and Ability Packs]] — flight, dynamic movement, traversal packs; backdoor checks
- [[Reference Breakdown - Gun Kits, Movement and Vehicle Systems]] — sliding and parkour packs; security rules
- [[Server-Side Cheat Detection Signals]] — server-side checks
- [[Animation Guide (2026)]] — priorities, timing and clips for movement animation
