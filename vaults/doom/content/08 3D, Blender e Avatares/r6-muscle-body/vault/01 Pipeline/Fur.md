---
tags: [pipeline, modeling, fur]
---
# Fur (first trained on Ulquiorra Segunda Etapa, 2026-12-02; approved)
- Tool: `tools/make_fur.py` (all quads). Layers: big blades first, small ones on top.
- **Ruffs:** R6 arms hide short fur, so it must rise above the arms and reach past |x| = 2.
- **Thick masses (hips, tails):** long locks sharing ONE flow line, ending at staggered lengths = smooth surface, ragged edge. Many short locks read as a pinecone; a tube with tip locks reads as a paw.
- **Fur edges (waist, cuffs):** one jagged band in two overlapping rows (`cuff()`). Separate tufts read as teeth.
- Each piece follows its own limb's bone.
- Related: [[Wings and Horns]]
- **Only add fur the reference has.** White fur cuffs were removed (user: "he has no white fur"); `make_fur.py` still builds FurWaist/FurArm, and the paint script drops them.
