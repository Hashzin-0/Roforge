---
tags: [character, jujutsu-kaisen, example]
status: v6 rigged + StarterCharacter, play-tested
---
# Gojo (school uniform, sunglasses): the first full new-pipeline run

- **Lab:** `r6-muscle-lab/gojo/`. Config: `<skill>/tools/configs/gojo.json`. Builder: `make_gojo.py`. Final: `export_v6/gojo.glb`.
- **Outfit (v6):**
  - closed navy jacket ending at the hips (bottom drops 0.14 over the trousers);
  - tall stand-up collar over the mouth (the user: "lwk tuff", keep it) with a closed shelf underneath;
  - full sleeves tapered in at the cuff;
  - straight trousers with covered tops, black shoes, gold spiral button (flat gold in Studio).
- **Skin:** pale (240,204,176 …). **Head:** ChatGPT face (smirk, blue eyes) painted into the head at 90°, painted head shading.
- **Hair:** the user's pick **17829945260**, which includes his round sunglasses:
  - the outline shell was auto-removed (it made the hair black);
  - `HAIR_KEEP_DARK=1` keeps the lenses dark.
- **Studio:** File > Import, `studio_rig.luau`, flat lighting, `StarterPlayer.StarterCharacter`. Play: walks, every piece follows, no skin mid-stride.

## Version history
| Version | What it fixed |
|---|---|
| v1 | first build; blindfold face plan dropped for sunglasses |
| v2–v3 | waist skin ring (skirt overlap) → checker CLEAN |
| v4 | collar shelf + jacket drop (Studio: skin under the collar and at the waist) |
| v5 | full rebuild: no skirt ("looks like a skirt"), trousers with lids (leg tops showed when walking) |
| v6 | tapered cuffs |

**Left over:** a ~46 px inner-arm sliver at the sleeve edge from directly behind mid-swing. See [[Open Issues]].
