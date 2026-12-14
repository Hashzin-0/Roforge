---
tags: [roblox, tower-defense, toy-room, assets, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/parts/meshes
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Toy Room TD Asset Cutlist

This is a target-specific first-pass content list for [[Toy Room Tower Defense Target]]. IDs below are internal IDs to use across the catalog, scripts, UI, and evidence log; they are not uploaded Roblox asset IDs. No assets have been created or imported. Record the actual source, dimensions, pivot, collision, dependencies, and Studio checks in [[Roblox Asset Manifest Template]].

## Board and route

| Internal ID | Asset / use | Must show | Studio verification |
|---|---|---|---|
| TD_PLAYMAT_BOARD | Playable board and winding lane | Start-to-objective route, no-build path, visible goal | Verify lane and every legal tower pad from the gameplay camera |
| TD_TOY_BLOCK_PAD | Legal tower-placement pad | Clear footprint and placement center | Confirm server occupancy/collision and exact placement transform |
| TD_TOY_CHEST_SPAWN | Enemy entrance landmark | Enemy origin, visible +X arrow, and next-wave direction | Use [[Toy Room TD Scale Landmark Recipes]]; proposed center `(-43,F+4,-28)` clears the lane buffer by 3 studs; verify spawn order, facing, and actual part extents |
| TD_PILLOW_FORT_GOAL | Objective and health feedback; [[Toy Room TD Objective Health Meter and Leak Counter Recipe]] | Goal silhouette, fixed cosmetic impact anchor, readable leak response | Verify one server-confirmed impact per accepted leak and compare chip, number, `HealthRevision`, and leak delta to [[Toy Room TD Leak and Objective Damage Feedback]]; keep route and objective counter unobscured |
| TD_RUG_BORDER_SET | Room scale and board edge | Edge of playable zone, safe camera composition | Compare the proposed 144×144 underlay and SmoothPlastic/MaterialVariant floor options in [[Toy Room TD Floor, Rug, and Plank Recipes]]; keep decor outside path and pads |
| TD_TOY_BED_EDGE | Room-scale landmark | Partial bed silhouette beyond the mat | Use [[Toy Room TD Scale Landmark Recipes]]; preserve route/pad sightlines and keep it non-colliding |
| TD_TOY_SHELF_SET | Background landmark | Toy-room depth and orientation cues | Use the proposed 50×68×14 shelf recipe in [[Toy Room TD Scale Landmark Recipes]]; keep it non-colliding and in camera frame |

## Four towers

| Internal ID | Tower and role | Required dependencies | Studio verification |
|---|---|---|---|
| TOWER_BUTTON_POPPER | Single-target starter | Model, cap-plus-single-tube silhouette, real shop icon, placement ghost, attack, upgrade states | Follow [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]]; map icon by stable ID and verify aim/range/single-target hit |
| TOWER_BLOCK_LOBBER | Splash damage | Model, cube-plus-angled-cradle silhouette, real shop icon, projectile, impact burst, splash-radius ring, upgrade states | Use [[Toy Room Block Lobber Projectile and Splash Readability]] and the tower icon workflow; verify arc/impact/radius without obscuring enemy count |
| TOWER_BUBBLE_BLOWER | Slow/control | Model, tank-plus-open-loop silhouette, real shop icon, bubble effect, slow indicator, upgrade states | Use the tower silhouette brief and workflow; confirm icon identity separately from the server-applied slow duration/speed |
| TOWER_TOY_TRAIN | Support aura | Model, engine-plus-connected-car silhouette, real shop icon, level-scaled aura ring, affected-tower badge/list, upgrade states; [[Toy Room TD Toy Train Aura Membership and Feedback]] | Use [[Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback]]; check server member set, strongest-source overlap, ring fit, device readability, and lane visibility |

## Enemies, UI, and feedback

