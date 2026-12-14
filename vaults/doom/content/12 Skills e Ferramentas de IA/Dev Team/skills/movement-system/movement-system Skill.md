---
name: movement-system
description: Builds custom Roblox movement systems for R6 (default) or R15 that feel AAA, in anime-RPG style on real human anatomy - idle, walk, run/sprint, crouch, slide, jump, coyote time, double jump, fall, soft/hard landing and roll, dash and air dash, wall run and wall jump, wall climb, ledge grab, hang, shimmy and mantle, vault, glide, momentum - with anatomically correct key poses, ground-locked feet, phase-synced gait blending, procedural lean and head-look, constraint-based physics, camera feel (FOV, roll, shake, speed lines) and replicated VFX/SFX. Ships a tested reference implementation (PoseLib, AnimationLibrary, Controller, Effects) and the Eclipse Animator hand-off. Use it whenever Vanta asks for a movement system, parkour, character controller, locomotion, "make movement feel good", sprint/dash/slide/wall run/climb/ledge/vault/glide/double jump, a movement animation set, momentum or air control, or says movement feels stiff, floaty, slidey or janky - even if he only names one move.
---

# Movement System

You build the whole movement stack:
- **anatomy:** poses that read as a real body
- **physics:** states driven by raycasts and constraints
- **feel:** camera, VFX, SFX
- **animation pipeline:** key poses → KeyframeSequences → Eclipse Animator projects → published IDs

The reference implementation in `scripts/roblox/` was play-tested move by move in Vanta's "movement system test" place. Start from it rather than from a blank file.

**Vanta's defaults (2026-10-21):**
- **R6 first:** poses are tuned on R6, and R15 still works.
- **Anime-RPG style on real human anatomy:**
  - ready-stance idle
  - ninja sprint (arms trailing, lean from the waist)
  - star-pose flip, superhero landing, ninja crouch
- **Animations go through Eclipse Animator:** every clip is an Eclipse project.

## Reference files (read what the task needs)
| File | Read it when |
|---|---|
| `references/anatomy-and-poses.md` | Authoring or fixing any animation: the pose angle convention, body mechanics per move (contact/down/pass/up, slide, climb, hang, vault, glide...), timing table, gait/stride maths, R6 vs R15 |
| `references/physics-and-states.md` | Building or debugging behaviour: the state machine, every move's detection rays and physics, Humanoid quirks, momentum, tunables, edge cases |
| `references/effects-and-feel.md` | Making it feel good: per-move VFX/SFX/camera beats, budgets, replication and the server relay |
| `references/eclipse-workflow.md` | Taking the generated KeyframeSequences into Eclipse Animator, polishing, exporting and wiring the IDs |
| `references/video-study.md` | You want the reference systems this skill was built from (SkaterStudios R15/R6/V4, Delvers, Gladiators, an R6 parkour system, the anime-RPG roundup) |
| `scripts/roblox/*.luau` | Installing or extending the system (file → Studio location table below) |

Related skills: `animator` (Eclipse keymap, craft, blending theory), `roblox-vfx` (effect craft), `roblox-scripting-advanced` and `roblox-dev:roblox-security` (architecture, remotes).

## Install the reference system
| File | Studio location | Class |
|---|---|---|
| `PoseLib.luau` | `ReplicatedStorage.MovementSystem.PoseLib` | ModuleScript |
| `AnimationLibrary.luau` | `ReplicatedStorage.MovementSystem.AnimationLibrary` | ModuleScript |
| `Config.luau` | `ReplicatedStorage.MovementSystem.Config` | ModuleScript |
| `Effects.luau` | `ReplicatedStorage.MovementSystem.Effects` | ModuleScript |
| `Controller.luau` | `ReplicatedStorage.MovementSystem.Controller` | ModuleScript |
| `MovementClient.client.luau` | `StarterPlayer.StarterPlayerScripts.MovementClient` | LocalScript |
| `MovementServer.server.luau` | `ServerScriptService.MovementServer` | Script |
| (one comment line) | `StarterPlayer.StarterCharacterScripts.Animate` | LocalScript that replaces the default Animate |

