---
tags: [roblox, workflow, tower-defense, toy-room, round-state, results, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify Toy Room TD Objective Failure and Results

## Goal

Resolve an objective-zero failure on the server exactly once, order it against same-update enemy defeats and wave rewards, and show one deduplicated result snapshot across clients. This is a future workflow; no round system or result UI has been implemented.

## Tools

- [[Toy Room TD Objective Failure and Result Ordering]]
- [[Toy Room TD Leak and Objective Damage Feedback]], [[Wave Scheduling and Spawning]], and [[Rounds, Intermissions, and Match State]]
- [[Toy Room Tower Defense Target]], [[Toy Room TD Asset Cutlist]], [[Toy Room TD HUD and Tower Panel Layout]], and [[Toy Room TD UI and Wave Feedback Audio]]
- [[Toy Room TD Test Matrix]], [[Roblox Playtest and Tuning Run Log Template]], and the target decision register
- Roblox Studio server/client/multi-client modes, Controller Emulator, Output, and Developer Console

## Steps

1. **Resolve the target policy.** Record starting health, loss per leak, zero-health threshold, failed-wave reward rule, solo/disconnect policy, and the single next action. **Done when:** every choice is approved or explicitly unresolved in the decision register.
2. **Define one round generation.** Give every match a unique RoundId and monotonic round revision; reset wave, objective, enemy, result, and event-ID state only when the next generation is authoritative. **Done when:** no prior round ID can mutate or present in the next round.
3. **Collect server terminal transitions.** Resolve each enemy to exactly one Defeated or Leaked transition from server movement/combat state. **Done when:** a hit/leak race has a repeatable server result and no client event can choose the branch.
4. **Order the current update.** Use server-observed transition time with stable EnemyId as the tie-break for same-time events; treat the chosen update's transitions as one atomic batch. **Done when:** equal-time replay produces the same final enemy counts, objective health, and result.
5. **Commit health and failure.** Apply each unique leak once, clamp health to zero, update revisions/counts, mark the active wave Failed, and set one sticky round result after the batch if zero was reached. **Done when:** duplicate leaks, disconnects, and late clear callbacks cannot alter the terminal result or apply damage twice.
6. **Gate clear rewards.** Only clear and grant the configured wave reward when spawning is finished, no live enemies remain, and the round is still Active with objective health above zero. **Done when:** a same-update failure cannot grant a clear reward or start another intermission.
7. **Publish a complete result snapshot.** Include ResultId, RoundId/revision, reason, wave, final health/revision, leak/defeat counts, final currency, and reward granted. **Done when:** clients render the result without inferring data from attribute replication order.
8. **Render one results state.** Show Failed, objective, final wave/leaks/health/currency, and the approved next action; make one terminal alert replace leak/wave/reward stingers. **Done when:** duplicate/remounted results do not stack panels or replay audio.
9. **Run TD-RESULT cases.** Test zero health, same-update leaks/defeats, reward suppression, stale/duplicate events, result remount, disconnect, devices, and accessibility. **Done when:** each run records the server result/revision, event order, balances, client capture, mode, device, and outcome; unrun cases remain unrun.
10. **Record measured behavior.** Update target, wave, leak, HUD/audio, cutlist, matrix, and decision register with chosen results and remaining issues. **Done when:** round state, leak events, result card, currency, sound, and captured evidence agree on one RoundId and ResultId.

## Quality checks

- The server is the sole authority for objective health, wave completion, rewards, and terminal result.
- Every enemy receives one terminal state and every round receives at most one terminal result.
- Failure is evaluated before clear reward/intermission; a failed wave cannot receive its clear reward under the selected policy.
- Result snapshots carry enough final values for the UI and do not assume property/attribute replication precedes an event.
- Clients ignore duplicate ResultId values and stale RoundId/revisions; the results card can recover from current state without replay.
- Audio, focus, and presentation match the same server result and remain understandable without motion, sound, or color alone.
- All unresolved target choices are preserved instead of filled with invented values.

## Pitfalls

- Declaring failure or victory from a client health bar, local enemy crossing, or UI timer.
- Relying on table iteration, arrival order, Workspace order, or scheduler coincidences to resolve same-tick events.
- Granting wave-clear currency before checking objective failure for the same terminal batch.
- Allowing both the leak and defeat branch for one enemy, or letting a late clear overwrite Failed.
- Replaying results from both a RemoteEvent and replicated attributes as separate outcomes.
- Letting player departure rewrite a committed result or invent an unapproved abandon policy.
- Showing a wave-clear reward or success cue over an objective-failure result.
- Starting a new round without changing RoundId and clearing bounded dedupe state.

## Lessons from tests

**Back:** [[Workflow Index]]
