---
tags: [roblox, workflow, tower-defense, toy-room, upgrades, balance, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Tune Toy Room TD Tower Upgrades

## Goal

Implement the tower upgrade data table, server-authoritative purchase transition, and selected-tower UI, then measure how the progression affects player choices and all 15 waves. Current progression values are only a proposal; this workflow is planned for a future authorized Studio build.

## Tools

- [[Toy Room TD Tower Upgrade Progression and Data Contract]] and [[Toy Room Tower Defense Target]]
- [[Tower Defense Attack Effects and Status Rules]] and [[Tower Defense Balance Math and Wave Budgeting]]
- [[Toy Room TD HUD and Tower Panel Layout]], [[Toy Room TD Asset Cutlist]], and [[Toy Room TD Test Matrix]]
- Server/client Studio test modes, multi-client test clients, Output, Developer Console/MicroProfiler, target devices, decision register, and balance run log

## Steps

1. **Resolve target decisions.** Confirm the proposed level-2/3 stats, upgrade timing, owner policy, aura overlap, slow refresh, splash resolution, and current wave/economy inputs. **Done when:** every chosen rule has an owner/status/source in the decision register, and unresolved values remain explicitly marked.
2. **Create immutable tower definitions.** Key one definition per stable `TowerId`; store build cost, max level, per-level stats, and cost-from-level in one server-readable configuration. **Done when:** all four entries have levels 1–3, level-1 values match the target, and no client can edit or replace the canonical table.
3. **Derive effective combat stats from base values.** Calculate damage, interval, range, splash, slow, and aura using the chosen level and current support/status sources. **Done when:** repeated recomputation produces the same result and no prior aura/upgrade multiplier compounds into the next calculation.
4. **Implement the upgrade request.** Accept only tower instance ID, bounded request ID, and an optional expected level; validate owner, round phase, level, max cap, server balance, rate, and tower existence. **Done when:** malformed, forged-cost/stat, wrong-owner, stale, duplicate, max-level, and unaffordable requests are rejected without mutation.
5. **Commit once and report the result.** Apply cost deduction and level change as one protected server transition; return request ID, outcome/reason, authoritative level/revision, current stats, and next cost/max state. **Done when:** one accepted request charges and increments exactly once, and replayed/reordered requests cannot repeat the transaction.
6. **Bind replicated state to the inspector.** Display current stats, the exact next-level delta, price, pending state, and max-level state from the authoritative tower record. **Done when:** the panel agrees after normal, delayed, duplicate, stale, and out-of-order responses and never treats local button activation as success.
7. **Run level-by-level combat checks.** Exercise every tower at levels 1, 2, and 3, including Popper attack interval, Lobber radius/targets, Bubble slow expiry, and Train buff formula/overlap. **Done when:** the server's actual chosen targets, effective stats, status times, damage, and currency are logged against the selected table values.
8. **Run affordability and wave passes.** Test all starting tower options, upgrade timing, mid-wave availability if enabled, and affordable choices across all 15 waves. **Done when:** the ledger reconciles every coin and run evidence records tower levels, leaks, clear time, and notable choices for a named build version.
9. **Check UI and input accessibility.** Test mouse, touch, and gamepad selection/upgrade/back behavior, preferred text size, localization expansion, insufficient funds, and max level. **Done when:** the correct effect/cost stays legible, focus and pending state are stable, and rejected requests keep server stats/currency visible.
10. **Update the target evidence.** Revise target values and matrix rows only from measured runs; record rejected progressions, unresolved cases, and performance/device conditions. **Done when:** every changed number is marked proposed or measured with build/run provenance, and every unrun row remains unrun.

## Quality checks

- The server derives all costs/stats from stable definitions and owns validation, charge, level transition, damage, slow, aura, and attack cadence.
- Client input carries no authority over price, level, damage, range, status, owner, or success state.
- The selected panel shows current level, next exact effect, next cost, max-level, pending, and rejection states from authoritative data.
- Slow and aura calculations always derive from base values and current active sources; no repeated multiplier compounding occurs.
- Currency balance reconciles exactly after accepted, rejected, duplicate, stale, and concurrent upgrade attempts.
- Results are recorded in a named multi-wave configuration; no proposal is called balanced without evidence.

## Pitfalls

- Treating an input button's `Activated` event as proof the server accepted an upgrade.
- Accepting a client-sent cost or stat block, even when a catalog ID is also sent.
- Applying the same request twice after a retry or allowing two simultaneous requests to spend the same balance.
- Multiplying an already reduced interval or slow speed on each refresh.
- Showing an old tower level when attribute/property updates arrive after a RemoteEvent response.
- Increasing every tower's damage the same way and removing the single-target, splash, control, or support distinction.
- Claiming the upgrade table is balanced after only calculating nominal DPS or testing one wave.

## Lessons from tests

**Back:** [[Workflow Index]]