| Internal ID | Asset / use | Dependencies | Studio verification |
|---|---|---|---|
| ENEMY_WINDUP_BEETLE | Baseline enemy | Rig/model, walk, leak, defeat, icon if shown; proposed `3.2 × 1.9 × 3.6` bounds in [[Toy Room TD Enemy Silhouette and Geometry Recipes]] | Compare route progress with server state and read shell/head/leg silhouette on the playmat |
| ENEMY_TOY_RACE_CAR | Fast enemy | Model, drive/roll motion, leak, defeat; proposed `3.6 × 1.65 × 4.4` bounds in the enemy silhouette recipe | Verify turn/corner behavior and movement speed on authored waypoints |
| ENEMY_TIN_SOLDIER | Durable enemy | Rig, walk, hit, defeat; proposed `2.8 × 4.8 × 2.2` bounds in the enemy silhouette recipe | Confirm health bar and body/hat silhouette at gameplay distance during multiple attacks |
| ENEMY_JACK_SWARM | Small-group enemy | Compact model, spawn cadence, defeat effect; two unselected `1.6`-stud silhouette options in the enemy recipe | Verify count, separation, path readability, and performance in the busiest wave |
| ENEMY_PLUSH_BOSS | Boss | Larger model, telegraph, health bar, arrival/result cue; two unselected silhouettes sharing a proposed `4.4 × 4.8 × 3.8` envelope | Test boss health and progress with the recorded Wave 10/15 roster; make sure the boss shape does not hide the route |
| TD_ENEMY_HEALTH_DISPLAY | Per-enemy/boss HP presentation | Server health/max-health snapshot, revision, `HealthAnchor`; [[Toy Room TD Enemy Health Bar Recipes]] and [[Toy Room TD Enemy Health Bar Damage Motion Recipe]] | Compare 64×10 ordinary and 128×14 boss candidates, immediate/trailing damage motion, visibility/depth options, dense-wave legibility, and grayscale on target devices |
| TD_TOWER_CATALOG_ICONS | Four real shop images | Stable tower IDs; [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]]; [[Workflow - Build and Verify Toy Room TD Tower Icons]] | Each image maps to its model/ID and remains distinguishable in grayscale, at proposed small-card sizes, and in the actual phone UI |
| TD_WAVE_HUD | Wave strip, objective health, currency, start/fast-forward state, and result layout; [[Toy Room TD Result Screen Visual Recipes]] | Server round state, generation, and one terminal ResultId/revision | Use [[Toy Room TD HUD and Tower Panel Layout]], [[Toy Room TD Objective Health Meter and Leak Counter Recipe]], and [[Toy Room TD Objective Failure and Result Ordering]]; compare every result value to the server on landscape, portrait, and gamepad |
| TD_SESSION_UI | Ready/start, active session, pending/rejected start, and post-result next action | SessionId/RoundId/revision, server eligibility, and selected join/departure policy | Use [[Toy Room TD Lobby, Ready, and Session Lifecycle]]; test mouse/touch/gamepad and late-join/departure paths before calling this built |
| TD_TOWER_CATALOG_AND_PANEL | Four tower cards plus selected-tower/upgrade inspector; [[Toy Room TD Tower Card State Visual Recipes]] and [[Toy Room TD Selected Tower Inspector Visual Recipes]] | Stable tower IDs, current level, target mode, next cost/effect, server acceptance; [[Toy Room TD Tower Upgrade Progression and Data Contract]] | Check icon/name/cost mapping, exact next-level delta, current/next comparison, separate focus/selection, unaffordable/locked/pending/rejected/max-level feedback, close behavior, and lane visibility |
| TD_TOWER_UPGRADE_DATA | Server tower-definition table and per-instance level state | Build cost, three levels, 70/120 upgrade prices, canonical level stats, balance version, server request/result revisions | Validate the table against the target and run [[Workflow - Build and Tune Toy Room TD Tower Upgrades]]; every proposed level-2/3 value remains untested |
| TD_TRAIN_AURA_FEEDBACK | Level-scaled Train range ring, buffed-tower marker, and selected Train member list | Server membership revision, canonical radius and support multiplier, eligible tower IDs | Use [[Toy Room TD Toy Train Aura Membership and Feedback]]; compare visible ring/badges/list against the exact server set, including zero and overlapping support |
| TD_RANGE_AND_TARGET_UI | Radius, target mode, placement preview, selected target indicator, and selection overlay; [[Toy Room TD Targeting Mode Selector Visual Recipe]] and [[Toy Room TD Selected Target Indicator Visual Recipes]] | Selected tower ID, current level, next cost, canonical pad/tower state; [[Toy Room TD Targeting Mode and Priority Contract]]; [[Toy Room TD Tower Range Visualization Recipes]] | Check mode allow-list/default, accepted/rejected revision, attack-versus-support range distinction, selection/deselection, focus, target cleanup, and path visibility |
| TD_PLACEMENT_FEEDBACK | Valid/invalid ghost, selected-pad cue, and reason; [[Toy Room TD Placement Preview Visual Recipes]] | Server accept/reject result and request ID | Compare the proposed translucent/outline/footprint paths; keep preview local, present the server reason after rejection, and confirm local input is not treated as final authority |
| TD_ATTACK_AUDIO_VFX | Four distinct tower signatures plus attack VFX | Committed tower attack, server-resolved impact, applied slow, and support-state events | Use [[Toy Room TD Tower Attack Audio Signatures and Layering]]; match sound to the exact event and test rate/caps so attacks do not mask enemies or alerts |

