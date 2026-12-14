---
tags: [pipeline, rig, animation]
---
# Rigging wings and tails + idle (Segunda Etapa, 2026-12-02)
1. `clear_arm_swing.py` -> repaint wings (`ONLY=Wing paint_parts.py`) -> `swing_collision_test.py` (arm-wing 0). Push whole cross-sections together, or the two skins collapse and the paint goes blocky.
2. `rig_wings_tail.py`: wing joints, tail split into 10 overlapping segments (first ring tucked inside the last one), action **SegundaIdle** (192 frames, 30 fps, seamless, 2 breaths). Also writes `_static.blend` (export this one) and `_joints.json`.
3. `render_idle.py`: preview frames + worst overlap over the whole loop, standing and mid-walk.
4. Studio: import, SELECT the new model, `studio_rig.luau`, then the script made by `make_studio_idle.py` (Motor6Ds + `idle_client.luau`; attributes `IdleSpeed`, `IdleAmount`, `BodyIdle`). Joint code tested on dummy parts; the real import is NOT tested yet.
- Wings sweep BACK only, so the arms stay clear. Tail = a wave travelling to the tip; every term has whole cycles, so it loops.
- `studio_rig.luau` destroys the import after rigging: it now uses the SELECTED model, never any "Scene" it finds.
Related: [[Wings and Horns]], [[Tail and Claws]], [[Rigging and StarterCharacter]]

## Making an idle look natural (user: the first one "looks kinda unnatural")
- One stiff board on one sine wave looks fake. Split each wing into 3 panels HINGED ALONG ITS FINGERS (seams hide under the bones).
- Lag: root leads, middle follows, tip last and biggest. Left and right slightly out of step.
- Breathing in quicker than out; a slow drift on top; ONE small ruffle per loop.
- Body: lean at the waist and counter-rotate the legs, so the feet stay planted (0.004 studs drift). Head and arms lag a little.
- Check foot drift, seam gaps and clashes over the WHOLE loop.
- **Hair must be parented to the head bone** (`Head_01`). add_head.py leaves it boneless, so it stays behind when the head turns. `rig_wings_tail.py` fixes it.
- On this rig +X rotation leans FORWARD. The first idle leaned forward on the in-breath, which is backwards.
- When the user can't say what is wrong, render 3 STYLES side by side (`STY` dict: calm, menacing, hover) and let them pick.
- Folding panels need an OVERLAP strip past the finger, or the fold shows a slit; hinge = best-fit line through the curved finger.
- `idle_client.luau` still has the OLD single idle. Port the picked style to it (and the overlapped hinges) before Studio.
- **Deliver RIGGED with NO animation by default** (user, 2026-12-02: "cool enough, remove animations"). Use `_static.blend`. Only make an idle if asked, and keep it chill: small breathing, little else.

