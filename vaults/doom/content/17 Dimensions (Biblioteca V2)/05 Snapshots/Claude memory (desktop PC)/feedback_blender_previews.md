---
name: feedback_blender_previews
description: "The user watches Blender on their 2nd monitor and wants animation work shown there on MrXen0's R15 FK/IK rig in a Roblox-looking scene, not box proxies"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-13T04:02:02.923Z
---

When animation work happens in Blender, the user watches it live on their second monitor and wants to SEE it there: "i dont see the updates in the blender i have open", "i dont see the r15 rig ... the indicators left or right", "make the enviroment on blender look more like roblox", "make the display on blender 60 fps".

**Why:** the kit's box proxies (P_* parts) and an empty scene don't read as Roblox; they picked a real R15 rig (MrXen0 "R15 Rig for Blender 4.0+ (FK/IK switching)", Gumroad mrxen0.gumroad.com/l/xrdqsb, downloaded to Downloads\MrXen0_R15RIG_v1.2.blend; free use, no resale/redistribution) and want a Roblox-like hangar with the real mobs.

**How to apply:** after every bake, re-key the R15 rig (`devrig_retarget.py`, actions `<clip>_R15`, FK switches 0) and keep the preview scene playing (FightPrevis: hangar, mob boxes from the real models, 60 fps via time stretching). Bakes need the IntroMoves scene active - switch, bake, switch back, resume playback. Never ask the user for their email for downloads (they downloaded the Gumroad file themselves). See [[dimensions_intro_cutscene]] and [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_blender_mcp]].
