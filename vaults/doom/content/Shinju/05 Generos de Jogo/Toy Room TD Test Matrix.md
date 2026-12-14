---
tags: [roblox, tower-defense, testing, test-matrix, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/reference/engine/enums/QualityLevel
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/reference/engine/classes/Model
  - https://create.roblox.com/docs/reference/engine/classes/PVInstance
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/reference/engine/classes/Animator
  - https://create.roblox.com/docs/reference/engine/classes/AnimationTrack
  - https://create.roblox.com/docs/reference/engine/classes/AnimationController
  - https://create.roblox.com/docs/reference/engine/enums/AnimationPriority
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/reference/engine/classes/Highlight
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/UIListLayout
  - https://create.roblox.com/docs/reference/engine/classes/UIGridLayout
  - https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint
  - https://create.roblox.com/docs/reference/engine/classes/UIAspectRatioConstraint
  - https://docs.blender.org/manual/en/5.2/render/cameras.html
  - https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html
  - https://docs.blender.org/manual/en/5.2/render/output/properties/output.html
  - https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html
  - https://docs.blender.org/manual/en/5.2/modeling/modifiers/generate/bevel.html
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/ui/labels
  - https://create.roblox.com/docs/reference/engine/classes/ImageLabel
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/classes/Debris
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/production/localization
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/input/input-action-system
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/reference/engine/classes/UserInputService
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams
  - https://create.roblox.com/docs/performance-optimization/identify
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/scripting/security/network-ownership
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
  - https://create.roblox.com/docs/reference/engine/classes/Workspace
  - https://create.roblox.com/docs/reference/engine/datatypes/Vector3
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/parts/meshes
  - https://create.roblox.com/docs/art/modeling/surface-appearance
  - https://create.roblox.com/docs/art/modeling/texture-specifications
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Toy Room TD Test Matrix

These are planned cases for the four-tower/15-wave target. The Version A stats are untested; do not record a pass until the case is run against a named configuration. Use [[Roblox Playtest and Tuning Run Log Template]] with [[Workflow - Build and Tune the Toy Room Tower Defense]].

## Placement, upgrade, and target rules

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-PLACE-01 | Place on a valid free pad with enough currency | Server accepts once, charges exact catalog cost, and replicates one tower | Server & Clients; log currency and instance count |
| TD-PLACE-02 | Place on path, outside pad, occupied pad, or with insufficient funds | Server rejects each case without charge or extra tower | Client/server; capture reason and Output |
| TD-PLACE-03 | Submit two near-simultaneous requests for one pad | At most one request claims the pad and one charge occurs | Multi-client; record owner and currency |
| TD-PLACE-04 | Send unknown tower ID, forged cost, or out-of-range transform | Server uses catalog values and rejects invalid request | Client/server; record payload/result |
| TD-UPGRADE-01 | Upgrade a selected tower with enough currency | One server upgrade applies the documented next level and cost | Server & Clients; record level and balance |
| TD-UPGRADE-02 | Repeat upgrade, use stale tower ID, or insufficient funds | No duplicate level or charge; visible rejection state | Client/server; capture selected tower and log |
| TD-TARGET-01 | Exercise First, Last, Closest, and Strongest against distinct targets | Each mode selects by its documented rule, not an incidental instance order | Server test; log route progress/health/distance |
| TD-TARGET-02 | Let a target die or leave range during tower attack | Tower reacquires or idles without stale damage | Server & Clients; record target IDs and health |
| TD-TARGET-03 | Repeat First/Last/Closest/Strongest with equal primary values and different instance/query return order | The documented stable tie-break selects the same enemy on every run | Server test; capture stable IDs, priority fields, and query result order |
| TD-TARGET-04 | Place a non-box-shaped target part whose bounding box overlaps the radius while its aim point is just outside range | Broad-phase candidate is rejected by the exact server range check | Server test; capture query volume, aim-point distance, and selected target |
| TD-TARGET-05 | Kill or leak a cached target between acquisition and the tower's scheduled attack | Dead/removed target receives no damage; reacquisition cannot add an extra attack | Server test; capture target ID, attack deadline, retarget, and health |

## Tower attack effects

These cases are planned and unrun. Use [[Workflow - Verify Tower Defense Attack Effects]] after choosing the server attack/effect policy.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-EFFECT-01 | Resolve a traveling projectile after its target dies, leaks, or leaves range | The written impact policy is followed; a defeated/leaked enemy receives no later damage or duplicate reward | Server & Clients; capture attack ID, target state, impact time, health, and rewards |
| TD-EFFECT-02 | Test splash at the radius edge, with the primary target, overlapping targets, and multiple body parts | Exact eligible enemies are damaged once per attack ID under the configured falloff/cap | Server test; capture center, target positions, damage, and processed IDs |
| TD-EFFECT-03 | Apply one slow, refresh it, overlap it with a second slow, then let each expire | The selected strongest/refresh/stack policy is honored, movement returns to the derived base speed, and route timing follows actual movement | Server & Clients; capture effect source, expiry, speed, progress, and leak result |
| TD-EFFECT-04 | Move a tower into and out of a support aura; then upgrade or sell the aura source | Effective stats recalculate from base values and current sources without compounding stale modifiers | Server & Clients; capture base/effective cadence, aura membership, and attack times |
| TD-EFFECT-05 | Overlap two aura sources and then remove one | The written stack/cap rule is stable and removing a source restores exactly the remaining contributions | Server test; capture source set and derived tower stats |

## Projectile simulation and reconciliation

These cases are planned and unrun. Use [[Server-Owned Projectile Simulation and Client Presentation]] and [[Workflow - Build and Verify a Server-Owned Projectile]] after the Block Lobber's impact policy is selected.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-PROJ-01 | Fire a swept projectile through a thin blocker and compare short/long server frames | The first eligible collision follows the authored policy; a fast shot does not pass through static geometry between segment endpoints | Server & Clients; capture prior/next position, sweep result, deltaTime, and hit ID |
| TD-PROJ-02 | Start the cast overlapping a blocker or target, then repeat with a clear muzzle | Initial overlap is handled by the explicit spawn rule; the clear launch follows normal sweep behavior | Server test; capture launch point, overlap query/result, and attack state |
| TD-PROJ-03 | Let a locked target die or leak before impact, then repeat with another live target crossing the path | Damage follows the selected lock/retarget/current-world policy; ineligible enemies are not damaged or rewarded twice | Server & Clients; capture attack ID, target/life state, path, impact, health, and reward |
| TD-PROJ-04 | Repeat direct impact, splash overlap, and duplicate collision callbacks for the same attack | One-hit, splash, and penetration rules are honored by server attack/target IDs | Server test; capture processed IDs, target set, health changes, and reward count |
| TD-PROJ-05 | Delay launch visuals, deliver impact after visual timeout, and transition rounds before a stale cosmetic arrives | Server outcome is unchanged; clients retire/reconcile by attack and round ID without reviving stale effects | Network Simulator; capture message order/delay, IDs, visual state, and server result |
| TD-PROJ-06 | Remove the source tower, end the round, expire, and impact projectiles in separate runs | Each lifecycle path follows the written cancel/continue policy and releases projectile state/resources once | Server & Clients; capture active-record, instance, connection, and effect counts |
| TD-PROJ-07 | Compare a busy wave using server physical projectiles, server sweeps, and local cosmetic trajectories | Gameplay outcomes match each authored collision policy; server query/physics time, replication, and client cost are recorded before selecting a model | Studio server/client MicroProfiler; capture build revision, active counts, query/physics time, replication, and device profile |

These additional arc cases are planned and unrun. Use [[Tower Defense Projectile Arc and Aiming Recipes]] and [[Workflow - Tune a Tower Defense Projectile Arc]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-ARC-01 | Fire at a fixed near/far aim point and different elevations using named flight times | Derived launch velocity reaches the authored endpoint when unobstructed and remains under configured speed/arc bounds | Server test; capture muzzle, aim point, gravity, flight time, velocity, apex, and endpoint |
| TD-ARC-02 | Let a waypoint enemy continue, turn, slow, die, and leak before the predicted impact time | The selected launch-lock/path-prediction/guided/miss policy runs consistently from server state | Server & Clients; capture route progress, predicted point, target state, and final result |
| TD-ARC-03 | Sweep an arc near thin/curved blockers with varied update intervals and maximum-wave load | Collision outcome stays within the recorded chord-error tolerance and no selected blocker is skipped | Server MicroProfiler; capture interval, acceleration, bound, cast count, blocker, and result |
| TD-ARC-04 | Repeat splash on a floor/wall and enemy surface where projectile center differs from surface contact | Splash uses the documented center and damages each eligible enemy once | Server test; capture cast result position, projectile center, chosen center, target set, and health |
| TD-ARC-05 | Change workspace gravity in a test place, then run a custom projectile acceleration while unrelated physics objects remain | The projectile follows its selected acceleration without unexpectedly changing a global workspace property | Server & Clients; capture Workspace.Gravity, custom acceleration, trajectory, and unrelated object behavior |

## Projectile VFX and readability

These cases are planned and unrun. Use [[Toy Room Block Lobber Projectile and Splash Readability]] and [[Workflow - Build and Verify a Roblox Projectile Visual]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-VFX-01 | Compare launch/travel visuals to blocker, miss, and confirmed enemy-impact results | Travel never looks like a confirmed hit; contact/splash cues appear only for the matching server state | Server & Clients; capture attack/round IDs, server result, and visual timeline |
| TD-VFX-02 | Change server splash radius and center, then inspect the ring at floor, wall, and enemy-surface impacts | Ring diameter and location follow the selected gameplay radius/center; non-splash impacts have no damage-radius cue | Server test; capture configured radius, impact location/normal, mesh size, and target outcomes |
| TD-VFX-03 | Run peak-wave overlaps with all towers firing, first at high then low graphics quality | Enemy counts, lane turns, health bars, and HUD stay readable; low-cost variant remains understandable | Studio quality/device simulation; capture peak wave, device, frame profile, and screenshots |
| TD-VFX-04 | Enable reduced motion and compare standard/reduced projectile effects | Continuous rotation and optional rapid motion are removed while confirmed impact/radius state remains clear | Client preference run; capture preference, before/after, and visible state indicators |
| TD-VFX-05 | Deliver late, duplicate, expired, and old-round impact events while visuals are pooled/reused | Stale effects are retired; no previous trail or burst reappears and server health/status remains unchanged | Network Simulator/multi-client; capture message IDs, pool state, effect count, and server outcome |

## Tower catalog icon assets

These cases are planned and unrun. Use [[Roblox UI Icon Production from Blender Renders]] and [[Workflow - Produce and Verify a Roblox UI Icon from Blender]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-ICON-01 | Open shop cards for all four tower catalog IDs and compare each icon with its actual tower model | Each stable ID shows its own readable tower art; no row-order mismatch or duplicate/wrong image | Client & server; capture catalog ID, asset ID, model, and card image |
| TD-ICON-02 | Preview each icon at the smallest phone card size on light/dark/rarity backgrounds | Silhouette and distinguishing detail remain readable, square aspect is maintained, and no alpha fringe appears | Device simulation; capture card pixel size, backgrounds, and image edges |
| TD-ICON-03 | Delay or fail an image asset load for one tower card | Layout remains stable and uses a deliberate keyed fallback until the correct image loads | Client test; capture `IsLoaded`, catalog key, fallback, and final image state |

## Board route, pad spacing, and camera framing

These cases are planned and unrun. Use [[Toy Room TD Playmat Dimensions and Route Blockout]] and [[Workflow - Greybox and Verify the Toy Room TD Board]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-MAP-01 | Measure A–F waypoint path in order and move each enemy speed profile through the route | Actual path length and traversal time are recorded; corner pauses or path deviation are visible and do not contradict the server's route progress | Studio server/client run; capture waypoints, distance, speed, turns, and elapsed time |
| TD-MAP-02 | Attempt placement on every TDPAD ID, then test lane, turn-box, no-build buffer, occupied pad, and board-edge rejections | Each stable pad ID is usable once; invalid/path/out-of-bounds placements reject without overlap or charge | Server/client; capture pad ID, requested transform, validation reason, and currency |
| TD-MAP-03 | Place towers at near/far pads and compare 16/18/20-stud range boundaries at straight lanes and corners | Server range and client preview agree within the documented target/aim-point policy; no pad relies on untested corner shortcuts | Server/client; capture pad, attack origin, target point, range, and cast result |
| TD-MAP-04 | View start, bends, objective, and all pad markers under landscape/portrait and safe-area UI layouts | Full route and objective fit without HUD obstruction; pad/tower placement stays visible at supported aspect ratios | Device emulation and named clients; capture viewport, camera CFrame/FOV, safe inset, and screenshots |
| TD-MAP-05 | Move enemies and a test player through the path while detailed decorative props and collision visualization are enabled | Route stays clear of unmarked colliders; intended board and pads have measured physical bounds; decor does not trap or redirect units | Studio client/server; capture collision view, model extents, route trace, and Output |
| TD-MAP-06 | Compare SmoothPlastic bands, WoodPlanks MaterialVariant at 32/48/64 StudsPerTile, and the 144×144 Fabric underlay on the same 400×400 room floor | Route, pads, and board edge stay dominant; capture decides whether the material repeats too visibly or the rug makes the board edge unclear | Same camera, lighting, viewport, and graphics quality; record exact material/maps/tile scale and screenshots; no map upload for the published WoodPlanks IDs |
| TD-MAP-07 | Add the proposed bed edge, shelf, and chest/arrow one at a time around the 100×100 board | One room-scale cue is visible without covering route, pads, spawn direction, objective, or HUD; measured clearances match the route/no-build bounds | Studio/device capture; record transforms, extents, lane clearance, camera, and screenshots |
| TD-MAP-08 | Compare a Part stack, SpecialMesh Sphere, and (if a custom asset is available in the later build phase) a MeshPart version of the same pillow/cap/block | Visual clarity and chosen method are based on same-camera evidence; mesh collision stays separate from visual silhouette | Studio/render and collision view; record source, dimensions, camera, aliasing, collision fidelity, and revision; do not select a visual winner from docs alone |

## Camera pan, zoom, and placement input

These cases are planned and unrun. Use [[Toy Room TD Camera and Placement Input]] and [[Workflow - Implement and Verify the Toy Room TD Camera]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-CAM-01 | Compare fixed board-fit, bounded pan/zoom, perspective, and orthographic camera candidates on the same 100-stud board | The selected candidate fits route, pads, objective, and required HUD in landscape and portrait; projection/FOV/size decisions are recorded | Studio and device emulation; capture projection, FOV mode or orthographic size, viewport, safe area, and camera settings |
| TD-CAM-02 | Pan to every board edge at minimum and maximum zoom, then recenter | Pan clamps predictably; full-board limit keeps all route and objective visible; recenter returns to the recorded fit view | Device simulation; capture focus coordinates, zoom state, bounds, and before/after frame |
| TD-CAM-03 | Use mouse click/drag, one- and two-finger touch, pinch, and gamepad camera controls while selecting, placing, inspecting, and canceling | Camera gestures never cause unintended catalog selection, placement, cancellation, or lost UI focus; each action remains available | Studio, touch device, and Controller Emulator; capture action, input state, and UI focus |
| TD-CAM-04 | Aim at each known TDPAD through mouse and touch using landscape, portrait, notched safe-area, and post-rotation layouts | Ray and preview resolve the same intended pad with no inset or viewport offset; blocked/invalid surfaces remain invalid | Device/emulation; log screen/viewport coordinates, pad ID, ray result, and safe-inset configuration |
| TD-CAM-05 | Navigate catalog, board pad targets, inspector, recenter, confirm, and cancel with a gamepad while panning/zooming | Focus remains visible and recoverable; camera controls do not steal menu navigation; off-screen pads remain reachable after recenter or zoom | Controller Emulator and console-safe layout; capture focus path, active input context, and camera state |
| TD-CAM-06 | Place the local ghost and range preview on near/far pads while moving or resizing the camera, then submit valid/stale/invalid requests | Preview stays aligned to canonical pad/range data; server accepts only valid current requests and never trusts client preview state | Studio client/server; capture pad/tower IDs, preview, server decision, currency, and rejection reason |

## Enemy movement and route progress

These cases are planned and unrun. Use [[Toy Room TD Fixed-Lane Enemy Movement]] and [[Workflow - Build and Verify Toy Room TD Enemy Movement]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-MOVE-01 | Move each enemy profile from A to F on the measured route and record route distance, speed, and elapsed time | Observed progress is monotonic and arrival time is consistent with measured distance and configured effective speed within the declared movement model | Studio server/client; log route version, speed changes, waypoints, distance, and arrival time |
| TD-MOVE-02 | Test each bend with the fastest enemy and a large simulation delta that crosses a segment boundary | Enemy advances every crossed segment once, does not skip a bend or snap backward, and preserves the approved corner behavior | Studio server; capture segment index, route distance, pivot/root position, and corner video |
| TD-MOVE-03 | Use Humanoid `MoveTo()` for the slowest enemy on a 52-stud segment, including a temporary obstruction and the documented timeout window | Timeout is detected and handled; no false reach, route advance, or wave completion occurs | Studio server; record `MoveToFinished`, refresh timing, obstruction, route state, and recovery |
| TD-MOVE-04 | Apply, refresh, overlap, and expire slow effects at a straightaway and near a bend | Progress remains monotonic; effective speed follows the chosen stacking policy and returns to derived base speed after expiry | Server/client; record base/effective speed, active sources, route distance, and expiry times |
| TD-MOVE-05 | Place several enemies at different segments and equal progress before/after slow or corner transitions | First/Last priority matches server route distance and resolves equal progress by stable enemy ID | Server test; record lane, enemy IDs, segment, route distance, progress, and selected target |
| TD-MOVE-06 | Trigger defeat and goal arrival nearly simultaneously, then replay leak/defeat callbacks | Exactly one terminal state wins; one configured objective loss or reward path runs; terminal enemy is removed from targets and wave counts once | Multi-client server test; capture state transition, objective health, rewards, attack registry, and alive count |
| TD-MOVE-07 | Run the densest configured wave with multiple clients for kinematic and selected physical/Humanoid candidates | Server progress remains canonical; client motion/animation is sufficiently smooth; transform/physics cost and ownership are measured on named devices | Studio server/client and MicroProfiler; capture route state, ownership view if relevant, frame and replication evidence |

## Enemy animation and movement sync

These cases are planned and unrun. Use [[Toy Room TD Enemy Animation and Movement Sync]] and [[Workflow - Author and Verify Toy Room TD Enemy Animations]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-ANIM-01 | Review beetle, race car, tin soldier, jack swarm, and plush boss rigs/clips at gameplay distance and phone scale | Each role reads clearly with the minimum useful rig/clip set; feet/wheels/floor contact and silhouette hold at turns | Studio view and target-device capture; record model/rig revision, camera, animation IDs, and dimensions |
| TD-ANIM-02 | Transition each enemy through spawn, move, turn, hit, defeat, leak, and idle as applicable | Track selection and interruption match the state table; no stale movement loop resumes after terminal state | Studio test place; log server state, selected track, priority, weights, and transition time |
| TD-ANIM-03 | Change route heading at every A–F corner while locomotion is playing | Facing and body turn agree with the current route segment; turn visuals do not skip or change route progress | Multi-client; capture route segment, heading, progress, and corner playback |
| TD-ANIM-04 | Apply, refresh, and expire slow effects at each representative movement speed | Locomotion cycle follows the proposed visual speed ratio and restores cleanly; canonical server progress/speed is unchanged by local track timing | Server/client; record effective speed, clip reference speed, AdjustSpeed, progress, and expiry |
| TD-ANIM-05 | Interrupt locomotion with hit/turn tracks and compare track priority/affected joints | Enemy role remains readable; short reaction does not hide route motion, health state, or required attack/impact cues | Studio playback; record priorities, keyed joints, blend weights, clip revision, and camera view |
| TD-ANIM-06 | Defeat and leak the same enemy types, then replay callbacks or delay local playback | Defeat/leak presentation stays distinguishable; server terminal state, reward/objective health, and target eligibility change exactly once | Multi-client; capture server state, client tracks, marker callbacks, reward/loss result |
| TD-ANIM-07 | Compare server-played replicated tracks with client-local presentation under the densest wave and late client join | All clients match semantic state; server/client animation cost and replication differences are measured; local tracks are not expected to replicate | Studio server/client with network simulation; record NPC count, profile, state, track mode, and captures |
| TD-ANIM-08 | Trigger Footstep/WheelTick/Impact/DefeatCue markers, then interrupt or despawn the track | Cosmetic cue plays only in its permitted window and at most once per presentation path; marker never changes health, leak, reward, or wave state | Client/server logs; capture marker name/parameter, state generation, effect ID, and server outcome |
| TD-ANIM-09 | Compare dense enemy wave animations at low/high graphics and near/far camera distances | Route, smallest enemy count, boss, health cues, and terminal results remain legible; culling or reduced motion does not change gameplay state | Named client devices and quality settings; capture screenshots, frame profile, and active animation count |

## Enemy audio and spatial mix

These cases are planned and unrun. Use [[Toy Room TD Enemy Audio and Spatial Mix]] and [[Workflow - Build and Verify Toy Room TD Enemy Audio]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-AUDIO-01 | Trigger spawn, move, turn, hit, defeat, and leak states for beetle, car, soldier, swarm group, and plush boss | Only mapped cues play; locomotion/turn remain silent unless specifically approved; each cue follows current server state and one presentation path | Server/client; capture role, state generation, event ID, audio route, and animation state |
| TD-AUDIO-02 | Compare Camera and Character listener candidates while panning/zooming from near to far board bounds | Chosen listener and attenuation preserve only useful positional cues; HUD alerts remain stable across camera movement and no cue implies a false hit | Studio camera/device pass; record listener property, camera bounds, emitter/listener position, curve, and output |
| TD-AUDIO-03 | Run the densest mixed waves 11, 13, and 15 with hits, defeats, and swarm groups overlapping | Routine voices stay within the proposed cap/cooldowns, swarm is represented once per group, and boss/leak alerts are not masked | Multi-client and MicroProfiler; record active voices, dropped event priority, wave, frame/audio profile |
| TD-AUDIO-04 | Trigger Wave 10/15 boss warning/result and simultaneous routine cues, then trigger several leaks close together | Boss and leak alerts retain priority and have clear HUD/objective companions; duplicate event IDs do not replay an alert | Server/client; capture wave/event IDs, alert route, objective health, and cue timeline |
| TD-AUDIO-05 | Repeat the same state transitions with enemy SFX at low volume and muted | Spawn/boss/leak/defeat/result remain understandable from labels, icons, animation, or health changes with sound inaudible | Client settings pass; capture category volume, mute state, visual state, and observer result |
| TD-AUDIO-06 | Compare phone speaker, tablet/desktop speaker, and headphones in landscape/portrait at low and normal level | Cue timing and role distinction remain clear without harsh or buried alerts; positional effects are not required to decode gameplay | Named devices; record output, orientation, mix, cue assets, and captures |
| TD-AUDIO-07 | Verify each proposed Creator Store/private audio ID in the target experience under the recorded owner/permission setup | Every used ID loads for the experience and has source/provenance and required permission recorded; unavailable assets use the approved fallback | Studio publish/test place when authorized; capture asset ID, owner, experience, permission, and load result |
| TD-AUDIO-08 | Replay delayed, duplicate, old-wave, terminal, reset, and pooled-emitter events after enemy despawn/reuse | Stale callbacks cannot restart sound, attach a cue to a different enemy, or change server state; listeners/players are cleaned up | Multi-client/network simulation; capture state generation, event ID, pooled object, active voice count, and server result |
| TD-AUDIO-09 | Adjust enemy/music/UI faders, mute categories, and compare 2D alert with 3D emitter routing | Category controls affect only their route; 3D attenuation follows listener/emitter policy; global alerts retain configured clarity | Studio and device pass; capture wire graph, fader values, attenuation, category state, and observed mix |

## Tower attack audio signatures and layering

These cases are planned and unrun. Use [[Toy Room TD Tower Attack Audio Signatures and Layering]] and [[Workflow - Build and Verify Toy Room TD Tower Attack Audio]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-TOWER-AUDIO-01 | Trigger accepted and rejected attacks for Button Popper, Block Lobber, Bubble Blower, and Toy Train placement/upgrade | Each role has its mapped signature only after the matching accepted server event; invalid/no-target events do not sound like success | Server/client; capture tower ID, event type/ID, result, cue key, and animation marker if used |
| TD-TOWER-AUDIO-02 | Resolve Block Lobber cosmetic travel, blocked/missed shot, valid impact, and splash outcomes | Launch sound never implies hit; impact/splash sound plays exactly once only for its server-confirmed result and selected projectile policy | Server/client; record attack ID, projectile policy, impact result, splash set, and sound timeline |
| TD-TOWER-AUDIO-03 | Apply Bubble Blower to eligible, immune, already-slowed, refreshed, and expired targets | Slow cue matches actual server-applied/refresh policy, is deduplicated, and never claims a slow on an invalid target | Server test/client capture; record effect source, enemy ID, expiry, server status, and cue count |
| TD-TOWER-AUDIO-04 | Place, upgrade, overlap, enter/exit range, and remove a Toy Train with several eligible towers | Support cue follows actual accepted placement/upgrade or real membership transition; no sound plays per scan or per attack tick | Server/client; capture aura set, tower IDs, event IDs, state transition, and sound count |
| TD-TOWER-AUDIO-05 | Run 12 Button Poppers, then 11 Poppers with one Train under the chosen buff formula | Actual attack rate matches the selected server interval/rate policy; sampled audio stays within per-tower, global, and two-voice tower budgets | Peak test; log tower composition, attack interval, aura formula, requested/played/dropped cues, active voices |
| TD-TOWER-AUDIO-06 | Run all four attack types against enemy cues in waves 11, 13, and 15, including boss/leak alerts | Combined routine world cap holds; ordinary attack sounds do not hide enemy state and boss/wave/leak alerts remain clear | Multi-client/MicroProfiler; capture active voices, priority decisions, dropped events, alert timeline, and profile |
| TD-TOWER-AUDIO-07 | Compare tower emitters near/far and selected-tower non-positional cues across camera pan/zoom | Chosen sound retains useful localization/clarity and is not misleading at any supported camera bound | Studio/device pass; record listener, emitter position, camera, attenuation curve, selected tower, and capture |
| TD-TOWER-AUDIO-08 | Lower/mute tower SFX and compare phone speakers, headphones, low/high graphics, and landscape/portrait | Visible attack/result/status feedback remains sufficient; remaining cues are distinct and do not mask alerts | Named client devices; capture category volume, mute, orientation, mix, and visual result |
| TD-TOWER-AUDIO-09 | Delay/replay old attack IDs after round reset, tower removal/reuse, or asset permission failure | Old events cannot replay on a new tower; unavailable sounds use a deliberate visual/silent fallback; permissions and provenance are recorded | Multi-client/asset setup; capture round/tower/attack IDs, permission result, cleanup, active voices, and server state |

## UI input and wave-feedback audio

These cases are planned and unrun. Use [[Toy Room TD UI and Wave Feedback Audio]] and [[Workflow - Build and Verify Toy Room TD UI and Wave Feedback Audio]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-UI-AUDIO-01 | Navigate the same UI with mouse/keyboard, touch, and gamepad focus; activate, change focus, and back out | Focus, selection, and activation produce no duplicate sound; `Activated` input feedback is distinct from a confirmed gameplay result | Device/controller simulation; record input, `SelectionGained`, request/result IDs, cue count, focus state |
| TD-UI-AUDIO-02 | Move the placement preview across valid/invalid/occupied/out-of-bounds pads, then submit accepted and rejected requests | Preview is silent; one accepted/rejected result cue follows the matching server response and visible reason | Server/client; capture preview state, request ID, response, charge, tower count, and cue |
| TD-UI-AUDIO-03 | Spam placement/start/upgrade input and replay duplicate/stale responses while requests are pending | One request/result path is processed as designed; duplicate or old responses cannot play success audio or double-charge | Multi-client; log input `clickCount`, debounce, request IDs, server decision, balance, sound count |
| TD-UI-AUDIO-04 | Select a tower, upgrade successfully, then reject for insufficient funds, stale ID, max level, and ended round | Accepted upgrade has one confirmation; each rejection has a clear visual reason and no success cue or charge | Server/client; record tower ID/level, currency, reason, request/result IDs, cue and focus path |
| TD-UI-AUDIO-05 | Run a full intermission countdown, start early, reset the round, then start normally at zero | Optional 3/2/1 ticks occur once per wave generation; early start/reset cancels pending ticks; `WaveStarted` uses server state | Server/client; record wave generation, deadline, manual input, tick IDs, server phase, and cue order |
| TD-UI-AUDIO-06 | Clear a wave, grant aggregate currency, then win or fail on the terminal transition | Clear/reward and round-result cues are coalesced; terminal result supersedes duplicate stingers and currency totals match server state | Server/client; capture wave result, reward event ID, total, result ID, cue order, HUD values |
| TD-UI-AUDIO-07 | Trigger boss start, leak, wave transition, selected-tower cue, and dense tower/enemy attacks simultaneously | UIAlerts outrank routine feedback and remain distinct; no cue is queued after its state is stale | Multi-client peak wave/MicroProfiler; capture priority, active sounds, dropped events, alert and world state |
| TD-UI-AUDIO-08 | Lower/mute UI audio and music separately; test phone speakers/headphones, small screen, and low volume | Every critical placement/upgrade/wave/reward/result state stays understandable without sound and category settings act independently | Named device/accessibility pass; capture faders, mute state, text/icon/state, output device |
| TD-UI-AUDIO-09 | Move focus offscreen, open/close panels, use selection navigation, and rapidly traverse gamepad cards | `SelectedObject`/focus recovery remains visible; focus cue is rate-limited and no panel action or placement occurs from navigation alone | Controller Emulator/device simulation; record selected object, focus path, input modality, active panel, and cues |
| TD-UI-AUDIO-10 | Compare quiet intermission against waves 11, 13, and 15 with all enemy/tower/UI cues active | Proposed fader mix and optional music ducking preserve alert clarity without pumping or hiding route/HUD details | Studio device pass/MicroProfiler; capture fader automation, active voices, wave, device, frame/audio profile |

## Tower material and surface transfer

These cases are planned and unrun. Use [[Toy Room TD Material Palette and PBR Transfer]] and [[Workflow - Match a Toy Room TD Material from Blender to Studio]]. Palette and shader values remain proposals.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-MAT-01 | View all four tower silhouettes under the planned gameplay lighting and a contrasting light condition | Each tower's shape and role remain clear; highlights do not wash out the toy-room palette or hide attack cues | Studio capture; record lighting, view distance, asset revision, and palette swatches |
| TD-MAT-02 | Compare flat-color Part/MeshPart versions with the proposed MaterialVariant or SurfaceAppearance version at normal and phone-scale views | Material detail stays subordinate to tower silhouette; only assets that benefit from PBR keep the extra maps | Studio/device capture; record implementation type, map sizes, camera distance, and results |
| TD-MAT-03 | Inspect a textured mesh with color, roughness, metalness, and optional normal maps, including seams and normal direction | Color remains unbaked, roughness/metalness response matches authored family, seams are hidden, and tangent normal detail is not inverted | Studio capture; record map revision, map color spaces, imported IDs, and lighting |
| TD-MAT-04 | Run a dense wave with the chosen materials at low and high graphics quality on a named device profile | Tower/enemy readability remains stable and measured render/memory cost is recorded against the flat-color baseline | Studio MicroProfiler/device run; record build revision, wave, device, quality, texture sizes, and capture |

## Lighting and playmat readability

These cases are planned and unrun. Use [[Toy Room TD Lighting and Playmat Readability]] and [[Workflow - Build and Verify Toy Room TD Lighting]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-LIGHT-01 | Capture the default start, center lane turn, and pillow-fort objective with the proposed ungraded global setup | Lane boundary, build pads, objective, UI, and distant toy silhouettes remain clear without Atmosphere/post effects | Studio capture; record camera, viewport, Lighting values, and scene revision |
| TD-LIGHT-02 | Compare all four towers and the smallest enemy on bright playmat, shadowed playmat, and room-background surfaces | Tower roles and enemy outline remain distinguishable in shape/value; no hue washout or shadow hides the lane | Studio capture; record material swatches, light direction, background, and asset IDs |
| TD-LIGHT-03 | Run the busiest waves with standard and optional graded setup at low and high graphics quality | Combat effects, shadows, and grading do not obscure enemies, health bars, path turns, or next-wave controls | Device/quality run; capture wave, graphics level, screenshots, and frame profile |
| TD-LIGHT-04 | Add optional Atmosphere, Sky, or one lamp source individually, then disable each | Every optional layer has a visible purpose; removing it restores a fully readable baseline and does not change gameplay cues | Studio capture; record exact effect, properties, camera view, and before/after |
| TD-LIGHT-05 | Compare low-end mobile and high-quality device captures for shadow, post-effect, and local-light changes | Core gameplay remains legible if optional rendering details are reduced or absent; cost/quality differences are recorded by device | Named client devices; record build revision, quality, frame observation, and screenshots |

## Waves, leaks, and results

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-WAVE-01 | Start a wave then attempt early completion | Wave remains active until spawning ends and surviving enemies are gone | Server & Clients; record wave state and counts |
| TD-WAVE-02 | Defeat all enemies in each of the 15 configured waves | Each wave clears once, grants one server reward, and advances in order | Solo plus multi-client; log clear time and rewards |
| TD-WAVE-03 | Allow one enemy to reach the objective | One leak applies the configured objective loss and one visible cue | Server & Clients; compare server health and HUD |
| TD-WAVE-04 | Boss reaches goal or is defeated | Correct win/loss branch; no duplicate boss reward | Multi-client; capture result and Output |
| TD-WAVE-05 | Player leaves during placement or wave | Round and connections clean up according to policy | Multi-client; inspect server state after disconnect |

## Leak and objective feedback

These cases are planned and unrun. Use [[Toy Room TD Leak and Objective Damage Feedback]] and [[Workflow - Build and Verify Toy Room TD Leak Feedback]]. Proposed loss, flash, cluster timing, and zero-health result are not measured.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-LEAKFX-01 | Let one active enemy reach the goal once | One Leaked transition, one objective loss, one leak count, one accepted event, and one visible/audio response | Server & Clients; capture EnemyId, EventId, RoundId, before/after health, revision, effect and cue count |
| TD-LEAKFX-02 | Let two distinct enemies leak within the proposed 0.3-second cluster window | Each enemy applies one loss and revision; only cosmetic flash/audio may coalesce; HUD displays the final health and aggregate change | Multi-client; record each event ID/revision, final health, leak count, and response count |
| TD-LEAKFX-03 | Race a lethal tower hit against route arrival for the same enemy | Exactly one terminal path wins; either defeat/reward or leak/objective loss occurs, never both | Server test; capture event order, terminal state, objective health, reward, and target registry |
| TD-LEAKFX-04 | Replay a duplicate accepted event or invoke the leak callback twice for one EnemyId | Duplicate does not decrement health, increment leak count, or replay impact/audio | Server & Clients; record per-round enemy set, event ID, revision, and playback counts |
| TD-LEAKFX-05 | Reset the round, then deliver a delayed event from the previous RoundId | Old event cannot change current HUD, play a current-round impact, or affect new objective state | Multi-client; record old/new round IDs, visible health, effect count, and current revision |
| TD-LEAKFX-06 | Deliver distinct leak snapshots out of revision order and remount the HUD | Current health never rolls back; current snapshot restores the displayed value; unseen valid current-round impacts remain deduplicated by EventId | Client test; capture arrival order, revisions, snapshot, number, and event-ID cache |
| TD-LEAKFX-07 | Apply leaks that reduce health to zero, including a duplicate terminal event | Configured objective-failure result occurs once; result feedback outranks leak audio and no later wave starts | Server & Clients; log health, round state/revision, result ID, wave director, and cue count |
| TD-LEAKFX-08 | Mute audio, enable reduced motion, and compare grayscale/high-contrast presentation | Health, leak count, and objective-hit label/icon remain clear without audio, movement, or color alone | Accessibility/device pass; capture preference state, HUD, text size, and result |
| TD-LEAKFX-09 | Test landscape, portrait, large preferred text, and controller focus during isolated and clustered leaks | Objective status remains visible and readable; panel/focus does not cover the goal or steal an action | Device/Controller Emulator; record viewport, focus route, text preference, screenshots |
| TD-LEAKFX-10 | Run peak waves at low/high graphics quality with multiple leak bursts and then reset | Route/enemies stay visible; effects, tweens, and IDs clean up; event/audio work remains bounded | Named devices and Studio profile; capture active effects, event/cue counts, revisions, memory/frame observations, and cleanup |

## Objective failure and result ordering

These cases are planned and unrun. Use [[Toy Room TD Objective Failure and Result Ordering]] and [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]]. Starting health, loss, same-update tie-break, and failed-wave reward policy remain unresolved/proposed.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-RESULT-01 | Reduce objective health to exactly zero with one accepted leak | One Failed result for the current round; no negative health, duplicate terminal state, or next wave | Server & Clients; capture health/revision, EventId, ResultId, round phase, and wave state |
| TD-RESULT-02 | Process multiple distinct leaks in one server update, including enough to cross zero | Each batch enemy gets one terminal outcome; health clamps at zero, leak count is exact, and one failure snapshot wins | Server test; record batch membership/order, enemy IDs, health deltas, counts, and ResultId |
| TD-RESULT-03 | Resolve a final tower defeat and a leak in the same server update while health remains positive | Each enemy resolves once; wave clears only after spawn completion and zero live enemies | Server & Clients; capture transition times/tie-break, live count, wave state, and reward |
| TD-RESULT-04 | Resolve a leak that reaches zero with final enemy defeat and spawn completion in the same update | Objective failure takes precedence; failed wave receives no clear reward and no new intermission | Server & Clients; record health, terminal batch, currency before/after, phase, and cues |
| TD-RESULT-05 | Deliver a duplicate wave-clear callback after objective failure | Failed ResultId remains sticky; no reward, wave increment, or second result | Server test; capture result revision, reward grant ID, wave index, and callback order |
| TD-RESULT-06 | Deliver duplicate, stale-round, and older-revision result snapshots to a client | Current result is shown once; duplicates/stale generations cannot replace it or replay sound | Multi-client; record arrival order, IDs/revisions, result panel count, and cue count |
| TD-RESULT-07 | Remount the HUD/results UI after failure or join a client that needs the current state snapshot | UI reconstructs the same final snapshot without replaying the terminal stinger | Client test; capture server snapshot, panel fields, result ID cache, and audio count |
| TD-RESULT-08 | Disconnect one or all players before and after a terminal result | Disconnect policy follows the chosen roster rule; committed Results is not rewritten | Multi-client; record player roster, round state/revision, result ID, and cleanup |
| TD-RESULT-09 | Fail a wave with prior earned currency and optional reward fields | Final currency matches prior accepted state; no failed-wave clear grant or invented partial reward appears | Server & Clients; log reward ledger, result snapshot, UI values, and decision-register rule |
| TD-RESULT-10 | Inspect result screen with reduced motion, muted audio, large text, gamepad, portrait/landscape, and grayscale | Failure, final wave/leaks/health/currency, and one approved next action remain readable and focused | Accessibility/device pass; record settings, viewport, focus, screenshot, and action |

## Session start, join, and return

These cases are planned and unrun. Use [[Toy Room TD Lobby, Ready, and Session Lifecycle]] and [[Workflow - Build and Verify Toy Room TD Session Lifecycle]]. Player-count, late-join, departure, and result-action policies remain unresolved/proposed.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-SESSION-01 | Start a new session from a valid Ready state | Server accepts once, assigns one SessionId/RoundId, initializes state once, then enters the proposed intermission | Server & Clients; capture request/result IDs, phase/revision, objective, and Wave 1 state |
| TD-SESSION-02 | Rapidly activate Start twice with the same RequestId, then use a different concurrent RequestId | One session starts; same-ID retry returns cached result and competing request reports current Starting state | Multi-client; record request IDs, accepted result count, session/round IDs, and state revision |
| TD-SESSION-03 | Request start while already Starting, Active, Results, or Cleanup, or with malformed fields | Server rejects without resetting objective, currency, roster, or wave; UI shows reason | Client/server security test; log phase, payload, validation result, and unchanged state |
| TD-SESSION-04 | Activate Start Wave before permission, twice while pending, and after the wave has already started | Only a request in the permitted phase starts one wave; stale/duplicate requests do not skip a wave | Server & Clients; capture request IDs, RoundId, wave phase/revision, and spawn count |
| TD-SESSION-05 | Join a server during Intermission and during Spawning/InProgress | Each join follows the selected roster/late-join policy and shows the matching player state | Multi-client; record join time, phase, role, currency, placement permissions, and UI |
| TD-SESSION-06 | One participant leaves during play, then all participants leave before a terminal result | Remaining roster follows the approved policy; empty session cleans up without an unapproved win/loss or reward | Multi-client; record roster transitions, Abandoned/active result, object count, and rewards |
| TD-SESSION-07 | Leave after a Failed/Won ResultId has committed | Result remains unchanged through departure and cleanup; no second reward/result is issued | Multi-client; capture result ID/revision before and after leave, reward ledger, and objects |
| TD-SESSION-08 | Deliver a stale Start/Start Wave/next-action request after the next RoundId begins | Old request is rejected and cannot modify the new generation | Server test; record old/new IDs, request, current state revision, and wave/objective values |
| TD-SESSION-09 | Navigate Start, Start Wave, pending/rejection, and result action on phone, desktop, and gamepad with accessibility preferences | Same semantic actions work; focus, words/icons, and state feedback remain readable without motion or color alone | Device/Controller Emulator pass; record preferred input, text/motion settings, focus path, and captures |
| TD-SESSION-10 | Complete, fail, return through the approved next action, then start a fresh session | Old enemies, towers, timers, results, and request caches are cleared only at the new generation boundary | Multi-client; record old/new SessionId/RoundId, connections, object counts, and initial HUD |
| TD-ECON-01 | Play with no tower placement, all starter placements, and an upgrade path | Economy shows clear failure/success causes and no negative/duplicated balance | Reproducible run; record remaining currency/leaks |
| TD-BAL-01 | Compare a tower's continuous DPS estimate with route exposure and discrete attack ticks | Estimate limitations are visible; actual kill/leak timing is captured before any balance claim | Worksheet plus server playtest; record tower, lane segment, and enemy |
| TD-BAL-02 | Reconcile each wave's start cash, kill/clear rewards, purchases, upgrades, refunds, and end cash | Ledger matches server currency exactly; all available player choices are listed | Worksheet and server-state capture |
| TD-BAL-03 | Run the predicted highest-overlap wave with full enemy/tower/VFX load | Actual peak enemies and client/server performance are measured against the estimate | Named device, Developer Console/MicroProfiler, wave run log |

## Presentation and performance

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-UX-01 | Place/cancel/select/upgrade using touch and controller | All actions are reachable, focused, and reversible | Device/controller simulation; capture focus path |
| TD-UX-02 | Enable reduced motion and play the busiest waves | Objective, tower, enemy, and reward states stay legible | Client/device simulation; capture Wave 11/13/15 |
| TD-PERF-01 | Run waves 11, 13, and 15 with full effects | Record performance on named target devices; no hidden frame/replication regression | Studio profile; store trace and device profile |
| TD-PERF-02 | Compare active-enemy registry scans with filtered radius candidates at sparse and peak enemy counts | Target choices stay identical; record server query/candidate work and heartbeat before adopting an optimization | Studio server MicroProfiler; store counts, trace, and target IDs |
| TD-PERF-03 | Stagger target refresh across towers and compare against the same scan cadence without staggering | Server spikes are measured; attack deadlines and selected-target rules do not change | Studio server profile; record refresh/attack times, targets, and heartbeat |
| TD-CLEAN-01 | Finish, fail, then begin a fresh round | Old enemies, towers, connections, currency, and HUD are removed/reset correctly | Multi-client; record old/new round IDs |

## HUD, tower catalog, and selected-tower panel

These cases are planned and unrun. Use [[Toy Room TD HUD and Tower Panel Layout]] and [[Workflow - Build and Verify Toy Room TD HUD]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-HUD-01 | Compare lobby, intermission, active wave, wave clear, win, and loss | Correct phase, wave number, timer/control availability, objective health, currency, and terminal result display from the authoritative round state | Server & Clients; record RoundId, phase, values, screenshots, and transition time |
| TD-HUD-02 | Resize and rotate landscape/portrait viewports; compare wide desktop, tablet, phone, and safe-area insets | Status, playfield, four-card tray, and selected panel reflow without clipped controls or hidden route/objective | Named viewport/device profiles; record safe bounds, viewport, panel rectangles, and board visibility |
| TD-HUD-03 | Inspect four tower cards at each viewport and input mode | Each card has correct stable tower ID, icon/name/cost, available/locked/selected/pending state, and distinct non-color cue | Mouse/touch/controller; capture catalog data and per-card states |
| TD-HUD-04 | Select a tower, preview a pad, cancel, then place valid and invalid pad requests | Preview remains local, cancel is reachable, server response controls funds/placed state, and rejection explains the reason | Multi-client; capture request ID, TowerId/PadId, server response, funds, focus, and preview |
| TD-HUD-05 | Select towers, change target mode, purchase upgrades, and receive accepted, rejected, delayed, and duplicate responses | Panel shows current server level/effect/cost, pending prevents duplicate action, and values update only after accepted response | Server & Clients/network simulation; capture tower ID, request ID, level, cost, stats, and response |
| TD-HUD-06 | Navigate status controls, four cards, inspector, cancel/close, and results with a gamepad | Focus order is visible and complete, prompts match current input, and focus returns to the source control after close/rejection/state change | Controller Emulator/connected gamepad; record SelectedObject/focus path and screenshots |
| TD-HUD-07 | Play active wave with panel open, tower selection, enemy rush, boss, and objective damage | Tower actions remain reachable while the route, enemy silhouettes, objective, and health state remain visible | Peak wave/device pass; capture overlay bounds, camera frame, and focused control |
| TD-HUD-08 | Test long translated names, large preferred text size, large currency, unavailable tower, and pending/rejected error copy | Labels wrap or expand without hiding cost, icon identity, focus, or primary control | Localization/pseudolocalization and text-size profile; capture clipped-string list |
| TD-HUD-09 | Enable high contrast/color-blind and reduced-motion preferences; repeat wave and result transitions | Valid/invalid, available/locked, win/loss, and focus states remain distinct without color alone; optional motion is reduced without hiding state | Accessibility settings/device simulation; record preference, state, screenshots |
| TD-HUD-10 | Complete/fail a round and activate the result action across mouse, touch, and controller | Result values and reward match server state; one next action works once and old HUD/focus state is cleaned on the next round | Multi-client; record RoundId, terminal payload, reward, action count, and next-round HUD |

## Tower silhouettes and catalog icon art

These cases are planned and unrun. Use [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]] and [[Workflow - Build and Verify Toy Room TD Tower Icons]]. The proposed dimensions, model shapes, color treatment, and icon sizes are not measured results.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-ART-01 | Compare all four black silhouettes from the default board camera and farthest supported zoom | Button cap/tube, cube/cradle, tank/open loop, and engine/connected car remain distinct without color or small details | Studio/device capture; record camera zoom, tower/model revision, screen-pixel bounds, and reviewer identification |
| TD-ART-02 | Render each icon at 96, 64, and 48 pixels, then at the actual catalog card size | The role's primary cue survives downsampling; no icon requires thin hardware or model-baked text | Image/UI preview; capture dimensions, cue, card viewport, and any unreadable feature |
| TD-ART-03 | Inspect neutral-gray and grayscale board/icon renders | All four role identities remain distinguishable without hue | Render and UI/device capture; record conversion, size, IDs, and recognition errors |
| TD-ART-04 | Compare proposed coral, mint, sky, and sunflower materials under target lighting, neutral light, and dark/bright card backgrounds | Color supports but does not replace silhouette; value contrast preserves major part boundaries and nothing clips or disappears | Blender plus Studio captures; record view transform, exposure, light, swatches, backgrounds, and revisions |
| TD-ART-05 | Confirm each model, display name, shop row, stable ID, PNG filename, and imported image ID mapping | All four entries match their intended tower; deliberate swapped IDs are caught before release | Manifest/catalog review and later Studio import; record IDs, filenames, owners, and load result |
| TD-ART-06 | Compare the shared camera, projected crop, padding, lighting, color transform, and rendered prominence across all four icons | No item is cropped, unintentionally tinted, or much smaller due only to shape aspect ratio | Blender render sheet and actual UI capture; record camera/light settings, image bounds, and card size |
| TD-ART-07 | Inspect each transparent render over light, dark, neutral-gray, and intended card backgrounds, then scale it in the ImageLabel | Alpha edges show no dark fringe/halo, accidental backdrop, or unwanted crop; fallback preserves card dimensions if an image fails | Image preview and later Studio device capture; record PNG revision, alpha, background, IsLoaded/fallback state, and screenshot |
| TD-ART-08 | Place the models on proposed 8 × 8 stud pads and inspect max tower occupancy, neighboring towers, path, range visualization, and attack/support origins | Models fit with clearance and do not hide route/target tells or shift placement/attack origins; collision stays separate from decoration | Studio board pass; record pad/model bounds, pivot, origin markers, overlap, camera, and screenshot |
| TD-ART-09 | Review landscape/portrait phone card sizes and low/high graphics quality with the actual tower icons and board models | Role cues remain visible at supported UI/device sizes; all rendering differences and unresolved cases are recorded | Named emulator/device profiles; capture viewport, graphics quality, card dimensions, board zoom, and results |
| TD-ART-10 | Render/import an icon revision, replace the source model, then compare version and fallback behavior | Model/icon revision and image asset ID remain traceable; mismatched or unavailable IDs are detected, never silently assigned to another tower | Asset manifest plus Studio test; record source/PNG revisions, IDs, owner, load state, and change history |

## Tower upgrade progression and selected-panel data

These cases are planned and unrun. Use [[Toy Room TD Tower Upgrade Progression and Data Contract]] and [[Workflow - Build and Tune Toy Room TD Tower Upgrades]]. Proposed level-2/3 values, aura/slow policies, and prices are not balanced results.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-UPG-01 | Upgrade each of the four towers from level 1 to 2 with the proposed 70-coin cost | One accepted request applies the correct level-2 stats and charges exactly 70 once; unrelated stats/roles remain unchanged | Server plus clients; record TowerId/instance ID, before/after level/stats, balance, request/result IDs |
| TD-UPG-02 | Upgrade each level-2 tower to level 3 with the proposed 120-coin cost | One accepted request applies the correct level-3 stats and charges exactly 120 once | Server plus clients; capture current/next definition revision, stats, price, and ledger |
| TD-UPG-03 | Submit unaffordable, max-level, wrong-owner, wrong-phase, stale-level, unknown-tower, malformed, and forged-cost/stat requests | Every invalid request is rejected with a reason; server currency, tower level, and canonical stats do not change | Multi-client/security test; capture payload, validation result, state revision, and balances |
| TD-UPG-04 | Send duplicate, rapid, simultaneous, delayed, and reordered upgrade requests for the same tower and balance | A request ID/transition commits at most once; races cannot spend the same currency twice or roll the panel back to an old level | Network simulation/multi-client; record request IDs, revisions, event order, cost, and server state |
| TD-UPG-05 | Run Level 1, 2, and 3 Button Poppers against the same target exposure and attack phase | Actual single-target damage, interval, and nominal-DPS calculation match the chosen definition; kill/retarget timing is separately recorded | Server run plus balance worksheet; record attack timestamps, target IDs, HP, range, route, and DPS limits |
| TD-UPG-06 | Run Block Lobbers at all three levels against separated and clustered enemies near/outside proposed radius | Server target snapshot, per-target damage, radius, falloff/cap policy, and attack ID prevent missed/duplicate damage | Server simulation/Studio run; log impact center, target positions/IDs, HP deltas, and exact radius |
| TD-UPG-07 | Apply level-1/2/3 Bubble slow, weaker/stronger reapplications, concurrent sources, expiry, defeat, and leak cleanup | Effective speed derives from base and active source set; chosen refresh/strongest policy is followed without compound slowdown or stale expiry | Server simulation; record source tower, level, slow fraction, expiry, base/effective speed, and route progress |
| TD-UPG-08 | Place, upgrade, overlap, move across membership boundaries, and remove one or more Toy Trains | Eligibility, 16/18/20-stud aura, chosen strongest-only overlap rule, and `baseInterval / rateMultiplier` produce stable cadence without repeated multiplication | Server simulation/Studio; record aura membership, level, base/effective interval, attack timestamps, and state revision |
| TD-UPG-09 | Inspect current stats, next-level changed fields, 70/120 price, pending, rejection, and max-level across mouse/touch/gamepad | Panel matches authoritative tower revision; failure never shows an accepted stat or cost change, and translated/large text remains legible | Studio/device/controller pass; capture panel, selected ID, locale/text size, request/result IDs, and source revision |
| TD-UPG-10 | Play all 15 waves under repeatable no-upgrade, early-upgrade, and mixed-level purchase plans | Currency ledger reconciles; meaningful alternatives remain and outcomes record leaks, clear time, towers/levels, boss duration, and peak load | Multi-client/device playtest; archive run config, build version, per-wave balances, choices, and performance evidence |

## Tower targeting modes and selected-target priority

These cases are planned and unrun. Use [[Toy Room TD Targeting Mode and Priority Contract]] and [[Workflow - Configure and Verify Toy Room TD Target Modes]]. The proposed defaults, permissions, tie rules, and target indicator have not been measured.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-TMODE-01 | Compare First and Last with enemies on multiple route segments, equal progress, slow effects, and corner transitions | Server ordering follows cumulative route progress and stable enemy-ID ties independent of table or query order | Server deterministic replay; record route revision, progress, EnemyIds, selected target, and tie result |
| TD-TMODE-02 | Compare Closest for towers near enemy aim points with equal squared distances and a moved tower origin | Mode uses the chosen server target origin/aim point and deterministic route-progress/ID ties | Server scenario; record origins, aim points, squared distances, IDs, mode revision, and selected result |
| TD-TMODE-03 | Compare Strongest as current health changes; include equal current health and enemies with different max health | The selected enemy follows the documented current-health key, not max health, and tie-breaks by route progress then stable ID | Server scenario; record current/max health, progress, eligible set, and target ID |
| TD-TMODE-04 | Kill, leak, move out of range, change lane eligibility, or invalidate a target between acquisition and attack | Invalid enemies are removed before attack; no damage or reward duplicates occur and reacquisition follows the tower's cadence policy | Server/client capture; record prior target, terminal state, next target, attack deadline, and damage result |
| TD-TMODE-05 | Select the Toy Train and open its target controls; select each attacking tower and inspect allowed choices | Train presents support/aura coverage without an enemy selector; each attacking tower shows only its configured modes/default | Studio UI capture; record selected TowerId, allowed list, default, panel state, and focus path |
| TD-TMODE-06 | Change mode during intermission and active waves, with and without a committed projectile | Accepted mode applies at the next eligible acquisition; existing attack deadline and in-flight projectile do not change unexpectedly | Server/client/network simulation; record phase, request ID, mode revision, attack time, target and projectile policy |
| TD-TMODE-07 | Submit unauthorized, unsupported, malformed, rapid, duplicate, stale-revision, and post-round mode requests | Server rejects invalid changes without modifying accepted mode; returned reason and revision are authoritative | Multi-client/security test; record payload, owner, phase, rate decision, result, and state revision |
| TD-TMODE-08 | Navigate mode control with mouse, touch, and gamepad; open/cancel options and reject a change | Focus and cancel restore correctly; mode preview/activation is never shown as accepted before the server response; Upgrade/place actions stay separate | Studio Controller Emulator/device pass; capture input, SelectedObject, request/result, accepted mode, viewport |
| TD-TMODE-09 | Show optional current-target line/outline for the selected tower; deselect, invalidate, zoom, and cover dense route | Indicator reflects only current server target and clears when stale; path, enemies, and range remain readable | Studio/device screenshot pass; record selected tower, target revision, zoom, graphics, visibility, and clutter review |
| TD-TMODE-10 | Run all modes with sparse and peak waves, then compare registry scan with any planned spatial candidate query | Mode results remain identical across candidate-source implementations; measured work fits the chosen refresh cadence and no return-order shortcut changes priority | Server MicroProfiler/TD wave run; record tower/enemy counts, candidates, scans/s, selected IDs, CPU time, and build revision |

## Toy Train aura membership and feedback

These cases are planned and unrun. Use [[Toy Room TD Toy Train Aura Membership and Feedback]] and [[Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback]]. The proposed recipient set, inclusive boundary, 16/18/20-stud rings, strongest-only overlap, markers, and panel layout remain untested.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TD-AURAUI-01 | Place eligible towers just inside, exactly on, and just outside each Train level's proposed radius edge | Server membership and visible ring use the same X/Z origin, radius, inclusive boundary, and eligible tower IDs | Server geometry test/Studio capture; record positions, squared distance, level, revision, member set, ring size |
| TD-AURAUI-02 | Place, upgrade, remove, and change eligibility/team for the Train or recipient towers | Membership revision changes once on each relevant state transition; no stale recipient or buff survives removal/upgrade | Multi-client; log action, old/new member IDs, revision, effective cadence, and one delta event |
| TD-AURAUI-03 | Overlap two Trains of different levels around the same recipient, then remove/upgrade the winning source | Actual cadence and marker identify the same strongest active source; buffs do not add or multiply | Server run/Studio capture; record source IDs, rates, base/effective interval, marker, and revision |
| TD-AURAUI-04 | Select a Train with zero eligible members, then place/remove a recipient | Panel says `No towers in range` until the server member set changes; the ring remains useful and no success cue claims a buff early | Server/client UI capture; record selection, member list/count, revision, request/result, and cue count |
| TD-AURAUI-05 | Compare the server's member IDs with the rendered ring, affected-tower badges, and panel list at maximum selected zoom | Every listed/marked tower is inside the exact server set; no member lacks its visible state and no nonmember is highlighted | Studio board capture; record exact member set, world origins, ring diameter, selected Train, and screenshot |
| TD-AURAUI-06 | Deliver duplicate, stale, delayed, and reordered membership snapshots around placement, upgrade, removal, and round reset | Older revisions cannot restore removed members, wrong radius, or a stale winning Train; current server state wins | Network/multi-client simulation; log revisions, event order, member IDs, and client displayed revision |
| TD-AURAUI-07 | Use the affected-tower list to select each recipient, close/reopen the Train, and change selection while members change | List order and stable IDs are deterministic; list clicks only inspect/select and never upgrade, move, or alter buffs | Studio input pass; capture IDs/names, focus path, selected tower, membership revision, and action log |
| TD-AURAUI-08 | Compare ring/badge/list at low and high graphics quality, grayscale/high contrast, and muted/low-vision settings | Aura and recipient state remain readable without hue or audio; optional highlight fallback does not hide tower colors or path | Named device/accessibility profiles; capture settings, graphics level, contrast, ring, badges, and panel |
| TD-AURAUI-09 | Inspect landscape/portrait phone and gamepad focus with a full recipient list and preferred large text | Panel count/list wraps or scrolls safely, controls remain reachable, path stays visible, and focus restores after closing | Device/Controller Emulator and localization pass; record viewport, text setting, list size, focus sequence, screenshot |
| TD-AURAUI-10 | Run 12 towers and multiple Trains during waves 11, 13, and 15 while changing selected Train | Membership work occurs on relevant state changes or a measured cadence; no per-frame scans, stale markers, event/sound spam, or query interference appears | Server/client MicroProfiler and audio/UI capture; record tower count, recompute count, event count, frame/server cost, wave, and revision |

Use the run log to record actual values and test conditions; this matrix contains no passing results. [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes) · [Output](https://create.roblox.com/docs/studio/output)

**Back:** [[Genres Index]]
