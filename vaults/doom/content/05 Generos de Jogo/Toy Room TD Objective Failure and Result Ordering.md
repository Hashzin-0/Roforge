---
tags: [roblox, tower-defense, target-build, round-state, results, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/game-design/core-loops
---
# Toy Room TD Objective Failure and Result Ordering

This proposed target contract defines how objective health reaching zero interacts with the wave director, rewards, disconnects, HUD, and result audio. The target does not yet choose starting objective health, and none of these rules has been implemented or tested. Keep the value decisions in [[Roblox Target Decision Register Template]].

## One server result per round

The server owns the active RoundId, wave state, enemy terminal states, objective health, leak count, currency, and terminal result. A client can render state and send player input, but cannot declare a round result. Roblox describes the server as the source of truth for simulation state and critical decisions. [Server-side authority](https://create.roblox.com/docs/scripting/security/security-tactics)

For the objective failure branch, use this proposed ordering:

1. At each server movement/combat update, collect the terminal transitions that actually became valid in that update. Each enemy can resolve to exactly one result: defeated or leaked.
2. Order same-update enemy terminal transitions by the server-observed crossing/hit time, then stable EnemyId as a deterministic tie-break. Never use client arrival order or Workspace instance order.
3. Commit each distinct confirmed leak once, subtract its configured loss, clamp health to zero, and update leak count and health revision. A batch of crossings sampled in the same server update is one atomic resolution batch: every unique enemy in that batch counts as defeated or leaked once.
4. After the batch is committed, if objective health is zero, mark the active wave Failed and change the round from Active to Results with one Failed result. The failure terminal state is sticky; duplicate callbacks, disconnects, or later wave-clear callbacks cannot overwrite it.
5. Only if the objective remains above zero and spawning is complete with no live enemies may the wave become Cleared and receive its configured wave-clear reward. Failure in the same update suppresses the wave-clear reward and next intermission. This is the proposed interpretation of the target's existing clear-only reward rule.
6. Clean up remaining enemies and temporary effects under the failed RoundId. Do not start another wave after the terminal result.

The fixed-lane enemy guide already requires a one-time Defeated-or-Leaked transition, and the leak feedback contract supplies the objective health revision. This note makes the wave-clear check happen after the current server terminal batch. The update grouping and same-time tie-break are design choices to implement and verify, not Roblox engine guarantees.

## Terminal result snapshot

After committing objective failure, create a result once and publish the complete snapshot to clients. Proposed fields:

| Field | Meaning |
|---|---|
| ResultId | Unique terminal result ID within the round |
| RoundId | Active round generation; rejects old results after reset |
| RoundRevision | Monotonic round-state revision |
| Result | Failed |
| Reason | ObjectiveDestroyed |
| WaveNumber | Wave active when the objective failed |
| ObjectiveId | Stable target objective |
| ObjectiveHealth / HealthRevision | Final authoritative health and health revision |
| LeakCount | Final accepted leak count for this result batch |
| DefeatedCount / LeakedCount | Server terminal counts for the result summary |
| Currency | Final server-owned currency balance; no unearned wave-clear grant |
| RewardGranted | Zero for an uncleared failed wave under this proposal |
| ResultAction | One target-approved next action, still unresolved |

The result event is server-to-client presentation data. Create it only after the server commits the final state, and send a full result snapshot so the client does not need to infer it from property changes. Roblox's RemoteEvent API distinguishes server-to-client FireClient/FireAllClients from client-to-server FireServer; the client cannot directly send to other clients. Attribute/property replication may arrive before or after a RemoteEvent, so compare the event's RoundId and RoundRevision and do not depend on cross-type ordering. [RemoteEvent](https://create.roblox.com/docs/reference/engine/classes/RemoteEvent) · [Replication order](https://create.roblox.com/docs/scripting/attributes)

Each client accepts one ResultId for the current RoundId, ignores duplicates and older round revisions, and then presents the same final snapshot. A remounted results card reads the current authoritative result snapshot; it does not replay the stinger. A new round clears round-scoped IDs only when its new generation is authoritative.

## Results, reward, and presentation

Use the result layout in [[Toy Room TD HUD and Tower Panel Layout]] and [[Toy Room TD Result Screen Visual Recipes]]: clear Failed/Objective destroyed wording, final wave, leak count, final objective health, final currency, and one next action. Do not show a success-colored wave-clear reward panel for a failed wave. Preserve all currency already granted by earlier cleared waves; the failed wave gets no clear grant under this proposed rule. Whether another partial-loss reward or retry action is desired remains a target-owner decision.

The one terminal Failed result takes audio priority and replaces separate leak, boss, wave-clear, and reward cues for the same transition. A leak flash may finish or be coalesced, but it cannot delay or replace the result. The result card must remain clear with muted audio, reduced motion, preferred larger text, grayscale/high contrast, portrait/landscape layout, and controller focus. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

Disconnect cleanup must not rewrite a result already committed by the server. If every player leaves before any terminal gameplay result, follow the target's chosen roster-abandon policy; this target has not chosen whether solo testing is supported or whether to cancel such a round. Record that choice rather than treating disconnect as an objective win or loss.

## Decisions still open

- Starting objective health and whether zero or below zero means failure.
- The configured loss per leak; the current one-health target seed is untested.
- Whether any reward is granted on a failed wave beyond previously earned currency.
- Whether a target permits solo play, and how all-player disconnect/abandonment resolves.
- The label and behavior for the one post-result action.
- The precise implementation phase/batching rule for same-update terminal crossings and equal-time enemy IDs.

Use [[Toy Room TD Leak and Objective Damage Feedback]], [[Wave Scheduling and Spawning]], [[Rounds, Intermissions, and Match State]], and [[Toy Room TD Test Matrix]] with [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]]. These result-ordering rules and TD-RESULT cases are proposals until a named Studio server/client run records evidence.

**Back:** [[Genres Index]]
