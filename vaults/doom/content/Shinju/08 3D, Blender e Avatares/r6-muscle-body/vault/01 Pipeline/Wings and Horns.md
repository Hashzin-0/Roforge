---
tags: [pipeline, modeling, wings, horns]
---
# Wings and horns (first trained on Ulquiorra Segunda Etapa, 2026-12-02)
- Tool: `tools/make_wings_horns.py` (all quads): `tube()` for bones, horns and claws; `fan()` for the membranes.
- Ask for a STRAIGHT-ON front/back sheet and trace its pixels. Show the clay beside the sheet before painting.
- R6 is short and wide: widen the wings past |x| = 2, taller above the shoulder, shorter below (tips above the feet), root sunk into the back.
- **No ball joints, no round pipe bones** (user: "I hate how it's a circle"). The arm bone runs into the claw as one tapered bone; bones have a ridged diamond section (`ridge=.95`) with sharp crests.
- Fans start just inside the wrist: no pinched quads and no hole.
- Each wing is its own piece, so it can get a flap joint.
- **Arm/wing clash, solved:** `clear_arm_swing.py` measures the space the arms sweep (0-45 degrees) and bends the wings back just enough (they look the same from the front). Then re-run `paint_parts.py` (old contact shadows) and `swing_collision_test.py` (arm-wing must be 0 at every angle). Do NOT bend loose fur locks: it shatters them.
- Calibrate posed -> rig space from the rest pose (the rig is rotated and scaled); the first try measured the wrong axes and moved nothing.
