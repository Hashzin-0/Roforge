---
name: r6-muscle-body
description: Make ANY anime character as a budget-friendly R6 (low tris, mobile-ready) with REAL sculpted muscle geometry and hand-painted-style textures (no ZBrush, no AI image slapped on boxes). Saved ready rig (high sculpt + all-quad low poly + painted textures), worked Luffy example, the user's shading references, fitted clothing with painted folds, head/hair taken from the Roblox catalog in Studio, Roblox export. Use for any anime / muscular R6 character, body, skin, scars or clothing.
---

# R6 Muscle Body: any anime character, budget friendly

The main goal is to make ANY anime character as an R6 that is cheap on tris (mobile-friendly), with real depth from real geometry, painted in a soft anime style. Never project an AI picture onto boxes.

**Knowledge vault (Obsidian): `vault/`.** Start at `vault/Home.md`: 39 linked notes covering the pipeline, characters, reference and the corrections log.
- Before a new character, read `vault/01 Pipeline/New Character Checklist.md` and `vault/04 Log/User Corrections Log.md`.
- **Keep the vault current:** every new user correction goes into `04 Log/User Corrections Log.md`. Every new character gets a note in `02 Characters/`. A changed method updates its pipeline note. Open items go in `04 Log/Open Issues.md`.
- This SKILL.md stays the short operational summary; the vault holds the detail and the why.

Read first:
- `guides/luffy-example.md`: the complete worked example, with exact commands, colours, settings, and every correction the user made;
- `references/README.md`: the user's shading and texturing references, what each one teaches, and the research sources. Look at `references/shading/` before painting anything.
- `guides/zoro-example.md`: worked example 2 (time-skip Zoro). It covers the coat, sash and haramaki, the stitched scar, the real Studio hair, the user's own face art, the 11 user corrections, Blender MCP tips and the fast-pipeline status.

## ONE-COMMAND BUILD (user 2026-11-30: easy export, same look in Studio, save time/usage)
`python tools/fast_build.py configs/<char>.json --out vN --skin` runs everything in order:
1. skin paint + bake;
2. outfit build and clay check;
3. paint + bake chains (memory-aware: about 2.8 GB free means about one job at a time);
4. swap the pieces in, unlit setup;
5. **head:** `add_head.py` = Studio hair + FACE PAINTED INTO THE HEAD TEXTURE;
6. **export:** `export_roblox.py` writes `export_vN/<name>.glb` + `<name>_studio_setup.luau`;
7. ONE `<name>_REVIEW.png` (front / 3/4 / back + head close-up of the GLB itself).

- **Usage rule:** review that ONE sheet per round. Don't read every intermediate render.
- For a fix round, use `--only Cloth_X,... --base <prev>.blend` to rebuild only those pieces.
- The config holds everything: colours, paint groups, `head{face, skin, env{HAIR_OBJ, HAIR_DROP_STUDS, ...}}`, `export`. See `configs/zoro.json`.

**INTO STUDIO (tested 2026-11-30 with Gojo v3, matches the review sheet).** Open Cloud asset scopes aren't granted, so use Studio's **File > Import** (3D Importer) on `export_vN/<name>.glb`, driven by computer use:
- **Window:** bringing Studio forward with open_application opens a SECOND empty Studio. Close it, then click the Studio taskbar button (File Explorer at click tier).
- **What arrives:** a Model "Scene". Rename it. Textures come as MeshPart.TextureID. It faces the Roblox front (-Z) and is not mirrored.
- **Scale:** ×(2 / torso.Size.Y), about 3.2, so the torso is 2 studs and the whole figure about 5.9.
- **Placement:** stand it on the ground with a raycast.
- **Look:** run the setup script: SmoothPlastic, CastShadow off, hair DoubleSided, anchored, flat lighting. Back up Lighting first in a `r6_backup` attribute. Reading `Lighting.Technology` errors from the MCP, so don't.
- **Tiny parts:** the 0.2-stud button's texture rendered GREY in Studio although the PNG was gold. Use a flat `Color` for tiny single-colour parts (the texture id is kept in the `OriginalTextureID` attribute).
- **ALWAYS RIG (user rule).** After the import, run `tools/studio_rig.luau` (set NAME / PLACE_X). It builds:
  - a standard R6 rig (Humanoid, root part, 6 limbs with Motor6Ds) facing -Z, torso on the mesh torso;
  - every MeshPart welded to its limb (side by position), limbs hidden, meshes massless;
  - the look setup.
  Gojo: limb offsets 0.02–0.04 studs, and a test pose moved the sleeves, legs and hair correctly. For a playable avatar, copy it to StarterPlayer as `StarterCharacter` with every part unanchored and PrimaryPart = HumanoidRootPart, but ask first because it replaces everyone's avatar.
  - **Play-tested (Gojo, 2026-11-30):** spawns with all 18 meshes, an R6 rig, the default Animate script added by Roblox, and WalkAnim plays with every piece following its limb.
  - The skirt halves swing with the legs, which is normal for R6.