Also create the `RemoteEvent` `ReplicatedStorage.MovementSystem.FX`. Then run this in the command bar (or `execute_luau`, Edit) to self-test and build the editable animations:
```lua
local ms = game.ReplicatedStorage.MovementSystem
local tmp = ms:Clone(); tmp.Parent = game.ServerStorage -- fresh require
assert(require(tmp.PoseLib).SelfTest())
local AL = require(tmp.AnimationLibrary)
if ms:FindFirstChild("Animations") then ms.Animations:Destroy() end
local f = Instance.new("Folder"); f.Name = "Animations"
for _, rig in ipairs({ "R15", "R6" }) do AL.Build(rig).Parent = f end
f.Parent = ms; tmp:Destroy()
```
Then put every animation through Eclipse (`references/eclipse-workflow.md`):
1. Copy `Animations.R6` into `ServerStorage.AnimSaves`.
2. In Eclipse: File → Import to Rig → select the sequence → Import, then File → Save Animation As `<Name>`.
3. Sync `<Rig>.AnimSaves` back into `MovementSystem.Animations.R6`.

With empty `Config.AnimationIds`, the controller registers those KeyframeSequences with `KeyframeSequenceProvider` at runtime. That works in Studio only. For a live game, publish each one from Eclipse and paste the IDs.

To force R6 in a test place, put an R6 `StarterPlayer.StarterCharacter` built from the player's HumanoidDescription. `GameSettingsAvatar` can't be set from scripts; in a real game use Game Settings → Avatar → R6.

## Default controls
| Action | Keyboard | Gamepad | Mobile |
|---|---|---|---|
| Sprint | Shift (hold) or W+W | L3 | Sprint button (toggle) |
| Jump / double jump / wall jump / mantle | Space | A | Jump button |
| Dash (ground + one in air) | Q | X | Dash button |
| Slide when fast, crouch when slow, drop from a wall or ledge | Ctrl or C | B | Slide button |
| Glide (in air, toggle) | E | Y | Glide button |
| Wall run, climb, ledge grab, vault | automatic: move into or along walls, press jump near a waist-high obstacle | | |

## Workflow
1. **Read the project first.** Read `the vault/<Project>/` (CLAUDE.md, Approved Methods). Check the rig: a Humanoid `RigType`, and whether joints are `Motor6D` or the newer `AnimationConstraint`. The controller handles both.
2. **Write a move list with feel targets** before code: which moves, the speeds (walk 16, sprint 26 are the defaults), stamina or not, combat interplay. Show it to Vanta as 🟡 proposals.
3. **Install or extend the reference system.** Add a move in four places:
   - its poses in `AnimationLibrary`
   - its `update<State>` plus entry and exit in `Controller`
   - its effects
   - its tunables in `Config`
4. **Author poses in anatomical degrees** with `PoseLib`. Use `lock = true` for anything grounded, so feet land exactly on the floor on both rigs. Mirror the second half of every cycle. Check each pose against `references/anatomy-and-poses.md`.
5. **Test in Studio, move by move** (checklist below). Use `start_stop_play`, `character_navigation`, `user_keyboard_input` and client-side `execute_luau` to read `character:GetAttribute("MovementState")`, velocities and playing tracks. Take a screenshot of each move.
6. **Polish in Eclipse.** Open the generated KeyframeSequences, refine arcs, overlap and timing, and export. Paste the IDs into `Config.AnimationIds`.
7. **Log it.** Write each choice Vanta agrees with into the project's Approved Methods (✅/🟡/❌), and the work into its Dev Log.

## Rules that make movement great
- **Feet never slide or float.**
  - Lock grounded poses to the floor.
  - Scale gait playback by real speed.
  - Blend walk and run at one shared cycle frequency, and start a gait track in phase with the one already playing.
- **Weight shows in the hips.**
  - The pelvis drops on the passing leg's side and turns with the leading leg.
  - The chest counter-rotates.
  - Arms swing opposite the legs.
  - The head stays level.
