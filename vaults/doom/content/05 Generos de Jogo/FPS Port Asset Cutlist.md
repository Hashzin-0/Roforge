---
tags: [roblox, fps, port-map, assets, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/parts/meshes
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/production/publishing/adaptive-design
---
# FPS Port Asset Cutlist

This is a target-specific first-pass cutlist for [[FPS Port Match Vertical Slice]]. IDs below are proposed stable internal IDs, not Roblox asset IDs. No model, icon, animation, VFX, or audio item has been authored or imported. Fill the [[Roblox Asset Manifest Template]] before the first content build and keep decorative geometry separate from gameplay collision.

## World kit

| Internal ID | Asset / use | Must show | Studio verification |
|---|---|---|---|
| PORT_CONTAINER_MODULE | Stacked container cover | Port identity, readable sides, clear corner silhouettes | Measure avatar cover height, doorway clearance, collision and sightline from both teams |
| PORT_WAREHOUSE_BAY | Flank-route shell; [[FPS Port Warehouse Interior Aisle and Rack Recipe]], [[FPS Port Warehouse Interior Floor and Threshold Recipes]], [[FPS Port Warehouse Rack Foot Guard Recipes]], [[FPS Port Markings and Wayfinding Recipes]] | Door, loading bay, interior aisle/floor, rack banks, optional labels/guards, and clear exit | Verify traversable openings, floor overlay/proxy separation, aisle width, threshold height, rack/guard collision-query policy, optional aisle paint and label readability, and no blocked spawn rotation |
| PORT_QUAY_EDGE | Central cargo-apron boundary; [[FPS Port Water Surface and Quay Recipe]], [[FPS Port Apron and Quay Surface Recipes]], [[FPS Port Seawall Fender and Ladder Recipes]] | Safe route edges, deep harbor water, separate dock/apron materials, fenders, and ladder state | Verify waterline/grid removal, surface mesh versus flat collision proxy, edge fall/drop rules, static versus climbable ladder behavior, water outside the playable floor, and no accidental out-of-bounds route |
| PORT_CRANE_LANDMARK | Distant silhouette or optional elevated route | Recognizable crane shape and team-neutral landmark | Keep decorative crane non-blocking; if climbable, test fall, cover, and line of sight |
| PORT_FORKLIFT | Parked static dock dressing; [[FPS Port Forklift Silhouette Recipe]], [[FPS Port Forklift and Pallet Static Fit Options]], [[FPS Port Warehouse Forklift Staging Layout Options]] | Readable counterweight, tires, operator guard, mast, chains, carriage, forks, LPG tank, and cylinders | Check import scale/pivot, center-aisle versus side-strip placement, optional static pallet-fit variant, and separate collision/query policy |
| PORT_TRAILER | Parked intermodal trailer, empty or loaded; [[FPS Port Parked Trailer Recipe]] | Long readable chassis/deck, tandem wheel group, corner pads, landing legs, and low-profile markers | Compare empty/loaded silhouette at both spawns; check route width, cargo fit, collision/query behavior, and import scale |
| PORT_SHIP_SILHOUETTE | Static container ship outside the gameplay boundary; [[FPS Port Container Ship Silhouette Recipe]] | Water plane/boundary, hull and deck mesh groups, reusable container mesh | Verify waterline fit, no interaction/collision, two-spawn crane visibility, and no hidden route landmarks |
| PORT_DOCK_PROP_SET | Bollard, pallet, crate, cable reel, lashing cage, life ring, net, cone, mooring rope, safety sign; [[FPS Port Cargo Staging Prop Recipes]], [[FPS Port Mooring Line Recipes]] | Set dressing that supports scale and route readability | Keep cargo readable from both spawns, rope endpoints joined, static lines clear of routes/water/deck, and decorative collision settings explicit |
| PORT_QUAY_BOLLARD | Static quay tie-off post; [[FPS Port Quay Bollard Recipes]] | Single-head or T-head silhouette with a clear line endpoint | Keep spacing separate from v2 evidence, align any rope attachment, and verify route/weapon-ray collision |
| PORT_LIGHT_SET | Pole, warehouse fixture, warning beacon; [[FPS Port Pole Light Fixture Recipe]] | Clear material/light cue without hiding opponent silhouettes | Check visible bulb, roof hotspot, shadow/readability tradeoff, and performance at target device quality |

See [[FPS Port Kit Geometry Recipes]] for the proposed Part dimensions and assembly plan for `PORT_CONTAINER_MODULE`, `PORT_WAREHOUSE_BAY`, `PORT_QUAY_EDGE`, and `PORT_CRANE_LANDMARK`. Use [[FPS Port Markings and Wayfinding Recipes]] for linked fictional container IDs, signage, and no-collision floor paint; [[FPS Port Apron and Quay Surface Recipes]] for the Test 004 slab-to-mesh revisions and proposed apron wear; [[FPS Port Cargo Staging Prop Recipes]] for cargo, crate, and quay prop silhouettes; and [[FPS Port Container Ship Silhouette Recipe]] for a static ship/hull proposal based on the Test 004 ship notes. The forklift dimensions and static collision option are in [[FPS Port Forklift Silhouette Recipe]]. Compare [[FPS Port Forklift and Pallet Static Fit Options]] only if a paired display pose is wanted; its two fit variants and clearances are unbuilt proposals. These are geometry/appearance recipes, not authored or Studio-verified assets.

## Combat, UI, and feedback kit

| Internal ID | Asset / use | Dependencies | Studio verification |
|---|---|---|---|
| WEAPON_PRIMARY_VIEWMODEL | First-person primary weapon | Grip, muzzle point, inspect/fire/reload animation | Check reticle, hands, camera, and muzzle alignment in first person |
| WEAPON_PRIMARY_ICON | Loadout and HUD image | Catalog weapon ID | Verify image and catalog ID match; legible at phone scale |
| OPERATOR_PORTRAIT_BY_ID | Portrait/card image for each selected operator | Stable `OperatorId` and approved asset manifest entry | Create only for the defined roster; verify crop, source, permission, and text at phone scale |
| FPS_LOADOUT_CARD_STATES | Weapon/operator catalog cards; [[FPS Loadout Card State Visual Recipes]] | Stable catalog ID/version, accepted profile selection, and server eligibility | Verify image fallback, selected/focus distinction, lock reason, pending/rejected response, and no implied ability policy |
| FPS_DEPLOY_ACTION | Fixed-footer ready/deploy control; [[FPS Port Deploy Action Visual States]] | Current match phase, catalog IDs/version, request ID, and spawn acceptance | Verify phase eligibility, duplicate suppression, pending/rejection, current input prompt, and exact spawn transition |
| OPERATOR_BODY_ASSET_BY_ID | Optional character appearance/model for an operator | `OperatorId`, rig, and presentation policy | Required only if operator choice changes character appearance; otherwise omit |
| OPERATOR_ABILITY_ICON_BY_ID | Optional ability card icon | `OperatorId`, `AbilityId`, and server ability catalog | Required only for ability-bearing operators; do not imply an ability that is not implemented |
| FPS_MINIMAP_PORT | Simplified map image/geometry plus bounds metadata; [[FPS Minimap Marker Visual Recipes]] | Port lanes, objective, north/orientation, floor, permitted teammate/reveal markers | Verify four map corners against `MapBounds`; show no unauthorized enemy positions; check icon-size/overlap and revision cleanup |
| FPS_WEAPON_HUD_AMMO | Current weapon magazine/reserve/reload chip; [[FPS Ammo Reload and Weapon State HUD Recipes]] | Active `WeaponId`, `LifeId`, and accepted `AmmoState` | Verify ready/low/empty/reload/pending/rejected/switch states and ensure delayed results cannot overwrite another weapon or life |
| FPS_DEATH_RESULT_UI | Death/round/match result cards; [[FPS Death and Match Result Screen Visual Recipes]] | Current LifeId/RoundId/ResultId, approved outcome/details, and one allowed follow-up action | Verify death, win/loss/draw where supported, pending/rejected action, stale snapshots, and focus cleanup |
| FPS_MATCH_STATUS_HUD | Team score, timer, phase, optional objective region; [[FPS Match Score Timer and Objective HUD Recipe]] | Accepted match/round revision, actual team IDs, phase, and defined timer/objective fields | Compare each visible value to the server and verify responsive safe-area/focus/accessibility states |
| FPS_HEALTH_DAMAGE_HUD | Lower-left health and optional armor rows; [[FPS Health and Damage HUD Visual Recipes]] | Accepted `LifeId`, `HealthRevision`, health/max, and optional armor/max | Ignore stale life/revision updates; compare threshold, numeric-only, trail, and reduced-motion options without implying unselected armor or damage rules |
| FPS_DAMAGE_DIRECTION_CUE | Optional incoming-damage direction indicator; [[FPS Incoming Damage Direction Cue Recipes]] | Accepted current-life damage event and only the direction precision the server permits | Compare center/edge/no-direction variants, merge repeated hits, expire stale events, and do not expose attacker identity or an unauthorized bearing |
| FPS_MUZZLE_FLASH | Accepted or predicted cosmetic effect | Weapon muzzle attachment and firing state | Use [[FPS Port Shot and Impact VFX]]; confirm origin/scale and prevent false confirmed-hit signal |
| FPS_SHELL_EJECT | Optional casing visual, only if selected weapon includes one | Named local firing-animation marker and active weapon/life state | Use [[FPS Port Shot and Impact VFX]]; marker cannot spend ammo, claim a hit, or persist after weapon/life change |
| FPS_HITMARKER_CONFIRMED | Confirmed hit UI state | Server-confirmed hit result, deduplicated by shot/life/round ID | Use [[FPS Port Shot and Impact VFX]]; show only for confirmed outcome, never for miss, wall impact, rejection, or duplicate response |
| FPS_IMPACT_SPARK | Material-specific surface impact effect | Server ray result, impact point/normal/material, and target kind | Use [[FPS Port Shot and Impact VFX]]; test steel, concrete, wood, empty ray, unsupported material, and character-hit branches; keep target visible |
| FPS_FIRE_RELOAD_AUDIO | Weapon shot, reload/bolt, empty, hit-confirm, and elimination cues | `ShotId`, weapon/life/round state, animation markers, and server result | Use [[FPS Port Weapon, Footstep, and Impact Audio]]; local fire may be predicted, but hit/elimination audio must follow server confirmation |
| FPS_FOOTSTEP_AUDIO | Local and other-player movement cues | Grounded footfall markers and actual floor surface | Test `Humanoid.FloorMaterial` versus local ray material for remote characters, distance/occlusion, and cleanup on death/switch |
| FPS_DEATH_RESULT_UI | Death and result state visuals | Server death/round state IDs | Verify respawn/elimination branch and cleanup, not just screenshot appearance |

## Build handoff

- Put real dimensions, pivot, collision, rig, export settings, creator, and file revision in the manifest; these values depend on the chosen weapon and blockout.
- Use [[Workflow - Create and Validate a Roblox Blender Asset]] for authored models and [[Workflow - Publish a Roblox Asset Safely Through Open Cloud]] only when an authorized upload is planned.
- Validate map-scale assets with [[Workflow - Greybox and Validate a Roblox Map]] before decorating the routes.
- Derive the `FPS_MINIMAP_PORT` asset from the same map bounds and revision used by [[Minimap Coordinates and Marker Data]]; do not hand-place icons against an out-of-date sketch.
- Do not mark an asset Studio verified until the exact target path and test evidence are recorded.

Use [[FPS Port Weapon, Footstep, and Impact Audio]] and [[Workflow - Build and Verify FPS Port Audio]] to source and verify target audio. None of the audio assets, material keys, or mix values has been selected or tested.

Use [[FPS Port Shot and Impact VFX]] and [[Workflow - Build and Verify FPS Port Shot and Impact VFX]] for muzzle, optional hitscan tracer, surface impact, hit-marker, and elimination effects. No visual assets or values have been selected or tested.

**Back:** [[Genres Index]]


