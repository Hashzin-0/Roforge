---
tags: [roblox, tower-defense, target-build, waves, toy-room]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/studio/testing-modes
---
# Toy Room Tower Defense Target

This target guide makes the requested toy-room tower defense concrete: four distinct tower decisions, a 15-wave starting schedule, visible placement/upgrades, and a theme carried through map, enemies, effects, and UI. Every numeric value below is a Version A balancing hypothesis. It has not been run in Studio and must be tuned with recorded wave results. Track the target owner's choices separately from these proposals with [[Roblox Target Decision Register Template]] and [[Workflow - Capture Roblox Target Decisions and Evidence]].

## Toy-room board

Build a square play-mat arena on a bedroom floor. Run one clearly marked winding lane from a toy chest spawn to a pillow-fort objective. Make the legal tower pads oversized toy blocks along the lane; keep pads out of the path and leave the objective visible from the default camera. Use a chunky rug as the board border, toy shelves as distant landmarks, and large props outside the playable route. Do not make small toys into unmarked collision blockers.

For a coordinate-based blockout candidate, see [[Toy Room TD Playmat Dimensions and Route Blockout]] and [[Workflow - Greybox and Verify the Toy Room TD Board]]. Its 100-stud footprint, 212-stud centerline, lane sizes, and pad locations are untested proposals; they do not replace a Studio route/tower test.

For proposed bedroom-floor treatment, compare [[Toy Room TD Floor, Rug, and Plank Recipes]]. The checker and MaterialVariant tile sizes still need same-camera captures. Use [[Toy Room TD Scale Landmark Recipes]] for proposed bed/shelf/chest sizes and spawn orientation; keep larger landmarks clear of route, pads, and HUD framing. Use [[Toy Room TD Primitive Prop Geometry Recipes]] for proposed no-upload pillow/cap/block construction and the unrendered tower-cap sRGB value alternatives. None of these material variations or props has been built or visually compared in Studio.

For one repeatable square Blender preview of the four proposed tower silhouettes, use [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]]. Its orthographic framing, three-area-light values, transparent RGBA render, and comparison variants are exact authoring proposals, not tested renders.

## Test 003 map-only evidence

Test 003 v3 scored 6.5/10 overall, but it was a board-and-lighting pass, not the four-tower/15-wave target. The recorded build confirms these map observations only: the 100×100 board, A–F route, 8-stud lanes, 12×12 turn zones, and 13 pads landed at their planned positions; extending each straight run 4 studs past a bend removed the stepped corner; and the revised bedroom palette made the route and build pads easier to read from the saved high camera behind spawn. The target's proposed `55°` is vertical FOV, not camera pitch; Test 003 did not record the real gameplay camera fit, pitch, portrait framing, enemy readability, or range rings. Test 003

The v3 appearance report records a green felt mat `#8FCB7A` inside a 2-stud ink border `#51445E`; a road `#5A5F6B`; sunflower curb `#F5C84C`, 1 stud wider than the road on each side; and white `3×0.6`-stud dashes every 6 studs. Pads used an `8×8` ink rim `0.6` studs tall with a `6.6×6.6` cream inset. The room context used a `400×400` wood floor (the Test 003 note does not name the exact material), walls `#BFD8EA` and `#F5D9A8`, 5-stud white baseboards, 14-stud toy blocks, and an 18-stud ball. These are recorded Test 003 v3 choices, not proof of a final target art direction or of phone readability. The v1 pale mat `#F3E3C7` washed toward white under `LightingStyle = Soft` and `Brightness = 2.2`; `ClockTime = 14` let a wall shadow cover about a third of the board, while the reported v3 `ClockTime = 12.5` kept it clear. Do not generalize this lighting result to changed wall placement or camera.

The floor checker, exact final landmarks, low-angle and portrait views, tower silhouettes, and dense-wave gameplay are unresolved. Use the existing TD-MAP-06–08 comparison plan for those future captures; Test 003's 6.5 score is not a balance or end-to-end pass.

For the proposed fixed-lane movement alternatives, cumulative route progress, slow handling, and one-time leak transition, see [[Toy Room TD Fixed-Lane Enemy Movement]] and [[Workflow - Build and Verify Toy Room TD Enemy Movement]]. The Humanoid and kinematic movement implementations remain unselected and all TD-MOVE cases remain planned and unrun.

For target-specific beetle, car, soldier, swarm, and boss rig/clip proposals, movement-speed presentation, terminal states, and client/server animation choices, see [[Toy Room TD Enemy Animation and Movement Sync]] and [[Workflow - Author and Verify Toy Room TD Enemy Animations]]. No enemy animation has been authored or imported; all TD-ANIM cases remain planned and unrun.

