---
tags: [roblox, workflow, tower-defense, toy-room, feedback, vfx, ui, audio, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/classes/Debris
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify Toy Room TD Leak Feedback

## Goal

Connect one accepted server leak to exactly one objective-health loss, readable pillow-fort response, HUD update, and prioritized alert across round resets and target devices. This is a planned future workflow; no effect, UI, audio, or implementation has been created.

## Tools

- [[Toy Room TD Leak and Objective Damage Feedback]]
- [[Toy Room Tower Defense Target]], [[Toy Room TD Fixed-Lane Enemy Movement]], and [[Wave Scheduling and Spawning]]
- [[Toy Room TD HUD and Tower Panel Layout]], [[Toy Room TD UI and Wave Feedback Audio]], and [[Toy Room TD Asset Cutlist]]
- [[Toy Room TD Test Matrix]], [[Roblox Playtest and Tuning Run Log Template]], and the target decision register
- Roblox Studio server/client/multi-client modes, Controller Emulator, named phone/tablet profiles, Output, and Developer Console/MicroProfiler

## Steps

1. **Resolve target choices.** Confirm starting objective health, loss per leak, zero-health round rule, impact anchor/art, cluster window, and visible delta/count treatment. **Done when:** approved decisions and unresolved proposals are recorded separately in the target decision register.
2. **Guard the enemy transition.** Allow only an active-round Moving enemy to transition to Leaked; set terminal state and remove its targeting/status eligibility once. **Done when:** leak-versus-defeat races cannot produce both terminal paths, and a terminal enemy cannot be attacked again.
3. **Commit objective state once.** Deduplicate by stable EnemyId in the current round, apply bounded loss, update LeakCount and HealthRevision, and decide any zero-health terminal result in the same server flow. **Done when:** a repeated callback or simultaneous duplicate cannot subtract health or fail the round twice.
4. **Publish the accepted snapshot.** Send a server-authored EventId, RoundId, WaveNumber, EnemyId, ObjectiveId, before/after health, loss, revision, leak count, and configured impact anchor ID after state commit. **Done when:** no client-supplied value can choose the objective, amount, or world impact location.
5. **Reconcile client events.** Reject stale RoundId values and repeated EventIds; keep the seen set bounded and clear it on authoritative round change. Update displayed health only from non-older HealthRevision values. **Done when:** out-of-order and duplicate messages cannot roll back the number or replay one leak effect.
6. **Build the restrained goal response.** Use one fixed cosmetic anchor, one short localized flash, and an optional low-count puff. Keep objective collision/query state and route clear; cancel or destroy transient effects at completion/reset. **Done when:** the effect follows only accepted leak events and leaves route, enemies, cards, and objective text readable.
7. **Bind HUD and sound.** Update the labeled health bar/number and leak count from server values; show a readable text/icon companion. Route one isolated alert or a coalesced cluster through the existing UI alert priority. **Done when:** muted audio, repeated events, and a terminal failure still leave the exact server health and result visible.
8. **Support preferences and devices.** Preserve static text/icon/number feedback with reduced motion, larger text, grayscale/high contrast, portrait/landscape, and controller focus. **Done when:** every critical objective change remains visible and legible without color, sound, or moving animation.
9. **Run TD-LEAKFX cases.** Test a single leak, clustered leaks, defeat/leak races, duplicates, stale rounds, event reordering, zero health, cleanup, peak waves, and device/accessibility states. **Done when:** each executed case stores build revision, server state/revision, client capture, audio/effect count, device, and result; unrun rows remain marked unrun.
10. **Record measured decisions.** Update the target, movement rule, HUD/audio mapping, cutlist, matrix, and decision register with observed values and open defects. **Done when:** the server decrement, displayed health, leak count, effect, alert, round result, and run evidence all refer to the same event IDs and round revision.

## Quality checks

- A confirmed server transition is the sole source of objective health loss and leak feedback.
- EventId and RoundId prevent duplicate presentation and old-round effects; HealthRevision prevents HUD rollback.
- The Pillow Fort response uses a fixed cosmetic anchor and cannot modify gameplay collision, query, route, or objective health.
- Every leak updates the authoritative count and health, even when nearby visual/audio feedback is coalesced.
- Round failure outranks a leak cue; the result is not hidden or delayed by a cosmetic.
- Feedback remains understandable with reduced motion, muted sound, larger text, grayscale, and low graphics quality.
- Temporary effects, tweens, and event IDs are bounded and cleared at the appropriate lifecycle boundary.

## Pitfalls

- Letting client position, Touched, an animation marker, or a local route callback declare a leak.
- Applying health loss before the terminal guard or reapplying it from a duplicate event.
- Decrementing the HUD locally and then applying the server result a second time.
- Replaying a late leak impact after RoundId has changed or rolling health back from an older revision.
- Moving the actual objective model or allowing a cosmetic anchor to block the lane or placement rays.
- Letting a puff, flash, alert sound, or screen shake hide the route or imply more damage than the accepted result.
- Emitting one alert or expensive effect for every leaked enemy in a dense cluster.
- Relying on red color, a flash, or sound without a stable text/icon/number companion.
- Using Debris as an unlimited effect pool; Roblox documents a hard maximum of 1,000 scheduled items.
- Calling the effect verified before server/client, accessibility, low/high graphics, and peak-wave evidence exists.

## Lessons from tests

**Back:** [[Workflow Index]]
