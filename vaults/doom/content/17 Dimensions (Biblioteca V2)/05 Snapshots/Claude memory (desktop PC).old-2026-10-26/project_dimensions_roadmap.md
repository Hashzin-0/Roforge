---
name: project-dimensions-roadmap
description: "Dimensions phase status: Phases 6-11 done (Gacha, Inventory, Map Passives, Rebirth, Rewards, Trading); Phase 11 trading ships DISABLED pending an interruption drill; Monetization is next but not started"
metadata: 
  node_type: memory
  type: project
  originSessionId: 13645252-2aa7-4a09-9c16-d75485cb962f
  modified: 2026-09-18T02:01:12.965Z
---

Dimensions has its own phase-numbered roadmap (distinct from the chicken-obby game's — see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_roadmap|project-roadmap]], which is unrelated) covering Developer 2's scope: Data/Economy/Maps/UI/Gacha, per [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/project_game_concept|project-game-concept]].

**As of 2026-09-02**: Phase 6 (Gacha Machine, `MachineController.luau` 3D cinematic presentation) is functionally complete after an extended session of camera/lighting/VFX/audio tuning. The user then said directly: **"we are skipping phase 7 for now which is the inventory system and moving onto the phase 8 which is the map passives."**

- **Why**: not stated — a deliberate reordering, not a rediscovery. Don't treat Phase 7 as abandoned, just deferred.
- **How to apply**: default to Phase 8 (Map Passives) as the next feature area unless the user says otherwise. Do not start Phase 7 (Inventory) work unprompted. If Phase 7 comes up again, treat it as intentionally resumed, not overdue.

**Phase 8 — COMPLETE and verified live (2026-09-02)**: built per a detailed written spec the user pasted (mirrors `CLAUDE.md`'s System Build Response Format). Central `MapPassiveService` (`ServerScriptService/Maps/`) resolves multiplier-only passives from `MapData.Maps[mapId].Passives`, validated against a closed registry (`ReplicatedStorage/Maps/MapPassiveTypes.luau`). Server-wide (one active map = one active passive set, matching `MapService`'s own singleton). Only `Cash` was actually wired end-to-end (into `MobKillRewards`, the only existing reward pipeline) — `WaveReward`/`BossReward`/`GachaLuck`/combat passives deliberately left out of the registry since no consumer exists yet for any of them (documented in `CONTRACTS.md` as additive-later, not built). New `RemoteEvent` `MapPassivesChanged` and a `PassiveLabel` GUI element were created directly in Studio (plain Instances, not file-synced) — if `MapPassivesChanged` or `ShopGui.SelectorFrame.PassiveLabel` are ever missing after a fresh Studio session, they need recreating via `execute_luau`, not by editing a script.

**Live verification result**: real player kill of 3×100HP zombies on Grasslands granted exactly +30 cash (floor(100/10)×3, multiplier=1) — pipeline confirmed working end to end. `GetMultiplier("Cash")` independently confirmed 1.25 on Volcano repeatedly. Earlier in the same session, synthetic same-instant `DamageMobInstance(...)` test-kills (spawn + damage in one script call) produced confusing/inconsistent "no cash granted" results that looked like a real Combat bug — this was a false alarm, an artifact of the synthetic same-frame test method, not a real issue; a real player kill through normal gameplay worked correctly every time. Lesson: for this project's live Combat testing, prefer having the user actually kill a spawned mob over simulating a kill via direct DamageService calls - the synthetic path doesn't reliably mirror real gameplay's death-finalization timing.

**Phase 11 — Player-to-player weapon trading, built 2026-09-17.** Server-authoritative trading of primary weapons: `ServerScriptService/Trade`, `ReplicatedStorage/Trade`, `StarterPlayerScripts/UI/TradeController`. The interfaces are documented in `CONTRACTS.md`; what is NOT in the repo:

- **It ships switched OFF** (`TradeConfig.Enabled = false`). The gate is one specific test the user must run: stop a server between the journal decision and the apply, rejoin, and confirm recovery settles the exchange exactly once — in a TEST place, never production. Only after that does `Enabled` (or `AllowedTesterUserIds`) get flipped.
- **The riskiest part is not trading.** Phase 11 rewrote `DataService` to add session ownership (claim/heartbeat/release via UpdateAsync) plus `CommitAsync`/`ReadProfileAsync`. That touches EVERY player's save path, so a persistence regression would hit players who never trade. Test saving and loading independently of trading before publishing.
- Phases 9 (Rebirth) and 10 (Daily/Playtime Rewards) are done; the Talent Tree was **removed** on 2026-09-16 and must not be recreated unasked.
- The user explicitly said to **stop after Trading** — do not begin Monetization or another phase unprompted.

See [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/dimensions_edit_mode_verification|dimensions-edit-mode-verification]] for how this was compile-checked and previewed without a Play session.
