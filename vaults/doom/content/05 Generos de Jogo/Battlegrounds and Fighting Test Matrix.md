---
tags: [roblox, battlegrounds, fighting, testing, test-matrix, combat]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/add-rounds
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Battlegrounds and Fighting Test Matrix

These BATTLE cases are planned and unrun. Fighter values, roster size, spawn protection, round duration, team rules, and rewards are proposals. Do not mark a case passed without a named build and stored evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| BATTLE-01 | Queue, select fighter, spawn, fight, finish a round, open results, rematch | Each phase occurs once in order; one server result and one reward per MatchId/round | Server & Clients; record MatchId, phase revision, roster, result ID, screenshots |
| BATTLE-02 | Join/leave during queue, fighter select, countdown, active, and results; disconnect a 1v1/team player | Roster lock, spectator, forfeit/continue, and committed-result rules apply without duplicate winner/reward | Multi-client; join phase, roster, disconnect time, outcome, cleanup |
| BATTLE-03 | Send valid, duplicate, stale, wrong-fighter, dead-player, and out-of-phase move requests | Server accepts only an eligible current action; old MatchId and repeated request cannot affect state | Server/security; action ID, ability ID, phase, cooldown, accept/reject reason |
| BATTLE-04 | Compare attack startup, active window, recovery, range, block/dodge, hit trades, and repeated hitboxes | Each move follows its spec; one target is not hit multiple times unless designed; response/counterplay is readable | Multi-client/latency; capture timestamps, hitbox, target, health revision, animation frame |
| BATTLE-05 | Try client-authored damage, hit marker, position, stun, score, knockout, or reward | Client claims do not change authoritative state; only validated server outcomes replicate | Multi-client/security; request payload, server log, health/score/result revision |
| BATTLE-06 | Test simultaneous knockout, timeout tie, ring-out, arena hazard, and team/assist scoring | Terminal winner/tie and contribution rules are deterministic and emit one result snapshot | Server & Clients; event order, score, result rule, reward ID |
| BATTLE-07 | Attack each spawn route, respawn repeatedly, pause/return, and spectate near the arena | Spawn protection and camera/route rules prevent immediate unavoidable hits; spectator cannot interact | Multi-client; spawn transforms, protection state, damage, camera/spectator actions |
| BATTLE-08 | Play on touch, desktop, and controller with large text, contrast, reduced motion, and muted audio | Core actions, hit/block/status/result cues, focus, and safe areas remain usable and readable | Device Emulator/controller; bindings, accessibility preferences, screenshots |
| BATTLE-09 | Compare 1v1, FFA, team/objective, and selected short/long set variants under latency | Mode rules remain fair; queue-to-finish, rematch, disconnect, and correction data guide pacing | Multi-client/network simulation; roster, latency, duration, outcome, rematch |
| BATTLE-10 | Review fighter selection, paid/cosmetic unlocks, combat results, and published analytics | Cosmetic changes do not alter combat; paid effects are described; event schema matches server commits | Decision review + eligible published analytics; offer text, event schema, result ledger, dashboard |

The matrix contains no passing results. Follow [[Workflow - Build and Verify a Roblox Battlegrounds Fighter]] before a future combat build.

**Back:** [[Genres Index]]

