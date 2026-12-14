# Worked example: Luffy (classic outfit), R6, 15,960 tris

The finished result is `rig/examples/luffy_v3.blend` (unlit, textures packed). Target images: `references/luffy/`.
This guide repeats the exact steps and settings, so the next character copies the pattern instead of rediscovering it.
Each "user feedback" line is a correction the user had to make; don't make them make it again.

Shell setup used for every step:
```
B="C:/Program Files/Blender Foundation/Blender 5.2/blender.exe"; T=~/.claude/skills/r6-muscle-body/tools; L=<your lab folder, ABSOLUTE>
```

## 0. Body: reuse the rig (don't re-trace)
Copy `rig/base_body_high.blend` → `$L/body_skin_v2.blend` and `rig/base_body_low_quads.blend` → `$L/body_low_guided.blend`.
For the default tan skin, `rig/base_body_low_textured.blend` is already painted and baked.
History (for a new body shape only): the torso, arms and legs were traced from ChatGPT 4-panel height maps (`prompts/`, `references/body/`).
- User feedback: the legs first looked detached from the torso. They were fixed with `TRACE_SUPER_MTOP=16 TRACE_TOP_EXTEND=0.07`.

## 1. Skin
Use the default skin paint (light from above, TERM 0.05). The paint is the soft gradient the user chose; see `references/shading/16_light_from_above_WINNER.jpg`.
- User feedback: hard cel shading with ink was rejected. "Soft painted gradient is so much better."

## 2. X scar (torso only)
```
SKIN_SCAR=x "$B" -b --factory-startup --python $T/paint_skin.py -- $L/body_skin_v2.blend $L/body_skin_v3_scar.blend Body_Torso
SCAR_CORE=218,168,160 SCAR_RIM=150,92,92 SCAR_HI=196,136,130 BAKE_PARTS=Body_Torso "$B" -b --factory-startup --python $T/bake_paint.py -- $L/body_skin_v3_scar.blend $L/body_low_guided.blend $L/torso_scar_tex.blend $L/tex_scar
```
v5 shape: jagged bow-tie with sharp notches and a band line at the crossing. WM 0.115, WC 0.065, centre z 1.45.
Arm tips are at (±0.78, 1.93) and (±0.66, 0.98).
- User feedback, in order:
  1. Not just straight lines: give it the unique jagged X.
  2. "Hella small": make it about 2.5x, big enough to tuck under the vest.
  3. "Way too thick": thinner (v5).

## 3. Open red vest
```
VEST_EASE=800 "$B" -b --factory-startup --python $T/make_vest.py -- $L/body_skin_v2.blend $L/body_low_guided.blend $L/vest_stage.blend
```
`VEST_OPEN=0.40` (front opening) and `VEST_HEM=0.10`. The high vest follows each skin normal plus a gap, and the low vest is lifted 0.015.
- Bugs fixed:
  - holes where downward faces were dropped;
  - skin poking through, fixed by the normal-direction gap and the lift.
- Shading: option B was chosen.

## 4. Rest of the outfit (head, face and sandals excluded)
`make_outfit.py` builds:
- `Cloth_SleeveR/L`: 3/4 sleeves, hem z 0.72, ruffled flare;
- `Cloth_ShortsR/L`: hem z −1.12;
- `Cloth_FurR/L`: white fur cuffs;
- `Cloth_Sash`, `Cloth_SashKnot`, `Cloth_SashTail`: yellow sash;
- `Cloth_Buttons`: 4 painted yellow buttons, `cuts=1`, 192 tris.

It writes a HIGH file (for painting) and a LOW file (all quads, for Roblox).

