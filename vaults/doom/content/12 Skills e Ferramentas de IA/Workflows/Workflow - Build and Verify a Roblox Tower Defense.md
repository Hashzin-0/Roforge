---
tags: [workflow, roblox, tower-defense, genre]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/production/game-design/balance-virtual-economies
  - https://create.roblox.com/docs/production/analytics/economy-events
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Roblox Tower Defense

## Goal

Design, build, and verify a tower-defense loop with readable routes, meaningful defense choices, authoritative round outcomes, and evidence-based pacing across supported inputs.

## Tools

- A written game brief and versioned rules for map, players, towers, enemies, phases, and rewards
- A recoverable Roblox Studio project, server/client test setup, Output, and device/input coverage
- [[Tower Defense Balance Math and Wave Budgeting]], [[Roblox Tower Defense Balance Worksheet Template]], and [[Tower Defense Genre Test Matrix]]
- The specific build recipes and system contracts linked from [[Tower Defense]]
- A test log with build/config revision, phase, request/result IDs, balance snapshots, and screenshots

## Steps

1. **Choose a small testable format.** Select lane, open-board, fixed-pad, solo/co-op, round length, and loss condition. Record which are decisions and which are hypotheses. **Done when:** a one-page rules brief names the intended player count, board interaction, win/loss, and the first session goal.
2. **Define lifecycle and recovery.** Specify hub, briefing, build, intermission, wave, clear/fail, results, roster lock, late join, leave, rejoin, and cleanup policies with match IDs. **Done when:** every phase has allowed actions and every departure point has an explicit recovery or reset behavior.
3. **Greybox route and board.** Mark spawn, ordered route, objective, legal build regions, bounds, camera, and readable landmarks. Check route progress and crossing points. **Done when:** a player can identify the route, objective, and placement area from the actual gameplay camera without relying on color alone.
4. **Write catalogs and data contracts.** Define tower IDs, role, cost, range, target priority, cadence, damage/status effects, upgrade path, enemy IDs, route/speed/health, and wave groups. Separate persistent profile fields from round state. **Done when:** server-owned configuration and state schemas cover one complete clear and failure path without relying on client-supplied prices or stats.
5. **Implement server requests and placement.** Create client previews and requests for place, upgrade, sell, target mode, ready, and fast-forward; validate phase, permission, ID, catalog revision, location, overlap, capacity, currency, and rate server-side. **Done when:** valid requests produce one authoritative result and forged, duplicate, stale, or invalid requests leave shared state unchanged.
6. **Implement route, attacks, and wave resolution.** Add scheduled spawns, stable route progress, tower targeting/attack cadence, damage, status effects, leak handling, objective health, and terminal states. Track future spawns separately from living enemies. **Done when:** wave clear waits for the schedule and all enemies to be terminal, while loss and same-update kill/leak precedence match the written rule.
7. **Connect economy and progression.** Record starting funds, gameplay sources, placement/upgrades/sinks, sell rules, result rewards, durable unlocks, and save failure/retry behavior. **Done when:** a versioned ledger reconciles every accepted transaction and a duplicate or rejected operation grants or charges nothing extra.
8. **Build screens and input paths.** Add hub/party, shop, placement preview, selected tower, target/upgrade controls, wave/objective HUD, pause/spectate, and results. Support touch, pointer, and gamepad, plus readable and non-audio/non-color cues. **Done when:** a player can complete all primary actions on each supported input and recover focus after panels open/close.
9. **Instrument and run planned tests.** Run [[Tower Defense Genre Test Matrix]] and the target-specific matrix when applicable; capture first placement, wave timing, player choices, leaks, failure causes, peak enemy load, and client/server performance. **Done when:** each attempted case has a named build/config revision, mode, expected/actual result, and preserved evidence; unrun cases remain explicitly unrun.
10. **Tune and review offers.** Change one pacing or balance variable at a time; compare repeated runs before/after. Review any paid offer for truthful description and gameplay impact; use server-confirmed event instrumentation and eligible published analytics for economy validation. **Done when:** every adopted change has evidence, unresolved design decisions remain visible, and no planned case is marked passed without a run.

## Quality checks

- Server owns money, placement, tower stats, target choice, attack results, enemy progress, leaks, objective health, wave results, and rewards.
- Raycast and overlap queries have deliberate filtering, stable IDs, deduplication, and exact gameplay checks where a broad-phase shape is insufficient.
- Screen actions explain disabled state and remain usable with all target inputs and accessibility settings.
- Enemy and round state are cleaned after terminal results; the next round uses a new match/config revision.
- Difficulty and economy changes are measured across early, middle, late, clear, and failure paths.

## Pitfalls

- Declaring a roster or wave curve balanced from calculations without repeatable runs.
- Clearing a wave before all scheduled groups have spawned.
- Trusting a client placement transform, cost, enemy hit, damage, or result.
- Using bounding-box overlap as exact range when the design needs point/footprint precision.
- Saving temporary round state as durable progression without specifying recovery.
- Testing only mouse/keyboard or a low-pressure wave.
- Treating a Studio economy event call as proof of published analytics ingestion.

## Lessons from tests


**Back:** [[Workflow Index]]
