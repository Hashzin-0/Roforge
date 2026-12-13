---
tags: [roblox, blender, tower-defense, materials, pbr, toy-room]
updated: 2026-11-01
sources:
  - https://docs.blender.org/manual/en/5.2/render/shader_nodes/shader/principled.html
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/parts/meshes
  - https://create.roblox.com/docs/art/modeling/surface-appearance
  - https://create.roblox.com/docs/art/modeling/texture-specifications
  - https://create.roblox.com/docs/art/modeling/assign-textures
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Toy Room TD Material Palette and PBR Transfer

This is a proposed surface recipe for the toy-room tower defense, not approved art or a match to a reference image. The target brief calls for a bedroom playmat, chunky towers, readable enemies, and a toy-room material language. The colors and shader values below are starting points only; review them in the target camera and actual Studio lighting before keeping them. See [[Toy Room Tower Defense Target]] and [[Blender Asset Style Recipes]].

## Pick the simplest Roblox surface type

Use ordinary `Part` and `MeshPart` colors plus a built-in Roblox material for most large, clean color blocks: playmat base, placement pads, tower bodies, and enemy accent pieces. Roblox materials carry physical behavior as well as appearance, so keep collision-critical or moving parts on a deliberate base material. [Roblox materials](https://create.roblox.com/docs/parts/materials)

Choose a `MaterialVariant` when the same tileable PBR material should repeat across many parts or terrain and the material also needs its own physical properties. Roblox stores variants under `MaterialService`; parts refer to the variant by name. This is a reusable world material, not a substitute for a mesh's unique UV paint. [Custom materials](https://create.roblox.com/docs/parts/materials)

Choose `SurfaceAppearance` when an imported `MeshPart` needs its own UV-mapped texture set, such as a hero boss, molded tower shell, or close-up prop. Roblox documents color, normal, roughness, metalness, and emissive maps; those maps change appearance, not mesh geometry. `SurfaceAppearance` is visual, while `MaterialVariant` can also define physical properties. Avoid putting both on one MeshPart unless the documented precedence is intentional: SurfaceAppearance map settings take precedence. [Meshes](https://create.roblox.com/docs/parts/meshes) · [PBR textures](https://create.roblox.com/docs/art/modeling/surface-appearance)

For this target, use plain colored parts as the baseline and reserve authored PBR maps for a small number of meshes whose silhouette or close-up material needs them. That is a proposed performance and style choice, not a Roblox requirement. Profile a crowded wave before setting a texture or material budget. Roblox notes texture size affects graphics memory and recommends keeping minor images small. [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve)

## Proposed toy-room palette

Hex values below are visual swatches in sRGB, not user-approved colors or measured contrast pairs. Use each tower's silhouette and shape as its main identity; do not communicate target state, rarity, or validity by color alone.

| Role | Proposed swatch | Use |
|---|---|---|
| Warm playmat | `#F3E3C7` | Broad floor and neutral toy-room surfaces |
| Button Popper coral | `#F26F5C` | Main tower body; keep the nozzle/button shape distinct |
| Block Lobber mint | `#79C78C` | Main tower body; pair with a large cube silhouette |
| Bubble Blower sky | `#4BB8D4` | Main tower body; bubbles remain separate VFX |
| Toy Train sunflower | `#F5C84C` | Main carriage; keep support/aura markings legible |
| Plush boss plum | `#A885C4` | Boss silhouette, with a light face/health read |
| Ink accent | `#51445E` | Small seams, underside planes, labels, and contrast details |
| Cardboard brown | `#B97B4B` | Toy chest, shelf boxes, and paperboard props |

Treat these as palette slots rather than fixed UI state colors. Put danger, selection, range, and invalid-placement cues in the UI/VFX system with labels or shapes as defined by the target and [[Toy Room TD Asset Cutlist]].

## Blender starting material values

In Blender, create one named material per surface family with a Principled BSDF. Base Color controls the overall color; Roughness controls how broad or sharp reflections appear; Metallic blends the dielectric and metal response. Values here are target art proposals, not export guarantees. [Principled BSDF](https://docs.blender.org/manual/en/5.2/render/shader_nodes/shader/principled.html)

| Surface family | Proposed Roughness | Proposed Metallic | Notes |
|---|---:|---:|---|
| Painted toy plastic | `0.52` | `0.0` | Soft highlight; preserve broad color blocks |
| Rubber feet or soft bumpers | `0.82` | `0.0` | Matte contrast; avoid a black outline effect |
| Plush/fabric body | `0.88` | `0.0` | Let silhouette and color do most of the work |
| Cardboard or painted wood | `0.76` | `0.0` | Keep grain broad enough to read at game distance |
| Metal key, spring, or rail accent | `0.34` | `0.85` | Small area only; keep reflective details away from main tower identity |

Use color blocks and bevels before adding small texture detail. Keep one light setup for the test sheet, then judge the same assets in Studio under the target's normal gameplay lighting. A Blender preview does not establish how Studio will render the material.

## Small material swatch sheet

For the later build pass, make one reusable collection named `TD_Material_Test_v001` containing the same five samples in Blender and Studio:

1. Four identical rounded blocks using the proposed Button Popper, Block Lobber, Bubble Blower, and Toy Train colors.
2. Three copies of one colored sphere or rounded cube with roughness `0.34`, `0.52`, and `0.82`, all at metallic `0.0`.
3. One small metal-key sample at roughness `0.34`, metallic `0.85`, beside a painted-plastic sample at the same color.
4. One UV checker mesh with a hard seam, a shallow bevel, and any candidate normal map so stretching, seam placement, and normal direction are easy to see.
5. One copy of the full row under the planned gameplay light and one under a softer/darker check light.

Keep mesh scale, camera distance, and light positions the same between samples. Export/import this sheet only in the later authorized build phase; compare the imported row with the Blender render and record changed appearance, map revisions, and device quality. These swatches are a comparison fixture, not final production assets.

## Optional PBR map setup

Only make texture maps when geometry and flat colors are not enough. Roblox's albedo/color map should contain base color with little or no baked lighting. Current Creator Hub documentation lists RGB 24-bit color, RGB 24-bit OpenGL tangent-space normals, and single-channel 8-bit grayscale roughness, metalness, and emissive masks. UVs must use one set per component, stay inside 0–1, and PBR texture maps support up to 1024×1024. [Texture specifications](https://create.roblox.com/docs/art/modeling/texture-specifications)

Use a simple material node layout in Blender:

- Connect the color/albedo Image Texture `Color` to Principled BSDF `Base Color`.
- Connect a roughness grayscale image to `Roughness`; a Roblox roughness value of 0 is glossy and 1 is matte.
- Connect a metalness grayscale image to `Metallic`; most painted plastic, cloth, wood, and cardboard should use 0. Reserve high values for genuinely metal hardware.
- Put a tangent normal image through a Normal Map node, then connect `Normal Map.Normal` to the Principled BSDF `Normal`. Mark normal data as Non-Color in Blender. Roblox expects OpenGL tangent-space normals; Blender uses OpenGL by default for tangent-space normal maps. [Blender texture setup](https://create.roblox.com/docs/art/modeling/assign-textures) · [Blender Normal Map node](https://docs.blender.org/manual/en/5.2/render/shader_nodes/displacement/normal_map.html) · [Roblox normal maps](https://create.roblox.com/docs/art/modeling/surface-appearance)
- Keep color maps in the image's normal color space and treat roughness, metalness, and normal maps as data, not painted color. Save the texture images beside the `.blend` and use readable stable names such as `TOWER_BLOCK_LOBBER_ALB.png`, `TOWER_BLOCK_LOBBER_NOR.png`, and `TOWER_BLOCK_LOBBER_RGH.png`.

Do not add a normal map just to make a smooth toy look more detailed. Test the normal direction and seams on the imported mesh. If color or roughness changes under a different environment, inspect both the map and the lighting before changing the material values.

## Studio transfer and review

Blender's material graph supports preview and authoring, but Roblox's transfer workflow maps supported textures into Studio objects. For a textured `MeshPart`, add a `SurfaceAppearance`, set each intended map to an imported image asset, and compare the result against the source under more than one lighting condition. For repeated tileable surfaces, place the `MaterialVariant` in `MaterialService` and apply it by its name. Do not assume every Blender node or procedural texture exports; bake or export only the supported image maps and verify them after import. [Blender/Maya texture settings](https://create.roblox.com/docs/art/modeling/assign-textures) · [Materials](https://create.roblox.com/docs/parts/materials)

On the first material pass, record the Blender material name, sRGB swatch, roughness/metallic values, UV/map revision, Studio material type, and import revision in [[Roblox Asset Manifest Template]]. The toy-room reference does not specify exact hex colors, PBR maps, or shader values; keep these choices marked as proposed until reviewed.

See [[UV Textures PBR and SurfaceAppearance]], [[Pivots Names and Studio Import Validation]], and [[Workflow - Match a Toy Room TD Material from Blender to Studio]]. This note does not modify a Blender scene or import assets.

For role-specific shape cues that should still read without the proposed hues, use [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]] and [[Workflow - Build and Verify Toy Room TD Tower Icons]].

**Back:** [[Blender for Roblox Index]]
