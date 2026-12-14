---
name: feedback-codex-textures
description: "VFX textures = Codex GPT Image paints them, Claude only edits (recolour, remap, rotate, crop); no hand-drawn PIL shapes"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-08T22:50:17.697Z
---

Every VFX texture is generated with Codex image generation (a `gpt` row in the experiment's textures.tsv), and Claude only edits the result (desaturate, radial remap, rotate -90 for VelocityParallel, crop, tint, alpha cleanup). Don't hand-draw shapes with PIL polygons.

**Why:** on 2026-11-08 (gold eruption) the user compared the two. The Codex-painted dust, fog, nebula and swirl ring "definitely look way better"; the hand-drawn blades and shards read as lightning. They said: "stick with that from now on".

**How to apply:**
- Write a precise gpt prompt from the 60 fps reference sheet (shape, edges, shading, orientation, black background).
- Generate, then post-process in Python.
- Hand-made images are only for utility masks (grids, dark-hole gradients), and only when no painted look is needed.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_vfx_ref_library|reference-vfx-ref-library]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_kit_max_effort|feedback-kit-max-effort]].