For proposed enemy spawn/hit/defeat/leak/boss cues, spatial versus HUD routing, voice limits, and device checks, see [[Toy Room TD Enemy Audio and Spatial Mix]] and [[Workflow - Build and Verify Toy Room TD Enemy Audio]]. The mix and values are untested; all TD-AUDIO cases remain planned and unrun. Audio never owns damage, leaks, waves, or rewards.

For the proposed exactly-once leak transaction, event identity, pillow-fort impact, HUD health update, alert priority, and round-reset behavior, see [[Toy Room TD Leak and Objective Damage Feedback]] and [[Workflow - Build and Verify Toy Room TD Leak Feedback]]. The one-health loss and all TD-LEAKFX cases remain proposed/planned and unrun.

For four tower sound signatures and the proposed attack-rate/cue cap, see [[Toy Room TD Tower Attack Audio Signatures and Layering]] and [[Workflow - Build and Verify Toy Room TD Tower Attack Audio]]. All cues, rates, categories, and caps remain untested; `TD-TOWER-AUDIO` cases remain planned and unrun.

For interface input, placement/upgrade outcomes, wave/reward/result alerts, and controller-focus cues, see [[Toy Room TD UI and Wave Feedback Audio]] and [[Workflow - Build and Verify Toy Room TD UI and Wave Feedback Audio]]. Result audio must follow server state; the cue plan and all `TD-UI-AUDIO` cases remain untested/planned.

Use primary colors for team/action coding and reserve red/green contrast for state only when accompanied by an icon or label. Repeat the toy-room material language on tower bases, enemy silhouettes, UI cards, and reward reveals. The first camera frame must show the path, objective health, currency, and next-wave control.

## Four-tower roster, Version A

| Tower | Job | Starting cost | Starting combat values | Upgrade direction |
|---|---|---:|---|---|
| Button Popper | Reliable single-target starter | 50 | 18-stud range; 6 damage every 0.45 s | Raise single-target output |
| Block Lobber | Slow splash damage for groups | 80 | 20-stud range; 24 damage every 1.5 s; 5-stud splash radius | Raise splash output/radius |
| Bubble Blower | Control fast targets | 65 | 18-stud range; 3 damage every 0.8 s; 20% slow for 1.5 s | Extend slow uptime or damage |
| Toy Train | Support nearby towers | 110 | 16-stud aura; 15% faster attack cadence; no direct damage | Increase aura or support strength |

Propose 160 starting coins, a three-level cap, upgrade costs of 70 then 120, and a 12-tower placement cap. These values are for a first test only. Server owns cost, placement, target selection, damage, slow duration, aura, and upgrades. Client ghost previews do not grant placement. Use [[Tower Defense Placement and Targeting]].

The Train's “15% faster attack cadence” is not yet a defined formula. [[Tower Defense Balance Math and Wave Budgeting]] shows the resulting per-tower rates for a 1.15 attack-rate multiplier and for a 15% shorter interval; neither interpretation is selected.

The level-2/3 attack and support values are not in the base roster. A proposed per-level progression, derived-stat formula, upgrade request contract, and next-effect display is in [[Toy Room TD Tower Upgrade Progression and Data Contract]] with future checks in [[Workflow - Build and Tune Toy Room TD Tower Upgrades]]. Every added number is an untested candidate; do not treat the table as balanced.

For proposed First defaults and the First/Last/Closest/Strongest choices for the three attacking towers, see [[Toy Room TD Targeting Mode and Priority Contract]] and [[Workflow - Configure and Verify Toy Room TD Target Modes]]. Toy Train shows support coverage instead of an enemy selector. Defaults, permissions, ties, and UI outcomes remain proposals; all TD-TMODE cases are planned and unrun.

For the Train's proposed server membership set, 16/18/20-stud level ring, strongest-only overlap, affected-tower badge/list, and revisioned feedback, use [[Toy Room TD Toy Train Aura Membership and Feedback]] and [[Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback]]. All aura values and TD-AURAUI cases are untested/planned.

For ordinary attacking-tower selection range, use [[Toy Room TD Tower Range Visualization Recipes]]. It compares an adornment, flat ring, and projected UI ellipse with exact proposed dimensions, color/depth tradeoffs, and an orientation caveat. This remains separate from the Train aura and Block Lobber impact ring; all values are untested.

## Enemy roster and 15-wave teaching curve

Suggested base profiles: wind-up beetle 28 health at 5 studs/second; toy race car 15 health at 9 studs/second; tin soldier 90 health at 3 studs/second; jack swarm unit 8 health at 6 studs/second; plush boss 800 health at 3.5 studs/second. For an authored lane, move enemies through server-owned waypoints and use route progress for First/Last targeting. Do not let the client end a wave. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

For exact proposed ordinary/boss health-bar dimensions, model attachment heights, and native Humanoid versus custom BillboardGui options, see [[Toy Room TD Enemy Health Bar Recipes]]. The bar visibility, occlusion, and number policies remain unselected; health and terminal state stay server-owned.

