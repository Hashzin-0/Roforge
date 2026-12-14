---
tags: [roblox, blender, import, pivots, validation]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/studio/pivot-tools
  - https://create.roblox.com/docs/parts/models
  - https://docs.blender.org/manual/en/latest/scene_layout/object/origin.html
---
# Pivots, Names, and Studio Import Validation

An asset is not ready because it looks correct in Blender. Confirm names, dimensions, orientation, pivot, collision, and appearance after import. Roblox's Importer preview exposes per-file and per-object settings, including `Use Imported Pivot` and `Set Pivot to Scene Origin`. [Importer](https://create.roblox.com/docs/studio/importer)

## Prepare in Blender

- Use stable names without ambiguous duplicates: `Port_Crane_Base`, `Port_Crane_Boom`, `Port_Crane_Cable`.
- Put each origin where its object is meant to rotate or snap. Blender's **Object > Set Origin** options can move an origin to geometry, cursor, or center of mass. [Object Origin](https://docs.blender.org/manual/en/latest/scene_layout/object/origin.html)
- Keep the scene origin meaningful when the whole model should be placed from a consistent point. The Roblox Importer can set the Model pivot to the scene origin.
- Keep parts separate when they need separate names, pivots, collision, animation, or runtime changes. Avoid accidental separation of one material mesh into many objects.

## Verify in Studio

1. Open the Importer preview and read every warning.
2. Confirm scale unit and world axes match the exporter setup.
3. Inspect each child object's name, mesh count, materials, and imported pivot.
4. Import a sample. Check `Model:GetPivot()`/the Studio pivot visually and test move/rotate behavior.
5. Inspect collisions and walkable surfaces in play mode; use simple colliders when detailed mesh collision causes snagging or poor navigation.
6. Change one source mesh and use Reimport on the Model to confirm the iterative update preserves Studio-specific properties. Reimport matches meshes by names and paths, so keep names stable. [Reimport](https://create.roblox.com/docs/art/modeling/reimport)

Do not assume a concept drawing provides verified dimensions. Record measured in-Studio dimensions after the asset is imported. See [[Workflow - Create and Validate a Roblox Blender Asset]].

**Back:** [[Blender for Roblox Index]]
