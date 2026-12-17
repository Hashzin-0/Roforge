---
name: feedback-blended-anatomy
description: "Humanoid/organic models must be ONE continuous blended body (skeleton + Skin modifier + subdivision + sculpted muscle), never stacked spheres and tubes - hands especially (\"circles and sticks\")"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-19T22:04:59.407Z
---

The user (2026-10-19, building the Scarlet King): "your making the same mistake his hands look like circles and sticks, blend them in so this one actually looks like a human". They sent an example image: lean, muscular, human proportions, where every joint flows into the next.

**Why:** separate primitives (ball palm, sausage fingers, ball deltoids, tube limbs) read as a balloon or toy, never as anatomy. The same complaint as "pencil" and "little bits".

**What actually worked (2026-10-19): METABALLS.** The Skin modifier broke the hand into floating pieces twice: nodes with many branches and short edges fail. So the Scarlet King v2 (`Dimensions_handoff/blender/scarlet_king2.py`) is one metaball field, converted to a mesh:
- capsules for the bones, ellipsoids for the muscles;
- visible radius = 0.57 × the element radius (threshold 0.6, stiffness 2; fingers stiffness 2.6);
- resolution 0.06 at review detail;
- split into the rig parts by nearest bone segment, with NO overlap band: duplicated faces z-fight and bake dark.
**APPROVED: the hands** ("i like how you did the hands though, you are learning"): a flat palm ellipsoid, a wrist capsule, 4 two-segment finger capsules (stiffness 2.6) fanning from the knuckle line, a 2-segment thumb, and cone claws at the tips (scarlet_king2.py). Reuse this for every humanoid hand.
**Rejected in the same build:** the body covered in separate leaf-shaped plume cards ("making his torso look flaky as fuck"). Fur must be CARVED into the skin (layered relief along the muscle flow) plus locks grown out of the same metaball field, never cards stuck on.
**"Make it 1:1 like the reference"; "build each body part individually" is allowed.**

**Earlier plan (the Skin modifier; superseded):** for any humanoid or creature body in Blender ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_blender_model_pipeline|dimensions-blender-model-pipeline]]):
1. Build a skeleton graph: spine, neck, clavicles, arms, palm, EACH finger's joints, legs, feet. Set skin radii per vertex (flat palm, tapering fingers, narrow wrists, ankles and knees).
2. Apply a Skin modifier, then Subdivision.
3. Sculpt anatomy by pushing vertices along their normals with falloffs: pecs, abs grid, ribs, lats, deltoids, biceps/triceps, forearm, knuckles, quads, calves.
4. Only then split into rig parts, with overlap at the joints.
5. Use separate primitives only for accessories: antlers, eyes, claws, flames.
