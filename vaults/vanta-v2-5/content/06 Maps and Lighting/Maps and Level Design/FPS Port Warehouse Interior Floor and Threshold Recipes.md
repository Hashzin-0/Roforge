---
tags: [roblox, maps, fps, port, warehouse, floor, surface, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/reference/engine/classes/MaterialVariant
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/performance-optimization/improve
---
# FPS Port Warehouse Interior Floor and Threshold Recipes

Test 004 v6's warehouse screenshot shows a pale, mostly plain interior floor, but the saved record has no floor material, color, height variation, or threshold measurements. Test 004 v7–v8 later calls its ground a continuous noise-dipped Asphalt mesh, but it does not describe the indoor floor separately. Test 004 v2 records exterior dock Concrete `RGB(128,126,120)` and Asphalt `RGB(62,64,68)`; v3 changes its exterior Asphalt to `RGB(70,68,66)`. These are historical exterior values, not measured warehouse settings. See Test 004 - FPS Port Map Greybox and Theme and [[FPS Port Apron and Quay Surface Recipes]].

## Shared floor frame

Use the proposed shell bounds and doorway in [[FPS Port Warehouse Interior Aisle and Rack Recipe]]: inside width `61` studs, depth `37` studs, and loading opening centered on the front wall. Keep the existing map-wide flat collision proxy as the only collision surface; the larger proxy is documented in [[FPS Port Apron and Quay Surface Recipes]]. This note adds a visual overlay only.

| Part | Size X × Y × Z | Center / settings |
|---|---:|---|
| Interior visual floor | `61 × 0.04 × 37` | `(0, 0.02, 0)`; bottom meets floor proxy top `Y = 0`, visual top is `Y = 0.04` |
| Threshold inlay, optional | `18 × 0.02 × 1.2` | `(0, 0.05, −17.9)`; spans the proposed doorway's inside edge at `Z = −18.5` |

Anchor the visual layer. Set `CanCollide = false`, `CanTouch = false`, and `CanQuery = false`; the BasePart API says `CanQuery = false` filters spatial queries only when `CanCollide` is also disabled. Keep the actual ray and player behavior on the shared floor proxy. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Collisions](https://create.roblox.com/docs/workspace/collisions)

## Option A — clean Concrete floor

Use one continuous visual floor piece with `Material = Enum.Material.Concrete` and proposed `Color = RGB(128,126,120)`. That tint is borrowed from Test 004 v2's exterior dock record; applying it inside is a new proposal. Current Creator Hub lists Concrete as a base material and documents its default color separately; the rendered appearance also depends on the selected material and lighting. [Material enum](https://create.roblox.com/docs/reference/engine/enums/Material) · [Materials guide](https://create.roblox.com/docs/parts/materials)

Keep the center aisle unpatterned. If the broad floor looks empty from the warehouse doorway, add no more than four shallow service-panel seams across the 61 × 37 floor. Use `0.04`-stud-wide SmoothPlastic ribbons in `RGB(100,101,99)`, `0.02` studs thick, with their top at `Y = 0.055`. Place the two long seams at `X = ±15.5`; place the short transverse seams at `Z = ±10`. These are visual seams only; do not lift or split the collision proxy.

**Tradeoff:** this option keeps the screenshot's pale, simple floor impression and makes aisle paint easy to read. Its uniformity can make a large warehouse feel empty, so compare the seam option from the same camera before adding props.

## Option B — continuous Asphalt wear mesh

Use this when the indoor ground should carry the same continuous industrial surface language as Test 004 v7–v8. Create one visual `MeshPart` over the same `61 × 37` footprint. Use `Material = Enum.Material.Asphalt`, proposed base tint `RGB(70,68,66)` from the v3 exterior pass, and a proposed maximum vertical relief of `0.04` studs sampled on a `4`-stud grid. Keep the center `18`-stud aisle and the rack footprints nearly flat; place any shallow noise outside those zones. Do not add the exterior recipe's cracks, patches, or stronger traffic bands inside by default.

For a light forklift wear cue, add two smooth bands, each `0.9` studs wide and `20` studs long, centered at `X = −3.2` and `+3.2`, `Z = 0`. Use proposed `RGB(86,82,76)` at `Transparency = 0.8`; keep the strip top at least `0.03` studs above its local mesh surface. The bands are optional decoration, not proof of forklift paths. Test 004's later note says paint stayed above its dipped ground; use [[FPS Port Markings and Wayfinding Recipes]] for the separate lane-marking geometry and offset checks.

**Tradeoff:** a single continuous surface avoids a regular tile grid and echoes the later Test 004 ground method. The screenshot does not show its exact indoor treatment, and noise or dark wear may lower player/prop contrast; keep the flat proxy and compare both spawn approaches.

## MaterialVariant texture-scale option

If a permitted Concrete or Asphalt `MaterialVariant` with accessible texture maps already exists, compare it on the same floor piece with `StudsPerTile = 32`. Creator Hub says MaterialVariants belong under `MaterialService`, and larger `StudsPerTile` values make the texture appear larger and repeat less often. This `32`-stud scale is a proposal for comparison, not a documented optimal setting. Do not introduce a new texture upload as part of this recipe. [MaterialVariant API](https://create.roblox.com/docs/reference/engine/classes/MaterialVariant) · [Materials guide](https://create.roblox.com/docs/parts/materials)

## Loading threshold choices

- **Flush opening:** continue the selected floor surface through the opening and add no raised piece. Use this when a completely continuous floor read is preferred.
- **Steel inlay:** add the optional `18 × 0.02 × 1.2` plate in the shared frame. Use `Material = Metal`, proposed `RGB(82,86,87)`, and non-colliding/non-query settings. Its `0.02`-stud rise above the visual floor is a small accent, not a measured loading-plate height.
- **Paint only:** leave the surface uninterrupted and use the loading hatch or safe-lane recipe from [[FPS Port Markings and Wayfinding Recipes]]. This keeps the threshold low-detail but depends on floor contrast.

No option creates a traversable ramp or chooses whether the bay is a playable route. The existing warehouse note records an open `20 × 16` proposed facade opening; fit the visual threshold inside that boundary and leave door/collision policy for the later target pass.

## Later review checks

1. Place each floor option over the same flat proxy with identical lighting and camera. **Done when:** the player view can distinguish the aisle and rack bases without a repeated texture or seam dominating the floor.
2. Put one loaded rack bay at each edge of the center aisle. **Done when:** the optional traffic bands remain inside the `18`-stud aisle and do not cover load-bearing geometry or route markings.
3. Compare flush, steel-inlay, and paint-only thresholds. **Done when:** each overlay stays at its stated height, cannot snag a character, and does not imply an unselected entrance or loading mechanic.
4. Inspect collision and spatial-query views. **Done when:** the map-wide proxy supplies the intended floor behavior and every visual floor, seam, wear strip, and inlay is non-colliding and non-querying.

Use [[FPS Port Warehouse Interior Aisle and Rack Recipe]] for the aisle/rack envelope and cargo, [[FPS Port Apron and Quay Surface Recipes]] for the exterior material options and shared proxy, and [[FPS Port Markings and Wayfinding Recipes]] for painted lanes. No surface or threshold option in this note was built or tested.

**Back:** [[Maps and Level Design Index]]
