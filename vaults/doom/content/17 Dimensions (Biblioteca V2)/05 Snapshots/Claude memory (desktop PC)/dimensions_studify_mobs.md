---
name: dimensions-studify-mobs
description: "2026-11-09 Studify (KespryPi's Blender add-on, Downloads/Studify) studied and tested on the cube mobs; the developer picked option 3 with the plain Studs surface ('the middle one'); maps generator, test ids, ship steps"
metadata:
  node_type: memory
  type: project
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-11T02:34:59.141Z
---

**What Studify is:** a Blender 5.2 add-on (Downloads/Studify). Its node group "Studify v2" draws Roblox's own surface images (studs/universal/inlet/weld diffuse+normal, 128x512 = a 2x8 stud tile, 64 px a stud; plus PlasticNormal and the baseplate grid) through a "StudUV" map in stud units (u: 2 studs a tile, v: 8). Colour = part colour x diffuse x 2 (Roblox's surface tint). Images extracted to `mcpack/src/studify/`.

**Decision (2026-11-09):** the developer loved it ("really fucking good"), compared current painted bricks vs Studify Studs vs Studify Universal in-game, and picked **Studs (option 3: real normal maps)**.
- Option 3 = per-box SurfaceAppearance: `node mcpack/lib/studify_maps.js <Mob> [--surface=studs|universal|inlet|weld]` writes `<Mob>_<Box>_color.png` + `_normal.png` (3x2 face layout Front Back Right / Left Top Bottom, 32 px a stud, OpenGL normals, stud + plastic grain whiteout) into `mcpack/out/studify3/`. Boxes of the same size share a normal map.
- Option 2 (flat atlas with Studify studs baked): `node lib/build.js --studify <Mob>` -> `out/studify/` (live pages untouched). Not picked.
- Zombie test ids: `mcpack/out/studify3/Zombie.assets.json` (Studs). Universal ids were uploaded too (not saved to a file).
- Measured: 40 Studify Zombies 116 fps vs 117 current; texture memory +~1.4 MB (shared per mob type).

**SHIPPED 2026-11-09 night ("can you do everything"):** 32 live templates converted in the place (ServerStorage.Mobs + MobPack, 472 boxes); originals in `ServerStorage.__StudifyBackup` (converter has a "restore" mode). Box mesh asset 73975293083502 (mesh 83366105872564) at `ServerStorage.StudifyKit.StudBox`, uploaded via `mcpack/studify/upload_model.py` (kit key). Maps: `node lib/studify_maps.js <Mob...>` -> `out/studify3/<Mob>/`; uploads planned/recorded by `mcpack/studify/plan_uploads.js` (dedupe by md5; `uploaded.json` file->id; batches of 40 via MCP upload_image from a localhost server); `convert_data.json` (template -> box -> [color, normal, alpha]) + `out/studify3/convert_templates.luau` run in Edit via HttpGet+loadstring.
- Kept as Parts on purpose: Verity + Verity@Nether (all 6 balls have Alt faces), Scary Verity's Head (alt), SCP-999 FacePlate (Scp999FX face swaps), Mutant Warden Heart* (pulse), round parts. Scary Verity@Nether not converted (its pages aren't from mcpack). `Workspace.__MobLineup` display copies not converted.
- Code made SurfaceAppearance-aware by an agent (LookMaps preloading in MobTemplate/MobAtlasService, BossEmergence/StencilHoles copies keep SA, tints via SurfaceAppearance.Color in MobSpecials/GoldenMobFX/AdminEventWorld, visibility filters, MobFX empty-palette guard).
- **Trap: Roblox's FBX import turned the box 180 degrees about Y** (v1 mesh 83366105872564 put every Front picture on the back: "wheres the faces of the mobs at"). make_box.py now pre-turns it; the live box is **v2, asset 87876922191026, mesh 96876501493846** (v1 kept in __StudifyBackup). All templates were restored from backup and reconverted; the lineup statues rebuilt. Always check a converted mob FROM THE FRONT (-Z, head LookVector side) before rolling out.
- `Workspace.__MobLineup` now holds the Studify statues (same names, the portraits read them) plus Mutant Warden, Class-D and the 9 Nether variants in a front row (z -128); pre-Studify statues in `__StudifyBackup.Lineup`.
- Trap: plane boxes (a 0 dimension) need see-through empty cells or their edges draw as dark lines (fixed in studify_maps.js). SA draws white until loaded: preload LookMaps.
- Verified in Play: Zombie spawn/animate/attack/die and a Warden crack-climb + death, 0 errors.
- **BUG found 2026-11-10 (user: "the zombies are invisible ... I see them for a split second and then they just go in the ground"):** after the v2 restore+reconvert, every converted template's `Root` Motor6D had Part1 = nil (HumanoidRootPart -> nil; Scary Verity also 14 Face/Shell motors). The body became its own unanchored, non-colliding assembly and free-fell through the floor (measured on the client: body y -1 -> -504 in 2.3 s, then deleted) while the invisible root chased and could still be killed. 30 templates (Mobs + MobPack, incl. @Nether). **Fixed in Edit** by re-pointing each nil motor end to the same-named part from `__StudifyBackup` (44 joints, each checked to land within 0.05 studs; one ChangeHistory step); re-verified in Play (DevSpawnMob Zombie: rises out of its grave and stands, body 0.7..5.2 over floor 1.2). **Check after any conversion:** scan templates for Motor6D with Part0/Part1 nil, and sample a spawned mob's body Y in Play, not just its root.

**Earlier plan (now done):** one shared box MeshPart asset with the 3x2 UVs (the test used a runtime EditableMesh, V down, faces TL/BL/BR + TL/BR/TR); McBuilder to build MeshPart + SurfaceAppearance per box instead of Part + Textures; maps per mob (Nether variants and Verity alt faces need their own colour maps). Low graphics/phones may drop normal detail.
Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_blender_mcp|reference-blender-mcp]].
