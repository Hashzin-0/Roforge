---
tags: [roblox, maps, procedural-generation, testing, test-matrix]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/datatypes/Random
  - https://create.roblox.com/docs/parts/procedural-models
  - https://create.roblox.com/docs/characters/pathfinding
  - https://create.roblox.com/docs/reference/engine/classes/PathfindingService
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/workspace/streaming/techniques
  - https://create.roblox.com/docs/performance-optimization
  - https://create.roblox.com/docs/studio/testing-modes
---
# Procedural Map Test Matrix

These PROC-MAP cases are planned and unrun. No generated map in this vault has been built or tested. Each run must name seed, generator version, configuration revision, test mode, and evidence. A passing seed does not prove the entire input range is valid.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| PROC-MAP-01 | Generate the same seed/config/generator revision repeatedly on the trusted match owner | The canonical room graph and module transforms match; logs identify every input that affected layout | Server test; seed/config/generator IDs, graph hash, ordered module IDs |
| PROC-MAP-02 | Change one cosmetic-only random stream while keeping topology stream/input fixed | Gameplay route, objective, collision, and spawn layout remain unchanged | Server + client comparison; topology hash, decoration revision, screenshots |
| PROC-MAP-03 | Force invalid sockets, missing modules, overlapping footprints, impossible bounds, and disconnected graph candidates | Validator identifies the failed constraint and retries only within a finite limit; no partial invalid map enters play | Unit/server test; candidate IDs, constraint errors, retry count, fallback decision |
| PROC-MAP-04 | Test narrow doors, low ceilings, jumps, slopes, agent variants, and blocked generated passages | Required agent profiles can physically traverse each required route, or the candidate is rejected | Server/Studio navigation visualization; agent parameters, PathStatus, route evidence |
| PROC-MAP-05 | Try spoofed client seed, module list, transform, objective, spawn, or reward location inputs | Server chooses or validates the accepted seed/layout; forged layout data cannot alter match geometry or reward state | Multi-client/security; client payload, accepted match descriptor, server logs |
| PROC-MAP-06 | Join two or more clients during and after generation; compare module IDs, transforms, collision, and route/objective state | All clients share one authoritative gameplay layout; local cosmetic decoration cannot change collision or objective state | Server & Clients; match ID, client snapshots, stream state, screenshots |
| PROC-MAP-07 | Stream out and back in around spawn, branch, objective, and return routes; rejoin during the chosen session policy | Gameplay remains valid with missing client descendants; required gameplay area loads before actions/round start; rejoin uses the same match layout or documented reset | Multi-client/device emulation; stream events, match/seed revision, load timing |
| PROC-MAP-08 | Generate at maximum supported module count and worst-case query/retry settings on target device/server profiles | Generation time, memory, instances, queries, and frame/server metrics stay inside recorded project budgets | Device Emulator + target hardware/server profiling; budget table and captures |
| PROC-MAP-09 | Test boundary and historical failing seeds, missing content, generation timeout, and unsupported generator version | The system terminates, records the cause, uses a valid fallback or fails safely, and never starts a broken round | Server test; failure code, seed/version, fallback layout, phase transition |
| PROC-MAP-10 | Compare multiple fixed seed sets for route length, landmarks, resource distribution, difficulty, and player comprehension | Variation stays within design bounds and remains fair/readable; changes are evaluated across the seed corpus, not a single showcase map | Repeated playtests; seed corpus, config, metrics, screenshots, player feedback |

All ten cases remain planned and unrun, with zero passing cases. Use [[Workflow - Generate and Verify a Roblox Map]]; document any newly discovered failing seed as a regression case.

**Back:** [[Maps and Level Design Index]]
