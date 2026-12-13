---
tags: [pipeline, paint]
---
# Painting hand-built parts (wings, fur, horns, tail, claws)
- Tool: `tools/paint_parts.py`. It bakes AO from the whole character + light from above + root-to-tip tone, 1024 or 512 per part.
- **Unparent to rig space before baking.** The rig is rotated and scaled 0.31; baking under it lit the front instead of the top.
- Wing folds are STRAIGHT tapering wedges off each finger (wobbly lines read as snakes), in a near-black on dark grey.
- Black limbs: keep base and shadow close (36/25/20), or muscle shading reads as eyes.
- Body: reuse the painted high body, bake new colours. Two-tone limbs: bake twice, merge per texel by height, hide the seam under fur.
- `export_roblox.py` only exports names it knows: it now includes Wing, Horn, Fur, Tail, Claw. Check the mesh count after export.
- Not checked in Studio yet.
