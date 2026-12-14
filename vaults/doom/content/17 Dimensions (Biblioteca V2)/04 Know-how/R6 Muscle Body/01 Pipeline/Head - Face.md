---
tags: [pipeline, head, face]
---
# Head: face

**Faces come from ChatGPT / Gemini** (user rule). Never draw one; the catalog face is the last fallback.

1. Fill in the template in [[Prompts]] (`<skill>/prompts/face-prompt.md`) and send it to the user.
2. They save the transparent PNG as `<lab>/head/face_src.png`. Check that it really is transparent; ChatGPT sometimes paints a white or chequered background.
3. `face_to_head.py` (called by `add_head.py`) paints it **straight into the head texture**.

## How face_to_head works
- A new cylindrical UV `HeadUV` (the only UV kept): front at u = 0.5, height = v.
  - The rig head's own UV gave the front only 0.6% of the texture.
- UVs are computed from the **posed (evaluated)** vertex positions. The head is skinned; raw co put the face on the BACK.
- **`FACE_SPAN` = 90°**, the head's flat front at true aspect.
  - 150° stretched every face about 1.5× wide. That was the "faces look wide" problem, not ChatGPT.
- The skin gradient (0.84 × skin at the chin up to skin at the crown), then the face alpha-composited on top, in one texture.
- **Painted head** (default, `HEAD_PAINT=0` = flat):
  - warm sides;
  - a jagged anime hair-shadow band under the bangs;
  - cheek blush, a nose-line highlight, a jaw shade.
  - Uses `SKIN_SHADOW` from the config.
- An old `Head_Face` strip is removed if found (the legacy tool is `add_head_strip_legacy.py`).

## Prompt rules learned
- Compact face, about as wide as tall, inside the middle 55% of the image. No edge-to-edge parts unless asked (the blindfold band was the exception).
- If the hair brings its own glasses or blindfold (e.g. [[Gojo]] hair 17829945260), leave them OUT of the face prompt.

User corrections: "no weird shape over the head" (killed the face strip); "faces come out wide". See [[User Corrections Log]].
