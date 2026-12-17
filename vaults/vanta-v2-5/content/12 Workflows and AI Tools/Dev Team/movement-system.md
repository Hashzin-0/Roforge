---
tags: [dev-team, role, movement, animation, physics, r6, eclipse]
skill: movement-system
updated: 2026-10-21
---
> [!tip] Updated guide: [[Movement Systems Guide (2026)]]
# movement-system

Back to [[Dev Team]] · works with [[animator]] · [[vfx-audio-artist]] · [[luau-engineer]] · [[game-designer]] · [[security-qa]]

**Owns how the player moves:** custom R6 (default) or R15 movement systems in anime-RPG style built on real human anatomy. That covers every move, from idle, walk and sprint to crouch, slide, jump (coyote time, double jump), fall, landings (soft, hard, roll), dash and air dash, wall run and wall jump, climb, ledge hang, shimmy and mantle, vault and glide. It also covers the physics, camera feel, VFX/SFX and the Eclipse Animator pipeline.

Skill files:
- [[movement-system Skill|SKILL]] (install, controls, workflow, rules, verified results, checklist)
- [[anatomy-and-poses]] (pose angle convention, R6-first authoring, anime staging, gait maths, timing table, fixes)
- [[physics-and-states]] (state machine, detection rays, Humanoid quirks, momentum, tunables)
- [[effects-and-feel]] (per-move camera, VFX and SFX beats, replication, budgets)
- [[eclipse-workflow]] (the verified Eclipse import → save → sync → publish steps and gotchas)
- [[movement-system video-study|video-study]] (7 reference videos)
- Code (`scripts/roblox/`): `PoseLib`, `AnimationLibrary`, `Config`, `Effects`, `Controller`, `MovementClient`, `MovementServer`

## How to use it
Ask for a movement system, a single move, or "make movement feel good", or say something feels stiff, floaty or slidey. The skill installs the reference system, adapts its tunables and poses to the game, puts the animations through Eclipse, and tests each move in Studio.

## Controls
| Action | Keyboard | Gamepad |
|---|---|---|
| Sprint | Shift or W+W | L3 |
| Jump, double jump, wall jump, mantle | Space | A |
| Dash | Q | X |
| Slide (fast) or crouch (slow), drop from a wall or ledge | Ctrl / C | B |
| Glide | E | Y |

Mobile gets touch buttons.

Wall run, climb, ledge and vault are automatic: you move into or along geometry.

## Key lessons
1. **Poses are anatomy first.** Feet are ground-locked, cycles mirror, and the pelvis turns with the leading leg while the chest counters. Arm swing is about half the leg swing. Joints stay inside human limits.
2. **R6 has straight limbs**, so silhouettes come from limb direction:
   - Put big leans in the waist and keep the root small, so the legs keep a real stride.
   - Deep bends splay each leg toward where the real foot would be, capped at 60°.
3. **Anime-RPG staging:**
   - ready-stance idle
   - ninja sprint (arms trailing just below horizontal)
   - star-pose flip
   - superhero landing
   - ninja crouch
   - dash streak pose
4. **Momentum lives in WalkSpeed.** Otherwise Humanoid air control kills slide-jump and wall-run speed.
5. **Scripted moves use the Physics state** with LinearVelocity + AlignOrientation. Mantle and vault follow Bézier curves.
6. **Eclipse forces every clip to loop at Action priority**, and Roblox re-applies that when the asset loads. The controller re-asserts each clip's real priority and loop flag every time it plays.

## Tested in "movement system test" (2026-10-21, R6, Eclipse clips)
| Move | Result |
|---|---|
| Walk → sprint | OK |
| Slide (34) → slide-jump | 30 forward / 51 up |
| Double jump | flip plays |
| Air dash | 79, level |
| Soft land | OK |
| Crouch-walk | OK |
| Wall run → wall jump → chained wall run | landed at 39 |
| Climb → ledge → hang → mantle | OK |
| Shimmy both ways | OK |
| Vault | 0.35 s at full sprint |
| Glide | about 4.8 s from 60 studs |
| Hard land | 136 |
| Roll | 154 while moving |

![[r6-sprint-gallery.webp|420]]
![[r6-wall-gallery.webp|420]]

**Bugs found and fixed while testing:**
- R6 stand height. `HipHeight` is 0 on R6, so the floor, ledge and vault rays were too short.
- Eclipse priority reset (loops at Action covered the jumps).
- Glide only capped the fall at about 41 instead of 8. The smoothing balanced against gravity.
- Vault window too strict (4 studs → 5.5).
- The R6 hard landing collapsed into a crawl (splay capped).
- Symmetric crouches read as sitting (now asymmetric).

**Not tested yet:**
- a second client seeing the effects
- a phone with the touch buttons
- a gamepad
- an R15 avatar after the R6 restyle
- publishing the clips (Eclipse → Save to Roblox needs Vanta's OK)

## In the place
| Thing | Where |
|---|---|
| System | `ReplicatedStorage.MovementSystem` (modules, `FX` remote, `Animations/R15` + `R6`) |
| Client | `StarterPlayerScripts.MovementClient` |
| Server | `ServerScriptService.MovementServer` |
| Animate | stub in `StarterCharacterScripts` |
| R6 | `StarterPlayer.StarterCharacter` (R6, built from Vanta's avatar) |
| Eclipse | rig `Workspace.MovementRig`; projects in `MovementRig.AnimSaves` (23); import sources in `ServerStorage.AnimSaves` |
| Test course | `Workspace.MovementTestCourse` |

Save the place (Ctrl+S). Eclipse projects only persist with the place file.

## Methods
- ✅ R6 rig by default. *(Vanta 2026-10-21)*
- ✅ Anime-RPG style animations based on real human anatomy. *(Vanta 2026-10-21)*
- ✅ Animations made and kept in Eclipse Animator. *(Vanta 2026-10-21)*
- 🟡 Poses authored as anatomical key poses in code, then imported into Eclipse for polish and export (instead of hand-keying 23 clips).
- 🟡 W+W and Shift both sprint; Ctrl/C is one key that slides when fast and crouches when slow.
- 🟡 Stamina gates dash, wall run and climb (100, regen 30/s).
- 🟡 Placeholder built-in sounds (`rbxasset://sounds/...`) until Vanta supplies his own whoosh, wind and impact sounds.
