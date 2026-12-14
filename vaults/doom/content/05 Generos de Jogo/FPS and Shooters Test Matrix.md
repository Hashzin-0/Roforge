---
tags: [roblox, fps, shooters, testing, test-matrix, multiplayer]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/implement-blasters
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/projects/cross-platform
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/studio/testing-modes
---
# FPS and Shooters Test Matrix

These SHOOTER cases are planned and unrun. Weapon damage, cadence, hit-time, map routes, match length, spawn protection, and score rules are proposals until measured. The target port has its own separate FPS Port Test Matrix.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| SHOOTER-01 | Join a fresh party, enter lobby/loadout/deploy, play active and death states, finish a round/match, view results, and return | Each phase and terminal result occurs once; HUD and server MatchId/round state agree | Server & Clients; MatchId, roster, phase/revision, result ID, screenshots |
| SHOOTER-02 | Join/leave during queue, loadout, countdown, active play, death, spectate, and results; disconnect an opponent/teammate | Roster lock, late join, forfeit/tie, rejoin and committed-result rules match the stated mode | Multi-client; phase, roster revision, disconnect/rejoin time, score/result |
| SHOOTER-03 | Submit valid, duplicate, stale, out-of-phase, dead-life, unequipped-weapon, malformed, and over-rate shot requests | Server accepts only a current eligible action; stale LifeId/MatchId and repeated shot IDs cannot change damage or score | Server/security; request ID, weapon/life/round, accept/reject reason, health revision |
| SHOOTER-04 | Test raycast/obstruction, aim origin, hit result, ammo, reload, cadence, target eligibility, team, and simultaneous lethal hits | Server applies the selected hit policy once; client feedback distinguishes predicted and confirmed hit/result | Multi-client/network simulation; shot timing, ray result, action/health revisions, latency |
| SHOOTER-05 | Measure travel, cover, objective time, sightlines, flank, spawn protection and recovery from each spawn | Routes provide meaningful choices; no direct unavoidable spawn fire or invalid boundary path dominates | Server & Clients/greybox; map revision, spawn paths, timestamps, view captures |
| SHOOTER-06 | Compare duel, objective, respawn, elimination, PvE, co-op and selected short/long match variants | Results reveal first-match comprehension, engagement/objective use, quit phase and rematch; no format/duration is presumed best | Multi-client/playtest; mode, roster, map, completion/death, funnel, feedback |
| SHOOTER-07 | Use desktop, touch, and controller for fire/aim/reload/interact/menu; test reticle, safe areas, minimap authorization and gamepad focus | Essential actions and legal information are usable on each device; unauthorized enemy markers never appear | Device Emulator/controller; input family, focus path, marker set, screen captures |
| SHOOTER-08 | Enable larger text, contrast/color settings, sound mute, preferred transparency, and reduced motion during combat/results | Objective, hit/death, teammate, and result information remains readable without color/audio reliance or forced motion | Accessibility settings/device test; setting values, screenshots, cue/action outcomes |
| SHOOTER-09 | Review weapon/operator unlocks, paid effects, cosmetics, season rewards, and loss/disconnect handling | Offer descriptions match effects; combat influence and result policy are explicit and do not bypass the selected competitive rules silently | Decision review + server log; offer copy, ownership/effect states, reward/result IDs |
| SHOOTER-10 | Review violence/maturity answers, source-linked mode decisions, and published server event schema | Content disclosures match the final game; custom events follow committed server match/combat/objective outcomes | Decision review + eligible published analytics; questionnaire answers, schema, event trace/dashboard |

The matrix has no passing results. Follow [[Workflow - Build and Verify a Roblox Shooter Match]] for a generic shooter, and use the separate target matrix for the port FPS. Custom event dashboards cannot be verified in Studio alone.

**Back:** [[Genres Index]]
