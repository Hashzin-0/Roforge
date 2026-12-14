---
tags: [pipeline, paint, style]
---
# Paint style (user-approved, do not drift)

- **Soft painted gradient, light from above.**
  - TERM 0.05, SKIN_SOFT 0.18;
  - shadows shift warmer and redder;
  - a light band at the transition;
  - soft highlights on the crests;
  - creases a deep warm tone, NEVER black.
- **Rejected:** hard cel shading with ink lines.
- **Display is always unlit:** colour texture → Emission → output, view transform Standard. Review renders are unlit too (EEVEE emission or Workbench FLAT + TEXTURE).
- **Cloth folds:** long tapered strokes, a soft shadow on the lower side, a thin core line and a highlight lip.
  - For cloth: `SKIN_CREASE_W=0 SKIN_OCCL_W=0 SKIN_NSMOOTH=400 SKIN_TERM=-0.2`, or it blotches like camouflage.
  - Fold modes: `SKIN_FOLDS=vest | sleeve | shorts | kimono | hakama`.
- Small parts get a painted texture. BUT in Studio, a 0.2-stud part's texture showed grey, so tiny single-colour parts can use a flat Color ([[Studio Import]]).
- **Head:** painted too (hair-shadow band, warm sides, blush, nose highlight, jaw shade). See [[Head - Face]].
- References: [[Shading References]].

## Cloth: garment logic (user, 2026-12-01)
- **Tight** clothes (T-shirt, tank, compression) show the muscles. **Fitted** clothes show only the big forms. **Loose** clothes (jacket, coat, robe, hoodie) show NO muscles, only fabric folds.
- Set it with `"fit"` per paint group. See [[One-Command Build]] and [[Config Keys]].
- Target look: 3 values that read as form, with a clear cool highlight on top planes, so painted folds look modelled. The user's reference was a tight T-shirt Gojo on this rig.
- Highlights were never painted before 2026-12-01 (bake bug). Cloth uses `SKIN_HI_ON=1`.
