---
tags: [workflow, roblox, blender, 3d, import]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/art/blender
  - https://create.roblox.com/docs/art/modeling/specifications
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/art/modeling/reimport
---
# Workflow - Create and Validate a Roblox Blender Asset

## Goal

Create a named, scaled, textured, and pivoted Blender asset that imports cleanly and works in its intended Roblox scene.

## Tools

- Blender
- Roblox Studio Importer
- Project style and scale references
- Optional image editor for texture checks

## Steps

1. Record the asset's role, style, target camera distance, gameplay scale, collision needs, and moving parts. **Done when:** another builder can identify what must read and function in game.
2. Set Blender's Roblox-oriented unit setup and block the asset. **Done when:** the silhouette and dimensions are legible beside a measured scale reference.
3. Add only silhouette-relevant geometry; name objects and assign useful origins. **Done when:** names identify their role and each pivot supports its placement or animation job.
4. Create UVs and supported maps only as needed. Check a test image, map dimensions, normal orientation, and map suffixes. **Done when:** UVs fit the 0–1 tile and no visible distortion or inverted normals remain.
5. Check the general mesh rules and project budget. **Done when:** each individual mesh is below the 20,000-triangle platform ceiling, watertight, has volume, and its project budget is recorded.
6. Export selected objects using the Roblox-recommended FBX or glTF settings. **Done when:** only the intended objects and texture files are in the output folder.
7. Open the Studio Importer preview and verify scale, axes, names, pivots, texture maps, and warnings. **Done when:** the preview matches the Blender reference and there are no unexplained import warnings.
8. Import a representative sample, then inspect dimensions, materials, collision, placement, and animation in the actual scene. **Done when:** the asset performs its intended job at target camera distance and under game lighting.
9. Test Reimport if the asset will be iterated. **Done when:** mesh updates match stable object names and required Studio properties are retained.
10. Record source file, export settings, measured Studio dimensions, map files, and any known limitation. **Done when:** a future builder can repeat the export without guessing.

## Quality checks

- Compare silhouette and material read at game camera distance, not only close-up.
- Confirm the asset appears at the expected size, faces the intended direction, and rotates around the intended pivot.
- Check repeated-instance cost for props that appear many times.
- Keep texture maps within Roblox's supported format and resolution constraints.
- Make sure the mesh budget reflects the project, not just the platform maximum.

## Pitfalls

- Blender's default FBX scaling may import at an unexpected size; use the official Roblox setting and confirm in preview.
- Axes can be corrected by a different import preset, so record the matching exporter/importer pair.
- A correct visual origin may still be a bad gameplay pivot.
- SurfaceAppearance maps override the basic TextureID, and external renderers can look different from Studio.
- Detailed render geometry is a poor substitute for simple collision when players need reliable navigation.
- Avatar bodies and accessories have extra specifications; this workflow is for general experience assets.

## Lessons from tests


**Back:** [[Workflow Index]]
