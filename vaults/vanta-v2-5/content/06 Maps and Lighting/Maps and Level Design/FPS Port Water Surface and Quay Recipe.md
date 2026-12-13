---
tags: [roblox, maps, fps, port, water, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Terrain
  - https://create.roblox.com/docs/environment/terrain
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
---
# FPS Port Water Surface and Quay Recipe

Test 004's written history contains two different water passes. v2 used a `400 × 200` stud Glass part, colored `(28,52,62)`, with its surface 3 studs below the dock; the critique says it looked shallow and showed the baseplate grid. v6 changed to Terrain water about 55 studs deep with `WaterTransparency = 0.05`, and the note says to remove the Baseplate's `Texture` child if its grid appears beneath the water. The v6 record does not list the water surface height, color, reflectance, or wave settings. These observations come from the written Test 004 log; no saved scene was inspected. Test 004 - FPS Port Map Greybox and Theme

## Compare the water construction paths

| Path | Use | Tradeoff and evidence |
|---|---|---|
| Terrain water | Larger continuous harbor beyond the playable quay. Start from the v6 evidence with `WaterTransparency = 0.05`; the remaining visual values below are proposals. | Native Terrain water has editable color, reflectance, transparency, and wave properties. Its water surface must be kept out of playable ground and tuned from target camera views. |
| Glass Part | Temporary rectangular blockout or one small, controlled water patch. Test 004 v2 records `400 × 200`, `(28,52,62)`, 3 studs below dock. | The v2 pass looked shallow and let the grid show. Current Creator Hub also notes Glass refraction is unsupported on mobile; the appearance may differ by device. Do not use the v2 screenshot as proof of a final water look. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Materials](https://create.roblox.com/docs/parts/materials) |

Do not merge v2's surface height with v6's 55-stud Terrain depth. They describe different revisions and different water implementations. Water depth, water-surface elevation, the quay edge, and the gameplay boundary are separate measurements.

## Proposed calm industrial harbor profile

Creator Hub documents `WaterTransparency` and `WaterReflectance` on a 0–1 scale; `WaterWaveSize` is constrained from 0 to 1 stud, and `WaterWaveSpeed` from 0 to 100 cycles/minute. The five settings below except the v6 transparency are **authored starting values**, not Test 004 measurements. [Terrain API](https://create.roblox.com/docs/reference/engine/classes/Terrain) · [Terrain environment](https://create.roblox.com/docs/environment/terrain)

| Property | Starting value | Status and intent |
|---|---:|---|
| `WaterColor` | `Color3.fromRGB(20, 43, 54)` | Proposed dark teal; echoes the v2 Glass color without claiming the v6 Terrain setting. |
| `WaterReflectance` | `0.08` | Proposed restrained reflection; reduce if the dusk sky masks crane/ship silhouette contrast. |
| `WaterTransparency` | `0.05` | Recorded in the Test 004 v6 written note; recheck the baseplate and bottom view. |
| `WaterWaveSize` | `0.04` | Proposed low movement for a playable FPS sightline. |
| `WaterWaveSpeed` | `8` | Proposed slow motion in the documented cycles-per-minute property. |
| Terrain water depth | `55` studs | Approximate depth recorded for Test 004 v6; the exact volume extents and surface elevation were not saved in the note. |

### Wave-motion alternatives

Keep the water color and transparency fixed while comparing only motion values.

| Look | Proposed `WaterWaveSize` | Proposed `WaterWaveSpeed` | Tradeoff |
|---|---:|---:|---|
| Near-still harbor | `0.01` | `3` | Least distraction in the open-apron sightline; can read as a flat surface from the spawn view. |
| Calm default | `0.04` | `8` | Small surface movement; starting option only, not validated for aiming or distance. |
| Noticeable chop | `0.12` | `20` | Stronger dock atmosphere; may add shimmer and visual noise across the long water plane. |

These values remain proposals; the current reference defines the ranges and direction of the properties but does not prescribe a genre preset. The project can compare them later without selecting a game rule.

## Prevent the visible baseplate grid

- Keep the water body outside the dock, floor, spawn pockets, and intended walk routes. Test 004 v9's floor sweep reports no water inside the walkable map; retain that as one unscored map record, not proof for a new layout.
- Inspect what lies below the water from the two spawn views. If the default Baseplate has a child `Texture` that remains visible, remove or hide that grid-bearing Baseplate layer in the new authored scene, following the recorded v6 lesson.
- Do not compensate for a visible grid by making the water fully opaque before checking depth, reflections, the Lighting preset, and baseplate content independently.
- Keep the quay lip, fenders, bollards, and safe-walk strip over solid floor. For proposed edge widths and strip construction, see [[FPS Port Markings and Wayfinding Recipes]].
- Keep the water's visual surface separate from actual boundary collision and weapon/camera query policy; see [[FPS Port Layout and Spawn Sightline Recipes]] and its later collision review.

## Later same-view review

1. Record the exact water implementation, water-surface elevation, volume depth, baseplate state, global lighting profile, device/graphics quality, and camera transform.
2. Capture Terrain water and a flat non-Glass blockout alternative from the same first-person spawn view. Keep the old v2 Glass pass as historical evidence, not as an equal-quality control.
3. Compare the still, calm, and choppy motion values with no changes to the map or lighting between frames.
4. Confirm that the baseplate grid, underwater floor edges, and empty gaps are absent; confirm the water does not cover any playable floor or route.
5. Check mobile-quality and desktop-quality views. Glass refraction has an official mobile limitation, and Terrain water properties may require playtest/high editor quality to show fully. [Terrain environment](https://create.roblox.com/docs/environment/terrain) · [Materials](https://create.roblox.com/docs/parts/materials)

No water or terrain was created or edited for this note. All new color, reflectance, wave, and alternative-method values remain untested proposals.

**Back:** [[Maps and Level Design Index]]
