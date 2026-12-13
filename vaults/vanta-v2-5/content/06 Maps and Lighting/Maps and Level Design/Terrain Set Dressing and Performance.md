---
tags: [roblox, maps, terrain, set-dressing, performance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/parts/terrain
  - https://create.roblox.com/docs/studio/terrain-editor
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/performance-optimization/scene-analysis
---
# Terrain, Set Dressing, and Performance

Use terrain for landforms and broad natural surfaces; use Parts or MeshParts for clean structures, hard edges, and modular gameplay geometry. Roblox terrain is stored as 4×4×4-stud voxel regions. The Terrain Editor can import heightmaps, generate regions, and draw, sculpt, smooth, paint, or flatten terrain. [Environmental terrain](https://create.roblox.com/docs/parts/terrain) · [Terrain Editor](https://create.roblox.com/docs/studio/terrain-editor)

## Terrain and dressing passes

1. Shape the large landform first, then flatten or constrain paths where players need reliable footing.
2. Keep terrain edges away from important doorways, narrow objective zones, and camera-critical corridors.
3. Add large set dressing that reinforces the theme and landmark silhouettes.
4. Add smaller details only where they make an area easier to read at gameplay distance.
5. Re-run route and collision tests after placing rocks, foliage, crates, or trim; dressing can block movement or create unintended cover.

## Performance-aware dressing

- Reuse imported meshes and texture IDs. Identical mesh content with matching material/texture characteristics can benefit from instancing; importing many duplicate assets separately can raise draw calls. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)
- Avoid dense clusters of unique small parts where players can see many at once.
- Profile the actual busy view using Studio Render Stats or Scene Analysis. Roblox's Scene Analysis can break down triangles and draw calls by geometry, terrain, particles, UI, and other categories. [Scene Analysis](https://create.roblox.com/docs/performance-optimization/scene-analysis)
- For large places, consider instance streaming; test scripts that assume world objects exist immediately. [Performance optimization](https://create.roblox.com/docs/performance-optimization/improve)
- Use lower render fidelity only when the asset remains visually clear at the relevant distance.

See [[Performance and Device Coverage]], [[Modular Map Kits and Assembly]], and [[Maps and Level Design Index]].

**Back:** [[Maps and Level Design Index]]
