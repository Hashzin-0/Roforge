---
tags: [pipeline, tool]
---
# One-command build

`python <skill>/tools/fast_build.py configs/<char>.json --out vN [--skin] [--only A,B --base char_vM.blend] [--no-head] [--no-export] [--no-check] [--jobs N]`

## Stages
1. Skin paint + bake (with `--skin`). See [[Skin and Scars]].
2. Outfit build (`make_<char>.py`), plus a **clay shape check** render (about 5 s). See [[Clothing Builders]].
3. **Paint + bake chains:** one process per paint group. Memory-aware: a job only starts when its RAM share is free, and a crashed job is retried alone.
4. Swap the pieces into the character file (one session), then unlit setup + preview.
5. **Head:** `add_head.py` = Studio hair + face painted into the head texture. See [[Head - Face]], [[Head - Hair]].
6. **Leak / clip check:** 27 views (distant, close-up, walk poses). See [[Leak and Clip Checker]].
7. **Export:** GLB + `_studio_setup.luau`. See [[Export]].
8. **One review sheet:** `<name>_REVIEW.png` (front / 3/4 / back + head close-up of the exported GLB).

Every stage is timed in `<lab>/timings.log`.

## Proven identical
2026-11-30: a full rebuild of Zoro gave all 16 colour textures **pixel-identical** to the old one-step-per-run pipeline (`compare_tex.py`, max diff 0). See [[Speed and Usage]] for timings.

## Fix rounds
`--only Cloth_SleeveR,Cloth_SleeveL --base char_v5.blend` rebuilds only those pieces: about 3.5–7 min instead of about 15–19 min.
Pieces that are REMOVED from the design need a full rebuild, because the base file still contains them.

## Hand-made hair hook (2026-12-02)
`"head": {"hair_builder": "make_kars_hair.py", "hair_env": {...}}` runs that script on `<char>_head.blend` right after add_head.py (leave `HAIR_OBJ` out so add_head does the face only). See [[Head - Hair]].
