---
tags: [roblox, racing, testing, test-matrix, vehicles, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/server-authority/techniques
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Racing Test Matrix

These RACE cases are planned and unrun. Course dimensions, checkpoint spacing, vehicle tuning, race durations, tie policy, and player/rejoin behavior are proposals. Do not mark a case passed without a named build and stored evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| RACE-01 | Enter garage, select mode/course/vehicle, queue, grid, countdown, complete a race, and open Results | One valid phase sequence and one terminal result/reward per RaceEntryId; the next action works | Server & Clients; capture RaceId, phase/revision, roster, screenshots, and result |
| RACE-02 | Join during grid lock/countdown/active/results; disconnect before start and mid-race; rejoin same and different servers | The written roster and rejoin policy applies; no duplicate entry, placement, result, or reward | Multi-client; capture join time, server, entry, phase, outcome, and cleanup |
| RACE-03 | Cross gates in order, skip one, cross an old gate, repeat a gate, reverse through the finish, and touch finish before final gate | Only ordered valid progress counts; stale/duplicate/skipped gates cannot finish the entry | Server & Clients/security; capture gate IDs, accepted progress, transforms, and rejection reason |
| RACE-04 | Fall, flip, miss a turn, use a shortcut, and recover at different points/speeds | Recovery returns to the last accepted gate, preserves only valid progress, and never shortens the route by skipping validation | Device & multi-client; record checkpoint, recovery transform, cooldown, time loss, and course screenshot |
| RACE-05 | Cross finish at normal speed, cross twice, submit a client time/placement, tie at result precision, and cross after DNF | Server commits one outcome from accepted route state; tie and DNF policy is deterministic and duplicate claims do not alter the snapshot | Server & Clients/security; capture server race time, precision, entry, terminal revision, and reward ID |
| RACE-06 | Test solo driver, passenger-first seating, owner transfer, disconnect, collision, and owner reset | Chosen vehicle ownership/input model behaves as designed; a client cannot award itself progress or finish from manipulated physics alone | Multi-client/ownership visualization; capture owner, input, server route state, jitter, and Output |
| RACE-07 | Compare local play with simulated delay, jitter, packet loss, and client/server correction while cars are adjacent | Relative car display, steering response, gate acceptance, and ranking stay within the declared fairness tolerance | Multi-client/network simulation; record latency profile, input accept/drop diagnostics, positions, and accepted result |
| RACE-08 | Drive on touch, desktop, and gamepad; switch preferred input mid-race; test large text, contrast, muted audio, and reduced motion | Drive/recover/menu actions remain available, focus and safe areas work, and route/result information never depends on sound, color, or motion alone | Device Emulator/controller; capture bindings, screenshots, preferences, and accessibility issues |
| RACE-09 | Run sprint, circuit, time-trial, and (if selected) relay variants across the proposed duration range | Each mode states its rules and result clearly; measured queue/start/race/recovery/return timing supports a chosen pacing value | Server & Clients; capture mode, player count, duration distribution, DNF, restart, and queue return |
| RACE-10 | Complete, abandon, recover, tie, and rematch with cosmetic rewards and analytics enabled in an eligible published test | Rewards follow the disclosed policy once; server events match committed outcomes and use bounded fields without per-frame input data | Server + published analytics review; record event schema, dashboard window, outcome, device, and reward ID |

The matrix has no passing results. Follow [[Workflow - Build and Verify a Roblox Racing Experience]] before a future race build.

**Back:** [[Genres Index]]
