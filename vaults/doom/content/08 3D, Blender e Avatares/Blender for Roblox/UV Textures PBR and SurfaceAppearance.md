---
tags: [roblox, blender, uv, pbr, texture]
updated: 2026-11-01
sources:
  - https://docs.blender.org/manual/en/5.2/modeling/meshes/uv/unwrapping/introduction.html
  - https://create.roblox.com/docs/art/modeling/texture-specifications
  - https://create.roblox.com/docs/art/modeling/surface-appearance
  - https://create.roblox.com/docs/art/modeling/assign-textures
---
# UVs, Textures, PBR, and SurfaceAppearance

UVs map the surface of a mesh to a 2D image. Blender's basic workflow is mark seams if needed, unwrap, inspect with a test image, then adjust islands. Roblox supports one UV set per component, UVs inside the 0–1 tile, and texture maps up to 1024×1024. [Blender UV introduction](https://docs.blender.org/manual/en/5.2/modeling/meshes/uv/unwrapping/introduction.html) · [Texture specifications](https://create.roblox.com/docs/art/modeling/texture-specifications)

## Practical unwrap

1. Finish most geometry first; major topology changes can require UV edits.
2. Mark seams on hidden or low-visibility edges. Use seam lines that let important front faces flatten without stretching.
3. Unwrap and apply a checker image. Look for stretched squares, pinching, reversed details, and visible seams.
4. Pack islands into 0–1 with enough padding for the chosen texture resolution. Keep important surfaces larger than hidden undersides.
5. Export one material test and inspect it under more than one Roblox lighting condition.

## Roblox map contract

| Map | Use | Roblox requirement |
| --- | --- | --- |
| Color / albedo | Base color with little baked lighting | RGB; alpha behavior depends on `AlphaMode` |
| Normal | Small surface relief | Tangent-space OpenGL format; include tangents |
| Roughness | Matte-to-gloss response | Grayscale |
| Metalness | Metallic regions | Grayscale; most surfaces should be clearly metal or non-metal |
| Emissive mask | Areas that glow | Grayscale mask plus emissive tint/strength |

`SurfaceAppearance` maps change appearance, not geometry. A `SurfaceAppearance` on a MeshPart overrides its basic `TextureID`. Roblox expects OpenGL tangent-space normals; if the green channel is flipped, bumps can appear inverted. [PBR textures](https://create.roblox.com/docs/art/modeling/surface-appearance) · [Blender texture assignment](https://create.roblox.com/docs/art/modeling/assign-textures)

Keep a clean naming convention such as `Crate_ALB.png`, `Crate_NOR.png`, `Crate_RGH.png`, and `Crate_MTL.png`; the Studio reimport workflow detects recognized suffixes. Check texture requirements before upload and compare the Studio result because external renderers can differ. See [[Workflow - Create and Validate a Roblox Blender Asset]].

**Back:** [[Blender for Roblox Index]]
