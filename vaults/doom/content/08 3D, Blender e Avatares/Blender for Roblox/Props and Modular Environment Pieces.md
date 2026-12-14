---
tags: [roblox, blender, props, modular, environment]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/art/modeling
  - https://create.roblox.com/docs/art/blender
  - https://docs.blender.org/manual/en/5.2/modeling/meshes/editing/mesh/transform/basic.html
---
# Props and Modular Environment Pieces

Model a prop for its gameplay role, silhouette, and assembly point. Studio imports custom meshes as `MeshPart` instances; a finished prop can contain several meshes under one `Model`. [Custom 3D assets](https://create.roblox.com/docs/art/modeling)

## Prop recipe

1. Write the prop's size, camera distance, interaction, and style in one sentence.
2. Block the silhouette using simple forms. Check it at the expected in-game viewing distance.
3. Add only the bevels and surface details that survive that view. Keep movable or replaceable parts as separate named objects.
4. Name meshes by role, such as `Crate_Body`, `Crate_Lid`, or `Lamp_Glass`. Keep cameras, lights, and reference meshes out of the export selection.
5. Place the origin where the prop is positioned, rotated, or animated. For a pickup, use its grip point; for a door, use its hinge; for a static rock, use a useful base point.
6. Create collision from simple box or capsule-like Roblox parts when the visible mesh has unnecessary small recesses. Keep the render silhouette and walkable collision understandable.
7. Export one test prop and confirm scale, orientation, pivot, and collisions in Studio before making a full set.

## Modular environment kit

- Pick a documented grid and module dimensions in studs. Keep Blender units set to `None` and rotation to degrees for a Roblox-oriented scene. [Blender for Roblox](https://create.roblox.com/docs/art/blender)
- Give every module a clear snap edge, floor height, and forward direction. Use matching dimensions for repeated walls, floors, door frames, and corners.
- Model seams and overlaps so adjoining pieces hide gaps from common camera views. Include inside and outside corners, caps, and transition pieces.
- Keep decor separate from collision and navigation surfaces. Avoid importing a whole level as one mesh if pieces need independent reuse, collision, or streaming.
- Test a small assembled room in Studio; inspect seams, player clearance, and light leaks before expanding the kit.

This is a modeling and validation method; module dimensions are project-specific. Do not infer exact world measurements from a concept image. See [[Workflow - Create and Validate a Roblox Blender Asset]] and [[Maps and Level Design Index]].

**Back:** [[Blender for Roblox Index]]
