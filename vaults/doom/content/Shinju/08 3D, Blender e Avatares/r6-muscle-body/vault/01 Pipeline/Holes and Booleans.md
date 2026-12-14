---
tags: [pipeline, modeling, boolean]
---
# Holes and booleans (Ulquiorra, 2026-12-01)

The user's correction: "you don't know how to make holes? Simple Boolean modifier."
The Boolean was right. What went wrong was the TARGET.

## The rule: a Boolean needs a CLOSED (manifold) solid
- **Body parts are closed.** A straight Boolean DIFFERENCE with a cylinder (solver **Exact**) cuts a clean tunnel. The cylinder's inside becomes the tunnel wall.
  - Tool: `tools/prep_hole.py`, run from the config with `"body_prep": "prep_hole.py"`, `"body_prep_env": {"HOLE": "x,z,r"}`.
  - It runs on BOTH `body_high` and `body_low`, before painting, so the wall is painted and baked like skin. It needs `--skin`.
- **Cloth is a single sheet (open), so it's NOT closed.** A Boolean on it merged the whole cutter INTO the jacket (Ulquiorra v1: jacket y -2..2, a skin-coloured fin down the back).
  - Right workflow: **Solidify first** (thickness about 0.014, offset -1, rims on), then **Boolean DIFFERENCE (Exact)**, then delete the hidden inner shell except round the hole.
  - This keeps the tri count and texture space, and the hole edge gets real thickness. See `make_gojo.py`, `GOJO_HOLE`.
- The Boolean must be the FIRST modifier (before the Armature), so it cuts the rest shape. Apply it.
- The cutter is built in the object's MESH space and given the same world matrix, so both line up.

## Curved surfaces
- More segments on the cutter (40) give a rounder edge.
- On low-poly curved cloth, a bigger hole radius than the quad size avoids a jagged look.
- After the cut, check the LIT and TOP views of the review sheet. Shading artifacts round a boolean show there first.
- User's reference video on booleans on curved surfaces: https://www.youtube.com/watch?v=ivu0b4UG-dU

## Checks
- **Bone weights after a boolean on a RIGGED mesh.** The boolean's new verts have NO vertex-group weight, so the armature leaves them behind. The export then stretched the tunnel wall into a fin down the back (Ulquiorra v1-v3). Re-weight every vert to the part's bone right after the cut (`prep_hole.py` does this).
- Check the bounding boxes in the EXPORTED GLB too, not only the .blend. The rig file looked fine and the export was not.
- Every piece's bounding box must stay sane after a cut. If it grows (y -2..2), the cutter was merged in.
- Tell the leak checker the skin is meant to show inside the hole: `"check": {"ALLOW": "x0,y0,z0,x1,y1,z1;..."}`.

Related: [[Leak and Clip Checker]], [[Clothing Builders]], [[Ulquiorra]]