For immediate, trailing, and outline-flash damage presentations, see [[Toy Room TD Enemy Health Bar Damage Motion Recipe]]. It defines revision handling and reduced-motion behavior; every animation value is still a proposal without a Studio capture.

For placement's local translucent ghost, state-specific Highlight colors, status pill, pad cue, and server rejection presentation, see [[Toy Room TD Placement Preview Visual Recipes]]. These values are visual options only; placement validation and currency stay server-owned.

For the objective's exact status-chip and health-meter layout, low-health alternatives, accepted leak delta, and revision-aware fill motion, see [[Toy Room TD Objective Health Meter and Leak Counter Recipe]]. It does not choose starting health, failure threshold, or leak loss.

These stats do not decide appearance. Use [[Toy Room TD Enemy Silhouette and Geometry Recipes]] for exact proposed bounds and primitive blockouts, plus primitive/MeshPart/hybrid options and their tradeoffs. The jack and plush boss each retain alternative silhouettes; no enemy shape, material, rig, or performance budget has been selected or tested.

| Wave | Version A roster | New pressure to teach |
|---:|---|---|
| 1 | 6 beetles | Place a single-target tower |
| 2 | 9 beetles | Add a second lane-side position |
| 3 | 8 beetles, 3 race cars | Faster enemy; introduce slow |
| 4 | 10 beetles, 5 race cars | Groups require coverage |
| 5 | 1 tin soldier, 8 beetles | High-health target |
| 6 | 12 jack units, 6 beetles | Splash value |
| 7 | 5 soldiers, 4 race cars | Mixed durable and fast targets |
| 8 | 15 beetles, 8 jack units | Splash plus single-target balance |
| 9 | 6 race cars, 3 soldiers | Target mode and control |
| 10 | 1 plush boss, 8 beetles | First boss check |
| 11 | 20 jack units, 10 beetles | Sustained area pressure |
| 12 | 10 race cars, 4 soldiers | Slow and target priority |
| 13 | 20 beetles, 12 jack units, 5 race cars | Mixed crowd |
| 14 | 2 soldiers, 12 race cars, 10 beetles | Burst pressure before finale |
| 15 | 1 plush boss, 12 race cars, 16 beetles | Full roster and support-tower test |

Start with a 12-second intermission and 0.7-second spawn spacing. Grant 20 coins plus 2 coins per defeated enemy at wave clear, and subtract one objective health per leak. These are untested economy and pacing seeds; test for both a viable defense and meaningful upgrade choices. The preflight note includes formula-derived single-target shot thresholds, nominal roster HP/reward ceilings, per-wave spawn spans, route-time projections, and two opening-cash paths; these are arithmetic checks from proposed inputs, not measured balance. The within-wave enemy order remains undefined, so peak concurrency cannot be derived from roster counts alone. Before a Studio run, use [[Tower Defense Balance Math and Wave Budgeting]] and [[Workflow - Preflight a Roblox Tower Defense Balance Pass]] to estimate rate, path exposure, cash choices, and peak spawn overlap. Record clear time, leaks, remaining currency, chosen towers, placed count, upgrade count, boss duration, and frame/replication cost for each run. Roblox recommends testing performance under target conditions; profile the densest wave rather than guessing capacity. [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve)

For the unresolved starting health, proposed zero-health failure, same-update leak/defeat ordering, clear-reward suppression, terminal result payload, and one result action, use [[Toy Room TD Objective Failure and Result Ordering]] and [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]]. These rules and TD-RESULT cases are proposed/planned and unrun.

The target's tower placement cap is a first-test value, not a measured scaling limit. Start with a server scan of the active enemy registry; compare spatial candidates only if profiling shows a need. Use [[Tower Target Acquisition Cadence and Spatial Query Budgets]] and [[Workflow - Profile and Tune Tower Target Acquisition]]; all new TD target-query cases remain planned and unrun.

The four tower roles still need measured attack, splash, slow, and aura behavior. Keep each policy server-owned and use [[Tower Defense Attack Effects and Status Rules]], [[Workflow - Verify Tower Defense Attack Effects]], and the planned, unrun TD-EFFECT cases in [[Toy Room TD Test Matrix]].

For draft silhouettes that keep the four roles distinct on the board and in the tower catalog without changing combat, use [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]] and [[Workflow - Build and Verify Toy Room TD Tower Icons]]. The shapes, common pad envelope, camera/crop, and icon sizes are proposed; no models or icons exist, and all TD-ART cases in [[Toy Room TD Test Matrix]] are planned and unrun.

