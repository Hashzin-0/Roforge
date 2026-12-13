---
tags: [roblox, party-games, testing, test-matrix, minigame]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/add-rounds
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/production/analytics/event-types
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Party Games Test Matrix

These cases are planned and unrun for the first short-round party-game rotation. All player counts, durations, scoring rules, rewards, and repeat policies are proposals. Do not mark a case passed without a named build and stored evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| PARTY-ROUND-01 | Enter the hub, join Ready, receive the minigame briefing, and start a round | Each phase appears once in order; objective and controls are clear before active play | Server & Clients; record phase/revision, timing, screenshot, and round ID |
| PARTY-ROUND-02 | Send duplicate Ready/start requests and invalid-phase requests | Server accepts one valid transition and rejects stale/duplicate requests without assigning another round | Multi-client/security; capture request IDs and server state |
| PARTY-ROUND-03 | Score from valid and invalid sources, including a client claiming the final score | Only server-validated in-round events change score; client-authored winner/reward is ignored | Server test; record event source, player, score revision, and result |
| PARTY-ROUND-04 | Finish with a clear winner, an exact tie, and same-time score events | Documented tie rule is deterministic and gives one result/reward per round | Multi-client; record event times, stable IDs, scores, outcome, reward IDs |
| PARTY-ROUND-05 | Disconnect the leader, a teammate, and all participants during a round | Selected continuation/forfeit/abandon rule is applied without stale winner or reward | Multi-client; capture roster, phase, result, and cleanup |
| PARTY-ROUND-06 | Join during briefing, active play, and results | Late-join policy is followed; the player receives a readable wait/spectator/next-round state | Multi-client; record join phase, permissions, view, and next action |
| PARTY-ROUND-07 | Play the proposed minigame rotation for multiple rounds | Skill variety, team sizes, repeat protection, and arena transitions follow the rotation sheet | Server & Clients; record sequence, ID, skill, duration, and player count |
| PARTY-ROUND-08 | Play on touch, desktop mouse/keyboard, and controller with large text, reduced motion, and muted audio | Controls, rules, time, score, spectator, and results remain accessible and use the same game rule | Device/Controller Emulator; record input, preferences, focus, and screenshots |
| PARTY-ROUND-09 | Compare completion, early leave, tie, rematch, and queue funnel events by minigame ID/device | Analytics reflect committed outcomes and use only the defined bounded fields | Analytics event review; compare server log, event payload, and dashboard/view events |
| PARTY-ROUND-10 | Compare cosmetic-only offers with a proposed gameplay perk in a controlled balance review | Offer value and any competitive effect are disclosed; no hidden paid scoring change remains | Decision review/playtest; record item, effect, exposure, score impact, and target decision |

The matrix contains no passing results. See [[Workflow - Design and Verify a Roblox Party Minigame Round]] before the future build.

**Back:** [[Genres Index]]
