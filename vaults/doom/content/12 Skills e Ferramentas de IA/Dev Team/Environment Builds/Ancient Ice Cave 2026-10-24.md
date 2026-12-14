---
tags: [dev-team, world-builder, blender, test]
updated: 2026-10-24
---
# Ancient ice cave (recreation of DAX_VECX's build)

Back to [[world-builder]] · [[Frozen Ruins Build 2026-10-24]]

Vanta sent a reference screenshot and an X video (DAX_VECX, "selling for $110", a Blender-made Roblox map) and asked for a more detailed, old, ancient ice cave matching it 1:1. He then asked for aesthetic, realistic lighting and for the floating parts to be fixed.

![[12 Workflows and AI Tools/Dev Team/Environment Builds/img/ice_cave/reference.webp]]
![[video_study.webp]]
![[icecave_01.webp]]
![[icecave_02.webp]]
![[icecave_03.webp]]
![[icecave_04.webp]]

## What the video showed
- Dark blue-grey rock under white snow patches, with blue edges around the patches.
- Speckled granite, spotted ("leopard") stone, pillars carved with a diamond pattern.
- Broken paving, glowing frozen puddles, frosted grass.
- Hanging ice slabs and blue stalactites, huge leaning broken pillars, teal mist.

## Pipeline change from the frozen ruins build
- **Seamless tiling textures** generated in Python with numpy (`make_tiles.py`), 1024² each: ice rock, heavy ice rock, granite, leopard, carved, paving, snow, bark, frost, ice.
- In Blender, **box-projected world-scale UVs** sized per material, so textures repeat crisply across every surface instead of being stretched over each object. Several materials per asset (stone body, carved trim, snow tops picked by face normal).
- Export splits each asset into one MeshPart per material (117 submeshes across 63 assets). Each becomes a Model with an invisible Pivot part, and is placed with `ScaleTo` and `PivotTo`.
- Textures are applied as EditableImages via `ColorMapContent` (session only).

## Build
- About 2,350 parts in `Workspace.AncientIceCave` at (-600, 0, -600).
- **Cave shell:** walls and a ceiling of rock chunks, 170 stalactite and icicle clusters, and a gap in the roof with a light shaft and SpotLight.
- **Layout:**
  - a snowy entrance platform with ice obelisks on the left;
  - a glowing frozen pool with frozen puddles around it;
  - avenues of patterned tiered pillars and window walls;
  - leaning giant slabs and twisted roots;
  - the cathedral facade with a glowing window at the end.
- **Scatter:** grass, ferns, boulders, snow drifts and fitted snow caps.

## Mistakes and fixes
- The first lighting was electric blue. I desaturated the grade (saturation −0.3, contrast 0.34), darkened the ambient, and graded the textures in place (EditableImage pixel edit).
- The frost texture on the grass read as zebra stripes, so I swapped it for a flat pale ice colour and scaled the grass down.
- **Floating fix:** a five-point downward raycast per model, dropping each one onto whatever is below.
  - **A buggy cleanup deleted about 585 props** because it measured bounding boxes that included the invisible Pivot part. Undo didn't restore them, so the ruins, pool, crystals and ground detail were rebuilt and re-settled.
  - The floor slab also sat at y≈32 from an earlier bad move; it was reset to the ground.
- The pool glow and light shaft washed nearby views out, so they were toned down.

## State
- The cave is still in Clash Anim and the place isn't saved.
- The original lighting is saved in the `OriginalLighting` attribute on `AncientIceCave`, so it can be restored.
- Source is in `Dev Team/ice_cave_src/` (the kit `.blend`, `ik_export.py`, `make_tiles.py`).
- Methods are 🟡.

## Cleanup (2026-10-24, later)
- At Vanta's request, deleted `AncientIceCave` and the ServerStorage kits from Clash Anim.
- Restored the original lighting from the saved values and removed `IceCaveCC`. `ClashRigs` was kept.
