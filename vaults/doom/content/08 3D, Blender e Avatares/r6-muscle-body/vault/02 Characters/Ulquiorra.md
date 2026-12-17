---
tags: [character, bleach, test]
---
# Ulquiorra Cifer (test of new features, 2026-12-01)

- **Hollow hole all the way through.** It's cut into the body by `prep_hole.py` and into the top with Solidify + Boolean. See [[Holes and Booleans]].
- **The "4" on his left chest.** It's DRAWN as a PNG (`references/decals/ulquiorra_4.png`) and stamped as a skin field (`SKIN_SCAR=ulq4`, `SKIN_ULQ4_IMG`).
  - The user said "just draw it" after three procedural strokes.
  - Place it INSIDE the V opening. v1's 4 sat under the top.
- **The top.** It's the Arrancar outfit ([[Clothing Builders]]):
  - hip length (user pick, no skirt look);
  - a V opening (`GOJO_V`);
  - a tall collar open at the front (`GOJO_COLLAR_GAP`);
  - no Arrancar cuffs, trims or stripes (`ARR_EXTRAS=0`).
- **Skin.** Pale, but a touch warmer and darker than the white cloth, or the V opening doesn't read.
- **Config:** `tools/configs/ulquiorra.json`.
- **Head:** the face prompt has green tear lines. For the hair, search "ulquiorra hair" (helmet versions exist).

## v8 (2026-12-02): face + hair done
- Hair: catalog 106111754354912 (no scripts). Exported from Studio on the dummy `Ulquiorraheadfinal` (Explorer right-click > Save / Export > Export as OBJ).
- **ALWAYS set `HAIR_STYLE_COLS`.** Its default is Zoro's GREEN, which turned the white helmet green. Ulquiorra uses Gojo's white ramp, with `HAIR_KEEP_DARK=1` keeping the black hair.
- Hole: blind (`HOLE_END` 0.30), black inside (`SKIN_HOLE`), seen only from the front (the jacket back covers it: `GOJO_HOLE_THRU=0`). This is what the user asked for after "all the way through".
- Skin: near-white grey (user: "he doesn't have a skin colour").
- The face is the user's second ChatGPT face. The first is kept as `head/face_src_v1.png`.

## v10 (2026-12-02)
- Third face, fitted automatically. Blush off. Hole solid black (`HOLE_BLACK`). The 4 is stamped per texel (`DECAL`); `SKIN_ULQ4` and `SKIN_HOLE` are no longer used.
- Belt rebuilt as a hull: ray test 17,055 rays, 0 pokes.
- Open: 2 hand-edge slivers in walk poses, hair tips beside the collar, belt stands off up to 0.17 in places. **Quad topology only when the user says so.**

## v13 (2026-12-02): quads
- Face 92 / 0.66, collar ends capped, all body + cloth faces are quads (0 left). 21,820 -> 17,715 tris (hidden arm/leg skin trimmed).
- Steps (not in fast_build yet): `quad_hole.py` -> `bake_paint.py` torso -> `combine_multi.py` -> `TRIM=1 quad_fix.py` -> export.
- The hole rim has 26 sides.
