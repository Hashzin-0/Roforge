---
tags: [roblox, maps, fps, port, props, modeling, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/performance-optimization/improve
---
# FPS Port Cargo Staging Prop Recipes

Test 004 v7–v8 lists pallets, crates, cable reels, lashing cages, and life rings among the quay details but records no dimensions, part breakdown, color values, or collision settings. This note provides exact proposed, no-upload silhouettes for a later art pass; none were rebuilt or checked in the target map. Use [[FPS Port Kit Geometry Recipes]] for the main container/warehouse/crane kit and [[FPS Port Mooring Line Recipes]] for the separate ship-to-bollard line.

## Shared prop rules — proposed

- Use the map scale in [[FPS Port Match Vertical Slice]]: one stud is roughly 28 cm for blockout comparisons. Dimensions here are designed for readable game silhouettes and are not claims about shipping-industry standards.
- Author one reusable mesh for each prop type, split only where materials or color variation require it. Keep edges slightly softened: a `0.04`-stud bevel on small exposed edges and a `0.08`-stud bevel on crate/pallet edges.
- Use Roblox base materials and `Color` first. Current Creator Hub lists `Wood`, `WoodPlanks`, `Metal`, `Rubber`, and `SmoothPlastic`; material names and default surface colors are documented in the [Material enum](https://create.roblox.com/docs/reference/engine/enums/Material) and [materials guide](https://create.roblox.com/docs/parts/materials). The color values below are proposed tints, not built results.
- Default all decor to `Anchored = true`, `CanTouch = false`, and `CanCollide = false`. Turn collision on only for a prop deliberately reviewed as cover or route obstruction. Prefer a separate simple `Part` collider over detailed mesh collision, and validate `CanQuery` independently for weapon rays.
- Reuse identical mesh/material combinations across the map; Roblox's performance guide notes that identical mesh content can instance together, while excessive object density and unnecessarily complex collision cost time and memory. [MeshPart](https://create.roblox.com/docs/reference/engine/classes/MeshPart) · [Collision guidance](https://create.roblox.com/docs/workspace/collisions) · [Performance optimization](https://create.roblox.com/docs/performance-optimization/improve)

## Pallet and cargo stack

### Reusable pallet

Proposed outside bounds: `4.6 × 0.55 × 3.8` studs (`X × Y × Z`), centered at the base. Use `Enum.Material.WoodPlanks`, color `RGB(132,101,65)`.

- Seven top deck boards, each `4.36 × 0.09 × 0.46` studs, with `0.08`-stud gaps and centers at `Z = −1.62, −1.08, −0.54, 0, +0.54, +1.08, +1.62`. Center the four outside boards at `X = 0`; stagger the middle three to `X = −0.12, 0, +0.12` so the full pallet remains within its `4.6`-stud length.
- Three runners, each `4.2 × 0.28 × 0.55` studs, centered at `Y = 0.32` and `Z = −1.4, 0, +1.4`. Set the deck boards at `Y = 0.505`. Use two `1.1 × 0.18 × 0.48`-stud underside blocks under each runner, centered at `Y = 0.09` and `X = −1.45, +1.45`; they meet the runner underside and leave the bottom at `Y = 0`.
- Add four dark nail dots per board end only for close-view LOD. If the pallet appears below 120 px across in a spawn camera, omit the dots.

The board sizes and gaps are a stylized construction proposal; the test names pallets without documenting their construction. Use the pallet alone for deck-height/set scale, or add cargo as the separate stack below.

### Crates and strapped cartons

| Variant | Proposed outer dimensions | Face and trim |
|---|---|---|
| Small crate | `3 × 2.5 × 2.5` studs | WoodPlanks, `RGB(135,106,68)` |
| Cargo crate | `4.5 × 3 × 3.5` studs | WoodPlanks, `RGB(123,96,63)` |
| Steel-banded crate | `4.5 × 3 × 3.5` studs | SmoothPlastic or WoodPlanks, `RGB(130,103,73)`; four metal bands `0.12` wide |

Use a single beveled box mesh for each crate. Put two `0.08`-stud-deep end seams and one `0.07`-stud-wide lid seam around the top; keep lettered stencils fictional and no-upload. For the banded option, use two X-axis bands and two Z-axis bands, each `0.12` studs wide and `0.08` studs proud, in Metal `RGB(72,76,78)`. Avoid adding separate tiny nails to every side.

### Stacked load — placement option

For a staged pallet, put one `4.0 × 2.0 × 3.2`-stud cargo crate at local center `(0,1.65,0)` above the pallet top. Its bottom is `Y = 0.65`, `0.1` studs above the `Y = 0.55` deck; this clearance shim is part of the visual placement, not the loaded pallet's collision. For an irregular pair, use two `2.0 × 1.5 × 1.4`-stud cartons side by side with a `0.15`-stud gap. These are layout proposals, not safe-load claims. Keep decorative stacks at one load layer unless the later route and climb checks explicitly require more height.

## Cable reel

Proposed reel outside bounds: `3.0`-stud diameter, `2.2` studs wide. Set the axle along X and use two flanges, each `0.18` studs thick, `3.0` studs in diameter, with an inner hub `0.7` studs across.

- Make the drum `1.9` studs in diameter and `1.84` studs wide, centered between the flanges. Use `Enum.Material.Wood`, color `RGB(125,96,60)`.
- Use dark gray hubs `RGB(70,73,75)`, with a `0.7`-stud axle and four bolt circles on each flange. Use eight bolts per face, diameter `0.08` studs, positioned on a `1.05`-stud radius.
- Use one wide, shallow cable spiral on the drum for a distant render, or three repeated torus-like loops at `0.08`-stud cable diameter and `0.12`-stud spacing for a near camera. These are visual treatments; no test measured cable or reel scale.
- Keep the outer flanges circular and smooth. Do not create a real rolling cylinder unless the later gameplay explicitly needs it.

## Lashing cage

Proposed outside bounds: `4.5 × 6 × 3.0` studs (`X × Y × Z`). Use Metal, color `RGB(88,94,96)`, with a `0.16`-stud square-tube frame. Add four vertical corner posts, two mid-height horizontal rails on each long face, and `0.12`-stud bars on `0.5`-stud spacing for the visible grid. Keep the top as a simple frame with two crossbars rather than a dense cage.

Make the cage opaque enough to read over the local background; avoid a fully transparent interior, which can create unnecessary visual overdraw when it overlaps containers, ropes, or fences. Leave the cage hollow as decoration and non-colliding by default. If a route uses it as cover, add one simple collision proxy and verify that weapon rays treat the visual mesh and proxy as intended.

## Life ring

Proposed wearable/safety prop bounds: `1.5` studs outer diameter, `0.38` studs thick, `0.68`-stud hole. Use a torus mesh with four orange-red outer segments `RGB(214,88,48)` and four off-white segments `RGB(222,214,190)`, alternating every 45 degrees. Add four `0.14`-stud-wide strap bands across the ring at 90-degree intervals. For a wall mount, use a `0.12`-stud backing plate and two small clips; keep the ring's central hole visible from the player path.

Use the no-upload base-color method first. If separate orange/white meshes are used, merge them by material so the ring stays a small mesh group rather than dozens of individual parts. The exact color and segmentation are proposed visual values; Test 004 only records life rings as quay dressing.

## Staging and route checks

1. Place one pallet, crate, reel, cage, and life ring beside the port route before duplicating. **Done when:** each silhouette reads from a spawn camera and does not merge with the ship, crane, quay fence, or warehouse facade.
2. Compare one unstacked pallet, one loaded pallet, and one two-carton load at the same camera distance. **Done when:** the prop does not obscure the floor marking or create an accidental head-height wall across the main route.
3. Decide which props are pure dressing and which, if any, should act as cover. **Done when:** the collision proxy, weapon-ray query behavior, climbability, and minimap bounds are checked separately for every intentional cover prop.
4. Duplicate identical source meshes and vary only a small number of approved colorways. **Done when:** the scene uses no unique mesh export for a simple color change, and the later device profile shows no density hotspot.

Use [[FPS Port Apron and Quay Surface Recipes]] for the road/quay finish and [[FPS Port Asset Cutlist]] for prop dependencies. All dimensions, colors, clustering, collision, and camera readability remain untested.

**Back:** [[Maps and Level Design Index]]
