---
tags: [roblox, tower-defense, testing, test-matrix, genre]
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
# Tower Defense Genre Test Matrix

These TDGEN cases are planned and unrun. They describe genre-level behavior, not measured results for the Toy Room target. Record build/configuration revision, test mode, server/client evidence, and expected versus actual outcomes before marking any case passed.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TDGEN-01 | Join as a new player; inspect the route/objective/build areas, place a starter tower, resolve one wave, and return to preparation | The first useful action is understandable; authoritative state and visible feedback agree through the loop | Server & Clients; build revision, phase/event log, screenshots, time to first placement |
| TDGEN-02 | Forge tower ID, cost, pad/transform, phase, owner, upgrade level, target mode, damage, reward, and wave-complete requests; replay and spam valid-shaped payloads | Server derives catalog values and validates context, type, ownership, range, timing, and rate; invalid requests do not mutate shared or durable state | Multi-client/security; request/result IDs, rejection reasons, wallet/profile/revision before and after |
| TDGEN-03 | Place on valid and invalid lane/pad/board locations; overlap footprints; race two requests for one cell; test pointer raycast with filtered and excluded geometry | Server accepts only eligible non-overlapping placement once; client preview never confirms a purchase by itself | Server & Clients, touch and pointer; accepted pad IDs, query filters, footprint data, currency and tower counts |
| TDGEN-04 | Exercise each target priority with enemies that differ in route progress, health, distance, eligibility, and tie fields; remove a target before attack resolution | The documented deterministic rule selects only a live in-range legal target; stale targets cannot receive damage or duplicate attacks | Server & Clients; enemy stable IDs, route/health/distance, attack IDs and timestamps |
| TDGEN-05 | Start a wave with delayed final groups; test boss state, simultaneous last kill and leak, objective zero, departure, and repeated terminal events | Pending spawns prevent premature clear; same-update precedence is deterministic; each enemy terminal, leak, result, and reward transition resolves once | Multi-client/server; wave schedule revision, spawn/terminal IDs, objective health, result and reward IDs |
| TDGEN-06 | Compare starting funds, accepted kill/clear rewards, leaks, placement, upgrades, sales, and consumables across a clear and a loss | The ledger matches authoritative balance changes; choices remain visible and explainable; changes are tied to the tested version | Server playtest; per-wave source/sink ledger, wallet timeline, tower choices, loss/clear outcome |
| TDGEN-07 | Join late, leave during build/wave/results, rejoin under the selected policy, and begin a second round | Roster and recovery policy is consistent; no prior-round enemy, tower, currency, objective, connection, or reward state leaks into the next match | Multi-client/data test; match IDs, roster revisions, profile revision, cleanup log, result IDs |
| TDGEN-08 | Play build, selection, target mode, upgrade, pause/spectate, and results using touch, mouse/keyboard, and gamepad; change preferred input and accessibility settings | Core actions remain reachable; prompts update; focus returns predictably; threat/objective information has readable non-color and non-audio alternatives | Device Emulator/controller/accessibility settings; action path, screenshots, text/contrast/motion settings |
| TDGEN-09 | Compare lane, open-board, fixed-pad, co-op, solo, short-round, endless, and boss-focused variants while changing one pacing variable | Format choice is based on measured comprehension, first-placement time, wave abandonment, build diversity, loss cause, and replay behavior; no variant is declared best from assumptions | Repeated playtests/experiment; variant and config IDs, cohort, durations, funnel and feedback evidence |
| TDGEN-10 | Review durable progression, cosmetic/enhancement offers, earned versus purchased resources, and planned gameplay/economy event schema | Offer description matches actual value; competitive impact is deliberately measured; round rewards and sinks are server-confirmed; production analytics limits are documented | Design review + eligible published analytics; offer copy, policy review, event schema, server evidence |

All ten cases remain planned/unrun; this matrix has zero passing rows. Roblox economy events are server-only and unavailable in Studio, so a Studio run cannot verify their published dashboard ingestion. For the Toy Room target, also run the narrower cases in [[Toy Room TD Test Matrix]] after the required Studio build exists.

**Back:** [[Genres Index]]
