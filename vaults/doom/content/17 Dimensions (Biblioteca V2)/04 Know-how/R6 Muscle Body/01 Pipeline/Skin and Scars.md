---
tags: [pipeline, paint]
---
# Skin and scars

- `paint_skin.py` on the high body with env `SKIN_BASE / SHADOW / DEEP / BAND / HI`, then `bake_paint.py` high to low (ABSOLUTE paths).
- Paint PART BY PART: all 5 parts in one run crashed with ACCESS_VIOLATION.
- `SKIN_HAND_LIFT=0.6` brightens the hands: light from above left the vertical hand faces darker than the chest ([[Zoro]] correction).
- Scars (torso only), `SKIN_SCAR=`:
  - `x`: [[Luffy]]'s jagged bow-tie X (WM 0.115, WC 0.065, centre z 1.45);
  - `zoro`: a long diagonal with cross-stitches every 0.11.
- Scar bake colours: `SCAR_CORE / SCAR_RIM / SCAR_HI`.

| Character | base / shadow / deep / band / hi |
|---|---|
| default tan / Zoro | 224,170,124 / 184,120,88 / 138,80,62 / 234,186,138 / 246,212,170 |
| Gojo (pale) | 240,204,176 / 214,164,140 / 170,118,102 / 246,214,186 / 252,232,210 |

Style rules: [[Paint Style]].
