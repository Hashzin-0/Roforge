---
name: feedback-living-fx
description: "Effects on characters (blood, drool, goo, cloth bits) must be animated and physical - hang with gravity, stretch, swing, drip - never rigid meshes that pop in and out"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-19T19:21:45.858Z
---

The user (2026-10-19, in caps): "LOOK AT THE BLOOD DO YOU NOT SEE THE PROBLEM IT LOOKS STATIC". 682's blood was a rigid mesh shown and hidden on each bite. It tilted with the jaw and never moved.

**Why:** liquids and loose bits sell a creature only when they behave physically. A frozen mesh reads as fake at a glance.

**How to apply:**
- Build dripping or hanging effects as client parts updated every frame from anchor points: always gravity-aligned, stretch over time, swing against the host's motion (capped), drip a bead that falls and splats, then retract and fade.
- Check them in Play before calling them done; a single screenshot can't show "static".
- The working implementation is Scp682FX's strands; see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_blender_model_pipeline|dimensions-blender-model-pipeline]].
