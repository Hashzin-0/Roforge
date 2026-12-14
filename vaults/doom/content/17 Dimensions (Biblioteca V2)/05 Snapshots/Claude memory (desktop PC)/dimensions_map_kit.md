---
name: dimensions-map-kit
description: "Dimensions' map system (2026-10-09) - 8 round GRAY-BASEPLATE plates whose walls erupt; per-player wave-unlocked worlds (Nature/Desert/Volcano/End) built by MapKit that erupt round the plate with their sky; client-side smooth eruption + SFX in UI/PlateFX; what the user wants and what to avoid"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-09T19:45:04.754Z
---

**What the user wants (2026-10-08/09, after two over-reaches):**
- ONLY the builder's 8 base plates get replaced. The builder's lobby (Workspace.Map + 57 brushed grass models) stays.
  - I wrongly replaced the whole map once. They were restored from ServerStorage.__Archived.BuilderLobby_2026-10-08.
  - My square arenas are archived as SquareArenas_2026-10-08 (about 12k parts) and could be deleted with the user's OK.
- Lobby = always the bare plate. "When you start play your map erupts and the sky erupts."
- The plate was first made "the gray baseplate from before". Later the same day the user wanted it bright like their reference game: a near-white checker. The transition must be SMOOTH, with SFX.
- Round plates "made of boxes", with real Minecraft detail. "Robloxy / AI slop" big LEGO studs were rejected.
- Maps unlock by wave and are bought with cash: Nature 10, Sand/Desert 20, Volcano/lava 30, End 40.
- Per-player: each player's plate shows THEIR map.

**Pieces:**
- `Workspace.BasePlates`: BasePlate_1..8, tagged BasePlate, centres x -1077 / -621; z -690, -418, -146, 126; floor top y 1.2.
  - Right column turned -90°. ExitSide is 2 on the left and 3 on the right; Seed is 300+i.
  - Rebuild script pattern: loadstring MapKit + BlockTextures + PackAPunchModel.Build, then `Kit.BuildPlate(CFrame.new(c.X,1.2,c.Z)*CFrame.Angles(0,turn,0), folder, {Name, Seed=200+i, PackAPunch, Live=true, Textures})`.
  - The previous MC-grass plates are archived as ServerStorage.__Archived.BasePlates_Grass_2026-10-09.
- `Kit.BuildPlate` (MapKit):
  - Floor and rim: 8-stud rows of light Plastic (196, 200, 210) under Roblox's checker texture "Grid" (rbxassetid://6372755229, 8x8, Color3 black, Transparency 0.7). This changed 2026-10-09 because the dark metal was too dark (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_bright_vibrant|feedback-bright-vibrant]]).
  - Stone-brick walls + merlons + torches on the rim. EVERY wall part has Rise = WALL_H + 4.5 = 20.5, so the merlons hide too and the sunk plate is flat.
  - Since 2026-10-09 the walls are SAVED SUNK in Edit, so Edit shows the plates the way the lobby does. The user asked for this so they could hand-edit the plate.
  - PlateService.Start (and PlateFX) infer the standing CFrame: if a part's middle is above the floor it is standing, otherwise add its Rise. Either saved state works.
  - BuildPlate builds the walls sunk unless options.WallsUp. The sink in Edit could not be undone with Ctrl+Z (ChangeHistory recording failed from the MCP thread).
- `ServerScriptService/Maps/PlateService`:
  - Snaps walls and worlds into place instantly on the server (collisions) and sets the plate's WallsUp / WorldUp. Dust runs server-side. It plays NO sounds or tweens.
  - During the "run starting" countdown it builds the world SINK = 120 under the plate. At "Starting" it gathers players, PivotTo's the world up, sets WorldUp, and publishes the DimensionZones zone.
  - At "Waiting" it sets WorldUp = false and destroys the world after 3.4 s.
- `StarterPlayerScripts/UI/PlateFX` (client) does all the motion and sound:
  - Rigid move per container: walls by their Rise; the world by (tallest visible top + 4), capped at 120.
  - Sweep starts on the camera-facing side and runs both ways round: rise is easeOutCubic 2.4 s + 1 s sweep; sink is in-out sine 2 s + 0.6 s sweep.
  - A homes cache plus per-part offsets, so interrupted moves continue smoothly.
  - Pro Sound Effects layers: rumble 9113222322, scrape 9113807062, grind 9118656962, thud 9114036511; the sink uses rumble 9113223222.
  - On your own plate: a sin² shake and a soft ColorCorrection glow. LookConfig.ZoneBlend = 3 (the sky blends over 3 s).
  - Verified in Edit with a fake clock: walls and the Overworld land exactly home, and the sink is done by 2.7 s.
- World heights: Overworld 64, Desert 56, Nether 72, Rift 108 studs above the floor; no part sits below the floor.
- MapData has Theme + RequiresWave.
- MapService:
  - PurchaseMap checks HighestWave → "WaveTooLow".
  - SelectMap is per-player: SelectedMapId, PlateService.SetMap, MapPassiveService, FireClient.
  - Publishes the player's BestWave attribute.
- MapPassiveService:GetMultiplier(type, player?). ShopController shows "REACH WAVE N".
- Textures: 110 studded MC block textures (`Dimensions_handoff/mcpack`).
  - IDs are in `ReplicatedStorage/Maps/BlockTextures.luau`.
  - MaterialVariants MC_<name> are already in the place.