- **The checker includes CLOSE-UP views** (waist height, slightly up; chest height under the collar) at higher resolution, plus `HEAD_HIDE_BELOW` for collar characters. In Studio the user found skin at the waist front and under the collar that the distant views missed.
- **Fixes:**
  - the jacket's bottom hangs 0.14 lower to overlap the skirt;
  - the collar gets an inner/outer shelf tucked into the jacket, so you can't see up inside it.

**LEAK / CLIP CHECK runs in every build** (user rule: "a checker that always checks for anything that clips").
- `tools/clip_check.py` (Blender renders) + `tools/clip_report.py` (analysis) render 10 angles (8 around + 2 from below) with flag colours:
  - MAGENTA = covered skin that shows;
  - GREEN = allowed skin (hands below `HANDS_Z`, head, `ALLOW` boxes like a V-neck);
  - CYAN = `UNDER` layers that must stay hidden.
- Every blob over `MIN_PX` is boxed in red on `<lab>/check/<out>_views.png`, and the result goes to timings.log.
- `fast_build.py` runs it after the head (config `"check": {HANDS_Z, ALLOW, UNDER, MIN_PX}`; `--no-check` skips it).
- **Never call a character done with LEAKS.** Fix and re-run until it reports `CLIPCHECK CLEAN`.
- First catch (Gojo v1): a skin ring all round the waist where the jacket and its skirt only met edge to edge. 24 leaks went to 2, then CLEAN.
- **Rule:** pieces that meet at a seam must OVERLAP (lift the lower piece's top edge over the upper piece by about 0.15–0.2), never butt.
- **POSED test** (on by default; `POSE_TEST=0` skips it): two walk poses (legs ±40°, arms ±48° on pose-bone Z) × front/back/sides. It caught Gojo v4's open trouser tops that only showed when the legs swung.
- **Gojo v6 (final, 2026-11-30):** no skirt, trousers with lids, cuffs tapered in at the wrist. In Studio Play, frozen mid-stride (legs ±40°, arms ±45°), there was no skin at the waist or leg tops from front or back.
  - The checker still flags a ~46 px sliver of inner arm at the sleeve edge from directly behind in the walk pose. The user was told; it's hairline-small.
- **R6 animation rules (user, 2026-11-30):**
  - every limb piece needs a COVERED TOP like the sleeves (keep the limb's top faces = a lid), because R6 legs and arms rotate on their own;
  - NO skirt pieces split per leg on characters that wear trousers (Gojo's flared jacket hem "looks kinda like a skirt"). End the jacket at the hips and overlap the trousers instead. A real skirt/robe (Zoro, Ichigo hakama) is a separate design choice.

**Faces come from ChatGPT / Gemini** (user rule). When a face is needed, send the user the filled-in prompt from `prompts/face-prompt.md`. They save the PNG to `<lab>/head/face_src.png`.
- `tools/face_to_head.py` paints it straight into the head texture: a new cylindrical `HeadUV` with the front at u 0.5, the skin gradient plus the face, one texture.
- **No face shell or strip over the head any more** (user: "no weird shape over the head").
- The old strip tool is `add_head_strip_legacy.py`.
- Lessons:
  - the R6 head's own UV gave its front only 0.6% of the texture;
  - the head is skinned, so UVs must be computed from the POSED (evaluated) vertex positions. Raw co put the face on the back.
  - `FACE_SPAN` defaults to 90°: a square face image lands at true proportions. 150° stretched faces about 1.5× wide (user: faces looked wide).
- Hair lessons (Gojo, 2026-11-30):
  - catalog hairs often carry an inverted-hull **black outline shell** (all its faces on one dark texel). Our double-sided hair drew it over everything = black hair. `add_head.py` now auto-removes it (`HAIR_KEEP_SHELL=1` keeps it).
  - Hairs with built-in **glasses** need `HAIR_KEEP_DARK=1`, so the restyle doesn't bleach the lenses.
  - `HAIR_DROP_UV` boxes cut bundled face or blindfold parts.
  - The export bake ignores the hair's darker-inside multiply.
  - The head is PAINTED by default (hair-shadow band, warm sides, blush, nose highlight, jaw shade; `HEAD_PAINT=0` = flat).

**Studio look = Blender preview.** Export uses base colour only (no normal map) at roughness 1. Run `<name>_studio_setup.luau` (command bar or the Studio MCP) on the imported model:
- SmoothPlastic, no normal/roughness maps, no self-shadow, DoubleSided hair, anchored;
- `FLAT_LIGHTING=true` sets Lighting so the painted light shows 1:1: no shadows, Brightness 0, ambient white, environment scales 0, bloom / colour correction / atmosphere off.
- It changes the place's lighting, so ask first in someone's real game. A character-only place can keep it. UNTESTED in Studio so far (Studio was not connected): verify with a screenshot next to the Blender sheet on first use.

## Head + hair checklist (from Zoro)
1. **Face:** ChatGPT/Gemini makes it from `prompts/face-prompt.md` (send the user the prompt). User art also works. The catalog face (the decal's IMAGE id) is the last fallback.
2. **Hair:** the real catalog mesh, exported from Studio (File > Export as .obj). Never rebuild it.
   - **SEARCH BY THE CHARACTER'S NAME** (user rule): "gojo hair", "zoro hair", "luffy hair", plus the version ("gojo blindfold hair"). Never generic terms like "white spiky hair". Pick the one that matches the exact version.
   - Scan it for scam scripts first.
   - `add_head.py` seats it with the exported dummy head as calibration. Tune it with `HAIR_DROP_STUDS`, `HAIR_BACK_STUDS` and `HAIR_SCALE`, checking the FRONT, SIDE, 3/4 and BACK close-ups.
   - Paint it in our style: a z-gradient times the strand detail.
   - Make it DOUBLE-SIDED with a darker inside, or the temples show black holes. In Roblox: `DoubleSided = true`.
3. **Studio:** mirror every Blender offset on the Studio dummy, so the game matches.
4. **Fixed vs approved:** the user fixes the fine fit in their own Blender, through Blender MCP, using a working COPY.

## Tri budget (whole character)
- Body: 8,736 (fixed).
- Clothing: aim for 4-8k.
- Head and hair: take an existing Roblox asset, then check its count.
- Target is at most about 20k for the whole character; Luffy came to 15,960 without the head. Every single mesh must stay under 20k.
- To save more, delete the skin faces fully hidden under clothes.
- Small parts are cheap shapes with painted detail, not geometry: buttons are 48 tris each.

## Blocky body / clothing-only requests (e.g. clothing accessories for someone's game)
When asked for clothing on the plain blocky R6 (no muscle body), keep the SAME unique design as the muscle rig: real cloth geometry, painted folds, the light-from-above paint, unlit display. Only the fit changes.
- The plain R6 body is `Object_19` (hidden) in every rig file, with the same armature `Object_4`.
- Fit the clothes to the blocky body (y ±0.16), not the muscle body (y about ±0.20). Clothes fitted to the muscle body hang slightly loose on blocky, which reads fine.
- Fix the spots where blocky skin shows through openings, such as the gap between the shorts legs (dark on muscle, light skin on blocky).
- Test (2026-11-30): the Luffy outfit on blocky worked with no clipping. Flaws: skin showed in the shorts split and tiny flecks appeared at the sleeve tops.

## Head and hair: take from Roblox (for now)
Do NOT model heads, hair or hats yet; the user will train that later.
1. With Roblox Studio open (Roblox Studio MCP: `list_roblox_studios`, then the skills list), search the catalog for the character's hair, hat or head using `search_asset`.
2. Pick an R6-compatible accessory that matches the character's look, and insert it with `insert_asset`.
3. Check its triangle count and that it suits the flat painted style. Show the user the options; they choose.
4. Say which asset IDs were used.
5. **SECURITY: inspect every inserted accessory before using it.** Catalog "hair" models can hide scripts. Zoro hair 121590199848767 (Zephwhis6105) carried a server script plus a 35k LocalScript that built a "paste this code" pop-up, a scam.
   - Count `LuaSourceContainer`, `GuiBase` and `RemoteFunction` descendants.
   - If there are any, keep ONLY the MeshPart: clone it, `ClearAllChildren()`, rename it `Handle`, put it in a new Accessory and weld it to the head.
   - Warn the user and never reuse that asset.
6. A face decal's catalog ID is NOT its image ID. Get the image with `InsertService:LoadAsset(decalId)` and read the Decal's `Texture`, e.g. 9463721520 gives rbxassetid://9463721508.
7. Dummies from `CreateHumanoidModelFromDescription(R6)` face -X in Edit, so rotate them to face the camera before judging hair or faces.

**Into Blender (user rule: never rebuild the hair yourself, same as the anime-clothing skill):**
1. Studio: put the clean hair and face on a test dummy, select the Handle, then **File > Export as .obj** to `<lab>/head/studio_export/`. Create the folder first, or the save silently does nothing.
   - The export holds the whole place. Right-click Export in the Explorer showed no menu.
   - Don't `open_application` Studio: it opened a second Studio start page. Close that window.
2. `HAIR_OBJ=<export.obj> blender -b <char.blend> --python tools/add_head.py -- <face.png> <out.blend>`.
   - The hair is seated by calibrating the exported dummy HEAD onto Object_18 (scale about 0.313 = rig 0.31, rotated 180° about Z).
   - The grey hair texture is multiplied by the part Color, as Roblox does.
   - The face PNG is painted INTO the head texture (`face_to_head.py`, cylindrical HeadUV). The character faces WORLD −Y.
3. `eevee_shot.py` also renders `Head_*` / `Hair_*` objects.

Chosen heads so far: **Zoro (time-skip)**: face decal 9463721520 (image 9463721508) + clean hair mesh 6764054307 (green 86,168,96). In Studio: `Workspace.ZoroHeadOptions.Zoro_Head_FINAL...`.
**The body is already built and saved. Never re-trace or re-sculpt it unless the user asks for a new body shape.**
Start every new character from `rig/`.

## Saved rig (`rig/`, textures packed inside each file)

| File | What it is | Use it for |
|---|---|---|
| `base_body_high.blend` | Dense traced sculpt, painted (SkinPaint colour + PaintField attribute) | repainting skin colour, scars, fitting clothes, baking |
| `base_body_low_quads.blend` | All-quad low poly, 8,736 tris, muscle-guided loops, no textures | bake target for a new paint |
| `base_body_low_textured.blend` | Low poly + crisp 1024 colour/normal per part, unlit | drop-in body when the default tan skin is fine |
| `examples/luffy_v3.blend` | Full Luffy (body + scar + vest, sleeves, shorts, sash, fur cuffs, buttons), unlit, 15,960 tris | reference / starting point for outfits |

Rig facts: armature `Object_4` (scaled 0.31 and rotated). Parts `Body_Torso/ArmR/ArmL/LegR/LegL`, weighted 1.0 to their R6 bones.
Rig space is Z up, front -Y. Torso x -1..1, z 0..2; right arm x -2..-1; left arm x 1..2; right leg x -1..0; left leg x 0..1, z -2..0.
Before a shrinkwrap or bake, unparent with an identity matrix and remove the modifiers. The 0.31 rig scale squashed the first low poly.

Low-poly budget: torso 3,104 + 4 limbs x 1,408 = 8,736 tris.

## New character, fast path (no re-sculpt)

1. Copy the rig files into a new lab folder. Never edit the skill copies.
2. **Skin colour**: run `tools/paint_skin.py` on `base_body_high.blend` with `SKIN_BASE/SHADOW/DEEP/BAND/HI` env colours. For a scar, add `SKIN_SCAR=x` (torso only). Then run `tools/bake_paint.py <painted_high> <base_body_low_quads> <out.blend> <tex_dir>` with ABSOLUTE paths.
3. **Clothing**:
   - `tools/make_vest.py` builds an open vest.
   - `tools/make_outfit.py` builds sleeves, shorts, sash, fur cuffs and buttons.
   - Paint each piece with `paint_skin.py` and `SKIN_FOLDS=sleeve|vest|shorts`, then bake it with `bake_paint.py`.
   - Adapt the shapes and colours per character; the scripts are the Luffy outfit.
4. **Display unlit** (always): connect the colour texture to an Emission shader, then to the output, and set the view transform to Standard. Leave the Principled shader and normal map in the tree, unplugged, for export.
5. Review renders must be unlit too (EEVEE + emission, or Workbench FLAT + TEXTURE). Never use studio-lit renders, because the user wants the paint, not realistic light.

## Paint style (user-approved, do not drift)

- **Soft painted gradient, "light from above"**:
  - shadow terminator TERM 0.05, soft edge SKIN_SOFT 0.18;
  - shadows shift warmer and redder;
  - a light band at the transition;
  - soft highlights on the crests;
  - creases a deep warm tone, never black.
- Hard cel shading with ink lines was REJECTED.
- **Cloth folds**:
  - long tapered strokes, each with a soft shadow on its lower side (DARK through the crease channel, `SKIN_FOLD_GRAD`), a thin core line and a highlight lip;
  - for cloth, turn crease and occlusion off (`SKIN_CREASE_W=0 SKIN_OCCL_W=0 SKIN_NSMOOTH=400`), or it blotches like camouflage.
- Small parts (buttons) get a painted texture too, never a flat colour.
- The Luffy X scar (v5 accepted): jagged bow-tie, WM 0.115, WC 0.065, centre z 1.45, big enough to tuck under the vest, but not thick.

## Cloth texturing: garment logic + baked shadows (user 2026-12-01, the LAST big fix before selling)
**Use logic: does this garment show the muscles?** A character can be ripped and still hide it under a jacket.
| Fit | Garments | Muscles show? | Paint group `"fit"` |
|---|---|---|---|
| tight | T-shirt, tank top, compression, bodysuit | YES: pecs, abs and shoulders read through | `"fit": "tight"` |
| fitted | dress shirt, fitted kimono top, slim trousers | big forms only | `"fit": "fitted"` |
| loose | jackets, coats, robes, hoodies, hakama | NO: fabric folds only. Keep `SKIN_NSMOOTH` 400, or the pecs and navel print through | `"fit": "loose"` |
Set `"fit"` per paint group (`fast_build.py` FIT presets; per-character overrides in `"fit_env"`). Groups without it build as before.

**LOCKED RULES (each one cost a round of back-and-forth; do not re-litigate):**
1. **Shadows come from BAKES, never hand-placed bands.** `SKIN_AO=1`: `bake_paint.py` loads a copy of every low piece as an occluder and bakes real AO from the whole outfit. That gives the collar over the jacket, the sleeves beside the torso, and the hem over the trousers. Painted bands landed in the wrong places and read as stripes. Jacket mode: `SKIN_JACKET_SHADE=0`.
2. **NO lighter colour on cloth** ("remove that lighter color, it's getting ugly"). The highlight stays off: no `SKIN_HI_ON`, `SKIN_BAND` = base colour.
3. **Shape in the GEOMETRY, not the paint** ("a jacket isn't a cube"). Give it a chest volume as ONE bump (two bumps read as a bra), a flared hem and a raised front edge, all moved outward only. See `make_gojo.py` `jshape`.
4. **Fine, accurate folds, not big brushes.** Jacket fold mode uses `SKIN_FOLD_WSCALE` about 0.45 and `SKIN_FOLD_NSCALE` about 2.2.
5. Hard cel (`SKIN_CEL`) is NOT the look.
6. **The export must look like our paint in ANY lit viewer** ("in Material Preview it looks weird, not like our solid/render; that's what Studio will show"). `export_roblox.py` sets every normal to point UP (`EXPORT_EVEN_LIGHT=1`), so lit viewers stop shading the muscle geometry on top of the painted shadows. Check the **LIT** tile on the review sheet every time. Materials are exported **UNLIT** (`KHR_materials_unlit`, Background-shader pattern, `EXPORT_UNLIT=1`): the baseColorTexture stays for Roblox, and Blender Material Preview shows the paint exactly. The Emission pattern exported a BLACK base colour (Roblox would show black), so never use it.
7. **Belts, sashes and bands sit only VERY slightly bigger than what they cover** (+0.022 over what is under it AT EACH HEIGHT (top/middle/bottom, so equally thin all round), with corners dilated) and have a **shelf tucked inside** at the top and bottom, so they're never a thick hollow tube. Probe the OUTER surface for pokes (see `make_arrancar.py`).
8. **Always check the TOP view** (open tops, hollow rings) and the walk poses. The review sheet now has FRONT / Q34 / BACK / LIT / TOP / HEAD. "We do not want to drop a buns skill."
10. **Holes = Boolean, and Booleans need a CLOSED solid.** Body: Boolean straight away (`prep_hole.py`). Cloth (single sheet): Solidify FIRST, then Boolean, then remove the hidden inner shell. Check bounding boxes afterwards. See `vault/01 Pipeline/Holes and Booleans.md`.
12. **Always set `HAIR_STYLE_COLS` in the head env.** The default is Zoro's green and recolours any light hair parts (Ulquiorra's helmet went green).
13. **Size and place everything from measurements, not guesses.** Faces: `FACE_FIT=1` (default) measures the drawing and fits it (default `FACE_W_DEG` 88, `FACE_TOP` 0.64; the user found 72 / 0.56 too small and low). Render 3 sizes WITH the hair on and pick: big and high, both eyes clear of the bangs (Ulquiorra 92 / 0.66). No blush unless asked (`HEAD_BLUSH=1`).
14. **Belts: convex hull of the dense SURFACE samples per height slice** (`make_arrancar.py`). Vertex or sector probes said "nothing pokes" when it did. Only trust the ray test in `closeups.py` (BELTRAY pokes 0).
15. **Before saying "done", look at close-ups:** `blender -b --factory-startup --python tools/closeups.py -- <glb> <out_prefix>` (face, hole, belt on all sides, tattoo with the top hidden). The small review sheet hid all of these faults.
16. Holes are coloured by their own UV faces (`HOLE_BLACK`), and decals are stamped per texel (`DECAL`), never from a vertex field.
17. **Quads are the LAST step, only when the user says so.** `quad_fix.py` (all body + cloth pieces to quads in place, UVs kept; `TRIM=1` removes body faces hidden under the same limb's clothes) and `quad_hole.py` (all-quad round hole, then re-bake the torso). Hair + head are ready-made meshes: leave them. Compare before/after renders at rest AND mid-walk. A GLB is always triangles: show the quads from the .blend.
11. **Logos, numbers and tattoos are DRAWN as a PNG and stamped** (`DECAL=file|cx,cz,height`), not built from procedural strokes.
9. Export object names use the GLB name (`Arrancar_...`); never a hardcoded character name.
- BUG note: the original highlight line in `bake_paint.py` sits inside a comment, so highlights were never painted on approved builds.

**Process (stops the back-and-forth):** every round is ONE sheet, made with `tools/variant_sheet.py`: the user's reference next to 4 labelled variants. The user picks a letter, and the pick gets locked into the FIT preset.
- Paint once and bake the variants: `Downloads/r6-muscle-lab/gojo/celtune/variants.sh` + `variants.txt`, about 30 s per variant.
- Bakes run one at a time (3 in parallel ran out of RAM).
- A shape change = `fast_build --only <piece> --base char_vN.blend --no-head --no-check --no-export`, about 2.5 min.

## Girls (female muscle rig, passed the user's test 2026-12-02)
For any female character start from `rig/female_body_high.blend` + `female_body_low_quads.blend` (same joints and muscles, hourglass torso). Read `vault/01 Pipeline/Female Rig.md`. Tight suits: `make_suit_shell.py` (real raised cloth) + `region_paint.py` (colours). Clip test: `r6_swing_test.py`. Stand-off parts: `make_mirko_parts.py` (copy per character).

## Wings, horns, fur, tails, claws (trained on Ulquiorra Segunda Etapa, 2026-12-02; user: "insane work, probably your best work so far")
Use this for any transformed / monster / demon / angel character. Guides in `vault/01 Pipeline/`: Wings and Horns, Fur, Tail and Claws, Painting Extra Parts. Read them first.
1. **Ask for a STRAIGHT-ON front + back sheet.** Trace its pixels (`W()` / `T_()` mapping). Never model these from memory.
2. **One part at a time, clay first, beside the sheet, user approves, then paint.** Order: wings + horns -> fur -> tail + claws -> paint -> face -> hair.
3. Tools (all quads; each file starts from the previous .blend): `make_wings_horns.py` -> `make_fur.py` -> `make_tail_claws.py` -> `paint_parts.py`. Two-tone bodies: `split_tone_body.py`. Full paint run: `example_segunda_paint.sh`. Wide review renders: `shots_wide.py`. They hold Segunda's points: copy them and replace the point lists per character.
4. **What worked:** bones flow into claws as one ridged taper (no ball joints, no round pipes); membranes are quad fans with thickness; fur masses are long locks sharing one flow line with staggered ends; ruffs reach above and past the R6 arms; wing shade = bold straight wedges; white-to-black = painted jagged edge, not white fur.
5. **Run `swing_collision_test.py`** (limbs at 0/20/40 degrees) before painting. Looking at one pose misses clashes.
6. Adapt to R6: widen past |x| = 2, taller above the shoulder, tips above the feet. Tails go BEHIND the back (user).
7. Arm/wing clashes: `clear_arm_swing.py`, repaint wings, re-test. Rig + idle: `rig_wings_tail.py`, `render_idle.py`, `make_studio_idle.py` + `idle_client.luau` (vault: Rigging Wings and Tails). Not solved: arms pass through the shoulder fur; the Studio import is untested; about 33k tris.

## Lessons (each one cost a round of user feedback)

- Use absolute paths for every Blender CLI input and output; relative paths got lost.
- Appended objects get `.001` names, so map by order (zip), not by name.
- Clothing:
  - Fit clothing along each skin normal with a gap. Tangential drift lets skin poke through.
  - Lift the low cloth 0.015 above the skin.
  - Don't exclude downward-facing faces from cloth, or it gets holes.
  - Shorts must SPLIT into two legs below the crotch (about z < -0.45) and stay joined above, or they read as a skirt.
  - Store a RestCo attribute so repaints don't stack displacement.
- Textures:
  - Use one 1024 texture per part. A shared atlas looked blurry up close.
  - Roblox: 1024 max texture, 20k tris per mesh, DoubleSided for open cloth.
- Buttons: a quad ball with `cuts=1` (48 tris each). `cuts=3` was 4x heavier for nothing.

## Roblox look

Roblox has no true unlit material. The closest setup:
- SurfaceAppearance with ColorMap only (no NormalMap, which brings back the realistic light);
- no shine (roughness 1, metalness 0);
- place Lighting with even ambient and EnvironmentDiffuse/SpecularScale 0.

Test it in Studio before calling it done.

## Building a NEW body shape (only when asked)

Use `prompts/*-reference.md`: send a ChatGPT 4-panel height-map prompt per part, then run `tools/prep_heightmap.py` (`PREP_NAMES`).
Then `trace_torso.py` / `trace_arm.py` (`TRACE_PART=arm|leg`), then `lowpoly_bake.py` (`LOW_ADAPT=1`), then the paint and bake steps.
It is expensive in usage, so confirm with the user first.

## Tools

The `tools/` scripts each have a usage line at the top:
- tracing: `trace_torso.py`, `trace_arm.py`, `prep_heightmap.py`;
- paint and bake: `paint_skin.py`, `bake_paint.py`, `lowpoly_bake.py`;
- clothing: `make_vest.py`, `make_outfit.py` (Luffy), `make_ichigo.py` (robe with a V neck, under-collar ribbon, kimono sleeves, hakama, belt, ray-cast strap ribbon);
  - edges: `make_ichigo.py` slices hems and the V exactly with `bisect_plane` before deleting faces. Low quads otherwise cut diagonals and hems as staircases.
  - fold modes: `SKIN_FOLDS=kimono` (hanging sleeves) and `SKIN_FOLDS=hakama` (pleats). Keep the inner-leg shadow soft (0.18): 0.45 made blotches.
  - black cloth colours: 46,46,58 / 26,26,36 / 16,16,24 / 60,60,76 / HI 112,116,140.
  - Ichigo files and the full run script: lab `ichigo/`. Total 16,795 tris without the head.
- review: `render_clay.py`, `check_sheet.py`.

`paint_cel.py`, `sculpt_body.py` and `sculpt_v2.py` are rejected or superseded experiments; keep them only for reference.
Blender: `"C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup --python X -- args`.
