---
tags: [character, one-piece, example]
status: v5 head done (face in texture); Studio not tested
---
# Zoro (time-skip): worked example 2

- **Lab:** `r6-muscle-lab/zoro/`. Guide: `<skill>/guides/zoro-example.md`. Config: `<skill>/tools/configs/zoro.json`. Builder: `make_zoro.py`.
- **Outfit:**
  - deep-V green coat (apex 0.62), dark lapel, full sleeves;
  - flared skirt (hem −1.70), black boots;
  - light-green haramaki (fitted, front only);
  - maroon sash slung at an angle with a knot + 2 pleated tails.
  - About 18k tris + hair 1,309.
- **Skin:** tan, `SKIN_HAND_LIFT=0.6`, `SKIN_SCAR=zoro` (diagonal with cross-stitches).
- **Head:**
  - the user's own face art (`head/face_user_src.png`);
  - clean hair mesh **6764054307**, light green, double-sided;
  - `HAIR_DROP 0.3 / BACK 0.12 / SCALE 1.06`.
  - v5 = face painted into the head (`zoro/v5/`), still at the old 150° span. Rebuild at 90°.
- **Warning:** hair asset **121590199848767** hid a scam script. See [[Asset IDs and Security]].

The 11 corrections (haramaki clipping, sash, dark hands, stitched scar, skin strip, dots on the back, never rebuild the hair, floating hair, hair colour, black temple holes, the user's own face): [[User Corrections Log]].
