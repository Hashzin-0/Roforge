---
tags: [reference, config]
---
# Config keys (`<skill>/tools/configs/<char>.json`)

| Key | Meaning |
|---|---|
| `name`, `lab`, `builder` | export name, lab folder, `make_<char>.py` |
| `skin.paint_env` / `skin.bake_env` | `SKIN_*` colours, `SKIN_HAND_LIFT`, `SKIN_SCAR`, `SCAR_*` |
| `cloth_env`, `paint_env` | shared cloth paint settings (crease/occlusion off, fold shade) |
| `colours.<name>` | 5-tone palette per cloth colour |
| `paint_groups[]` | `{colour, folds, parts}`: one paint+bake chain each |
| `head.face`, `head.skin` | face PNG (lab-relative), head skin colour |
| `head.env` | `HAIR_OBJ, DUMMY_PREFIX, HAIR_DROP_STUDS, HAIR_BACK_STUDS, HAIR_SCALE, HAIR_STYLE_COLS, HAIR_KEEP_DARK, HAIR_KEEP_SHELL, HAIR_DROP_UV, SKIN_SHADOW, HEAD_PAINT, FACE_SPAN` |
| `check` | `HANDS_Z, HEAD_HIDE_BELOW, ALLOW, UNDER, MIN_PX, POSE_TEST, POSE_DEG` |
| `export` | true = GLB + setup + review sheet |

Builder env knobs are per character, e.g. `GOJO_COLLAR_TOP`, `GOJO_HEM_ON`, `ZORO_SKIRT_HEM`.
