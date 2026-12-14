---
name: dimensions-thumbnails
description: "2026-11-14 first Dimensions thumbnail mocks (Boss Wave / Wave 100 A-B / Herobrine portal) - Blender pipeline from the real mobs, files, review page"
metadata:
  node_type: memory
  type: project
  originSessionId: 56a1ddf0-45a2-4249-8691-ec884abbc0e8
  modified: 2026-11-15T05:00:51.246Z
---

Built 2026-11-14 (night) in the user's live Blender, rendered headless (OptiX, 1920x1080, 160 spp):
- Folder: Downloads\Dimensions_handoff\thumbnails_2026-11-14 (Dimensions_thumbnails.blend with scenes T1_Warden, T2_Wave [cams T2_Wave_Cam + T2_Cam_Big], T3_Portal; thumb_lib.py; render_all.py; renders\).
- thumb_lib.py: build_mob() rebuilds any mob as Studify boxes (3x2 map UVs) from LIVE data (Warden, Creeper, Herobrine read from Workspace.__MobLineup) + intro_moves\fp_mobdata.MODELS, textures from mcpack\out\studify3; append_bacon() pulls the CTR-Pack bacon rig (its forward is +Y; set "IK/FK Switch"=1 on arm settings, place IkHand.R/L); build_rifle(); area/point lights with light_linking; camera-parented Luckiest Guy text (font copied from the Roblox player fonts).
- Review page: https://claude.ai/artifact/JGRXZmgoySgWBaFi4DhXu6 (phone-size strip + B vs B2 bigger-hero A/B per the MoseyTube77 video).
- Rules applied: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_thumbnail_lighting|reference-thumbnail-lighting]] recipe; the user's 3 mistakes (small text, busy background, no focal point); video lesson = make the main subject bigger, change one thing per A/B, keep the look recognisable. Avoid purple skies ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_bright_vibrant]]).
- Known rough spots: T1 hero hands/arms are approximate (IK chain short), little black specks above the WAVE 100 text shadow, T3 hero small. Awaiting the user's picks.