Use [[Workflow - Build and Tune the Toy Room Tower Defense]] to test assets together with wave load. Keep art, collision, animations, and effect layers in the manifest; profile wave 11, 13, and 15 after integration.

Use [[Toy Room TD Playmat Dimensions and Route Blockout]] for the proposed board bounds, ordered lane waypoints, and pad centers. Use [[Toy Room TD Fixed-Lane Enemy Movement]] to verify enemy speed, turn behavior, route progress, and leak states. The dimensions and movement are concept-only until measured in Studio; record actual asset bounds and collision in the manifest.

Use [[Toy Room TD Enemy Animation and Movement Sync]] and [[Workflow - Author and Verify Toy Room TD Enemy Animations]] to plan the five enemy rig/clip sets, movement-speed presentation, interruptions, and defeat/leak cues. The mapping is proposed; no animation assets have been authored or imported.

Use [[Toy Room TD Enemy Silhouette and Geometry Recipes]] before detailed enemy rigging. It provides exact unbuilt bounds and three mesh/part construction paths without selecting a final appearance; check the proposed shapes against TD-ANIM-01 and the target camera later.

Use [[Toy Room TD Enemy Audio and Spatial Mix]] and [[Workflow - Build and Verify Toy Room TD Enemy Audio]] for the enemy event cue map, asset permission record, category controls, voice limits, and device mix checks. Audio assets and TD-AUDIO cases remain unselected/unrun.

Use [[Toy Room TD Tower Attack Audio Signatures and Layering]] and [[Workflow - Build and Verify Toy Room TD Tower Attack Audio]] for per-tower launch/result cues and the maximum-cadence sound budget. Cues/assets are proposals; all TD-TOWER-AUDIO cases remain planned and unrun.

Use [[Toy Room TD UI and Wave Feedback Audio]] and [[Workflow - Build and Verify Toy Room TD UI and Wave Feedback Audio]] for input focus, accepted/rejected actions, wave countdown, reward aggregation, and terminal result cues. Keep all cue values and TD-UI-AUDIO cases untested/planned.

Use [[Toy Room TD HUD and Tower Panel Layout]] and [[Workflow - Build and Verify Toy Room TD HUD]] for responsive wave/status, tower catalog, selection/upgrade, and result screens. All screen proportions and TD-HUD cases remain proposed/planned.

Use [[Toy Room TD Material Palette and PBR Transfer]] for proposed material-family colors and surface selection, then [[Workflow - Match a Toy Room TD Material from Blender to Studio]] to compare the final source with an imported Studio result. Record values and map sizes in the asset manifest; do not treat the current palette as approved.

Use [[Toy Room TD Primitive Prop Geometry Recipes]] for the proposed no-upload pillow, tower cap, and block-toy constructions. Part/MeshPart visual quality and collision fit remain unverified.

Evaluate the board and tower material colors with [[Toy Room TD Lighting and Playmat Readability]] in the default gameplay camera before freezing the asset palette.

**Back:** [[Genres Index]]
