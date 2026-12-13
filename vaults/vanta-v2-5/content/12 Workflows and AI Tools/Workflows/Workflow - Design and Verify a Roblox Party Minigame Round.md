---
tags: [roblox, workflow, party-games, minigame, round-design, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/experience-genres
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/add-rounds
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/analytics/event-types
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Design and Verify a Roblox Party Minigame Round

## Goal

Design one short, socially readable minigame and verify its rules, server scoring, ties, spectators, accessibility, and return to the next round. This is a research workflow; no minigame or party-game build has been created.

## Tools

- [[Party Games]] and [[Party Games Test Matrix]]
- [[Rounds, Intermissions, and Match State]], [[Lobbies and Matchmaking]], and [[Gamepad and Console UI Navigation]]
- [[Roblox Target Decision Register Template]], [[Workflow - Capture Roblox Target Decisions and Evidence]], and [[Analytics Events and Decision Loops]]
- Roblox Studio server/client/multi-client modes, named phone/desktop/controller profiles, Output, run logs, and the minigame specification below

## Steps

1. **Choose the learning goal.** Pick one primary skill and one clear success condition for the minigame. **Done when:** a new player can explain the action and objective in one short sentence.
2. **Fill the specification.** Record MinigameId, controls, camera, arena, duration, team format, score events, tie, late join, spectator, disconnect, and reward behavior. **Done when:** no outcome depends on an unspecified client-side event.
3. **Map the phase states.** Define Ready, Reveal, Spawn, Active, Results, and Cleanup entry/exit conditions, request IDs, round generation, and timeout/failure branch. **Done when:** each transition has a server-owned condition and a visible client state.
4. **Build server scoring first.** Validate player participation, allowed phase, score event source, event identity, and one result per round. **Done when:** clients cannot submit final score, winner, reward, or team assignment.
5. **Prototype one complete round.** Show rules and controls before the timer; keep score/time visible during play; show result and next action. **Done when:** players can join, understand, act, finish, and return without a missing screen or locked control.
6. **Check ties, exits, and spectators.** Test equal scores, same-time finish, player departure, late join, eliminated view, and no-score/forfeit rules. **Done when:** every edge case resolves to the documented rule without duplicate rewards.
7. **Check rotation and fairness.** Compare skill, team size, arena, duration, and recent-round repeats across the proposed rotation. **Done when:** no two consecutive rounds unintentionally test the same skill and no player receives an unexplained paid scoring advantage.
8. **Check devices and readability.** Test touch, mouse, gamepad, safe areas, text size, contrast, muted audio, and reduced motion. **Done when:** rules, time, score, result, and spectator status remain legible and actionable.
9. **Run PARTY-ROUND cases and analytics review.** Record queue, round, outcome, tie, leave, and return events by minigame ID and device. **Done when:** executed cases include server/client evidence and metrics use only necessary fields; other rows remain planned/unrun.
10. **Tune and record decisions.** Change one timing/scoring/rotation variable at a time and update the minigame sheet and target decision register. **Done when:** each accepted value has a named playtest result and unresolved choices remain labelled.

## Quality checks

- The round objective and controls are visible before play begins.
- Server-owned phase, roster, scoring, result, and reward use one stable round generation.
- Tie, disconnect, late join, elimination, and spectator behavior are written before the test.
- Rotation changes skill or social interaction intentionally and avoids accidental repeated rounds.
- Result and rematch/next-round action are visible without sound, color, or motion alone.
- Paid items are clearly identified and do not silently alter score or result odds.
- Analytics distinguish minigame and device while omitting unnecessary personal data.

## Pitfalls

- Mixing too many objectives or unfamiliar controls into one short round.
- Ending a round from a client timer or letting a client submit the winner.
- Using unstable iteration order to break ties or assign teams.
- Making spectators wait without a clear view or next-round state.
- Repeating a failed or unpopular minigame without checking completion/leave data.
- Giving a purchased perk a hidden scoring effect or unclear team advantage.
- Making briefing longer than the round's learning value requires.
- Treating desktop keyboard success as proof that touch and controller work.

## Lessons from tests

**Back:** [[Workflow Index]]
