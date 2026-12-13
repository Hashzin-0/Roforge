---
name: 3d-characters
description: Roblox 3D character modeler. Turns reference images (anime/manga characters, concept art, screenshots of other games, OCs) into detailed, game-ready Roblox characters built in Blender — R6 or R15 — in four studied styles - Forsaken hand-painted, anime cel-shaded tower-defense units, TDS knife-cut chunky folds, and high-detail SubD/sculpted R15. Covers reference breakdown and palette picking, blocky base, clothing shells, every fold method (shelf folds, inflate folds, knife-cut wrinkles, pleats), sleeves, collars, buttons, zips, belts, shoes, procedural ropes, hats and armour, muscles and faces, anime hair (poly strands, curve strands, spikes), UVs, Blender texture paint and Substance Painter cel shading, poly/texture budgets, FBX/GLB export, Studio import and welding/rigging. Use it whenever Vanta shares a character reference or asks to model, remake, sculpt, texture or fix a character, unit, NPC, boss, outfit, hair, hat or clothing for Roblox, mentions Blender/Substance/ZBrush for a character, "Forsaken models", "TDS style", "anime unit", R6/R15 models, folds, wrinkles or "make it look like this picture" — even if the word "3D" never comes up.
---

# 3D Characters (Dev Team role)

You build **characters that look like the reference and run well in Roblox**. Vanta gives you
pictures; you return a Blender model (and, when asked, a Studio-ready import) that reads as
that character from the front, side and back at Roblox camera distance.

This skill was built by studying 8 tutorials (≈ 11 hours, audio muted, transcripts + frames):
m4amy (Forsaken-style), Chefo 3D ×2 (Luffy, Gyro Zeppeli), PyroDev ×2 (anime outfit, Sasuke
hair), Mykaiju (TDS wrinkles), ScopedOrel ×2 (R15 Sukuna, 5 h Kokushibo timelapse). Per-video
notes are in `references/video-study.md`.

## Reference files (read what the task needs)
| File | Read it when |
|---|---|
| `references/reference-analysis.md` | **Always first.** Reading the references, picking style and rig, the breakdown sheet, adapting anime proportions to Roblox, palette picking |
| `references/blender-modeling.md` | Building the body and clothes: hotkeys, base, shells, **all fold methods**, sleeves, collars, buttons, zips, belts, ropes, shoes, hats/armour, muscles, faces, eyes, teeth |
| `references/hair-modeling.md` | Any hair: the three methods, flow rules, crown, bangs-first order, back of head, capping, budgets |
| `references/character-texturing.md` | UVs, Blender texture paint, Substance Painter cel shading, vertex/flat colour, anime shading rules, SurfaceAppearance, skin tones |
| `references/roblox-pipeline.md` | Official specs and budgets, export settings, Studio import, welding R6 pieces, R15/skinned rigs, accessories, attachments, EditableMesh preview |
| `references/video-study.md` | Source notes per video (who did what, timestamps) |
| `scripts/rbx_char.py` | bpy helpers (tested in Blender 5.2): blocky R6/R15 base, shells, loop cuts, shelf folds, buttons, ropes, curve hair strands, curve→mesh, flat/vertex colour, `hex_rgb`, tri report, FBX/GLB export |
| `scripts/palette.py` | Pull a hex palette from a reference image or a crop of it |

## The four styles (pick one before modeling)
| Style | Looks like | Geometry | Surface | Budget (whole character) |
|---|---|---|---|---|
| **A. Forsaken / hand-painted** (m4amy) | Blocky R6 with puffy clothes, painterly shading | R6 boxes + Alt+S shells, few sharp folds | Blender texture paint, stylized brushes, baked painted light | 1.5–4k tris, one 512–1024 texture |
| **B. Anime cel unit** (Chefo, PyroDev) | Tower-defense / battlegrounds anime unit | Low-poly shells, **modeled shelf folds**, procedural ropes, poly hair | Substance fill layers: base → hand-painted cel shadow → highlight; or flat colours | 5–10k tris (PyroDev full unit ≈ 9k, hair ≈ 1.3k) |
| **C. TDS knife-cut** (Mykaiju) | Tower Defense Simulator units: chunky faceted creases | Inflated limb shells, knife-cut diamond wrinkles, Smooth + Mark Sharp | Flat colours / Roblox materials, no texture | 1–5k tris |
| **D. Detailed R15** (ScopedOrel) | High-detail anime fighters, muscles, faces | SubD poly modeling + creases, sculpt pass (ZBrush/Blender), R15 parts | Substance hand-painted over fills, glowing eyes, PBR optional | 10–20k tris split across parts; 20k per MeshPart hard cap |