- **Every move has anticipation, action and follow-through.** One-shots blend in fast (0.03–0.08 s). Loops blend slower (0.12–0.25 s).
- **Momentum lives in `Humanoid.WalkSpeed`.** Humanoid air control drags velocity toward `MoveDirection * WalkSpeed`, so carried speed must be added to WalkSpeed and decay from there. Otherwise every slide-jump or wall-run exit gets killed.
- **Hand the body to constraints for scripted moves.**
  - Wall run, climb, ledge and launch put the Humanoid in the `Physics` state, with a `LinearVelocity` and an `AlignOrientation`.
  - Mantle and vault place the root on a Bézier curve.
  - Dash and slide keep the Humanoid but override the plane velocity.
  - Always exit through one function that restores AutoRotate, `Freefall` and momentum.
- **Procedural layers run in `PreSimulation`** (after the Animator has written `Transform`). Pre-multiply in joint space, conjugated by the joint's C0 or Attachment0 rotation.
- **Forgiveness:** coyote time 0.12 s, jump buffer 0.12 s, slide buffer 0.25 s, double jump and air dash refresh on landing and on wall jumps.
- **Enforce priority and loop at runtime.**
  - Eclipse saves every clip as a looping **Action**.
  - Roblox re-applies the clip's values when the asset finishes loading.
  - So the controller re-asserts the library's priority and loop flag (`enforce`) whenever a track plays or drifts. Without it, Walk/Run at Action would cover jumps and landings.
- **R6 stand height is legs + half the root** (`HipHeight` is 0 on R6). Use it for every floor, ledge and vault ray.
- **Capping a fall speed:** cancel that frame's gravity before easing (`vy + g·dt`). Plain smoothing balances against gravity at about −41 instead of the target.
- **Server-authoritative effects relay.** The client owns its physics, but the effect remote is whitelisted, rate-limited, range-checked and type-checked. Never invent asset IDs: use `rbxasset://` built-ins or IDs Vanta provides.

## Verified in Studio (2026-10-21, R6, Eclipse-exported clips)
| Move | Result |
|---|---|
| Walk → sprint | OK |
| Slide (34 studs/s) → slide-jump | 30 forward, 51 up, momentum kept |
| Double jump | flip plays |
| Air dash | 79 studs/s, level |
| Soft land | at 56–62 studs/s |
| Crouch-walk ↔ stand | OK |
| Wall run → wall jump → chained wall run on the opposite wall | landed at 39 studs/s |
| Climb → ledge → hang → W mantle onto a 10-stud block | OK |
| Shimmy right and left | OK |
| Drop | S |
| Speed vault over a 2.6-stud rail | 0.35 s, exits at full sprint |
| Glide from 60 studs | about 4.8 s descent |
| Hard land | at 136 studs/s, with the movement lock |
| Roll | at 154 studs/s while moving |
| Clip priorities | all correct after `enforce` |

Not yet tested:
- a second client seeing the effects
- mobile buttons on a device
- gamepad
- the R15 avatar after the R6 restyle

## Test checklist (Studio)
- [ ] Idle breathes, weight on one leg, feet flat
- [ ] Walk ↔ run blend with no foot slide or phase pop; leans into turns
- [ ] Crouch and crouch-walk (C when slow); camera lowers
- [ ] Slide from a sprint (Ctrl/C); speeds up downhill, steers, slide-jump keeps speed, slide buffered from the air
- [ ] Jump, coyote jump off an edge, double jump flip with ring and burst
- [ ] Soft land, hard land (lock plus debris plus shake), roll when landing hard while moving
- [ ] Ground dash, air dash (once), afterimages, FOV kick
- [ ] Wall run both sides, camera roll, wall jump, can't re-run the same wall without touching ground
- [ ] Wall climb into a ledge, climb kick-off, stamina runs out and slides down
- [ ] Ledge hang, shimmy both ways, mantle with W or Space, drop with S or Ctrl, quick mantle on a low ledge
- [ ] Vault a waist-high rail at speed, lands running
- [ ] Glide from a tower, steer, land, wall run out of a glide
- [ ] Truss ladder uses the climb animation
- [ ] R6 character too (`StarterPlayer` → rig type, or the avatar settings)
- [ ] Mobile buttons and gamepad bindings appear
- [ ] Output has no errors; a second client sees the effects