The Block Lobber's projectile arc is still a design choice: its travel can be cosmetic while the server resolves the selected attack, or the server can sweep a real trajectory and decide impact. Choose one policy before balancing splash. Use [[Server-Owned Projectile Simulation and Client Presentation]], [[Workflow - Build and Verify a Server-Owned Projectile]], and the planned, unrun TD-PROJ cases in [[Toy Room TD Test Matrix]].

If travel time affects hits, derive the launch from server muzzle, chosen flight time, and target point with [[Tower Defense Projectile Arc and Aiming Recipes]]. Pick launch-lock, path-predicted, guided, or cosmetic travel explicitly, then use [[Workflow - Tune a Tower Defense Projectile Arc]] and the planned, unrun TD-ARC cases in [[Toy Room TD Test Matrix]]. The current 20-stud range is an untested seed, not a trajectory recommendation.

For the proposed chunky projectile, short trail, confirmed contact pop, and splash ring, see [[Toy Room Block Lobber Projectile and Splash Readability]] and [[Workflow - Build and Verify a Roblox Projectile Visual]]. All listed art/property values are starting points; verify at low and high graphics quality and preserve enemy/path visibility.

## Screen and presentation checklist

- Lobby/start screen shows the toy-room objective and how to begin.
- Placement shop shows icon, price, owned/available state, and action; invalid placement gives a readable reason.
- Tower selection shows range, current level, target mode, next upgrade effect, and cost.
- Match HUD shows objective health, currency, wave, intermission timer, and start/fast-forward availability.
- Results show win/loss, leaks, and server-calculated rewards.
- Each tower uses a distinct silhouette and attack tell; enemy animation and VFX do not hide route progress.
- Keyboard, touch, and controller can place, cancel, inspect, upgrade, and start the next wave.

For the proposed wave/status strip, tower card tray, selected-tower panel, intermission/active/results states, portrait/landscape composition, and focus route, use [[Toy Room TD HUD and Tower Panel Layout]] and [[Workflow - Build and Verify Toy Room TD HUD]]. All ratios, visual states, and TD-HUD cases remain untested/planned.

For the target's server-backed ready/start, first-wave request, late-join policy, disconnect cleanup, and post-result action, see [[Toy Room TD Lobby, Ready, and Session Lifecycle]] and [[Workflow - Build and Verify Toy Room TD Session Lifecycle]]. Player-count, lobby, join, and restart choices remain unresolved; all TD-SESSION cases are planned and unrun.

For the selected panel's current level, exact next upgrade delta, price, max-level, pending, and rejection data, use [[Toy Room TD Tower Upgrade Progression and Data Contract]] and [[Workflow - Build and Tune Toy Room TD Tower Upgrades]]. The level-2/3 stats and all TD-UPG cases are proposed/planned and unrun.

For the inspector's proposed current-versus-next rows, changed-fields/full-comparison options, Train support panel, and side-dock/portrait-sheet layout tradeoffs, see [[Toy Room TD Selected Tower Inspector Visual Recipes]]. The values and states are unimplemented proposals; no UI/device capture exists.

For the result card's proposed outcome-specific emblem, final snapshot tiles, responsive layout, and single next-action state, see [[Toy Room TD Result Screen Visual Recipes]]. The reward, completed-round type, and action label remain target decisions; no result screen has been tested.

See [[Toy Room TD Asset Cutlist]], [[Workflow - Build and Tune the Toy Room Tower Defense]], [[Workflow - Prototype a Tower Defense Round]], [[Lighting and Atmosphere Index]], [[VFX Index]], [[Animation Index]], and [[Sound and Music Index]].
Use [[Toy Room TD Test Matrix]] for rejection, targeting, wave, cleanup, input, and performance cases.
Use [[FPS and Toy Room TD First Session Onboarding]] for the proposed tutorial path and server-confirmed steps.
Use [[Target Input Mapping for FPS TD and Collection UI]] for mouse, touch, controller, and focus action rules.
Use [[Toy Room TD Camera and Placement Input]] and [[Workflow - Implement and Verify the Toy Room TD Camera]] for proposed board pan/zoom/recenter, per-device gesture rules, camera-ray coordinates, and future device checks. Camera settings and TD-CAM cases remain untested.

For accepted placement, attack, slow, leak, wave, and upgrade feedback, use [[FPS and Tower Defense Target Feedback Events]].

For a consistent toy-room surface family across tower bodies and props, see [[Toy Room TD Material Palette and PBR Transfer]] and [[Workflow - Match a Toy Room TD Material from Blender to Studio]]. The palette and material numbers are proposed; they have not been reviewed in Studio.

For the bright playmat setup and default-camera readability checks, see [[Toy Room TD Lighting and Playmat Readability]] and [[Workflow - Build and Verify Toy Room TD Lighting]]. Lighting values remain untested; validate lane and enemy visibility during dense waves and low graphics quality.

**Back:** [[Genres Index]]
