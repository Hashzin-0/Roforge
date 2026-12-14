---
name: feedback-sound-action-sync
description: "2026-11-14 the user: a multi-beat designed sound needs on-screen action for every beat (correlated, on the sound's clock), and gadget sounds should sit quieter than guns"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 306ca87d-0d08-48a5-be50-2974fbfd432c
  modified: 2026-11-14T20:07:22.774Z
---

The user, after the MINI TURRET deploy sound went in: "the sfx are good it just looks empty because nothing is going on during that sound it feels stagnant... there needs to be some action for it, if your gonna do that make it correlate". Then: "a little more quieter, feels kinda loud, but i like what you did".

**Why:** sound beats with nothing moving read as stagnant; the sound alone doesn't sell it.

**How to apply:**
- Whenever I design a sound with several beats (sfx-designer), plan the picture for each beat in the same beat sheet and build both together. Map every beat to an action: hits get impact VFX, mechanical steps get small motions or jolts, a power-up gets light, panned beats get their effect on the matching side.
- Drive the visuals on the sound's own clock (task.delay from the same start, or an age-based step), then verify with a per-frame Play log, not screenshots.
- Model case: FPS/GunAbilities `deployBeats` (2026-11-14), slam / 3 bolts / servo wake / steam lock / armed. See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_studify_sketchfab_models|dimensions-studify-sketchfab-models]].
- Ability/gadget sounds start quieter than a shot: the turret deploy plays at Volume 0.6 on a -16 LUFS render.
