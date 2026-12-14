---
tags: [hair, character-creation, blender, roblox, r6, ui]
updated: 2026-10-25
---
# Hair Pack — 20 rigged R6 hairs + barber character creation

Back to Home · study: [[Hair Study 2026-10-25]] · skills: [[3d-characters]], [[interior-design]], [[ui-ux-designer]] · refs: [[Hair & Accessories]], [[UI]]

![[HairPack_sheet.webp]]

## Ask (2026-10-25)
Vanta sent 4 hair reference sheets (realistic textured cuts, painted European cuts, anime chestnut ponytails, anime crimson spiky set) and asked for:
- 5 hairstyles from each sheet (20 total), built in Blender, detailed, with the loose strands shown, "pop out more", hairs players would actually want.
- Rigged and animated so they **obviously** sway in game and move when the player moves (not a slight sway, not too much).
- In the separate Studio ("hairs", place 128103987614390): a simple character-creation menu just for hair. Style: **anime Deepwoken-styled UI, animated buttons, cool design, player sits in a barber seat** while choosing. R6.

## The 20 styles
| # | Name | From | Build |
|---|---|---|---|
| H01 | Twist Fade | sheet 1 (#18/#23) | ~100 two-strand twist tubes on a coily cap + alpha fade |
| H02 | High Top Fade | sheet 1 (#4) | rounded-box volume rising from the hairline, voronoi coil bumps, fade |
| H03 | Cloud Afro | sheet 1 (#9/#14) | ellipsoid volume with 3 scales of voronoi puffs |
| H04 | Long Locs | sheet 1 (#19) | 40 bumpy dread tubes in parted rows, gold cuffs, 2 front locs over the chest |
| H05 | Box Braids | sheet 1 (#24/#16) | real 3-strand braids: cornrows over the scalp turning into hanging braids, gold/bone beads |
| H06 | Textured Quiff | sheet 2 (#2/#3) | swept-up front volume, layered crown locks, taper fade |
| H07 | Wolf Cut | sheet 2 (#11) | choppy bangs, crown spikes, flicked sides, layered back |
| H08 | Undercut Sweep | sheet 2 (#8) | high undercut, long fringe swept over the left eye |
| H09 | Modern Mullet | sheet 2 (#10) | textured top, faded sides, long flicked back |
| H10 | Curtain Bangs | sheet 2 (#17) | middle part curtains, sides over the ears, layered back |
| H11 | Fan Ponytail | sheet 3 (top-left) | spiky bangs, gathered back, fan of 13 spikes, red tie |
| H12 | High Ponytail | sheet 3 (top-right) | long ponytail to mid-back, 4 top tufts, red tie |
| H13 | Low Braid | sheet 3 (bottom-left) | nape gather, thick 3-strand braid, red wraps, spiky tuft end |
| H14 | Half-Up Spikes | sheet 3 (bottom-right) | small fan pony + long loose back layers |
| H15 | Wild Mane | sheet 3 (variation) | long layered mane to the upper back, chest strands |
| H16 | Emo Sweep | sheet 4 (row 2) | big fringe over one eye, flicked layered back |
| H17 | Wild Curls | sheet 4 (row 1 #3) | 50 helical ringlet locks |
| H18 | Side Shave | sheet 4 (row 3 #1) | right side faded, long spikes swept left |
| H19 | Porcupine | sheet 4 (row 4 #2) | ~50 thin radial spikes + bangs |
| H20 | Banded Bob | sheet 4 (row 1 #2) | jagged bob, side-swept bangs, black headband |

Every non-coily style also gets 14–32 thin **flyaway strands** that break the silhouette (the "pop out" ask; the [[Hair & Accessories#Black high ponytail|black high ponytail]] reference is the bar). 6.8k–17k tris each (MeshPart cap is 20k), 4–37 bones each.

## Research (2026-10-25)
- Roblox's proven pattern for moving hair is **client-side bone simulation on skinned MeshParts**, the SmartBone approach: tag the mesh, simulate root-bone chains on each client, skip far / off-screen characters, throttle by distance. Sources: [SmartBone devforum](https://devforum.roblox.com/t/old-smartbone-an-optimized-module-for-dynamically-simulated-bones/2087131), [Skinned MeshParts thread](https://devforum.roblox.com/t/skinned-meshparts-are-live/831011/224). Unity/VRM spring bones use the same idea (spring per bone, gravity, drag).
- Deepwoken look: from the vault [[UI#Gothic character inventory (Bozonuts)|gothic inventory]] reference — near-black panels, thin double silver frames, diamond corner ornaments, serif type, muted so the world shows through.
- Import 3D is the only way to bring an FBX skinned mesh into Studio (no script API). Import adds an Animator that fights Bone.Transform — strip it (from [[Sandy Dune City 2026-10-24]]).

## Pipeline
1. `src/hairkit.py` — headless-Blender generator. Head = rounded cylinder matching the classic R6 head (r 0.6, h 1.2). Primitives: anime lens locks, tubes, two-strand twists, 3-strand braids, dreads, helical curl locks, volume caps with height fields, fade bands, rings, beads, bands. Body-push keeps hair out of the head, torso and shoulders. Procedural atlas texture per palette (root shadow, strand streaks, broken highlight band, tip colour, cel ink edges for anime). Separate alpha texture for fades.
2. Rig: each lock group becomes a bone chain (`Hxx_<chain><i>` + an end bone), averaged from its member strands; mass hairs (afro, high top) use explicit jiggle chains. Smooth 2-bone weights, roots stay on `Hxx_Root`.
3. `src/styles.py` — the 20 style recipes. `src/build.py` — builds, renders front/side/back/¾ + a posed test, exports FBX per hair and one pack per palette, saves `HairPack.blend`.
   `blender -b --python src/build.py -- [H01 H02 …] [norender] [noexport] [save]`
4. Studio: Import 3D the four `export/pack_P*.fbx` (Studs, Insert Using Scene Position, Anchored), then run `require(game.ServerStorage.HairImportTool).run()` — moves bones under the mesh, strips Animators, saves `HeadOffset`, sets per-chain Stiff/Swing, files each hair in `ReplicatedStorage.HairSystem.HairLibrary`.

## Runtime (Studio "hairs" place)
Source copies live in `studio/` (`HairPhysics.client.lua`, `HairService.server.lua`, `BarberUI.client.lua`, `HairImportTool.module.lua`).
- `StarterPlayerScripts.HairPhysics`: every `DynamicHair`-tagged hair gets a damped angular spring per bone, run on `PreSimulation` (after the character's Animator, which otherwise resets hair bones). Each spring is driven by:
  - running air drag;
  - inertia on starts, stops and landings;
  - turn lag (-ω×r) and turn flare;
  - a footstep pendulum and bounce;
  - gravity when the head tilts;
  - idle wind;
  - the parent-to-child wave (S-curve);
  - the `HairKick` impulse from the Toss Hair button.

  Max 38° per bone. Hairs more than 140 studs away or off screen are skipped, and they update at half rate past 60.
- `ServerScriptService.HairService`:
  - validates `SetHair` (known id, player must be in the chair, 0.12 s rate limit);
  - welds the hair to the Head and removes avatar hair and top-of-head hats;
  - seats new players in the barber chair on first spawn, with a `Change Hair` prompt on the chair;
  - Confirm stands you up by the door.
- `StarterPlayerScripts.BarberUI` is the Deepwoken-style picker:
  - letterbox and vignette;
  - an ornate double-frame panel with diamond corners;
  - tabs All / Coils / Classic / Ronin / Crimson;
  - live 3D thumbnails that turn on hover;
  - animated cards and buttons (scale, diamond spin, sheen sweep);
  - Random / Confirm / Toss Hair buttons;
  - orbit camera (drag, scroll, Q/E);
  - a moody colour grade and depth of field while in the chair;
  - other players hidden locally.
- `ServerStorage.HairImportTool.run()` runs after Import 3D. It:
  - moves bones under the mesh;
  - strips Animators and Motor6Ds;
  - records `HeadOffset` from the root bone;
  - gives fades a SurfaceAppearance with transparency;
  - sets per-chain Stiff/Swing;
  - files each hair in `ReplicatedStorage.HairSystem.HairLibrary`.

  The importer drops unweighted end bones; the physics extrapolates the last segment.
- `Workspace.BarberShop` ("The Shear & Strop") is the barber room. `Workspace.HairLineup` is 20 display stands for checking fit (delete it when done).

## Import (bulk)
Import 3D → select all `export/H01.fbx … H20.fbx` in the picker (type the quoted names) → the Import Queue panel lists them → click **Start Import** (needs two clicks) → run `require(game.ServerStorage.HairImportTool).run()`.

## Status
- ✅ Vanta saved the place, tried it and approved it: "looks good" (2026-10-25).
- **v2 (2026-10-25):**
  - all 20 rebuilt after the video study; fades redone to barber accuracy; smaller motion clumps;
  - re-imported and normalized; fade checked in Roblox's renderer;
  - sway playtested: idle 2–4°, running 16–44° per bone.
- **Not done:**
  - the chosen hair isn't saved between sessions (no DataStore);
  - no hair colour picker;
  - multiplayer not tested (one client only).
