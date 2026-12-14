---
name: feedback-upload-myself
description: "2026-11-14 the user: never ask them to import assets - upload audio, models and images myself (Open Cloud scripts + upload_image)"
metadata:
  type: feedback
---

The user (2026-11-14, after importing the turret deploy sounds by hand): "im tired of this importing shit, do it yourself".

**Why:** every import round-trip costs them time and context switches; I have working upload routes.

**How to apply:**
- Audio: `Dimensions_handoff/mcpack/studify/upload_audio.py <file> <name> [description]` (Open Cloud with the VFX kit's key; returns the asset id; verified with TurretFall 106328700691111).
- Models (FBX/GLB): `upload_model.py` in the same folder.
- Images: Studio MCP `upload_image` from a localhost node server ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/roblox_image_upload_pipeline|roblox-image-upload-pipeline]]).
- Then verify the id loads in Studio (Sound.IsLoaded / PreloadAsync) before wiring it. Only ask the user if an upload is refused.
