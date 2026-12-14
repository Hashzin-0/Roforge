---
tags: [roblox, horror, testing, test-matrix, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Horror Test Matrix

These HORROR cases are planned and unrun. Threat perception, detection, cue lead time, chase length, puzzle count, loss, and rejoin rules are game-specific proposals. Do not mark a case passed without a named build revision and stored evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| HORROR-01 | Join a fresh session; follow briefing, objective, first clue, safe moment, exit, and results | The player learns the goal and one threat response; phases and terminal result occur once | Server & Clients; session/revision, phase log, first-session screen capture |
| HORROR-02 | Join before start, during active play, after a teammate disconnects, and after committed results | Roster lock, spectator or safe join, rejoin expiry, and result persistence match the published policy | Multi-client; SessionId, roster revision, join/disconnect phase, result revision |
| HORROR-03 | Move through patrol, notice, investigate, warning, chase, attack, search, and recovery; vary line of sight and distance | Threat transitions follow the written detection/LOS rules, and each actionable attack has a readable warning and response | Server & Clients; threat state, target, distance/LOS, cue and attack timestamps |
| HORROR-04 | Hide in valid and invalid locations; break line of sight; enter a safe zone; leave during pursuit | Hiding, safe-zone, target-loss, pursuit-abandon, and re-entry behavior match the contract without an untelegraphed hit | Multi-client; threat target/state, zone, player status, damage and reset revisions |
| HORROR-05 | Trigger simultaneous puzzle, pickup, exit, repeated interaction, stale SessionId, and out-of-range requests | Only a current, eligible, in-range server-accepted action changes puzzle, item, door, or exit state; duplicate grants occur zero times | Server/security; request IDs, object/session IDs, accept/reject reason, state revision |
| HORROR-06 | Down or eliminate one player; attempt rescue, retreat, retry, spectate, and disconnect during death/results | Rescue window, loss snapshot, spectator limits, retry eligibility, and committed reward/result are deterministic and visible | Multi-client; player state, rescue timer, loss snapshot, result/reward IDs |
| HORROR-07 | Mute sound, lower effects/music independently, increase text, change contrast/color reliance, and enable reduced motion/transparency | Every required threat/objective cue and action remains available through a non-audio route with usable text and controls | Device Emulator/accessibility settings; settings, prompts, cue screenshots, action log |
| HORROR-08 | Play the same route on touch, desktop, and gamepad; inspect camera, prompts, safe areas, hiding and item actions | Input prompts follow the active device; no essential action depends on inaccessible rapid input; the objective and escape route stay readable | Device Emulator/controller; device/input, focus path, screen capture, interaction results |
| HORROR-09 | Compare investigation, chase/escape, hide-and-seek, episodic, and co-op variants with short/long quiet intervals and one/two threat events | Results identify comprehension, completion, down/death, quit phase, and replay differences; no variant is presumed best before evidence | Multi-client/pacing playtest; build/mode, timing, party, funnel events, feedback |
| HORROR-10 | Review offer descriptions, continue/revive behavior, fear/violence intensity and frequency, and a published analytics schema | Purchases describe their effect, content answers match the final experience, and custom events represent server-confirmed outcomes only | Decision review + eligible published analytics; offer copy, questionnaire answers, event schema and dashboard |

The matrix has no passing results. Follow [[Workflow - Build and Verify a Roblox Horror Experience]] before a future horror build. Analytics custom events must be verified in an eligible published experience; Studio alone cannot establish that dashboard behavior.

**Back:** [[Genres Index]]
