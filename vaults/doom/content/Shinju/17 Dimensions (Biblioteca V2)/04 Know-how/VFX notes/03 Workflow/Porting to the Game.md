---
tags: [workflow, porting, live-game]
---
# Porting to the Game (only when asked)

Never build in the live game unless asked. Only port when the user says so.

Related: [[Places and Tooling]] · [[Block Structure Contract]] · [[Dimensions/04 Know-how/VFX notes/03 Workflow/Gotchas]]

## Blockrate X (live, placeId 122625618404701) and the testing server (WorkHere, 73595288869121)
- Spawnable templates: `ReplicatedStorage.Assets.Blocks`. Keep the old version disabled and named `"<Name> (old)"` until the user confirms the new one; delete only after confirmation.
- `BlockFactory` clones from `Assets.Blocks` and places with `GetExtentsSize` + `PivotTo`: root at surface + extents.Y/2 + `spawnheight`.
- **Big invisible helper parts inflate the extents** (star fields, fog boxes, Infall helpers, the invisible Base cube): shrink them, compensate with a **negative spawnheight**, or propose a `Footprint` attribute. Formula used for the void blocks: spawnheight = (pivot to visible bottom) + clearance − extents.Y/2. Examples: Everfall −80 (380-stud helper), Rootmother −12.5, Infernum ~−16, Magnalith +60 (compass 72 below the root), EventHorizon −84 (core ~64 above ground; the user wanted it higher), Emberwing +18.
- A NaN part (degenerate `lookAt`) made Rootmother's extents ~1e6 — check for NaN CFrames.
- Keep `ModelStreamingMode = Atomic` and the RunContext Client animator (guarded).
- Add the rarity entry to `BlockConfig` for the right map: `Spawn = "<MapId>"` (blocks without Spawn or with the everywhere value appear on every map), cash = rarity/10, optional `spawndelay` for cutscenes (Wyrmcoil 11, EventHorizon 13), `IconImage` for the index.
- Remove debug hooks (`<Name>DebugTime`, `UltravioliteDebugOffset`, `TestClimax`) before porting.
- After porting: Play-test, scan `ReplicatedStorage` for `IsPlaying` sounds (0 or known exceptions; Candyburst autoplays by design).
- Index (IndexRoomService) and BlockFactory both use `model:PivotTo` → PrimaryPart = root, pivot identity.
- Test spawns: Cmdr `spawnblock <Block> <player> <n>` (requiring BlockFactory in `execute_luau` gets a separate registry, so those blocks can't be collected). `ServerStorage.ForceMap:Invoke("Lava")` + `blockFactory.spawnNamed` for cutscene tests.
- The local HTTP relay is blocked by the Studio assistant HTTP allowlist there, and the user declined CreateAssetAsync uploads (2026-11-16): **the user copy-pastes models**; I edit configs.
- Lava blocks need a map with id "Lava"; Void blocks: `Spawn = "Void"` (Starless Reach, gravity 70). Placeholder void rarities: Moonlets 5K, Nebulith 25K, Riftshard 100K, Supernova 1M, Starforge 5M, Leviathan 50M, EventHorizon 500M.
- Config backups: `ServerStorage.BalanceBackups["BlockConfig (pre-lava)"]`; template backups `ServerStorage.OverworldBlockBackups`. Yggdrel moved to `blockConfig.removedBlocks` when Culmora replaced it at 1/500M Overworld.

## Block rate 99 (PiotrHaka's Place 11072026_2, 119661134291186)
- Finished blocks in `ReplicatedStorage.Assets.Blocks` + `Shared.Configs.BlockConfig` (`odds`, `cash`, `maps`, optional `spawnHeight`, `description`). Recipes go in a ServerStorage module merged with `OverworldRecipes.add`. Each block gets a Client `Motion` script using `Shared.BlockMotion`.
- BlockService and IndexShowcase place and measure from **`Base` only**, so big invisible emitter hosts don't matter there. Set the `IndexRadius` attribute so the Index camera fits.
- `spawnHeight` must keep the lowest pose off the floor (measure over the whole loop).
- Blocks only live 30 s there.
- Spawn overlap only uses Base's half width, so other blocks can spawn inside big petals.

## Map contract (for reference)
MapService clones the children of `Assets.Maps.<Id>` into `workspace.Map`: `SpawnPart` (blocks spawn on it), `Teleport`, `Cam`, `Waypoints` (12 parts ~25 studs above spawn for drones), a Lighting preset Configuration in `Assets.Maps.LightingPresets`, and a `MapConfig.maps` entry (id, lighting, music, musicVolume, canGetOnRejoin, properties, gravity).
