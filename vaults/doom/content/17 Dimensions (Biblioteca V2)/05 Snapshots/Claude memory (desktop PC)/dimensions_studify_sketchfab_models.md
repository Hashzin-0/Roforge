---
name: dimensions-studify-sketchfab-models
description: "2026-11-14 recipe: a Sketchfab model -> studified Roblox MeshParts (headless Blender bake of the Studify node group into SurfaceAppearance maps, Open Cloud upload); first used for the MINI TURRET"
metadata:
  node_type: memory
  type: project
  originSessionId: 306ca87d-0d08-48a5-be50-2974fbfd432c
  modified: 2026-11-14T19:49:53.261Z
---

The user's ask: "go to sketchfab and see what we can get and apply the studify thingie to it". Done for the MINI TURRET (WRENCH ability) on 2026-11-14.

**Recipe (`Dimensions_handoff/turret_2026-11-14/scripts/build_turret.py`):**
1. Search Sketchfab's public API (`api.sketchfab.com/v3/search?type=models&downloadable=true&q=...`) since the Blender MCP add-on was too old for Sketchfab search. Shortlist commercial-use licences only (CC BY / CC0); skip NC, SA, copies of other games' designs, 50k+ faces. Show thumbnails on one pick page.
2. **The user downloads** the pick (a Sketchfab login is needed); I can't.
3. Headless Blender: join pieces by group into moving parts, scale so 1 unit = 1 stud, add Studify's StudUV (box projection from the add-on's `ensure_stud_uv`), load the "Studify v2" node group from `Downloads/Studify/studify/assets/studify_library.blend` and feed it the model's own Base Color / Roughness / Metallic links (Stud Scale 0.25 + Stud Normal Strength 3: see "Stud size" below), Smart-UV a fresh BakeUV per mesh (repeated pieces share the source atlas), bake Color (DIFFUSE color only), Normal (tangent), Roughness, Metalness and Emissive (EMIT from the source's emission) at 1024.
4. Upload the FBX with `Dimensions_handoff/mcpack/studify/upload_model.py <fbx> <name> [description]` (the VFX kit's Open Cloud key still works for Models) and the maps with Studio's upload_image from a localhost node server; build SurfaceAppearance per MeshPart in Edit.

**Stud size (learned the hard way, 2026-11-14):** Studify's `Stud Scale` is NOT 1 = one stud on a 1-unit-per-stud mesh here: at 1.0/0.5 the studs were sparse rounded squares lost in a busy texture, at 2.0 they vanished. The MINI TURRET ships at **0.25 with Stud Normal Strength 3** (args `0.25 2.4 0.25 3.0 0 - 0.25`) - dense, readable studs. Always render the PRE-BAKE material (`PREBAKE_ONLY=1`, Cycles close-up) first to judge studs; a lit colour bake darkened everything in Roblox and a blurred albedo washed it out - both dropped. Fresh uploads draw grey for a few seconds: PreloadAsync before capturing.

**Traps:** many Sketchfab "sci-fi" models are near-black albedo plus heavy metalness: in the bright lobby that's a black blob (the user's bright-and-vibrant rule), so brighten (HueSaturation Value 2.4, Sat 1.25) and halve metalness before baking. The FBX import keeps 1 unit = 1 stud with `apply_scale_options="FBX_SCALE_UNITS"` and Blender -Y front -> Roblox -Z. MeshPart Position is the bbox centre, so store pivots and muzzles as template attributes rather than relying on origins. In Play the first-person camera overrides a scripted camera; photograph previews in Edit with screen_capture's camera_position.

**Credit owed:** each CC BY model goes in the vault's Launch checklist "Credits owed". Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_studify_mobs|dimensions-studify-mobs]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_premium_weapons|dimensions-premium-weapons]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_bright_vibrant|feedback-bright-vibrant]].

**Related bug fixed the same day:** ability cooldowns published as NumberRange (float32) lost all precision at the ~1.8e9 server clock (128 s steps): never store server timestamps in NumberRange/Vector2/Vector3 attributes; use number attributes. Now `Ability_<Id>` (ready time) + `Ability_<Id>_Span`.
