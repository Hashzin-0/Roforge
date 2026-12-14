---
tags: [roblox, obby, testing, test-matrix, checkpoints, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/SpawnLocation
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Obby Test Matrix

These OBBY cases are planned and unrun. Stage count, difficulty curve, checkpoint spacing, retry values, co-op policy, and pacing are proposals. Do not mark a case passed without a named build and stored evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| OBBY-01 | New player selects a course, reads controls, attempts the first taught skill, reaches checkpoint, and continues | One clear action is taught before a new demand; checkpoint and next step are understood | Server & Clients; capture stage/revision, attempts, timing, screenshot |
| OBBY-02 | Touch checkpoints in order, repeat an old one, skip a gate, hit a later checkpoint out of order | Only the correct expected checkpoint advances progress; duplicate/stale contact does not change it | Multi-client/security; record gate IDs, accepted revision, position, and rejection |
| OBBY-03 | Fall before/after checkpoint, reset twice, disconnect, and rejoin same/different server | Reset restores last accepted safe checkpoint; rejoin respects CourseId/revision and does not invent progress | Server & Clients; capture checkpoint, transform, attempt, course version, and state |
| OBBY-04 | Try main route, optional branch, shortcut, out-of-bounds fall, and finish without final gate | Optional path rejoins intentionally; no skip or hidden fall grants false stage/finish/reward | Multi-client; record route branch, gates, finish acceptance, and result ID |
| OBBY-05 | Test moving platforms, kill planes, narrow landings, collisions, and respawn across avatar scale | Collision and landing margins match authored intent; no snag, false landing, or spawn inside hazard | Device/multi-client; capture avatar scale, physics, route and screenshots |
| OBBY-06 | Compare first-time and returning players across teach/repeat/combine/master sections | Difficulty increases through understood skills; failures identify one learnable demand, not an unexplained spike | Playtest; record obstacle skill, attempts, completion, and participant experience level |
| OBBY-07 | Complete linear, branching, tower, time-trial, or selected co-op format | Mode rules, late join, partner progress, timer, finish, and next action match the specification | Server & Clients; record mode, roster, branch, duration, result, and cleanup |
| OBBY-08 | Use touch, desktop, and controller; test safe area, focus, large text, contrast, reduced motion, and mute | Movement, retry, route cues, and results remain accessible on each supported profile | Device Emulator/controller; capture bindings, preferences, screenshots, and issues |
| OBBY-09 | Compare retry and completion funnels after one deliberate checkpoint or cue change | Analytics and attempt logs reflect server-accepted stage progress; pacing choice follows measured completion/retry data | Eligible published analytics review; capture course revision, schema, time window, and logs |
| OBBY-10 | Review cosmetic rewards, optional stage skip, verified time, and leaderboard result | Offers are clear; skipped content is not represented as earned or as a verified course time | Decision review + server test; capture policy, receipt/result ID, completion evidence |

The matrix contains no passing results. Follow [[Workflow - Build and Verify a Roblox Obby]] before a future obby build.

**Back:** [[Genres Index]]

