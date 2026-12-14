---
name: dimensions-new-verities
description: "Verity Orb / Verity Box / Verity Monster added to the Minecraft waves 2026-10-22 - templates, services, clips pipeline, user feedback (roll not bounce, Friendly Verity size+voice), Mixamo rig gotchas"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-23T04:01:16.021Z
---

**Ask (2026-10-22):** "incorporate more verities into the minecraft waves". The user added `verity monster`, `Verity7`, `Verity8` and `Verity box` to Workspace (left there).

**Verity Orb** (`ServerStorage.Mobs`, built by hand from Verity7 with Verity8's face):
- Both faces are on one ball. `FPS/VerityOrbFX` flicks Face7/Face8: slow when calm, frantic when hunting.
- MobPoses `Orb`: it ROLLS. To attack it stands, squashes down, then jumps on you. The user asked: "they just need to roll not jump around".
- 6-stud ball at Friendly Verity's size, with Friendly Verity's sounds (no Aggro laugh). The user asked: "make them bigger... dont make the laugh... say hi its verity". RollRadius 3.
- Waves: from 3 (wave 3 has 3 of them).

**Verity Box:**
- Cardboard box ×2.08, lids hinged as `LidRight`/`LidLeft` Motor6Ds. Row Special Kind `VerityBox` carries the tuning (Every 4.5, MaxAlive 4, MaxTotal 12).
- `Combat/VerityBoxService` anchors it and takes over its think (RegisterThink). It stamps `BoxOpenAt` and `BoxEmpty`, and spawns orbs from the top with NoSpawnFX.
- `FPS/VerityBoxFX` draws the shudder, the flaps and the studded chip puff. MobPoses `Box`.
- Studio test: ServerScriptService attribute `DevVerityBox`.
- Waves 4 and 5. MobAnimator skips mobs further than FAR from the camera, so test close up.

**Verity Monster:**
- 22-stud skinned Mixamo mesh; the bones keep their `mixamorig:*_NN` names (renaming risks the skinning).
- Root faces +Z: the mesh faces +Z, the opposite of the usual. It walked backwards until the HRP was turned 180°.
- MobPoses `Stalker` plays `ReplicatedStorage/Combat/StalkerClips` (Idle/Walk/Attack, slam at 0.75 = AttackWindup). LegPixels 23 × PackScale 0.5.
- Waves: from 7, rare (SpawnWeight 0.12).

**Clip pipeline:**
- Scratchpad `anim/gen_vmon.js` writes `Dimensions_handoff/verity/anims/*.json`, then animate.mjs `--rig-json vmon-rig.json --grounded`, then `make_vmon_clips.js`.
- The packer maps "Body" → Root and brackets the colon names.
- Stage rig: `ServerStorage.DevStage.__VMonRig` (carries the AnimRig JSON). Use `Dimensions/__vmon_stage.txt` and `__read_vmon.txt`.

**animate.mjs gotchas on this rig:**
- Rotations are in the root's axes (-X leans forward).
- Arm `aim` is relative to the chest: with the spine folded ~60° forward, "up" points forward.
- Hinge flex signs were measured with bone probes (knees -X, right elbow -Z, left +Z).

**Old verities stay blocky (user, 2026-10-23):** when asked why the old verities look "spliced into squares" (cube-pipeline stacked studded boxes), the user chose to keep them as they are - don't offer to rebuild them again. Nothing saved or published yet.
**No laugh on any verity (user, 2026-10-23: "the laugh is annoying" / "its still playing the laugh"):** BOTH old ids were laughs - Aggro 122516879629198 is "Evil Laugh 1" (moved to ServerStorage.RemovedSounds), and the Voice 108711369979406 every verity used is an asset literally named "laugh". Every verity's Voice (Verity, Friendly, Scary, Orb, Monster, the lineup copy) is now 105657053308781 "Hello I'm verity" (also MobSpawnFX's spawn line). Hurt/Death are "SLIME SQUISHY". Check asset names with MarketplaceService:GetProductInfo before trusting a sound's label. Never add a laugh back.
**Scary Verity replaced by the Verity Monster (user, 2026-10-26: "hes a higher quality model"):**
- Scary Verity has SpawnWeight 0 and is in BestiaryConfig.Hidden; its row is kept.
- The Verity Monster now spawns from wave 6 (SpawnWeight 0.3, SpawnCost 6, Health 700, speed 12).
