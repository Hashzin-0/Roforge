---
tags: [roblox, tower-defense, target-build, feedback, vfx, ui, audio, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/classes/TweenInfo
  - https://create.roblox.com/docs/reference/engine/classes/Debris
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Toy Room TD Leak and Objective Damage Feedback

This is a proposed target contract for one enemy leak in [[Toy Room Tower Defense Target]]. A leak is a server state change. The pillow-fort hit, HUD update, and alert show the same accepted change; none of them causes objective damage. The one-health loss, event payload, flash, puff, and timing below are proposals. They have not been built or tested.

## One server-owned leak transaction

The server is the only owner of enemy terminal state and objective health. When its route logic confirms that a Moving enemy reached the goal, perform one guarded transition:

1. Confirm the enemy belongs to the active round and is still Moving.
2. Change the enemy to Leaked and stop route advancement. Remove it from target selection and invalidate later attacks/statuses.
3. Check a per-round leaked-enemy set keyed by stable EnemyId. If already present, return without changing health or sending another result.
4. Add this enemy ID to the set, record the current objective health, subtract the configured loss once, clamp health to zero, increment the objective health revision and leak sequence, and increment the round leak count.
5. If the chosen round rule says zero health fails the objective, transition the round to its terminal result once in this same authoritative flow.
6. After committing those values, publish one accepted leak result. Never accept a client message as proof that an enemy reached the goal.

This extends the guarded terminal rule in [[Toy Room TD Fixed-Lane Enemy Movement]] and the wave director in [[Wave Scheduling and Spawning]]. The configured loss is currently one objective health, as a Version A target seed; objective starting health, zero-health presentation, and whether simultaneous leaks can finish a wave remain target decisions.

## Result identity and state

Use this bounded server-authored event shape as a starting contract:

| Field | Purpose |
|---|---|
| EventId | Unique leak sequence within RoundId; dedupe key for client cosmetics and sound |
| RoundId | Distinguishes this round from late results after reset |
| WaveNumber | Associates the leak with the active wave and results |
| EnemyId | Stable enemy identity; terminal transition key |
| ObjectiveId | Stable pillow-fort objective identity |
| HealthBefore / HealthAfter | Exact authoritative values for the single accepted loss |
| Loss | Configured objective damage applied by this event |
| HealthRevision | Monotonic objective-health revision for display ordering |
| LeakCount | Authoritative current-round leak total |
| ImpactPointId | Optional configured cosmetic anchor on the goal; clients do not choose it |

The server may send this snapshot using a RemoteEvent after the state commit. Client code handles presentation only. The payload is server-authored; clients do not report the enemy, amount, objective, or impact position. Server validation remains necessary for every client-triggered state change. [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Remote events](https://create.roblox.com/docs/scripting/events/remote)

On each client, discard an event from another round or an already-seen EventId. Keep the seen-ID set bounded to the active round and clear it when the authoritative RoundId changes. Each fresh current-round event may play its one cosmetic response even if its health revision arrives after a newer value; update the HUD only when the revision is not older than the displayed revision. A snapshot or current replicated state remains the source for reconnect/remount recovery. Do not infer ordered attribute replication from the event.

## Pillow-fort response

Use one fixed cosmetic anchor near the lane-facing side of the pillow fort, outside the enemy route and legal placement area. Keep the gameplay objective root, its collision, touch/query state, and server health separate from visual motion. Client presentation must not move or replace the authoritative objective.

Proposed default: one small, soft contact flash or highlight and a single low-count fabric puff at the configured anchor. A localized overlay or a decorative cosmetic part can use TweenService to brighten and return over about 0.2–0.35 seconds. These are starting values, not engine limits. Prefer one readable impact over repeated blinking, camera shake, or a large explosion. The effect should show where damage occurred without covering the lane, enemies, tower cards, or objective counter.

For a clustered leak burst, preserve every separate health loss and leak count. Coalesce only the repeated objective flash and sound within a proposed 0.3-second window; show the aggregate change in the HUD, for example “−2” beside the objective-health number. Tune the interval after the wave cases are run. A terminal failure/result cue has priority over leak feedback and must not stack a second result stinger.

TweenService creates tweens from a TweenInfo and property-goal table, and a tween can be canceled when its visual is no longer valid. Temporary instances can use Debris:AddItem as a bounded cleanup fallback; Debris has a hard maximum of 1,000 items, so it is not a substitute for pooling or explicit destruction. [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService) · [Debris](https://create.roblox.com/docs/reference/engine/classes/Debris)

## HUD and alert response

The objective status strip in [[Toy Room TD HUD and Tower Panel Layout]] shows the server's current health as a labeled bar and number. For each accepted leak, update to HealthAfter and the new HealthRevision. An optional short numeric delta can show HealthBefore minus HealthAfter, but do not decrement a locally predicted counter. If multiple accepted events arrive close together, keep the final authoritative health and show a summed leak label/count without hiding the current number.

The existing alert plan in [[Toy Room TD UI and Wave Feedback Audio]] assigns leaks to the UI alert route. Play at most one short leak alert for an isolated leak and coalesce a cluster; mute or low volume must not remove the visual response. Round failure outranks leak, wave/boss, and routine UI cues. Use a fort icon plus “Objective hit” or equivalent readable text, not red color or audio alone. Roblox's accessibility guidance recommends reduced-motion handling, text-size support, contrast, and symbols or text in addition to color. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

Reduced motion removes the optional flash tween and any motion; keep a stable icon/text state and the number change. Do not use screen shake for the default leak response. Keep the counter and status visible in landscape, portrait, gamepad focus, preferred larger text, grayscale/high contrast, and muted audio.

## Lifecycle and unresolved choices

- Key all client presentation to RoundId and EventId. An old round event cannot alter the new round HUD or replay an impact.
- Cancel active tweens and destroy or return temporary effects when they finish, the objective is removed, or the round resets. The core status strip remains tied to current server state after a UI remount.
- When multiple enemies leak close together, every accepted leak changes health once. Visual/audio coalescing is presentation only and never coalesces gameplay damage.
- Keep the goal lane and active enemies visible at peak wave density and on low graphics quality. Avoid per-leak trails, screen-wide flashes, persistent emitters, and one permanent effect instance per enemy.
- Resolve objective starting health, the exact zero-health result rule, the impact anchor/art treatment, whether to display a numeric delta or leak-count label, and the cluster interval in the target decision register before the build.

For the proposed zero-health terminal rule and its precedence against same-update wave clear and rewards, see [[Toy Room TD Objective Failure and Result Ordering]] and [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]].

Use [[Toy Room TD Asset Cutlist]] for the pillow-fort asset dependency, [[Toy Room TD Test Matrix]] for TD-LEAKFX cases, and [[Workflow - Build and Verify Toy Room TD Leak Feedback]] for the future implementation and evidence pass. These values are research proposals; no effect, interface, audio, or game state has been built or tested.

**Back:** [[Genres Index]]
