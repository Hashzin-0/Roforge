---
name: dimensions-blender-model-pipeline
description: "The APPROVED Blender pipeline for Dimensions boss/mob models (SCP-682, 2026-10-19) - reference first, scripted bmesh build, self-critique renders, LOD 1 at 10-20k tris with baked colour+normal maps, FBX export; scripts to copy, budgets, every gotcha hit"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-19T19:21:45.836Z
---

The user LOVED the result ("i like this"). Reuse this exact process for the next model, and copy the scripts instead of rewriting them.

**Files:** `Downloads\Dimensions_handoff\blender\`
- `scp682_head.py`, `scp682_body.py`: the build. Body execs head in its own globals.
- `scp682_bake.py`: STAGE build | bake | preview | export.
- `render_view.py`: VIEWS dict, set NAMES/RES before exec.
- Saved scene `scp682.blend`; output in `out682\` (SCP682.fbx, *_color.png, *_normal.png, parts.json, scp682_joints.json).
- Thin backups `*.hi.bak`.

**Talking to Blender:** the scratchpad helper `bl.js` over TCP 9876 (see [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/reference_blender_mcp|reference-blender-mcp]]), with `execute_code @file.py`.
- Set `}, 280000)` as the client timeout.
- Run long jobs in batches of about 7 parts; each bake takes about 10 s.
- Prefix a run by writing `STAGE = "..."` / `ONLY = [...]` / `LOD = 1` to a temp file, then `cat` the script after it.

## Process (the order the user approved)
1. **Get the user's reference images first** ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_modeling_rules|feedback-modeling-rules]]). Save them to `WaveSurvival\scp_refs\<id>\` with a `notes.md` breakdown: silhouette, proportions, materials, details, build plan.
2. **Keep the existing rig's joint names** (682 = MobPoses "Hound": Root, Neck, Jaw, <Side><Front|Back>Hip/Knee/BackHock/Ankle, Tail1-3).
   - Object naming: a rig part's object = the part name.
   - A layer = `<Part>__<Layer>`, Fix-jointed to that part.
   - Joint pivots go to a JSON file.
3. **Build a test piece first (the head), render 3 views, criticise it honestly yourself, fix, then show the user.** Then do the full body the same way.
   - The user's feedback is usually about thickness ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_thick_layered_models|feedback-thick-layered-models]]) and coverage.
4. **Shapes:**
   - organic = cage_box (subdivided cube plus a `shape(p, n)` function, n in -1..1) + Subsurf;
   - limbs and tails = `tube()` through Catmull-Rom points;
   - muscles and knobs = `ellipsoid()`;
   - teeth, claws and spikes = `cone()`;
   - fur = flattened `clump()` cones combed along the surface, in 3 layers, plus a fringe;
   - placement on the body uses BVHTree ray hits (`surface_hit`, `flank()`).
5. **Materials:** `material(name, light, dark)` = noise between 2 tones x the game's stud tile (`mcpack/out/stud_tile.png`, box-projected at STUD = 0.25 studs) x AO, plus a stud bump. This keeps the studs-texture rule on round shapes.
6. **Roblox build (LOD 1)** is a flag inside the same scripts, not a decimate. The user's budget is **10-20k tris for the whole model**, with "no noticeable difference".
   - fur becomes 3-sided capless blades (6 tris) at 0.55x count, 1.25x width; the head collar stays at 0.9x;
   - subsurf -1 everywhere;
   - limbs are 8-sided `keep=True` tubes with subsurf 1;
   - tubes 0.6x sides; ellipsoids 6x4; cones 4 sides; tail 30 rings.
   - 682 went from 161k to 17.8k.
7. **Bake** (`scp682_bake.py`):
   - build the HI copy (renamed `*_HI`, in SCP682_HI) and LO beside it;
   - join each part's pieces with bmesh (materials remapped);
   - smart-project the UVs;
   - COLOR = an EMIT bake (relink AO.Color -> Emission -> output);
   - NORMAL = selected-to-active from the HI copy (cage 0.12, ray 0.6);
   - **fur parts (`<Part>__Fur`) bake colour only, no normal map**;
   - 1024 px for the big parts, 512 for the rest.
8. **Preview** = LO shaded only by its baked maps (what SurfaceAppearance shows). Compare it to the HI renders, show the user before/after pairs, then **export**: FBX with -Z forward, Y up, bake_space_transform, textures copied to `.fbm`.

## Gotchas (each cost a round trip)
- **Skull folds:** don't push upper cage rows below lower ones. Squash the height toward the bottom instead: `p.z = bottom + (p.z-bottom)*k`.
- **Fake features:** a box cage stays boxy under subsurf, so map the square section onto a circle for barrels. Small add-on boxes look like pillows, and nostril spheres read as eyes, so leave them out.
- **Ribs and fur over a wound:** flesh must sit ABOVE the fur shell (+0.06). Fur over a wound must be rooted further out than the ribs (+0.5), or the ribs hide it.
- **Red mouth lining:** `material_index` by face test after `bm.faces.index_update()`. Check the height threshold against the shaped trough.
- **Colour bake goes black when:**
  - the HI copy is render-visible: it overlaps the LO, so the AO buries everything. Hide HI for colour, show it for normal;
  - a DIFFUSE colour bake runs: it skips the AO node, which is why colour is an EMIT bake;
  - the LO already has the preview `_baked` materials: always run build -> bake -> preview in that order;
  - a stale image datablock points at a deleted file: remove it and make a new image.
- **Leftover collections:** a leftover `SCP682_HI` makes the rename produce `.001`, and the keep logic then deletes HI. Delete old SCP682* collections at the start of the build.
- **Name collisions:** strip `(_HI)?(\.\d+)?$` from names. Write that regex with the Edit tool; shell/node escaping mangled it twice.
- **Edit-mode ops** (smart_project) need the REAL active and selected object plus a VIEW_3D temp_override. `view_layer.objects` can yield None, so guard it.
- **Fur projection noise:** HI fur projected onto differently placed LO fur gives blotchy normals, so give fur no normal map.
- **Quoting:** node -e inline JS gets mangled by shell quoting (backslashes in paths, `\\'`). For anything non-trivial, write a .py/.js file with Write.

