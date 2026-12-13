---
name: project-game-concept
description: "Two separate games share this working directory: WaveSurvival folder is the chicken-obby/climbing game; Dimensions is a separate Roblox Studio place (a wave-survival FPS per CLAUDE.md) that the user now develops SOLO"
metadata: 
  node_type: memory
  type: project
  modified: 2026-08-25T02:07:30.262Z
  originSessionId: 13645252-2aa7-4a09-9c16-d75485cb962f
---

**Two unrelated games, don't conflate them**:
1. **WaveSurvival** (the working-directory/local-disk project) is the chicken-obby/climbing game. See its architecture notes below.
2. **Dimensions** (placeId 109457111256227) is a separate game connected live via Roblox Studio MCP — a **wave-survival FPS shooter**, confirmed by the user 2026-08-24. `WaveSurvival/CLAUDE.md` (on disk, despite living in the WaveSurvival folder) is the spec for *this* game, not the chicken game. **The user is now the SOLE developer (confirmed 2026-09-17).** It began as a two-developer project (they were Developer 2: progression, economy, persistence, inventory, maps, gacha, rebirth, rewards, trading, UI; Developer 1 owned combat/waves/FPS/mobs/bosses). Developer 1 has left. CLAUDE.md sections 1, 2, 7 and 20 were rewritten that day: ACTIVE_DEVELOPER = SOLO, and the Developer 1/2 split is now a MODULE boundary, not a permission boundary - combat and progression files may both be edited in one session, but cross-domain changes are still stated up front and recorded in CONTRACTS.md. Do not refuse to touch combat files on ownership grounds.

**Correction history (2026-08-24, same session)**: earlier in this session I found live content in the Dimensions Studio place — `GameConfig`, `Remotes`, `RoundEnums`, `UIHelpers`, and StarterPlayerScripts controllers implementing a "EscapeACrazyFan"-branded chase/tag game (Survivor vs CrazyFan roles, Tickets currency, Lunge ability, Energy Drink, daily quests). I mistakenly treated this as Dimensions' real design and built Phase 1's data schema to match its contracts (a `Tickets` field, `Quests.Daily` shaped for `CrazyFanWins`/`SurviveRounds`). The user clarified: **that content belongs to a different, unrelated game and was accidental leftover in the Dimensions place** — remove it, and Dimensions is the generic wave-survival FPS CLAUDE.md describes. That leftover content was then removed from the Studio session (ReplicatedStorage.Shared's 4 modules + StarterPlayerScripts.Main + .Controllers all destroyed — happened between an MCP inspection call and a follow-up scan, likely the user cleaning it up manually in Studio while I was mid-turn). **Lesson: don't infer a live Studio session's game design purely from whatever objects happen to be sitting in it — confirm with the user first, especially when it contradicts CLAUDE.md's stated genre.**

**Dimensions Phase 1 status (2026-08-24)**: `ServerScriptService.Data` folder built directly in the live Studio session (not on local disk — no Script Sync/Rojo folder found for Dimensions, so all edits there are Studio-only via MCP `multi_edit`/`execute_luau`, not file-backed). Contains `ProfileSchema` (schema: DataVersion/Cash/Inventory/Maps/Rebirths/Talents/Quests/Rewards/Playtime/OfflineVault/Settings — corrected to generic FPS shape, not the removed chase-game's `Tickets`/quest-specific fields), `DataService` (Get/Set/Update/GetProfile/OnProfileLoaded/SaveNow/ProfileLoaded signal, autosave, BindToClose), and `Bootstrap` (calls `DataService:Start()`). No `INTEGRATION_NOTES.md` exists yet in Dimensions — was recommended to the user but not yet created since edits there aren't file-backed.

**Chicken-obby game (WaveSurvival project) — architecture as of 2026-08-11, reconstructed from code**:
- Player character is a chicken (`ServerScriptService/Server/Character/ChickenCharacterService.luau`, `ReplicatedStorage/Shared/Character/ChickenCharacterConfig.luau`)
- Jump-based movement core under `Movement/`: `JumpService`, `JumpCalculator`, ground/fall detection, air control
- `JumpPowerService` progression stat, wired via `CheckpointService.CheckpointActivated` → `JumpPowerService.Add`
- Biomes: `ReplicatedStorage/Shared/Biomes/BiomeDefinitions.luau` is the source of truth. Only `Grasslands` (Order 1) → `Mountains` (Order 2, placeholder) exist.
- `BiomeService`, `BiomeTransitionService` (556 lines), `SummitService`, `CheckpointService`, `ObstacleService` + `ObstacleTypes/`
- `ServerScriptService/Server/Main.legacy.luau` is the real bootstrap despite the name.
- See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_roadmap|project-roadmap]] (Phase 1-6 done, vending machine/shop GUI overhaul ongoing) and [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/project_character_roster_deferred|project-character-roster-deferred]] (20-animal roster).

See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_repo_layout|project-repo-layout]] for the on-disk nesting quirk (real chicken-game repo nested one folder deeper under WaveSurvival/WaveSurvival).
