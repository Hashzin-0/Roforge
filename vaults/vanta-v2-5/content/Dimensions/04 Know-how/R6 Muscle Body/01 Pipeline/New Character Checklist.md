---
tags: [pipeline, checklist]
---
# New character checklist

Do these in order. Each step links to its note.

1. **Lab folder:** `C:/Users/YOU/Downloads/r6-muscle-lab/<char>/`. Never edit the skill's own rig copies. See [[Body Rig]].
2. **Config:** copy `<skill>/tools/configs/gojo.json` to `<char>.json` and set the skin colours, cloth colours, paint groups, head and check. See [[Config Keys]].
3. **Builder:** write `make_<char>.py` on `make_ichigo.py`'s helpers (`fitted`, `high_from`, `finish`). See [[Clothing Builders]].
   - Every limb piece gets a covered top, pieces overlap at seams, no per-leg skirts on trousers. See [[R6 Animation Rules]].
4. **Face:** send the user the filled-in prompt from [[Prompts]]. They save `<lab>/head/face_src.png`. See [[Head - Face]].
5. **Hair:** search the catalog by the CHARACTER'S NAME + version, scan it for scripts, the user picks, export it as OBJ. See [[Head - Hair]].
6. **Build:** `python <skill>/tools/fast_build.py configs/<char>.json --out v1 --skin`. See [[One-Command Build]].
7. **Check:** the build runs the [[Leak and Clip Checker]]. It must say `CLIPCHECK CLEAN`. Fix rounds: `--only <pieces> --base char_vN.blend`.
8. **Review:** look at ONE `<char>_REVIEW.png` (see [[Speed and Usage]]). Show the user.
9. **Studio:** [[Studio Import]], then [[Rigging and StarterCharacter]], then [[Studio Look]]. Screenshot it next to the review sheet.
10. **Log:** add the character's note under Characters, plus every new correction to [[User Corrections Log]].
