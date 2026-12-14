---
name: project-dimensions-roadmap
description: "Dimensions phase status (checked 2026-10-27): Phases 6-12 built (Gacha through Trading and Monetization); sales stay OFF behind 3 flags; TradeConfig.Enabled is true on disk; the vault's Roadmap.md is the live roadmap"
metadata:
  node_type: memory
  type: project
  originSessionId: 13645252-2aa7-4a09-9c16-d75485cb962f
  modified: 2026-11-02T22:08:29.799Z
---

The live roadmap is in the Obsidian vault: `03 Roadmap/Roadmap.md`, `Open items.md` and `Launch checklist.md` ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_obsidian_vault|reference-obsidian-vault]]). Update those after work.

**Focus from 2026-11-02:** the new Sketchfab guns are finished ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_weapon_signatures|dimensions-weapon-signatures]]); the work now is polishing the underlying VFX and SFX, some UI, and some models. This note keeps the decisions behind the early phases. The chicken-obby game's roadmap is separate ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_roadmap|project-roadmap]]).

**Phases (checked 2026-10-27):**
- Built: 6 Gacha (MachineController 3D presentation), 7 Inventory (the Arsenal, [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_popup_redesign|dimensions-popup-redesign]]), 8 Map Passives, 9 Rebirth, 10 Daily/Playtime Rewards, 11 Trading, 12 Monetization. Phase 7 was deferred on 2026-09-02 and built later.
- The Talent Tree was removed on 2026-09-16. Don't recreate it unasked.
- **Monetization (Phase 12, 2026-09-19):** `ReplicatedStorage/Monetization/MonetizationConfig` and `ServerScriptService/Monetization/PurchaseService`. Sales are OFF: `LiveSalesApproved`, `GachaPaidPathResolved` and `RebirthCashLossAccepted` are all false, and only the user flips them (vault Launch checklist). The newest product is RunCashDouble ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_run_recap_redesign|dimensions-run-recap-redesign]]).
- **Trading (Phase 11):** it shipped OFF pending an interruption drill: stop a server between the journal decision and the apply, rejoin, and confirm the exchange settles exactly once, in a TEST place. On 2026-10-27 `TradeConfig.Enabled` reads **true** on disk. Whether the drill was ever run isn't recorded, so ask before treating trading as safe.
- **Biggest risk:** Phase 11 rewrote `DataService` for session ownership (claim/heartbeat/release via UpdateAsync, plus `CommitAsync`/`ReadProfileAsync`). Every save goes through it. The 150 s kick on quick Play restarts is its session lock.

**Phase 8 notes (2026-09-02):** MapPassiveService resolves multiplier-only passives from `MapData.Maps[id].Passives`, checked against `ReplicatedStorage/Maps/MapPassiveTypes`. The RemoteEvent `MapPassivesChanged` and `ShopGui.SelectorFrame.PassiveLabel` were made in Studio, not synced; recreate them with execute_luau if they go missing.

**Testing lesson:** a synthetic same-frame spawn plus `DamageMobInstance` kill gave confusing "no cash" results that real kills never did. Prefer real kills, or an injected server Script driving the real modules (MCP `require` gets a separate module copy, see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_mcp_flakiness|project-mcp-flakiness]]).