### Cloth paint recipe (folds), then bake
Shared cloth settings (no crease/occlusion blotches, painted folds):
```
SKIN_CREASE_W=0 SKIN_OCCL_W=0 SKIN_NSMOOTH=400 SKIN_TERM=-0.2
```
| Piece | SKIN_BASE / SHADOW / DEEP / BAND / HI | Extra |
|---|---|---|
| Red vest + sleeves | 206,34,48 / 128,16,40 / 78,8,28 / 228,54,56 / 255,130,118 | `SKIN_FOLDS=sleeve` (`vest` for the vest), `SKIN_FOLD_SHADE=1.5 SKIN_HI_MIX=0.75 SKIN_DEEP_MIX=0.75` |
| Blue shorts | 40,100,222 / 24,62,170 / 18,46,138 / 62,122,236 / 140,186,255 | `SKIN_FOLDS=shorts SKIN_FOLD_SHADE=1.2 SKIN_HI_MIX=0.6 SKIN_DEEP_MIX=0.6 SKIN_FOLD_GRAD=0.9 SKIN_FOLD_W=3.0` |
| White fur | 246,246,242 / 196,204,220 / 156,166,188 / 232,236,242 / 255,255,255 | `SKIN_CREASE_W=1.0 SKIN_OCCL_W=0.5 SKIN_NSMOOTH=60 SKIN_TERM=-0.25` (fur wants the bumpy look) |
| Yellow sash | same recipe in yellows | |

```
SKIN_FOLDS=shorts <colours...> "$B" -b --factory-startup --python $T/paint_skin.py -- $L/outfit_high.blend $L/outfit_high.blend Cloth_ShortsR,Cloth_ShortsL
BAKE_PARTS=Cloth_ShortsR,Cloth_ShortsL "$B" -b --factory-startup --python $T/bake_paint.py -- $L/outfit_high.blend $L/outfit_low.blend $L/outfit_blue.blend $L/tex_outfit
```

- User feedback on the folds (benchmarks: `references/shading/15_ulquiorra_cloth_folds.jpg`, `18_black_shirt_folds.webp`, `19_blue_shorts_folds.png`):
  1. The first folds were invisible.
  2. Waves were too faint, and strokes read as thin slashes.
  3. The fix: long tapered strokes, each with a SOFT shadow on its lower side, a thin core line and a highlight lip.
  4. "The shirt looks good but the same logic on the pants looks weird": the shorts get their own mode, with wide drapes pulling to the inner leg, cuff bunching, a waistband ring and a fly seam.
  5. "The shorts look connected" (read as a skirt): split the legs below z −0.45 with an inner pull of 0.075, keep them joined above, and add a soft inner-leg shadow.

## 5. Combine, display, check
- Put the body, scar torso, vest and outfit lows into one file (`luffy_body_v3.blend`).
- Make every material unlit: colour texture → Emission → Output, view transform Standard. Review renders are unlit too.
  - User feedback: studio-lit renders "look realistic with lights and shadows, no colour pop". They want the flat paint in Blender AND Roblox.
- Final budget:

| Part | Tris |
|---|---|
| Body | 8,736 |
| Vest | 2,292 |
| Sleeves | 1,920 |
| Shorts | 1,416 |
| Sash | 892 |
| Fur | 512 |
| Buttons | 192 |
| **Total** | **15,960** |

The skin hidden under the clothes (about 2-3k tris) could still be cut.

## 6. Not yet done on Luffy
- Head, hair and straw hat: take them from Roblox (see SKILL.md, "Head and hair"); the head method gets trained later.
- Sandals: on hold.
- Roblox export and the flat-look Lighting test in Studio.

## Next character: see `zoro-example.md`
Zoro added these to the pipeline. They apply to every character from now on:
- **Builder:** `make_<char>.py` re-uses `make_ichigo.py`'s helpers (`fitted`, `wrap`, `high_from`, `finish`).
- **Shape check first:** `tools/clay_check.py` renders the clay of the low outfit in about 5 s. Look before painting.
- **Skin:** paint it part by part. Painting all 5 parts in one run crashed (ACCESS_VIOLATION).
- **Head:** the user's own face art, or a catalog face image. The real Studio hair goes on with `add_head.py`, double-sided.
- **Fast driver:** `tools/fast_build.py` + `configs/<char>.json` exist but are NOT validated yet. See the open items in `zoro-example.md`.
