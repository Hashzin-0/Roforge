---
tags: [roblox, maps, fps, port, surfaces, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
---
# FPS Port Apron and Quay Surface Recipes

Use this note for the large ground surfaces in [[FPS Port Match Vertical Slice]]. It separates the Test 004 ground revisions from exact values proposed for a later first-person pass. These recipes describe art and collision options; none has been rebuilt or compared in Studio.

## What Test 004 records

- **v2:** a 44-stud-wide Asphalt apron, RGB `(62,64,68)`, dock Concrete `(128,126,120)`, 0.8-stud yellow edge lines, and white `3 × 0.8` hatch marks every 24 studs. The test also records a yellow-rimmed quay square.
- **v3:** Asphalt was changed to RGB `(70,68,66)` during a warmer lighting pass. This reduced the blue cast in that particular map and lighting setup.
- **v6:** bevelled 16-stud ground slabs in three shades; a crowned apron with patches; worn broken paint; crane rails; a quay cope with a yellow/black edge; seawall fenders and ladders; grates and manholes. The note does not give measurements, colors, or spacing for those pieces.
- **v7–v8:** the slab approach was replaced with a continuous noise-dipped Asphalt mesh, tar-snake cracks, patches, and traffic wear. Paint was kept above the dips. Exact noise amplitude, patch shapes, and paint offsets were not recorded.

Current Roblox documentation lists `Enum.Material.Asphalt`, `Concrete`, and `Pavement` for `BasePart` and Terrain. Its materials guide gives default base colors of Asphalt `(80,84,84)`, Concrete `(152,152,152)`, and Pavement `(143,144,135)`. Treat those defaults as the current documented starting colors; lighting, part color, and the material surface all affect the final appearance. The RGB values above from Test 004 remain specific to that recorded pass. [Material enum](https://create.roblox.com/docs/reference/engine/enums/Material) · [Materials guide](https://create.roblox.com/docs/parts/materials)

## Shared blockout dimensions — proposed

Use the target's 10 × 10 map grid at 16 studs per cell as a working scale, giving a 160 × 160 stud ground area. Keep the main dock surface at `Y = 0`. Use the Test 004 apron width of 44 studs as an observed starting layout dimension; its later rebuild does not confirm that the width was retained.

Keep one simple floor collision surface under the visual mesh. Proposed proxy: anchored `MeshPart` or `Part`, size `160 × 1 × 160`, center at `(0, −0.5, 0)`, `CanCollide = true`, `CanTouch = false`. Put visual surface geometry around `Y = 0`; keep paint and wear meshes at least `0.025` studs above their local ground surface to avoid z-fighting. Decorative overlays use `CanCollide = false` and `CanTouch = false`. Keep `CanQuery` enabled only if a later raycast needs those overlays as targets; otherwise disable their query participation and raycast against the floor proxy.

`Box` collision fidelity is the proposed starting point for a flat floor proxy. Roblox documents it as a bounding box, with `PreciseConvexDecomposition` carrying the highest collision cost among the listed fidelity modes. Inspect collision fidelity in Studio before deciding whether a detailed ground mesh needs any collision at all. [Collision guidance](https://create.roblox.com/docs/workspace/collisions) · [MeshPart API](https://create.roblox.com/docs/reference/engine/classes/MeshPart)

## Recipe A — modular concrete quay

Use this option when large dock plates should make the port feel manufactured and give the quay a clearer material change from the road.

1. Build repeated `15.96 × 0.35 × 15.96` slab meshes on 16-stud centers with top faces at `Y = 0`; bevel the four top edges by `0.12` studs. This leaves a `0.04`-stud dark joint between modules. Keep slab collision off and rely on the shared floor proxy.
2. Use `Enum.Material.Concrete`. Proposed slab colors are light `RGB(144,140,132)`, middle `RGB(132,129,122)`, and dark `RGB(119,117,112)`. Assign an irregular but balanced pattern so no two shades form long stripes; these are proposed colors, not Test 004 measurements.
3. Make the quay cope a `2`-stud-wide border strip at the water edge, top `0.08` studs above the dock. Break the visual edge into `2 × 2`-stud alternating bands of yellow `RGB(222,180,40)` and near-black `RGB(36,38,38)`. These are proposed dimensions/colors; Test 004 only records a yellow/black cope.
4. Keep seams flush and purely visual. Do not add raised seams, catches, or collision gaps to the player floor.

**Tradeoff:** regular slabs communicate a heavy port deck and are easy to replace; too many equally sized seams can read as a tiled floor. Use the worn single-mesh option below if the grid dominates the camera.

## Recipe B — crowned, patched Asphalt apron

Use this option when the central road should read as one continuous, heavily used cargo surface. The values below are an exact starting recipe, not recovered Test 004 geometry.

1. Make one `44`-stud-wide apron mesh. Use Asphalt at `RGB(70,68,66)` to start from Test 004 v3's observed pass. Keep the mesh's crown subtle: centerline at `Y = 0`, shoulders at `Y = −0.10` across each 22-stud half-width. This is a visual slope only; keep the collision proxy flat at `Y = −0.5`.
2. Add shallow broad surface dips with a maximum vertical range of `0.12` studs and a 4-stud minimum sample spacing. Blend each dip over at least `4` studs horizontally. These limits are proposed to make wear legible without sharp player-facing steps; actual movement feel is untested.
3. Add `6–10` irregular repair patches per `64 × 44`-stud apron section. Keep each patch between `4 × 2` and `12 × 8` studs, with a `0.025`-stud raised visual layer and color `RGB(61,60,58)`. Use rounded or chamfered polygon corners instead of rectangular plates. Keep patches as non-colliding overlays.
4. Add tar-snake repairs as tapered ribbons: width `0.08–0.16` studs, segments `2–8` studs long, color `RGB(44,44,43)`, visual offset `0.03` studs. Use sparse branched paths rather than a regular crack grid.
5. Add two low-contrast traffic-wear bands, each `0.8–1.4` studs wide, `24–48` studs long, and `0.035` studs above the ground. Use `RGB(86,82,76)` at low contrast against the Asphalt. These values are proposals; the test only says that traffic wear was present.
6. Build paint and hatch marks last, following the exact patterns in [[FPS Port Markings and Wayfinding Recipes]]. Keep every painted face `0.025` studs above the local worn mesh so dips never cut through the markings. Test 004 specifically records that paint sits above the v7–v8 dips.

**Tradeoff:** one continuous mesh avoids the visible tile grid and suits the v7–v8 direction; it needs careful geometry, a flat collision proxy, and an overlap/height check after every edit. The original modular slabs are easier to assemble and revise but can look brick-like, matching Vanta's criticism of the earlier part-built ground.

## Crane rails and drainage details — proposed options

- **Crane rails:** for an inactive landmark track, use two steel-colored strips `0.35` studs wide, `0.16` studs high, and `96` studs long, with `18` studs center-to-center. Place their tops `0.03` studs above the apron, use `Enum.Material.Metal`, color `RGB(82,84,84)`, and disable collision. These dimensions are new proposals; the Test 004 record names rails but gives no gauge or length. If rails cross a playable route, keep the collision proxy level and check the thin visual gap from the first-person camera.
- **Drain grates:** use `2 × 0.06 × 4` stud dark panels at `RGB(52,54,54)`, with `0.12`-stud-wide metal bars spaced `0.4` studs apart. Place flush to the floor proxy, keep the grate group non-colliding, and avoid placing openings where a character can snag. The test records grates but not their design or count.
- **Manholes:** use a `2.5`-stud-diameter, `0.08`-stud-thick dark ring with a flush center plate and four shallow radial slots. Keep them entirely decorative and outside the main aiming/footstep landmarks if their contrast makes them read as interactive.

These small elements are supporting detail. Add them only after route width, floor collision, spawn sightlines, and quay boundary are verified. Roblox's greybox guidance prioritizes scale, routes, and functional space before dressing. [Greybox your environment](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)

## Build order and checks

1. Create a flat collision proxy and block the 44-stud apron. **Done when:** the playable floor is continuous, the proxy is separate from all visual overlays, and the quay edge is clear.
2. Choose either slab or continuous-mesh appearance for a comparison pass; do not combine their seam patterns by default. **Done when:** both options use the same camera, lighting, apron width, and collision proxy.
3. Add crown, repair patches, cracks, wear, and paint in that order. **Done when:** painted lines remain visible above all dips, repair geometry has no visible z-fighting, and overlays cannot create foot or weapon collision.
4. Add cope, rails, grate, and manhole details after walkable paths are fixed. **Done when:** no detail changes the tested player floor or hides a route edge.
5. Capture each spawn camera and walk the main apron after the later build is authorized. **Done when:** the surface reads as port asphalt/concrete, spawn-to-spawn fire is still blocked, landmark visibility is preserved, and no ground holes or snags appear. These checks have not been run.

Use [[FPS Port Water Surface and Quay Recipe]] for water/depth and edge boundaries, [[FPS Port Markings and Wayfinding Recipes]] for painted safety lines and hatch spacing, [[FPS Port Warehouse Interior Floor and Threshold Recipes]] for the separate indoor surface options, and [[FPS Port Kit Geometry Recipes]] for the wider quay/warehouse assembly. Keep all surface dimensions, colors, and detailed wear shapes here labeled as proposals until a target capture verifies them.

**Back:** [[Maps and Level Design Index]]
