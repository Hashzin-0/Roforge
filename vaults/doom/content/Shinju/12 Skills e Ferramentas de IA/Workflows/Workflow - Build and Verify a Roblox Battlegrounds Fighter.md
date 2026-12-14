---
tags: [roblox, workflow, battlegrounds, fighting, combat, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/add-rounds
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/projects/server-authority/techniques
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Roblox Battlegrounds Fighter

## Goal

Build one fair arena match with a readable fighter kit, server-accepted combat results, clear round transitions, and working device controls. Use [[Battlegrounds and Fighting]] and [[Battlegrounds and Fighting Test Matrix]]. All move, balance, roster, and timing values remain hypotheses until tested.

## Tools

- Roblox Studio server/client, multi-client, device, and network simulation modes
- [[Battlegrounds and Fighting]], [[Battlegrounds and Fighting Test Matrix]], [[Rounds, Intermissions, and Match State]]
- [[Combat, Hitboxes, and Guns]], [[Tools, Abilities, and Cooldowns]], [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]]
- [[Gamepad and Console UI Navigation]], [[Workflow - Verify Gamepad UI Navigation]]
- Server/client logs, combat event ledger, remote budget diagnostics, screenshots, and decision register

## Steps

1. **Choose a format and win rule.** Pick 1v1, FFA, team, objective, or training; define roster, win, timeout, ring-out, disconnect, and result behavior. **Done when:** no match-ending condition is implicit.
2. **Build one fighter kit.** Specify movement, attack, defense, special, cooldown, resource, startup/active/recovery, range, and counterplay. **Done when:** each action has a role, readable tell, and server rule.
3. **Greybox one arena.** Mark spawns, center, boundaries, routes, camera clearance, and spectator area. **Done when:** attacks and ring-out threat are readable from all supported cameras.
4. **Write the match state contract.** Define MatchId, round generation, roster lock, team/fighter IDs, phase, score, terminal result, rejoin, and cleanup. **Done when:** duplicate/stale events and every join/departure phase have a written outcome.
5. **Choose the combat authority model.** Document server authority or client-responsive movement with server-validated combat; define predicted presentation, accepted hits, cooldown owner, and correction. **Done when:** clients never author damage, stun, score, elimination, or reward.
6. **Implement moves and hit confirmation.** Validate request identity, phase, alive/equipped state, cooldown, resource, rate budget, hitbox, target, and one hit per action/target. **Done when:** the server commits one damage/result snapshot and the client can reconcile rejection.
7. **Build the full screen path.** Add lobby/queue, fighter select, countdown, HUD, knockout, results, rematch, spectator, and practice. **Done when:** each phase and next action is visible on phone, desktop, and controller.
8. **Tune fairness and feedback.** Compare move reach, startup, recovery, damage, block/dodge, spawn pressure, map cover, and confirmed-hit response. **Done when:** each value has a test condition and each move has counterplay.
9. **Run BATTLE cases and latency/device review.** Test trades, duplicate remotes, disconnect, rounds, touch, gamepad, and match results. **Done when:** each case has build revision, mode, evidence, and result; unrun rows remain planned.
10. **Review progression, offers, and analytics.** Check cosmetics, fighter unlocks, paid effects, event schema, rematch, and retention questions. **Done when:** combat value is disclosed, no cosmetic changes hit behavior, and each metric informs a decision.

## Quality checks

- One MatchId and round generation own each combat action and terminal result.
- Moves define startup, active/recovery windows, target rules, defense/counterplay, and cooldown.
- Server validates requests and commits damage, hit confirmation, score, knockout, and reward.
- Roster, team, spectator, disconnect, timeout, ring-out, and rematch rules are explicit.
- Spawn placement and protection prevent immediate unavoidable attacks without refreshing forever.
- Screens and controls work on touch, desktop, and controller; hit states use readable non-color cues.
- Latency, correction, and remote budgets are measured on a named build.
- Results/rewards are idempotent and analytics are verified only in a supported published test.

## Pitfalls

- Letting a client hitbox or animation marker directly change health.
- Adding many combo moves before one basic attack/block/dodge loop reads clearly.
- Treating server-owned physics and server authority with prediction as identical architectures.
- Reusing a result or remote event across MatchId/round generations.
- Letting spectator, late-join, or departed-player actions affect a locked roster.
- Placing respawns where an opponent can attack before the player can respond.
- Hiding startup, recovery, block, or paid fighter strength behind effects/cosmetics.
- Testing on one device or local client only and calling a competitive match fair.

## Lessons from tests

**Back:** [[Workflow Index]]

