---
tags: [roblox, workflow, blender, tower-defense, materials, pbr]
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
# Workflow - Match a Toy Room TD Material from Blender to Studio

## Goal

Create a cohesive toy-room material family and compare its Blender preview with the imported Roblox result. This is a future-build workflow; the current research pass does not change Blender/Studio scenes or import/upload assets.

## Tools

- [[Toy Room TD Material Palette and PBR Transfer]]
- [[UV Textures PBR and SurfaceAppearance]] and [[Blender Asset Style Recipes]]
- Blender with the source meshes and the target camera/render setup
- Roblox Studio Importer and Material Manager, used only in a later authorized build pass
- [[Roblox Asset Manifest Template]], [[Toy Room TD Asset Cutlist]], and [[Toy Room TD Test Matrix]]

## Steps

1. **Choose the surface implementation.** For each asset, decide between plain Part/MeshPart color and Roblox material, a reusable MaterialVariant, or per-mesh SurfaceAppearance. **Done when:** every asset has one justified implementation and the record explains why PBR maps are needed, if any.
2. **Set the palette.** Assign one dominant silhouette color to each tower and use the proposed toy-room swatches as a starting point. **Done when:** all four towers remain distinguishable in grayscale and color preview, and no gameplay state depends on color alone.
3. **Create Blender material families.** Use Principled BSDF nodes and the palette values, then set roughness and metalness from the source note. **Done when:** each named family has documented values and small materials do not add visual noise to the tower silhouette.
4. **Prepare optional texture maps.** UV unwrap only meshes that need surface detail; save color, normal, roughness, metalness, or emissive images only when they solve a stated art need. **Done when:** the manifest lists a single UV set, 0–1 coordinates, map color spaces, dimensions, and stable file names.
5. **Check the Blender preview.** Render the assets with the target's planned light and camera, then check color blocks, highlights, roughness separation, map seams, and silhouette readability. **Done when:** results are legible at the normal gameplay distance and map artifacts are listed or fixed.
6. **Export source and maps.** Save a versioned `.blend` and export the intended model format plus its map files; keep procedural-only nodes out of the expected Studio result unless baked. **Done when:** the asset manifest points to every source file and all map dependencies are available beside the export.
7. **Import in a later authorized Studio pass.** Use the Importer for the model, then apply a MaterialVariant or SurfaceAppearance according to the recorded choice. **Done when:** names, mesh count, map references, material type, and import warnings are captured without ambiguous duplicate texture systems.
8. **Compare lighting conditions.** Review the imported surface in the target camera under normal gameplay lighting and one contrasting light condition. **Done when:** broad colors stay recognizable, matte/gloss separation remains intentional, and seams or unexpected shine are recorded and addressed.
9. **Check performance and device readability.** Compare the textured version with the flat-color baseline at the densest wave on low and high graphics quality. **Done when:** Studio captures include device/quality, map sizes, visible defects, and any measured frame or memory impact.
10. **Update the target record.** Add approved palette/material choices, revision, evidence, and remaining issues to the manifest, cutlist, and TD matrix. **Done when:** the exact asset revision can be traced from Blender material through Studio result and each planned case has a recorded run state.

## Quality checks

- The four tower silhouettes and action roles stay distinct in the default gameplay camera.
- Surface system matches the asset: flat colors for simple blocks, MaterialVariant for reusable tileable world material, SurfaceAppearance for UV-mapped MeshParts.
- Color/albedo does not contain baked scene lighting; data maps use the intended channels and color-space interpretation.
- Surfaces are checked under multiple lighting conditions; Blender preview is not treated as Studio evidence.
- Texture sizes and material counts are recorded and profiled rather than assumed safe for every device.
- All numeric palette and shader values remain proposals until target review and measured Studio evidence.

## Pitfalls

- Choosing SurfaceAppearance for a Part that has no mesh UVs.
- Treating a MaterialVariant and SurfaceAppearance as interchangeable or stacking them without checking precedence.
- Using high metalness for painted plastic, fabric, cardboard, or ordinary wood.
- Marking roughness or normal data as sRGB color and changing its numeric interpretation.
- Saving a normal map with the wrong tangent convention or forgetting the Blender Normal Map node.
- Baking shadows/highlights into albedo and then lighting those details again in Studio.
- Adding high-resolution maps to small, distant props where the texture is not visible in the game camera.
- Calling a proposed palette or Blender render a verified target match before Studio/device review.

## Lessons from tests

**Back:** [[Workflow Index]]