## Importing into Studio (done for 682, 2026-10-19)
Scripts can't upload meshes: `AssetService:CreateAssetAsync` says "not available yet", and EditableMesh parts don't persist. **Drive the 3D Importer myself** with the scratchpad `desk.ps1` (PowerShell + user32; recreate it if the scratchpad is gone; run it with dangerouslyDisableSandbox):
- `shot <png> 0.5` = all monitors. The virtual screen is left -1080, top -334, so screen = px*2 + (-1080, -334).
- `crop <png> x,y,w,h` = full-resolution zoom.
- `click x y`, `text <literal>`, `keys {ENTER}`.

**Ask the user to put Studio in front, maximized, and hands off first.** Once, while they were using the PC, my click hit Discord. Don't use `front` (ShowWindow restore).

Studio sits on the main monitor:
1. File menu (16, 32), then "Import  Ctrl+M" (44, 182).
2. In the file dialog, click the name box (580, 494), type the full .fbx path, press Enter.
3. In the Import Preview, Scale Unit is already Stud. Click Import at about (1596, 1056).
4. Wait about 10-20 s. It lands as `workspace.<FbxName>`.

**The importer uploads the colour AND normal maps itself** (SurfaceAppearance on the parts that have normal maps, TextureID on the fur), so no upload_image is needed. **FBX arrives 100x too big** (cm): `ScaleTo(GetScale()*0.01)` about the pivot. The pivot = Blender's origin, and Roblox = pivot + (-bx, bz, by).

Rig script (done in one execute_luau): McBuilder-style HRP (7x5x12 at hrp.center), one Motor6D per JSON joint (C0/C1 from world pivots), `X__Fur` -> `X__FurFix` Motor6D, all parts Anchored / Massless / no collide-query-touch, Humanoid HipHeight = HRP bottom above the ground. Copy the attributes from the old template (AnimRig Hound, PackScale 0.34) and set LegPixels 18.

