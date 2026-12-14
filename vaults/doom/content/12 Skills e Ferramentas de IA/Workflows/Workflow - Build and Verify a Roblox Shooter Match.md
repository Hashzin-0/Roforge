---
tags: [roblox, workflow, fps, shooter, multiplayer, testing]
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
# Workflow - Build and Verify a Roblox Shooter Match

## Goal

Build one shooter mode with readable match phases, validated combat, fair routes, cross-device controls, and server-confirmed results. Weapon, map, and pacing values remain hypotheses until tested. Start with [[FPS and Shooters]] and [[FPS and Shooters Test Matrix]].

## Tools

- Roblox Studio server/client, multi-client, network-simulation, device-emulator, and controller testing modes
- [[FPS and Shooters]], [[FPS and Shooters Test Matrix]], [[FPS Port Match Vertical Slice]]
- [[Combat, Hitboxes, and Guns]], [[FPS Recoil Spread and Shot Contracts]], [[Rounds, Intermissions, and Match State]]
- [[Arena and FPS Map Flow]], [[Menu, Lobby, Loadout, and Deploy Screens]], [[FPS Reticle and Shot Feedback]]
- Build/map revision, MatchId/LifeId, server logs, screenshots, latency profile, and decision register

## Steps

1. **Choose one shooter mode.** Pick duel, objective round, respawn, elimination, PvE, co-op, or another format and define the win/result rule. **Done when:** mode, player count, first-match goal, result, and unresolved choices are written.
2. **Specify match and roster phases.** Map party/queue, lobby, loadout, deploy, active, death/respawn/spectate, result, cleanup, late join, disconnect, and rejoin. **Done when:** each phase has one owner, one entry/exit condition, and an explicit roster/result outcome.
3. **Define the combat contract.** Select one weapon, input schema, shot/action ID, fire cadence, ammo/reload, hit policy, damage, and feedback source. **Done when:** client prediction and server-confirmed combat/result fields are separated in writing.
4. **Greybox a fair test map.** Add spawns, route choices, objective, cover, boundaries, return/spectator areas, and landmarks. **Done when:** all teams can reach relevant play space without a dominant unavoidable spawn sightline.
5. **Implement server validation.** Check phase, alive LifeId, team, equipped weapon, ammo, cadence, range/origin, ray obstruction, target, and duplicate shot/result requests. **Done when:** malformed, stale, obstructed, repeated, and unauthorized actions do not alter health, score, or reward.
6. **Build screens and result feedback.** Add mode/party, lobby/loadout, deploy, combat HUD, reticle/ammo/objective, death/spectate, scoreboard/results, and return surfaces. **Done when:** players know the objective, next action, confirmed result, and rejoin/return rule at every phase.
7. **Bind accessible cross-device controls.** Map fire, aim, reload, switch, interact, scoreboard, and menu; test prompts/focus, safe areas, and authorized minimap data. **Done when:** touch, desktop, and controller can complete the first match path with usable text and no sound/color-only instruction.
8. **Tune map, feel, and pacing.** Measure spawn-to-cover/objective, sightlines, engagement time, recoil/camera, damage and match duration; vary one value at a time. **Done when:** each tuning choice has a build revision, device, test question, and recorded evidence.
9. **Run SHOOTER cases and review analytics.** Execute [[FPS and Shooters Test Matrix]] across clients and network conditions; inspect custom events only in an eligible published experience. **Done when:** each case has actual evidence or remains planned/unrun and results use the same MatchId/LifeId contract.
10. **Review progression and release.** Check cosmetic/ability unlock effects, paid descriptions, content maturity, and next iteration. **Done when:** current disclosure matches the final experience, competitive impact is explicit, and the next decision is supported by observed results.

## Quality checks

- MatchId, round revision, LifeId, roster, weapon, shot, objective, and result identities cannot cross-contaminate after respawn/rejoin.
- Server authority and client presentation are distinct; accepted damage, score, and reward cannot come from client claims.
- Spawn, objective, cover, and return routes are readable and tested from both teams.
- HUD/minimap expose only data allowed by the selected mode.
- Touch, desktop, and gamepad complete the needed action path and respect accessibility settings.
- Every mode defines late join, reconnect, disconnect, draw, death, and result policies.
- Weapon, map, time-to-kill, round length, and spawn-protection choices stay untested until measured.
- Planned tests remain unrun until evidence is recorded; published analytics are not inferred from Studio.

## Pitfalls

- Treating the laser-tag tutorial's sample blaster or three-lane map as a required shooter architecture.
- Allowing a client hit marker, timer, ammo claim, target ID, or damage amount to become the server result.
- Letting stale shot/death feedback from one LifeId update a new life or round.
- Making one spawn route a direct, repeatable attack on the other team's spawn.
- Showing enemy markers without a mode rule that permits them.
- Designing mouse aim first and assuming the same combat can be used on touch or controller without measured changes.
- Adding strong paid combat advantages before testing fairness and clearly describing their effect.
- Claiming the target port FPS is verified because reusable recipes exist.

## Lessons from tests

**Back:** [[Workflow Index]]
