---
tags: [roblox, blender, modeling, style, 3d]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/art/modeling
  - https://create.roblox.com/docs/art/modeling/specifications
  - https://create.roblox.com/docs/art/blender
  - https://docs.blender.org/manual/en/latest/modeling/meshes/editing/mesh/shading.html
---
# Blender Asset Style Recipes

Choose a style before adding small details. Roblox assets are usually composed of one or more meshes in a Model. Each individual mesh has a 20,000-triangle platform ceiling, but that is an import limit, not a useful target budget. [Custom 3D assets](https://create.roblox.com/docs/art/modeling) · [General specifications](https://create.roblox.com/docs/art/modeling/specifications)

## Low-poly and toy-like

1. Block the silhouette from cubes, cylinders, and a few bevelled forms.
2. Keep large planes readable. Use flat shading for crisp facets, or smooth shading only on rounded forms; inspect the boundary where shading changes.
3. Use a small palette of solid materials. Put color separation in geometry or material regions before adding a texture.
4. Spend polygons on silhouette changes that are visible at normal gameplay distance. Remove hidden faces and tiny details that disappear in the camera.
5. Use the same bevel width and corner language across a prop set so objects look related.

## Studded Roblox-toy style

Treat studs as shallow raised squares with flat tops. Use a square grid, consistent spacing, and a restrained height. Do not use round caps or recessed dots for the classic stud read. Put studs on surfaces players can see and touch; leave them off tiny trim and collision-critical faces. Reuse a repeatable pattern or texture when the studs do not affect silhouette.

> **Correction, 2026-11-02 (the text above is kept as history):** Vanta relayed that **a pro dev says to apply the stud texture in Studio, not in Blender**. Build the mesh clean in Blender and put the stud look on in Studio with a `MaterialVariant` (Studs/Inlet/Weld) and `StudsPerTile`; do not model or bake studs. Details and the open questions are in [[Reference Breakdown - Studded Packs, Map Packs and Props]]. Untested on a curved mesh.

## Stylized or cartoon

Exaggerate the main shape and keep secondary shapes simple. Use broad color blocks, a few controlled bevels, and clear material contrast. Make eye, seam, and trim details thick enough to survive the intended camera distance. Preview with the game's planned lighting; a color that reads in Blender's studio setup may wash out in Roblox.

## Realistic or worn

Start with correct large-scale proportions and real surface behavior. Use PBR maps for color, normal detail, roughness, metalness, or emissive areas only when each map improves the object in the game camera. Texture maps do not change mesh geometry. Keep material breakup restrained and avoid baking lighting into the color map. [PBR textures](https://create.roblox.com/docs/art/modeling/surface-appearance)

## Style handoff

For every prop family, save one approved scale reference, palette, bevel range, and detail distance. Review the model against the target game's camera and lighting before modeling variants. A style sheet is an art direction tool, not proof of in-game scale; confirm scale in Studio. See [[Workflow - Create and Validate a Roblox Blender Asset]].

**Back:** [[Blender for Roblox Index]]