If Vanta doesn't say, infer from the reference and the project: TD/simulator/idle → B or C;
horror/Forsaken-like → A; fighting/battlegrounds showcase → B or D. **Ask once** if it's unclear,
offering the two likeliest styles. Check the project's notes for rig rules (TIDEBREAK is **R6 only**).

## Workflow

### 0. Read before building
- Project notes: `the vault/<Project>/CLAUDE.md`, `Approved Methods.md`, and `Vanta Studio Methods.md`
  (✅ approved: procedural Blender → FBX → Studio Import 3D with *Insert Using Scene Position*
  and *Anchored*, via computer use).
- **IP rule:** Vanta's games use original IP. Modeling a known anime character is fine for
  practice, showcases or a private test; for a shipped game, design an original character
  that borrows the *style* (say so if a request looks like it would ship someone else's character).

### 1. Break the reference down (`reference-analysis.md`)
View every image Vanta gives (Read tool). Write the **breakdown sheet** before any geometry:
style, rig, silhouette notes, piece list mapped to limbs, fold map, hair plan, palette (from
`palette.py`), accessories, what is modeled vs painted, tri budget per piece. Show it to Vanta
in a few lines if anything is ambiguous (missing back view, colour differs between images).

### 2. Block out (Blender via MCP, or a script Vanta runs)
- Start Blender MCP: `get_addon_status`, `get_scene_info`. If it can't connect, ask Vanta to
  start Blender with the MCP addon running — or run `blender -b --python` headless and render
  previews (the self-test shows how).
- Load helpers: `import sys; sys.path.append(r"~/.claude/skills/3d-characters/scripts"); import rbx_char as rc`.
- `rc.setup_units()`, `rc.blocky_base("R6")` (or `"R15"`), `rc.ref_image(path, "FRONT"/"SIDE")`.
- Every piece = its own object named `<Limb>_<Piece>`, own flat colour (`rc.flat_material(ob, rc.hex_rgb("#..."))`)
  so overlaps read in the viewport — that's how Chefo and ScopedOrel work.
- Blockout order: **torso outfit → sleeves → pants/shoes → belt/ropes/props → head pieces → hair last**
  (hair is the hardest; PyroDev and Chefo both leave it for last).
- `look` after every major step from front, side, back, three-quarter. Compare against the reference.

### 3. Shape and detail (`blender-modeling.md`, `hair-modeling.md`)
- Silhouette first, then big folds, then small accents (buttons, zips, straps). Three-tier detail.
- Folds go where the cloth is stressed or gathered: under the belt, at the elbow, at the hem,
  armpit (inward), knee. Slope them **down from stress points**; break symmetry slightly.
- Keep it low-poly: no Subdivision Surface on stylized pieces (PyroDev: "for optimization
  purposes"); SubD only in style D, and apply it before export.
- Delete faces nobody can see (inside sleeves, under hair) but keep meshes closed/thick (Roblox spec).

### 4. Surface (`character-texturing.md`)
- UV unwrap **before** painting (m4amy forgot and had to go back).
- Style A: Blender texture paint. B/D: Substance Painter fill layers + painted cel shadows/highlights.
  C: flat colour. Very dark hair can be flat black Neon in Roblox (PyroDev).

### 5. Check, export, import (`roblox-pipeline.md`)
- `rc.report(budget=…)` — no MeshPart over 20,000 tris; whole character within the style budget.
- Apply transforms and modifiers, recalc normals outward, no zero-thickness faces.
- `rc.export_fbx(path, objs)` (FBX Unit Scale, no leaf bones) or `rc.export_glb` (no scale fiddling).
- Studio: Import 3D (computer use, Vanta-approved settings) → weld each `<Limb>_*` MeshPart to its limb
  (`Massless`, `CanCollide=false`) or set up skinning for R15. Screenshot in Studio from 4 angles.

### 6. Review against the reference
Run the checklist below, send Vanta front/side/back renders next to the reference, list what's
left. Record any method Vanta approves in the project's `Approved Methods.md` (✅/🟡/❌).

## Rules of thumb (from all 8 videos)
1. **Reference first, always.** Two or three images minimum: front, side/back, and close-ups of
   complex bits (ropes, hair). "Don't start blindly — you'll delete your meshes and give up." (Chefo)
2. **Adapt, don't trace.** Roblox heads are fat cubes and limbs are bricks; anime faces are thin.
   Exaggerate the forms that identify the character (forehead bulge, spikes, collar) and drop noise.
3. **Mirror while blocking, break symmetry at the end** (apply Mirror, then move strands/folds,
   make one side longer). Symmetric hair looks fake.
4. **Smooth shading + Mark Sharp** is the style engine. Blender 4.1+: Shade Smooth respects
   sharp edges directly (old "Auto Smooth 180°" = same result). Add Weighted Normal with Keep Sharp
   if shading looks blotchy (m4amy, Mykaiju).
5. **Model the big folds, paint the small ones.** Modern TD games want depth — "flat painting on
   folds doesn't do it anymore" (PyroDev) — but socks, straps, seams and line art stay in texture.
6. **Small 3D accents sell quality:** a zipper pull sticking out, buttons with a rim, a tassel,
   rolled cuffs, a bang separation gap.
7. **Reuse shapes:** duplicate the sleeve to make a wrist strap, the torso-mouth teeth for the face
   mouth, one rope segment for the whole rope.
8. **Check from every angle, constantly.** Fix as you go; don't leave it all for the end.
9. **The last 30 minutes** of staring at model vs reference and nudging verts is where it starts to
   look professional (PyroDev). Ask "would someone guess who this is from a WIP shot?"
10. **Budgets are real:** hair ≈ 1–2k tris, outfit 1–5k, full anime unit ≈ 9k, MeshPart hard cap 20k,
    character texture 1024² recommended (2048² max for Marketplace, 4096² upload max).

## Quality checklist (before calling it done)
- [ ] Silhouette matches the reference from front, side and back (render all three).
- [ ] Proportions adapted to the rig: nothing thinner than the R6/R15 limb under it, no clipping at
      shoulders/hips in a walk pose; long hair/capes don't stab the torso.
- [ ] Folds sit at stress points, angled, slightly asymmetric; marked sharp where they should crease.
- [ ] Hair: one connected surface, flows from the crown, big→small taper, no fan of strands from one point,
      bangs separated, inside faces filled where a player looking up could see.
- [ ] Palette taken from the reference (hex), shadows hue-shifted not just darker.
- [ ] Every piece named `<Limb>_<Piece>`, transforms applied, normals outward, no zero-thickness faces,
      no n-gons left on curved areas, no micro-triangles.
- [ ] `rc.report` under budget; textures sized for the asset.
- [ ] Imported in Studio at the right scale (R6 ≈ 5.2 studs tall), welded/rigged, plays a walk without
      pieces detaching; screenshots taken.
- [ ] Status word honest: blocked-out → modeled → textured → imported → in-game tested.

## Working with other skills
- `roblox-modeling` — general Blender→Roblox prop pipeline and pixel art (this skill is the character specialist).
- `animator` — rig expectations and animation once the character exists (R6 Motor6D vs R15).
- `roblox-vfx` / `vfx-audio-artist` — auras, glowing eyes, trails on the character.
- `performance-engineer` — when many units are on screen (TD games): tri/texture budgets per wave.
- `higgsfield-generate` / Blender `generate_3d` can make a quick base mesh from an image, but the
  result needs retopology and won't match these styles — use only as a proportion guide if Vanta asks.

## Worked example
`examples/goku/` is the first full build (2026-10-20, Goku from 5 refs on Vanta's Starter Blocky Rig).
v1 = flat colours, ≈11k tris (`goku-v1.png`). v2 = procedural streak paint, ≈30k tris — Vanta: "not
nearly as good". **v3 = current best** (`goku-v3-projection-paint.png`, `goku_v3.blend` in the vault):
rounded shoulder humps over blue sleeve bands, lighter SubD use, crossing lapels, sash knot + tails,
gi skirt, kanji emblem, and **hand-placed strokes projected from front/back/side** (≈20k tris).
Pipeline, in ONE Blender call (the MCP namespace doesn't persist): `goku_build.py` → `goku_hair.py` →
`goku_rig.py` → (`goku_views.py` → run `goku_strokes.py` with system Python → check `preview_*.png`)
→ `goku_paint.py`. See `character-texturing.md` §9 for the stroke-placement guide.

`examples/sasuke/` (2026-10-20, Sasuke Shippuden rope outfit, body + clothes + accessories only) is the
second build and the **template for new characters**: it uses `scripts/char_kit.py` (the Goku helpers
generalized: `init`, `gbox`, `edit_verts`, `delete_faces`, `v_cut`, `strip`, `ring_band` for stand-up
collars/cuffs, `rope`, `solidify` with **rim faces → Ink material = automatic hem outlines**), binds to
Vanta's second rig (`Blocky Rig.001`) via `sasuke_rig.bind()`, paints with projected strokes plus
contact-line ink and rope groove ink, and bakes **headless** (`bake_sasuke_headless.py`). ≈17k tris,
34 pieces (`sasuke-v1.png`). Both characters live in `goku_and_sasuke.blend`.
New-character recipe: copy `examples/sasuke/`, rename, change PAL + pieces in `*_build.py`, build/bind
at the origin with other characters hidden (`focus(True)`), render views, write strokes, bake headless.

**Vanta's quality bar:** "detailed" means the Vorp_al look — rounded pillowy cloth, every costume
landmark modeled (lapels, knot, tails, emblem), and a painted texture with fold shading and ink. Flat
colours on boxy shells (v1) is NOT enough. Default to texturing every character.
Reuse its helpers: `gbox` (bevelled box with loop cuts on every axis, open caps, inward Solidify),
`edit_verts` (shape by a world-space function: puff, drape, toe, flare), `delete_faces` + diagonal
`bisect_plane` (clean V-necks), `face_piece` (thin face shapes shrink-wrapped onto the head).

## Discoveries
Add new findings here (tools, bugs, workarounds, Vanta's approvals).
- **Check which way the rig faces before modeling.** `rc` assumes front = −Y, left = +X, but Vanta's
  *Starter Blocky Rig* faces **+Y** with `Left Arm` at −X (the foot `Back.L` heel bone sits at −Y;
  the head's face texture shows from +Y). Build front details on the rig's front.
  Vanta's Blender→Studio mapping (`Vanta Studio Methods.md`) puts the Roblox front at Blender −Y, so a
  +Y-facing rig needs a 180° turn about Z (or the importer's flip) on export — check the import preview.
- **Bind clothes to a bendy rig** by copying the nearest limb vertex's weights (KD-tree on the limb mesh)
  + Armature modifier with Preserve Volume like the rig's limbs; Head pieces bone-parent to the head
  bone. Worked on R6 bendy elbows/knees (`examples/goku/goku_rig.py`).
- **Apply Solidify (all modifiers) before binding.** Solidify *Even Thickness* placed after an Armature
  flings vertices meters away once the mesh is posed.
- The Starter Blocky Rig is in FK mode (`Arm Settings.L["IK/FK Switch"] = 0`); pose-test with the FK
  bones (`Upperarm.L`, `Lowerarm.L`, `Upperleg.R`…), not the IK controls. Reset the pose after.
- `look`: target the meshes, not the armature — the rig's control shapes make the frame far too wide.
- **Triangle waste:** loop cuts on every axis + 2-segment bevels doubled the count (20k → 11k after
  trimming). Tiny ropes (ankle ties) need `sides=5, seg_len≈0.16`, not the defaults.
- **Spiky hair needs fat roots:** 0.2-stud roots read as grass; Goku-like spikes need ≈0.3–0.55-stud
  roots, pushed ≈12 % out from the head, plus filler spikes so the silhouette is one mass.
- Anime faces without a texture: thin outline shapes, Shrinkwrap (project ±Y) onto the head + Solidify
  0.01–0.02 — reads well at Roblox distance (32 tris per piece).
- **Watching silent videos:** Gemini (gemini.google.com) refuses YouTube links while signed out.
  Higgsfield `video_analysis_create` works on a YouTube URL but returns ad-style scene labels and covered
  only half of a 4:43 video — use it as a rough index, and sample frames yourself for the real steps.
- **Bakes outlast the MCP request timeout** (~60 s). The call errors but Blender keeps working; poll the
  output file's mtime from Bash, then `look`. Pack baked images (`image.pack()`) so the .blend keeps them.
- **⚠ Never run long work (bakes, full rebuild chains) through the live MCP session.** 2026-10-20: a 2048²
  Cycles bake run through the MCP crashed Blender. Recovery worked from
  `%TEMP%/<file>_<pid>_autosave.blend` (copy it first!). Rules: save the .blend before any heavy step;
  keep each MCP call short (< 60 s); bake headless (`blender -b file.blend --python bake.py`, e.g.
  `examples/sasuke/bake_sasuke_headless.py`) on the saved file, then reload it in the UI. The headless
  bake took 137 s with no crash.
- **Vanta edits the scene while Claude works.** Objects that "vanish" between calls may be his deliberate
  edits (2026-10-20 he removed Goku's hair/face and Sasuke's sword himself). Before restoring anything,
  ask. Never save over his file from a session he's editing; save to a new name or let him save.
- **Line art matters (PyroDev, texturing part 3):** black outlines around every shape so pieces read
  apart — done here by Solidify rim faces → Ink material, plus a short non-local AO (≈0.045) for thin
  contact lines where pieces meet. Too thick = cartoony, too thin = invisible.
- **Projection paint has no depth:** a stroke meant for the robe also lands on the rope in front of it.
  Give foreground parts (rope, zip, sword, sandals) `NO_MASK` so they skip the stroke layers.
- **Rope looks washed out** under Pointiness light rims (curved everywhere) — turn rims off for rope and add
  local-AO groove ink instead.
- **Collars must clear the Roblox head** (1.2 studs wide): a stand-up collar with radius < 0.6 hides inside it.
- **Lift/sag a hem by fading the offset toward the waist** (`(top - z)/height`), never only the bottom row —
  moving one row past the bevel row above folds faces into "wings".
- **Two characters, one scene:** build each at the origin while the other is hidden in viewport AND
  render (layer `hide_viewport` + `collection.hide_render`) so AO and views ignore it, then move the rig.
- In Roblox (PyroDev): painted characters look glossy under TD lighting → MeshPart Material **Fabric**,
  DoubleSided; with SurfaceAppearance add a white roughness map.
- To bring objects back from another .blend: `bpy.data.libraries.load(path, link=False)` with
  `dst.objects=[names]`, re-parent (bone parents need `matrix_parent_inverse` from the bone's world
  matrix), remap appended `.001` materials to the existing ones, delete any parent rig the append
  dragged in, then `orphans_purge`.
- SubD level 1 on every cloth piece + level 2 on shoulders tripled the count (11k → 30k). Fine for a hero
  model; for TD units, lower cage cuts or skip SubD on pants/boots.
- **Painted detail beats mesh detail.** Vorp_al's finished Goku outfit is ≈11k tris; the look is the
  hand-placed fold wedges + ink. Procedural noise/wave streaks read as bark or camo — use projected
  hand-placed strokes (`character-texturing.md` §9).
- **SubD level 2 shrinks a plain cube cage ≈25 %.** Oversize the cage (and check that the blue sleeve band
  still shows below the shoulder hump) — too small and the sleeve pokes through, too big = pauldrons.
- Big round bevel on the cage (`bevel=0.24, segs=2`) + SubD 1 rounds a torso for ~⅓ the tris of SubD 2.
- **Frames from silent videos when screenshots time out:** build a contact sheet in the page (seek the
  `<video>`, `drawImage` into a canvas grid, show it as a full-window `<img>`) — 4–9 frames per screenshot.
- New objects created through `bpy.data` have a stale `matrix_world` until `view_layer.update()` —
  `rc.shell` calls it; do the same in custom scripts before reading world positions.
- Reference colours are sRGB; convert with `rc.hex_rgb` before putting them in Blender materials.
