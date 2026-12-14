---
name: dimensions-render-distance
description: "Dimensions' Minecraft-style render distance (2026-10-09): client hides scenery beyond N 64-stud chunks, RENDER DISTANCE slider in Settings (2-16, default 8); how it hides things and what it never touches"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-10T00:28:21.789Z
---

The user asked for Minecraft-style "render chunks" with an in-game slider, like the game Dimensions was based on (it shows "My Base", "Build Together" and "Start Wave"). Built 2026-10-09; not play-tested in a real session yet.

**StarterPlayerScripts/FPS/RenderDistance** (started with a pcall from FPS/Init after DayNight):
- A chunk is 64 studs, i.e. 16 blocks of 4 (MapKit's Kit.CHUNK).
- **What counts as scenery:**
  - each model or part in Workspace.Map, recursing through its folders;
  - each child of a BasePlate-tagged plate, never a SpawnLocation or "MobSpawns", and recursing into folders;
  - a plate's "Environment" world, unit by unit (each chunk model);
  - anything tagged RenderChunk.
- **When it is drawn:** if the nearest chunk of its bounding box is within N chunks (circular) of the character's OR the camera's chunk.
- **How it is hidden:** reparented to ReplicatedStorage.RenderDistanceHidden on the client only. It stays in the DataModel, so tags and other scripts' references hold.
- **Ordering:** it is checked in PreSimulation, so a teleport or respawn shows the ground before physics runs.
- **Signals:** they may be deferred, so the AncestryChanged handler compares the instance's current parent with the parent it should have, instead of using a "moving" flag.
- **Models with no parts yet** wait for their first part. Late-arriving parts mark the unit stale and its bounds are recomputed.
- **Home watcher:** when a world is destroyed, its chunks hidden in the stash are parented to nil. Verified in Edit: 22 hidden chunks, 0 orphans left.
- Reads `RenderDistancePreview` (local-only, set while the slider is dragged) first, then the published `RenderDistance`.

**MapKit.Kit.Chunk** regroups every built world's parts into `Chunk_<x>_<z>` models on the global 64-stud grid, so a far world comes and goes chunk by chunk. The Overworld comes out as 18 chunk models with no leftover kind groups. Nothing depended on the old Trees/Cliffs groups.

**Settings got sliders:**
- SettingsConfig option fields: `Slider = {Min, Max, Step, Unit}`, `Default` (any type), and `SettingsConfig.Valid(option, value)`, which clamps and rounds and is used by both server and client.
- SettingsService validates through Valid.
- SettingsController:
  - draws a slider row (green-fill studded track, notches, white thumb, value in yellow);
  - fires the remote on release, or 0.6 s after the last gamepad nudge;
  - resyncs after 1 s.
- The rows now sit in a scroller, so the window fits short screens. Before this it already overflowed on phones at MIN_SCALE.
- The RENDER DISTANCE row sits first: range 2-16, default 8.

**PlateFX:** a part that leaves Workspace mid-eruption (hidden by render distance) snaps to its final CFrame, so it isn't left halfway.

**Edit test numbers** (fake player on plate 7, the real lobby): 463 pieces registered; hidden at 2/4/8/16 chunks = 425/338/201/0.

**Not done / options:** no fog at the edge yet. Atmosphere is owned by DayNight/LookConfig, so fog would need DayNight integration. Other players and mobs on hidden plates still draw.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_map_kit|dimensions-map-kit]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification|dimensions-edit-mode-verification]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_reward_card_style|project-dimensions-reward-card-style]].
