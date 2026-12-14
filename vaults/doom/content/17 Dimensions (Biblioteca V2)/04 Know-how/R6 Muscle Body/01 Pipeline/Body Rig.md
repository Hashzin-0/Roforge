---
tags: [pipeline, body]
---
# Body rig (saved, never re-trace)

Files in `<skill>/rig/` (textures packed):

| File | What it is | Use |
|---|---|---|
| `base_body_high.blend` | dense traced sculpt, painted (SkinPaint + PaintField) | skin repaint, scars, cloth fitting, baking |
| `base_body_low_quads.blend` | all-quad low poly, **8,736 tris** | bake target |
| `base_body_low_textured.blend` | low + 1024 colour/normal per part | drop-in when the default tan is fine |
| `examples/luffy_v3.blend` | full [[Luffy]] | outfit reference |

## Facts
- Armature `Object_4`, scaled 0.31 and rotated. Parts `Body_Torso/ArmR/ArmL/LegR/LegL`, each weighted 1.0 to its R6 bone.
- Bones: `Torso_00`, `Head_01`, `Left Arm_02`, `Right Arm_03`, `Left Leg_04`, `Right Leg_05`. On this rig, pose-bone **Z = forward/back swing** for legs and arms.
- Rig space: Z up, front −Y.
  - Torso x −1..1, z 0..2.
  - Right arm x −2..−1; left arm x 1..2.
  - Right leg x −1..0; left leg x 0..1; legs z −2..0.
- Head `Object_18` (skinned). The plain blocky body is `Object_19` (hidden). See [[Blocky Body Clothing]].
- Before a shrinkwrap or bake: unparent with an identity matrix and remove the modifiers.
- Budget: torso 3,104 + 4 limbs × 1,408 = 8,736.

## New body shape (only when asked, expensive)
ChatGPT 4-panel height maps per part ([[Prompts]]), then `prep_heightmap.py`, `trace_torso.py` / `trace_arm.py`, `lowpoly_bake.py` (`LOW_ADAPT=1`), then paint/bake.
