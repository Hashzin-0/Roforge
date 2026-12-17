---
name: dimensions-performance-pass
description: 2026-10-21 optimization pass on the Dimensions place - what was moved/changed, what was measured, and what's still bloated (needs the user's OK to delete)
metadata:
  type: project
---

User: "go into my game and do some more optimizations bc i know there's a lot of stuff being unused which is taking FPS".

**Done in the open Studio place (user must save/publish):**
- Moved leftover models out of Workspace into `ServerStorage.__Archived.WorkspaceLeftovers_2026-10-21`. Nothing was deleted.
  - StudRex: 9.6k instances / 4k visible parts, a studded T-rex at (-850,7,-387) between plots, no script references. It may have been intentional decoration, so tell the user.
  - 3x AuxScene, "ungroup me!!" (a toolbox "general building kit v1.3" with a Noclip LocalScript and 10 emitters), "Grab Skill Animations", __CoinGallery (a test leftover).
  - 4 stray "<test account id>_googly_*" parts under Terrain, with 2 shadow-casting range-60 SpotLights.
- Workspace parts went from 15,318 to about 9.7k, and the client's workspace descendants from 23,016 to 9,203. CastShadow was turned off on 1,663 parts smaller than 2 studs in Map, BasePlates, ScrapMachine, PackAPunch, MobLineup and Leaderboards. Shadow casters went from about 7.9k to 6.2k.
- Kept deliberately: `Workspace.__MobLineup` (Bestiary and MobRoster clone portraits from it), ShadowKatana (DevEffectTrigger.legacy refers to it), QP2_Practice (the other chat's slam-effect practice folders), ScrapMachineModel_New, and PackAPunch.

**Measured (Studio Play):**
- It runs about 90-96 fps either way. Studio isn't GPU-bound, and the loading screen was still up, waiting for PLAY.
- Client memory by tag: PhysicsParts 760 MB, GraphicsTexture 275 MB, Sounds 216 MB, Instances 205 MB.
- The client scripts' per-frame connections I read were mostly conditional, so no script changes were made.

**Still bloated (needs the user's OK to delete):**
- ServerStorage holds 126k instances, which is no client FPS cost but heavy on the place file and the server. Biggest: `__Archived` 41k, `BossProductionStaging` 12.7k, `StudRex_v2..v8` ~45k, `RBX_ANIMSAVES` 5.7k, `ArchivedHaloWeapons` 4.6k, `ScrapMachineMk1_Backup` 3.9k.
- 11 weapon Animation ids in ReplicatedStorage.Animations.Assets.Weapons (M16A1, M45A1, SPAS-12, AK47 ...) fail with "experience doesn't have access permission". They are owned by someone else, so they fail to load for everyone, every time.
- The Output spams "Asset type does not match requested type" for sound ids that modules preload as strings.
- 14k studded Texture instances in Workspace are the likely remaining GPU cost, and that is a look decision.
