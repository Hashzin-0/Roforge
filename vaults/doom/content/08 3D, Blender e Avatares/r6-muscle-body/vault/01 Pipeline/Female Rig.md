---
tags: [pipeline, female, rig]
---
# Female muscle rig (passed the user's test 2026-12-02)
- Files in `rig/`: `female_body_high`, `female_body_low_quads`, `female_body_low_textured`.
- Same muscles and same boxes for arms, legs and head as the male rig; only the torso is an hourglass. Made by `female_warp.py`.
- **Paint on the normal body FIRST, then warp.** Lighting the warped shape puts the whole midriff in shadow.
- **Leotards need REAL raised cloth.** A fully painted one "looks painted on" where the torso meets the legs. `make_suit_shell.py` copies the body's own quads, cuts straight leg lines, pushes out, gives a thick turned-in edge, overlaps the torso part over the legs, and removes hidden skin.
- `region_paint.py` + `configs/<char>_regions.py` colours the suit and keeps the baked muscle shade. Stockings can stay painted, under a modelled band.
- Model what stands off the body (gloves, bands, shoes, belts, collars, tails): `make_mirko_parts.py`, names `Part_<palette>_<limb+piece>`, painted by `paint_parts.py`.
- **No clipping:** clamp every limb piece to its own limb's x-space, trim skin under gloves and shoes, legs never cross x = 0.
- **Test with `r6_swing_test.py`** (real R6 joints about the X axis). The armature's arm bones are tilted, so pose-bone swings give false clashes. It does not test body against suit, or pieces on the same limb.
- Logos: keep the shade soft, or muscle shadows cut them in two. Soft contrast on stockings, or kneecaps read as eyes.
- Fur: short, wide blades; long thin ones read as a sea urchin.
- Worked example: [[Mirko]] (`tools/example_mirko.sh`).
