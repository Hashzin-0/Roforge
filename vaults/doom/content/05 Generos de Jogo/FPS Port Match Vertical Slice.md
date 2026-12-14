---
tags: [roblox, fps, target-build, port-map, integration]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/players/tools
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
---
# FPS Port Match Vertical Slice

This is a target-specific build recipe for the requested FPS: themed port map, loadout and operator screens, HUD/minimap, and a complete menu → deploy → fight → death → result/return path. It combines the existing shooter, match, weapon, map, UI, animation, sound, lighting, and feedback notes. The map has partial visual evidence, but no complete target match has been tested. Vanta confirmed that “one-shot” means one-pass build scope; that phrase does not decide combat rules. The operator policy is also a game-design option. See [[FPS Port Target Decision Register]] for both operator policies and their tradeoffs, and use [[Workflow - Capture Roblox Target Decisions and Evidence]] to record later design choices.

## Test 004 map evidence

Test 004 - FPS Port Map Greybox and Theme records a map-only Studio pass: v1 scored 2/10, v3 scored 6/10 (Vanta later rated v3 4/10), and v9 is the latest saved map revision with no score. The v3 visual pass uses a warmer late-afternoon grade, a 4-color ribbed-container palette, quay water and bollards, painted lane markings, and warehouse facade bands. The v2 spawn-to-spawn apron sightline was blocked in v3, but that stack then hid the crane landmark. Test 004 v6–v9 adds the Blender mesh rebuild, perimeter boundaries, hidden team spawns, pathfinding checks, and scene audits. A current [BasePart API check](https://create.roblox.com/docs/reference/engine/classes/BasePart) found that `CanQuery = false` does not filter a collidable boundary wall; v9's weapon/camera ray behavior is therefore unverified. The v9 note reports no character playtest; door collision, walking/jump clearance, alley widths, performance near 1,000 instances, minimap behavior, and the complete menu-to-results loop remain unverified.
Use [[FPS Port Industrial Lighting Preset]] for the exact v3 grade and clearly labeled proposed variants. Use [[FPS Port Kit Geometry Recipes]] for the tested Blender corrugation/import/collision lessons and the proposed container, crane, warehouse, and edge-fence geometry. Container source dimensions are converted using the documented 28 cm-per-stud guide, then rounded for a Roblox blockout; the crane/facade/fence sizes are proposals, not Test 004 measurements. For ship geometry based on the written Test 004 v6–v8 methods, use [[FPS Port Container Ship Silhouette Recipe]]; its dimensions and placement remain proposals. Use [[FPS Port Mooring Line Recipes]] for the unmeasured ship-to-bollard sag note and static-mesh versus RopeConstraint options. Use [[FPS Port Cargo Staging Prop Recipes]] for the Test 004 pallet/crate/reel/cage/life-ring list and a proposed reusable, low-collision prop kit. Use [[FPS Port Forklift Silhouette Recipe]] for the v7–v8 forklift rebuild inventory and a proposed non-interactive Blender asset. If paired with a pallet, [[FPS Port Forklift and Pallet Static Fit Options]] calculates the current overlap and compares two static-fit variants without choosing one. For the warehouse, [[FPS Port Warehouse Forklift Staging Layout Options]] compares a visible center-aisle position with a tucked side-strip option; both need a later route and sightline review. Use [[FPS Port Parked Trailer Recipe]] for the v7–v8 parked trailer dressing and a proposed intermodal trailer with empty/loaded presentation options. Use [[FPS Port Seawall Fender and Ladder Recipes]] for the v6 rubber fender/ladder record, waterline limits, and decorative versus climbable ladder options. For the Test 004 water lessons and proposed Terrain/Glass alternatives, use [[FPS Port Water Surface and Quay Recipe]]. For the recorded v6 slab/v7–v8 continuous ground revisions and exact proposed apron/quay surface options, use [[FPS Port Apron and Quay Surface Recipes]]; no surface recipe has been rebuilt or visually compared. Use [[FPS Port Layout and Spawn Sightline Recipes]] for the proposed 12/16-stud lanes, 3/5/9-stud cover prototypes, blocker-ray formula, spawn pockets, and two-team first-person capture plan; those gameplay dimensions remain unwalked.

## Match state and screens

| State | Server responsibility | Player-facing evidence |
|---|---|---|
| Menu | Show available mode and queue/start eligibility | Play action is clear; locked or unavailable actions have a reason |
| Loadout | Validate saved weapon and operator IDs against server catalogs | Selected weapon, operator, and eligibility state agree with server data; operator role effects are shown only if that mode is selected |
| Deploy | Admit the player to the current round and spawn rules | Spawn completes once and the HUD appears |
| Fight | Own round state, accepted shots, ammo, damage, and result rules | HUD shows current objective, [[FPS Health and Damage HUD Visual Recipes|health/optional armor]], ammo, and only confirmed hits |
| Death | Record the player's life state and apply the chosen respawn/elimination rule | Death screen matches server state; no local-only kill or reward is shown |
| Results | Freeze outcome and make rewards idempotent | Score/reward summary matches the server result |
| Return | Clear round-scoped state and return to menu/lobby | No stale camera, weapon, UI, or match connection remains |

The brief's “one-shot FPS” means one-pass build, as recorded in [[FPS Port Target Decision Register]]. [[FPS One-Shot Match Rules and Death Flow]] is a provisional research example for one-hit team elimination, five-round scoring, and no mid-round respawn; none of those game rules follows from the build-scope phrase. Cosmetic-only and ability-bearing operators remain options with different costs, benefits, and implementation needs. Match state and client/server authority patterns are documented in [[Rounds, Intermissions, and Match State]] and [Roblox's client-server model](https://create.roblox.com/docs/projects/client-server).

For the lower-left health UI, use [[FPS Health and Damage HUD Visual Recipes]] alongside the general [[Dark Minimal FPS UI Style Recipe]]. It provides proposed panel geometry, optional armor, warning-band alternatives, and revision-bound motion. It does not decide whether armor exists or how health loss works.

The standard server-validation architecture remains the target baseline. Separately evaluate Roblox's opt-in Server Authority simulation model for movement and weapon responsiveness; the current official guide and the full-release announcement differ on Tool support, so keep weapon compatibility open until the exact lifecycle is tested. The full-release announcement also replaces camera `InputAction` replication with `Player:GetCameraState()`; its camera CFrame is synchronized with player inputs, while FOV and viewport size replicate separately. Keep camera input and hit authority distinct. See [[Server Authority Model and Prediction]], [[Server Authority Camera State and FPS Aim]], [[Server Authority Prediction Diagnostics]], [[Workflow - Evaluate Server Authority for a Roblox FPS]], and the conditional unrun cases in [[FPS Port Test Matrix]]. [Camera API](https://create.roblox.com/docs/reference/engine/classes/Player) · [Full-release announcement](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993)

Keep the existing server raycast as the hitscan timing baseline. If a later latency pass considers rewind, first choose the hit-time policy and test both shooter and target outcomes; neither current-state hitscan nor a custom historical query has been measured on this target. See [[FPS Hit Timing and Bounded Lag Compensation]] and [[Workflow - Choose and Test an FPS Hit-Time Policy]].

An optional client-proposed ray result must still pass server geometry and weapon-state checks; the official laser-tag sample is an example, not a decision for this target. Compare it with the server-computed baseline only in a separate candidate using [[Server-Validated Client-Proposed Hitscan Rays]] and [[Workflow - Validate a Client-Proposed Hitscan Ray]].

If that candidate is built, choose server weapon cadence separately from a per-player remote cost budget; keep shot IDs bounded by life and never rely on Roblox's engine throttle as a game rule. See [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]] and the planned, unrun FPS-HIT-11 through FPS-HIT-15 cases in [[FPS Port Test Matrix]].

Keep local firing effects provisional until the server response confirms the shot; correlate a response to the original life, round, and weapon so respawn or weapon switching cannot apply stale UI state. See [[FPS Shot Acknowledgments and Feedback Reconciliation]], [[Workflow - Reconcile FPS Shot Feedback]], and planned, unrun FPS-HIT-16 through FPS-HIT-20.

## Fictional port blockout

For the quay tie-off posts, use [[FPS Port Quay Bollard Recipes]]. It preserves Test 004 v2's black-cylinder/20-stud note and keeps the v7–v8 bollard count and shape unrecorded.

For Test 004 v6's saved warehouse-interior view, use [[FPS Port Warehouse Interior Aisle and Rack Recipe]]. The screenshot shows the aisle/rack/roof/light composition, but the exact geometry and light settings are proposed options and still need a target capture.

For the warehouse floor surface and loading threshold, use [[FPS Port Warehouse Interior Floor and Threshold Recipes]]. It keeps the v2/v3 exterior colors and v7–v8 overall Asphalt record separate from unrecorded indoor properties and gives clean Concrete, continuous Asphalt, MaterialVariant, and flush/inlay options. Optional aisle-side rack-end accents are in [[FPS Port Warehouse Rack Foot Guard Recipes]]; their geometry is derived from the proposed rack layout and should be reviewed for route and ray effects.

Use a fictional working port so route and landmark needs can be designed without copying a real game's layout. Start with a 10 by 10 grid of 16-stud modules as a measurable greybox hypothesis, not a final map measurement. Build three traversable routes around a central quay: container alleys for short cover-to-cover movement, an open cargo apron for longer sightlines, and a warehouse/service route for a flank. Add one crane or gantry landmark only if the movement kit supports safe elevation.

Keep a spawn pocket behind hard cover, a visible route into the fight, and no direct spawn-to-spawn shot. Mark the central objective or likely combat area before art pass. Walk both sides with the target player count, record time to first contact and contested-space visibility, then adjust lane width and cover; a symmetric greybox is a starting check, not proof of fairness. Roblox's greybox curriculum demonstrates routes, sightlines, cover, and scale checks, while collision behavior must be validated on the actual build. [Greybox curriculum](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment) · [Collision groups and behavior](https://create.roblox.com/docs/workspace/collisions)

Theme the greybox in layers: dock numbers, optional suspended warehouse bay labels and aisle stripes, and painted safety lines using [[FPS Port Markings and Wayfinding Recipes]]; container stacks with a restricted color set; warehouse doors and loading bay; bollards, pallets, nets, ropes, cones, and pole fixtures using [[FPS Port Pole Light Fixture Recipe]]; then readable team/objective colors. Keep climbable props, projectile blockers, and decorative geometry visibly distinct. Replace the module grid only after route timings and collision work.

## Integration contracts

- Server match state has a round ID and explicit transitions; clients request menu actions but cannot declare round results.
- Loadout UI sends stable weapon/operator catalog IDs. Server checks ownership, current allowed choices, and operator policy before deploy. See [[FPS Operator Selection and Identity Contract]].
- Use [[FPS Loadout Card State Visual Recipes]] for catalog focus/selection/eligibility and pending/rejection visuals; a local preview does not equip a weapon/operator or change the accepted profile.
- Use [[FPS Port Deploy Action Visual States]] for the fixed-footer deploy action and current phase/eligibility feedback; no client-side button state authorizes a spawn.
- Weapon input sends a shot request. The server checks state, ammo, cadence, origin, raycast, target, and obstruction; clients may show immediate muzzle/recoil cosmetics but only the accepted result drives hit markers, damage, and score. Use [[Workflow - Build a Server-Validated Hitscan Weapon]].
- For optional incoming-damage direction feedback, see [[FPS Incoming Damage Direction Cue Recipes]]. Only an accepted server damage event may supply a direction; whether that information is shown remains an open game-design choice.
- Show magazine/reserve/reload from the accepted weapon state using [[FPS Ammo Reload and Weapon State HUD Recipes]]; any provisional shot count must reconcile by shot, life, round, and weapon identity. The target has not chosen magazine sizes, reload rules, or low-ammo threshold.
- Start with Roblox `LockFirstPerson` and the equipped `Tool` view. If the asset needs a separate viewmodel, keep it client-only and bind it to the local camera; the server weapon, muzzle, shot, and damage contracts remain authoritative. Use [[FPS Viewmodel and First-Person Visibility]] and [[Workflow - Build and Verify FPS Camera and Weapon Feel]].
- Bind ADS as one cross-device action and treat its FOV, recoil, and sight offset as measured weapon tuning. The default camera already handles first-person look; do not replace it with `Scriptable` just to animate FOV. See [[ADS Input and FOV Transitions for Roblox FPS]] and [[FPS Recoil Spread and Shot Contracts]].
- Death and respawn clear character-bound tools, animations, camera offsets, reticles, and remote listeners before the next life starts.
- HUD values come from replicated match/player state. The minimap uses a defined bounds CFrame and image revision; the server sends only markers the selected mode allows. Never infer enemy visibility rules from a decorative map icon. See [[Minimap Coordinates and Marker Data]], [[FPS Minimap Layout and Presentation]], [[FPS Minimap Marker Visual Recipes]], and [[Workflow - Build and Verify an FPS Minimap]].
- For exact proposed death and round/match result cards, use [[FPS Death and Match Result Screen Visual Recipes]]. Only the accepted life/result snapshot determines which details and next action may appear; respawn/spectate/scoring policies remain open.
- For the top-center match status strip, use [[FPS Match Score Timer and Objective HUD Recipe]]; render only accepted score, phase, timer, and selected-mode objective fields.
- Spatial footstep, shot, and impact cues need a target-specific surface map, listener/occlusion comparison, and device mix. Use [[FPS Port Weapon, Footstep, and Impact Audio]] and [[Workflow - Build and Verify FPS Port Audio]]. Muzzle, optional tracer, material impacts, confirmed hit marker, and effect cleanup are mapped in [[FPS Port Shot and Impact VFX]] and [[Workflow - Build and Verify FPS Port Shot and Impact VFX]]. All weapon, material, cue, and visual values remain proposed; FPS-AUDIO and FPS-VFX cases are planned/unrun. Camera shake and hit-stop should obey the player's reduced-motion preference. See [[Screen Shake and Camera Motion with Accessibility Controls]] and [[Animation Index]].
- For port ambience, compare [[FPS Port Ambient Audio Layer Recipe]] alongside combat cues. Its 2D bed, localized zones, and sparse hybrid are options; the suggested gains and Creator Hub attenuation curve have not been tested on the target map or devices.

Use [[FPS and Tower Defense Target Feedback Events]] to keep muzzle prediction, confirmed hits, marker timing, and the server result in the right order.
For first-session prompts and completion criteria, see [[FPS and Toy Room TD First Session Onboarding]].

## First-pass acceptance checks

1. A fresh player reaches deploy without selecting an invalid or unowned item.
2. Deploy enters the named match once; HUD, avatar, and server round ID agree.
3. A valid shot can hit a visible target; an invalid or obstructed shot cannot apply damage.
4. A server-confirmed hit produces one hit state and one server damage event.
5. Death follows the chosen mode rule; repeated death or respawn requests do not duplicate state.
6. Results and rewards agree with server records, then return clears the old round state.
7. Both map sides can reach useful cover and the objective without direct spawn fire.
8. Mouse/keyboard, touch, and controller prompts and essential actions work in the target device layouts, including ADS release/cancel and switching inputs.
9. Camera, Tool, sight, reticle, and muzzle remain aligned at hip and ADS; optional camera motion obeys reduced-motion preference.
10. One-shot match state, lethal-hit deduplication, elimination/disconnect, round score, and match end pass the planned cases in [[FPS Port Test Matrix]].
11. Minimap corners, rotation, floors, marker authorization, cleanup, safe areas, and performance pass [[FPS Minimap Test Matrix]].
12. Output is reviewed by test interval and client/server context; screenshots show menu, deploy, combat HUD, death, and results.

Use [[FPS Port Asset Cutlist]], [[FPS Port Test Matrix]], [[FPS Camera and Weapon Feel Test Matrix]], [[FPS Minimap Test Matrix]], [[Target Input Mapping for FPS TD and Collection UI]], [[Workflow - Build the FPS Port Match Vertical Slice]], [[Workflow - Greybox and Validate a Roblox Map]], [[Workflow - Verify Gamepad UI Navigation]], and [[Workflow - Self-Check a Roblox Build]].

**Back:** [[Genres Index]]


