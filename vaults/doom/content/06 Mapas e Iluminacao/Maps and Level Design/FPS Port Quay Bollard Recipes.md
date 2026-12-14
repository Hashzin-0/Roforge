---
tags: [roblox, maps, fps, port, quay, bollard, prop, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/Attachment
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/performance-optimization/improve
---
# FPS Port Quay Bollard Recipes

Test 004 v2 reports black-cylinder bollards every 20 studs along the quay edge. Test 004 v7–v8 later records mooring ropes from ship bitts to quay bollards but gives no bollard mesh, diameter, height, horn shape, tie-off point, or later spacing. The values below are proposed options; the v2 interval is evidence for that version only. See [[FPS Port Mooring Line Recipes]] for the separate line curve and [[FPS Port Seawall Fender and Ladder Recipes]] for seawall edge dressing.

## Shared scale and material choices

Keep the quay deck at local `Y = 0`. Use a low bollard silhouette between `1.4` and `1.56` studs above the deck, with its footing centered on a structural quay panel and at least `1.0` stud behind the edge stripe. Proposed blackened steel color is `RGB(48,51,52)` with Metal material. Test 004 only says black cylinders and does not record an RGB or material for the bollards. The current [Material enum](https://create.roblox.com/docs/reference/engine/enums/Material) and [Materials guide](https://create.roblox.com/docs/parts/materials) document Metal as a BasePart material; the color here remains a proposed tint.

Default the prop to `Anchored = true`, `CanCollide = false`, and `CanTouch = false`. Set `CanQuery` according to the later weapon-ray policy. If the bollard must act as cover or stop a player at the quay, add or select a simple collider separately; a mooring tie-off does not imply a cover rule. [BasePart API](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Collision guidance](https://create.roblox.com/docs/workspace/collisions)

## Option A — compact single-head bollard

Use this small profile when only a black vertical edge prop is needed.

| Piece | Size | Center |
|---|---:|---:|
| Foot plate | `1.0 × 0.16 × 1.0` | `(0,0.08,0)` |
| Stem | `0.46`-stud diameter × `1.12`-stud height | `(0,0.72,0)` |
| Head disk | `0.78`-stud diameter × `0.18`-stud height | `(0,1.36,0)` |
| Top cap | `0.52`-stud diameter × `0.12`-stud height | `(0,1.50,0)` |

Use the same Metal color for foot and stem. Darken the upper cap to `RGB(38,41,42)` as a proposed shallow cast-steel facet. Bevel rectangular exposed foot edges by `0.06` studs with one segment; keep round diameters as modeled instead of adding tiny rings.

The stem overlaps the foot and disk by a small amount. Build it as a single low-poly mesh or three merged material-matched components to avoid z-fighting. An optional `0.12`-stud yellow safety ring around the foot is a paint treatment only; it is not in the Test 004 record and may compete with the quay edge paint.

## Option B — T-head tie-off bollard

Use this profile when a rope visually wraps a cross-head instead of terminating at a plain cylinder.

| Piece | Size | Center |
|---|---:|---:|
| Foot plate | `1.0 × 0.16 × 1.0` | `(0,0.08,0)` |
| Stem | `0.48`-stud diameter × `1.08`-stud height | `(0,0.70,0)` |
| Cross-head | `0.28`-stud diameter × `0.92`-stud length | `(0,1.38,0)`, axis along X |
| Head-end stops, pair | `0.34`-stud diameter × `0.12`-stud thickness | `(X = ±0.39, Y = 1.38, Z = 0)` |

Use Metal `RGB(55,58,58)` for stem/head and `RGB(76,79,79)` for end stops. Add a `0.08`-stud weld collar just under the head. Keep all edges blunt; no knife-pointed corners or thin protrusions into a route. For a future physics tie-off, place an Attachment at `(0,1.42,0)` on the stem assembly. Attachment placement alone does not connect, move, or load a rope. See [Attachment API](https://create.roblox.com/docs/reference/engine/classes/Attachment).

**Tradeoff:** the single head is the simpler and less visually noisy choice; the T-head gives the line a clear place to wrap but adds another horizontal landmark. The mooring line recipe allows either end attachment and does not select a style for the target.

## Repeat spacing and installation — options

- **Recorded v2 reference:** the v2 blockout used one bollard every `20` studs. That spacing is historical evidence for the v2 pass only; Test 004 v7–v8 does not restate it.
- **Proposed sparse edge rhythm:** begin at a `20`-stud interval with a bollard center `2` studs back from the quay edge stripe. This echoes the recorded pass while leaving wider deck gaps.
- **Proposed rope-pair layout:** place only the tie-off bollards aligned to the mooring lines in [[FPS Port Mooring Line Recipes]], then add non-tie-off decoration at `20`-stud intervals if the edge feels empty. This uses fewer objects and prevents a line from crossing the painted lane.
- Keep every fender and ladder clear. A fender is not a bollard; leave at least `1.5` studs between their projected footprints, and do not run a rope through a ladder or playable route.

The actual spacing, use, and rope count are unresolved target choices. `20` studs is both the documented v2 observation and an optional proposed starting interval, not proof that the v7–v8 Blender map kept it.

## Build and verification checks

1. Place one bollard on the quay slab with the foot at `Y = 0`. **Done when:** its top is at the specified `Y = 1.56` for Option A or `Y = 1.55` for Option B, and the foot sits entirely behind the edge stripe.
2. Add one proposed static line from the ship bitt to the bollard point. **Done when:** the line meets the Attachment/tie-off point, does not intersect the fender, and keeps its lowest curve above any non-water geometry.
3. Compare Option A, Option B, and the un-detailed black cylinder from both spawns. **Done when:** tie-off and quay edge remain readable without the bollard becoming a false objective marker.
4. Choose a later spacing option and test it on the actual seawall length. **Done when:** posts avoid ladder/fender footprints, leave route clearance, and do not imply an unapproved interaction.
5. Inspect collision, query, and shadow cost in the later build. **Done when:** the intended ray and player response is explicit, props remain anchored, and repeated bollards do not create an unnecessary part-density hotspot. This recipe has not been imported or tested.

Use [[FPS Port Apron and Quay Surface Recipes]] for the edge stripe and flat ground proxy, [[FPS Port Water Surface and Quay Recipe]] for waterline context, and [[FPS Port Asset Cutlist]] for the quay prop set. All design values remain proposed unless specifically labeled as Test 004 v2 evidence.

**Back:** [[Maps and Level Design Index]]
