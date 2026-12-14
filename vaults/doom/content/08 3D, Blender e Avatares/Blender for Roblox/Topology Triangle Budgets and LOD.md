---
tags: [roblox, blender, topology, performance, lod]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/art/modeling/specifications
  - https://create.roblox.com/docs/parts/meshes
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
---
# Topology, Triangle Budgets, and LOD

Roblox's general specification caps each individual mesh at 20,000 triangles. This is an import ceiling, not a performance recommendation. Avatar assets use different budgets. Meshes must be watertight, have volume, avoid exposed holes or backfaces, and use quads where possible in the authoring mesh. [General specifications](https://create.roblox.com/docs/art/modeling/specifications)

## Set a useful budget

1. Write a project-specific triangle target for each class: hand-held prop, enemy, hero asset, or large environment piece.
2. Allocate triangles to silhouette first. Spend remaining geometry where it changes the shape at the intended camera distance.
3. Remove hidden internal faces, unnecessary loops, and details that can be color or texture instead.
4. Check triangles after triangulation/export, not only Blender's quad count. UV seams and hard edges can increase exported vertex count even when they do not add visual shape.
5. Measure the final asset in a representative scene with several copies present.

There is no single safe triangle target for all Roblox games. Visibility, repetition count, device mix, materials, animation, and draw calls all affect cost. Start below the platform ceiling and profile the actual experience.

## LOD and fidelity

Make distant versions only when profiling shows they are needed. A useful lower-detail version preserves silhouette, major color blocks, and gameplay readability; it removes small bevels and surface detail first. Roblox's `MeshPart.RenderFidelity` can affect how the engine renders a mesh, but it is not a replacement for testing asset density and scene performance. Check the current MeshPart reference and profile on target devices. [MeshPart](https://create.roblox.com/docs/reference/engine/classes/MeshPart)

See [[Performance and Device Coverage]] and [[Workflow - Create and Validate a Roblox Blender Asset]].

**Back:** [[Blender for Roblox Index]]