**Re-import (done once):**
- If Discord or another app is in front, raise Studio with a tapped Alt (keybd_event 0x12) + SetForegroundWindow. Check it with `crop` first.
- The same clicks work again: File (16, 32), Import (44, 182), name box (580, 494), Import (1596, 1056).
- Re-rig with the same script, then delete the old copy and replace ServerStorage.Mobs["SCP-682"].
- Setting PreciseConvexDecomposition on 27 meshes times out the MCP call but finishes in the background; verify it with a count.
- Fresh meshes log "Asset content representation is being generated" for a while, and rays miss them until it's done.

## In-game effects (Scp682FX, 2026-10-19)
- **LIVE blood strands (replaces the mesh blood below; the user: "IT LOOKS STATIC"):** the Head__Blood / HeadJaw__Blood meshes stay hidden for good. On each jaw snap, Scp682FX spawns client strands (cylinder + bead) at ScpBossConfig.Scp682.LipAnchors (8 lip points per lip part, in that part's frame, computed from the head script's lip u_paths).
  - Every frame each strand hangs with gravity, stretches out (0.35 s ease), swings back from the lip's motion (capped at about 25°) plus a damped wobble.
  - The bead swells, then drops (falling ball, then a studded splat), the thread springs back up, and it fades.
  - Verified in Play 2026-10-19. **Rule: effects on characters must move and react; rigid pop-in/out reads as static.**
- **Blood only when it chomps** (the user asked; superseded by the live strands above):
  - `Head__Blood` / `HeadJaw__Blood` are separate colour-only parts, Transparency 1 in the template.
  - On the jaw snap they flash in, hold 1.3 s, fade, and studded drops fall and splat.
  - The snap is detected IN Step (LastAttack < windup <= attack). The task.delay closure version never reached the stepped state.
- **Adaptation plates on meshes:** a ray onto the host's real surface (CanQuery toggled for the one ray), with a fallback of the box face pulled in to 62%. Fur is excluded as a host. The fallback still made 2 slabs stick out of the upper arm in the last test.
- **Verified in Play 2026-10-19** with no errors: the phases, adapt (rifles / melee), the transform to the 3812 stand-in, echoes, the kill.

## Fur that reads like the reference (2026-10-19, the user: "the fur is a big part")
- **The user raised the budget to 23.5k tris.** 682 is now 22.7k.
- **Don't use big surface clumps** ("looks like little bits" / scales). Use:
  - a smooth coat with a STREAKED material: `material(streak=(3.2, 0.9, 0.3), top_light=0.35)`, mid-charcoal, lighter on top;
  - sparse flat tufts (SURF 0.24 at LOD 1, lift 0.02);
  - a DENSE hem of thin wisps (4 per spot, width 0.16-0.3, length 1-2.6) over the legs and belly;
  - a full neck collar (0.9);
  - a smooth tail (0.35x tufts).
- **Fur pieces bake with NO AO** (`ao_distance=0`): thin flat hanks' AO rays hit their own far face and bake ~3x too dark (0.117 vs 0.305). FUR_CLUMP is a shade lighter than the coat.
- **Bite jaw:** the jaw rests baked at 58° open, and +X on the Jaw joint shuts it. Scp682FX sets the Jaw outright: windup -10°, snap to +50° in 0.09 s, hold 0.25 s, reopen over 0.45 s (ScpBossConfig.Scp682.Bite*). Verified in Play: range -12.9..53°, with the blood + drops on the snap.
- **Studio minimized:** IsIconic -> ShowWindow(h, 9) restores it maximized. Use it only when iconic.

## Next steps for 682
1. The rigged model is `workspace.SCP682` (sitting at -1076, *, -246 by the lineup).
2. Install it as ServerStorage.Mobs["SCP-682"] (rename, unanchor except HRP?, compare with how other templates are anchored) and paste the boss rows from scp_boss_rows.luau.
3. Play-test the wave-20 animation (the baked jaw is open 58°, so Hound's extra jaw opening may over-open), Adapt and the 3812 transform.
4. Remind the user to save the place.
