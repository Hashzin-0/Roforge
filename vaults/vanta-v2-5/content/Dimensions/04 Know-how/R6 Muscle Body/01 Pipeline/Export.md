---
tags: [pipeline, export]
---
# Export

`export_roblox.py <char_head.blend> -- <out.glb>` (run by [[One-Command Build]]):
- Every mesh is frozen in world space (pose applied), unparented, no skin: static MeshParts, rigged later in Studio ([[Rigging and StarterCharacter]]).
- Body, cloth and head use their colour texture as Principled base colour (no normal map), roughness 1.
- Procedural materials (the styled hair) are **baked** (Cycles EMIT):
  - catalog hair UVs sit far outside 0..1 and overlap, so the bake uses a fresh `BakeUV` (smart project, `correct_aspect=False`);
  - the bake ignores the hair's darker-inside multiply (inward-facing hairs baked black);
  - files from `bake_paint.py` keep selected-to-active ON, so it is switched OFF ("No valid selected objects").
- Writes `<name>_studio_setup.luau` ([[Studio Look]]).
- `glb_sheet.py` renders the GLB itself, front / 3/4 / back + head, into ONE `_REVIEW.png`.
