---
tags: [dev-team, world-builder, blender, vfx, test]
updated: 2026-10-24
---
# Sandy dune city (stylized desert cityscape)

Back to [[world-builder]] · [[Ancient Ice Cave 2026-10-24]] · Research Log

Vanta sent three reference images and a market video:
- a domed palace with minarets behind a curved arcade plaza;
- red horseshoe columns and a clock tower;
- plaster market alleys with cloth awnings, jars and crates.

He asked for a stylized sandy-dune cityscape that is almost the same as the references, with:
- building shadows;
- lots of decoration;
- sand and debris that fly around periodically;
- wind that moves the fabrics, rigged and animated.

He rejected the first part-based attempt: "i said stylized, not blocky".

Cinematic flythrough: `img/dune_city/dune_city_cinematic.mp4`

With music and the watermark: `img/dune_city/dune_city_cinematic_vain.mp4`. The track is an original 160 BPM anime-rock instrumental composed in code (`dune_city_src/make_music.py`, IV–V–iii–vi in D, drop timed to the street shot). The watermark is white Segoe Script "Vain" at the bottom right, added with ffmpeg drawtext.

![[dune_01.webp]]
![[dune_03.webp]]
![[dune_04.webp]]
![[dune_05.webp]]
![[dune_06.webp]]
![[dune_08.webp]]

## Pipeline
1. **Blender mesh kit (DuneKit scene)**, made by generator scripts in `dune_city_src/`:
   - `dk_core.py`: helpers, plus a boolean fallback that tries the EXACT, MANIFOLD and FLOAT solvers in turn;
   - `dk_build.py`: buildings;
   - `dk_palace.py`: palace pieces;
   - `dk_arcade.py`: arcade and clock tower;
   - `dk_props.py`: props;
   - `dk_cloth.py`: cloth rigs;
   - procedural stylized materials.
2. **Headless Cycles bake:** each material is smart-UV'd and diffuse-baked into a texture, then exported as FBX with the textures embedded. Scripts are `dk_bake_export.py` (whole kit) and `dk_bake_one.py <ASSET>` (one asset). The bake runs on a saved copy of the file, so Vanta's live Blender is never blocked.
3. **Import 3D** in Studio, driven with computer use: the toolbar Import button, the file path typed into the picker, then Import. Imported textures load straight away. Images uploaded with upload_image did not render in the place.
4. **Regroup and place:** the imported meshes (named `ASSET__material`) are regrouped into 52 Models in `ServerStorage.DuneAssets`, then placed by scripts using the `_DuneCity` module (`C.put`, `C.tint`, `C.cf`).
5. **Cloth:** each cloth type is its own FBX with a unique bone prefix (`can_`, `awn_`, `hng_`, `ban_`, `val_`, `flg_`). One FBX for all of them merged the skeletons.

## Build (Clash Anim, `Workspace.DuneCity`)
- **Plaza:** paving with a ring pattern, the clock tower, and 19 arcade segments around it.
- **Palace:** the hall with three domes, a porch, four minarets, and a cypress garden with benches and planters.
- **Buildings:** 49 plaster buildings along the main street, the cross street and the plaza ring.
- **Market dressing:**
  - 16 stalls with canopies and valances;
  - 16 wall awnings on rods;
  - 9 banners;
  - 6 rope lines with hanging pennants;
  - jars, crates, chests, ottomans, barrels, planters and lamp posts;
  - the well, a cart and parasols.
- **Decor:** about 100 sand drifts along the walls, rubble, rug rolls, plaza benches and trees, and parasol seating.
- **Terrain:** a 2000×2000 sand heightfield written with WriteVoxels (`dune_terrain.lua`).
  - Flat at the city edge, rising into crested dunes toward the horizon.
  - Kept at −3.5 under the paving, because 4-stud voxels round the surface about 1.4 studs high and were hiding the paving.
- **Lighting:** warm late afternoon with long shadows. ClockTime 16.4, latitude 28, warm colour shift, sandy Atmosphere haze, a `DuneGrade` ColorCorrection, Bloom and SunRays. The original lighting is saved in the `OriginalLighting` attribute and in `ServerStorage.OriginalLightingChildren`.

## Wind system (`StarterPlayerScripts.DuneWind`, client)
- **Global wind:** slowly drifting direction, gusts every 12–25 s, `workspace.GlobalWind` set each frame. Setting the `DuneGust` attribute on workspace starts a gust on cue.
- **Cloth:**
  - Bone.Transform per bone. The rotation axis is worked out in world space (hanging direction crossed with wind) and converted into each bone's rest frame.
  - Hanging cloth leans and flutters. Canopies and awnings ripple. Wall banners only flutter.
- **Sway:** trees, cypresses and parasols tilt with the wind via PivotTo.
- **Sand:** three particle emitters in a volume that follows the camera:
  - low dust all the time;
  - fast streaks during gusts;
  - big puffs during gusts.
- **Debris:** paper and leaves fly during gusts, and tumbleweeds roll and bounce along the ground. Their templates are in `ReplicatedStorage.DuneFX`.
- The cloth and swaying models are set to Persistent streaming, and registration uses ChildAdded, because StreamingEnabled is on.

## Mistakes and fixes
- **Blocky first pass:** rebuilt as Blender meshes.
- **Cloth orientation:** Import 3D sets a PrimaryPart, so setting WorldPivot rotated the pivot along with the mesh. Fix: clear PrimaryPart, solve the rotation from Bone.CFrame chains, set an explicit pivot.
- **Single-sided cloth:** DoubleSided on all cloth meshes.
- **Palace hall:** the window booleans failed and left torn holes and z-fighting. Rebuilt the windows on the wall surface instead of cutting them (`dk_hall_fix.py`), then re-imported.
- **Sand drifts:** they rendered as orange slivers because they were open shells with flipped normals. Fixed with DoubleSided and the Sand material in pale sand (228,206,166).
- **Well:** the posts stopped short of the beam and the bucket floated. Rebuilt with full posts, braces, an axle, a crank, wound rope and a lowered bucket (`dk_well_fix.py`).
- **Jittering cloth:** Import 3D had left an AnimationController/Animator in every rig, which reset Bone.Transform on alternate frames. All 72 were removed, and the script strips any it finds.
  - The flutter also used `sin(os.clock() * freq)` with a changing frequency, which jumps wildly when the wind strength changes. It now accumulates a phase each frame.
  - After the fix the worst step was 0.39° per frame.
- **Sand too faint:** same colour as the ground at 0.86 transparency. Made brighter, with lower transparency.
- **Video went through buildings:** I wrote `cine_validate.lua` to check every shot first.
  - It samples each path against every part's bounding box, and also catches things CanQuery misses, such as leaves.
  - It checks terrain.
  - It checks for objects within 15 studs in front of the lens.
- **Recording:**
  - Captured with ffmpeg gdigrab on the viewport region while Studio was set always-on-top.
  - The topbar was cropped out. The Claude panel still overlapped the right edge, so the final video is cropped to 1360×726.

## State
- Everything is in Clash Anim. Studio restarted once at 22:13 and the build reloaded intact.
- The fixed hall and well FBXs are in `Downloads/DuneKit/fix/`.
- Source is in `dune_city_src/`, including `dunekit.blend`.
- Methods are 🟡 until Vanta approves them.