- Archived MobSpawn markers in ServerStorage are harmless: they have no Plot attribute, and SpawnPointRegistry filters by the active map.

**The user is hand-editing the base plates in Studio (2026-10-09):** never rebuild Workspace.BasePlates from MapKit without asking, because it would wipe their edits. If they edit one plate, offer to copy the change to the other 7.

**Plate size (2026-10-09):** the user asked for their reference game's plot-to-player ratio. Measured from their screenshot: the plot is about 52 x 51 checker squares, and one square is about one player width (4 studs), so about 208 x 204 studs, ~42k studs². The plates are now Radius 116 (the same area as a circle; it was 100), on the SAME centres.
- Spreading the rows apart would have put 31 lobby objects under the plates.
- Only 2 BigFlowers were in the way; they were moved out to 128 from the plate centre.
- The previous radius-100 plates are archived as ServerStorage.__Archived.BasePlates_R100_2026-10-09.
- PlateService.cliffBand gives each world band = clamp(nearestPlate/2 - (R - 8), 16, 36), which is 28 here, so neighbouring worlds touch but do not overlap. The Rift's islands reach further, as before.

**Flash fix (2026-10-09):** the user saw the whole world flash up, vanish, then rise. The server used to move it first and then set WorldUp, and the thousands of part CFrames reached the client a frame or two before the attribute. Now PlateService sets WallsUp / WorldUp FIRST and moves the walls or world MOVE_AFTER = 0.3 s later. PlateFX already rewrites every part each RenderStepped while animating, which overrides the late server CFrames. Keep this order for anything the client animates.

**Ground tiles (2026-10-10):** Desert, Nether and Rift lay their ground with Ctx:RingFloor. It used to be one part per full-width row, with every middle on the centre line, so the sweep raised the ground in 2 big halves. It is now 8x16-stud tiles, 302 per world. Rule: any wide part in a world must be tiled, because PlateFX sweeps by each part's middle. After the change no world part is wider than 40 studs. The user then asked for the floor to "go up and down like it's settling in". Ground tiles are now full 4-stud blocks (top 0.2 above the plate) carrying a `Ground` attribute. PlateFX gives Ground parts a separate Settle profile: they start just under the plate surface, pop 1.2 studs past their place in 0.3 s, then damped-bob into place (0.9 s), rippling round 0.25 s behind the rock (sweep 1.3 s plus a radial delay). On sinking they ease in over 0.8 s. Rock and walls stay rigid ease-out. move() now takes Pieces {Part, Depth, Settle}. The user LIKED the settle, then asked for "more blocks, separated" (2026-10-10): RingFloor is now one 4x4x4 MC block per part (2,228 per world; Desert is ~4k parts and builds in 0.31 s). Each block gets a random 0-0.22 s jitter and a lift of 0.7-1.4 x 1.2 studs. The step loop stops writing parts once they have arrived, giving 5 ms a frame at the start and 1-3 ms later in Studio. A test harness that loadstrings MapKit must pass `Textures = BlockTextures`, or the worlds build white.

**MapKit moved (2026-10-10):** MapKit and BlockTextures now live in ReplicatedStorage/Maps, so clients can build too; ServerScriptService/Tools is gone. Options Yield/YieldEvery make Ctx:Block hand back every N parts.
- **Maps window previews:** these are the REAL maps, built per client by StarterPlayerScripts/UI/MapPreview. Since 2026-10-10 the islands stand in a RING (hub (0, 600, 6000), radius 450, angle = -(index-1)/n*2π, carousel order = sorted ids, so the next map is screen-right). They are built one at a time from a queue: Show puts the target first, Warm queues the rest, 100 parts a frame. CameraTourController binds one RenderStep: the camera hangs outside the ring looking in, drifts ±28° over 24 s, and glides round the ring the short way with easeInOutCubic over 1.25 s plus a lift (30) and pull-back (80) mid-glide. Entry lerps from the player's camera over 1.3 s, and DayNight PREVIEW_BLEND is 1.25. (The first version used fixed slots (plate R116 with walls up for the base plate; plate + world with band 28 otherwise). They are built 150 parts a frame, cached while the window is open, and cleared by CameraTourController.ExitTour.
- CameraTourController sets the local `PreviewDimension` player attribute (theme, or "" for the base plate). DayNight then uses it instead of the character's zone, with a 1 s blend.
- Verified in Edit 2026-10-10: all 5 previews build together in 2 s (Base Plate 262 parts, Nature 2.5k, Desert 4.3k, Volcano 3.9k, End 3.6k), each under its sky. A world preview destroys its plate's Walls, because sunk walls hang under a floating island. A pale panel seen from the 200° orbit start is the skybox's down face, not geometry.
- The server no longer runs MapPreviewSetup (left in place unused, labelled). The old Workspace.MapPreviews copies may still be saved in the place.

**Not done / follow-ups:**
- Nothing play-tested in a real run yet.
- Open question for the user: the plate floor stays gray inside an erupted world. Should each map lay its own ground (grass, sand, netherrack, end stone)?
- Offered and still unanswered:
  - a Studio-only unlock-all-maps switch, to test worlds without reaching wave 10;
  - deleting the archives;
  - camera-tour previews.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_pack_a_punch_model|dimensions-pack-a-punch-model]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_ambiguous_removal|feedback-ambiguous-removal]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_mcp_flakiness|project-mcp-flakiness]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification|dimensions-edit-mode-verification]].
