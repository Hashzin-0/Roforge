# Face prompt for ChatGPT / Gemini (user rule, 2026-11-30: "ChatGPT will generate the faces from now on, so always send over a prompt")

Whenever a character needs a face, Claude does NOT draw one or take one from the catalog. It fills in the template below and sends it to the user, who pastes it into ChatGPT (image) or Gemini. They save the PNG into `<lab>/head/face_src.png`, and Claude runs `tools/face_to_head.py` (or `add_head.py`), which paints it straight into the head texture.

## Why the layout matters
`face_to_head.py` wraps the PNG **90°** round the front of the R6 head (= the flat front at TRUE aspect; the old 150° stretched every face about 1.5× sideways, and THAT was why faces looked wide. Zoro v5 still used 150°) (left edge = the head's right side, centre = the front, right edge = its left side), using 2%–98% of the head height. Measured on the approved Zoro face (`zoro/head/face_user_src.png`, 1254²):
- features sit inside x 13%–87% and y 28%–74%;
- the eyes are at about 46–50% from the top.

Faces drawn bigger than that wrap round the head's corners. Smaller faces look tiny in-game.
- **User correction (2026-11-30): faces must NOT come out wide.** The prompt asks for a compact feature group about as wide as tall, inside the middle 55%. No edge-to-edge elements unless the user asks for them (the blindfold band was the exception).
- If the catalog hair brings its own glasses/blindfold (e.g. Gojo hair 17829945260 has 3D sunglasses), leave them OUT of the face prompt.

## Template (fill the {…}, keep everything else word for word)

```
Create a single anime FACE decal for a Roblox character, as a PNG with a fully TRANSPARENT background.

Character: {name / who they look like, e.g. "a stern green-haired swordsman, scar over his left eye, left eye closed"}
Expression: {e.g. "confident, slight frown"}

Rules:
- Square image, 1024 x 1024, transparent background (no skin, no head outline, no hair, no neck, no shading fill).
- ONLY the facial features: eyebrows, eyes, a small nose mark, mouth, and {marks: scars / whiskers / blush / face paint}.
- Front view, perfectly straight on, symmetrical placement (except deliberate details like one closed eye or a scar).
- Proportions: a NORMAL-width face, NOT stretched sideways. The features form a compact group about as wide as it is tall:
  all features inside the middle 55% of the width (from 22% to 78%), from the brows at about 36% to the chin line at about 76%.
- Placement: eyebrows at about 38% from the top, eyes at about 46%, nose mark at about 58%, mouth at about 70%.
  Each eye is about 1/8 of the image width; the gap between the eyes is about one eye width; the mouth is about 1/6 of the width.
- Style: clean anime cel style like official One Piece / Bleach / Naruto screenshots: bold black line art, flat colours,
  white eye highlights, at most one soft shade in the eyes. No gradients, no realistic texture, no glow.
- Colours: line art near black (#1a1a1a). Eye colour {colour}. Mouth inside (if open) dark red-brown.
- No text, no watermark, no border.
```

## After the PNG arrives
1. Check that it really is transparent (ChatGPT sometimes paints a white or chequered background). If it isn't, remove the background (key out the flat colour) before use.
2. Run:
   `blender -b --factory-startup <char.blend> --python tools/face_to_head.py -- <lab>/head/face_src.png <out.blend> [skin r,g,b]`
3. Check one close-up (front + 3/4) before exporting. If the features look too wide, ask for "everything inside the middle 60%". If they look too small, ask for 80%.
