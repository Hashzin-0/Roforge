---
tags: [workflow, roblox, tower-defense, balance, waves]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/performance-optimization/identify
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/network-simulator
---
# Workflow - Preflight a Roblox Tower Defense Balance Pass

## Goal

Estimate tower output, lane exposure, wave pressure, and money choices before a Studio balance run, then use the estimates to choose measurable cases for the actual test.

## Tools

- [[Tower Defense Balance Math and Wave Budgeting]]
- [[Roblox Tower Defense Balance Worksheet Template]]
- [[Toy Room Tower Defense Target]] and [[Toy Room TD Test Matrix]]
- [[Roblox Playtest and Tuning Run Log Template]]
- A calculator or spreadsheet plus the current versioned tower, enemy, path, wave, and reward data
- Later Studio work: server/client playtest, Developer Console, MicroProfiler, and Network Simulator

## Steps

1. **Freeze the model inputs.** Record tower damage/interval/cost/range/target rules, enemy health/speed, path length, spawn times, rewards, leaks, objective health, and all target/slow limits. **Done when:** every input has a source or a clearly marked hypothesis, and the config version is named.
2. **Calculate nominal single-target rates.** For each damage tower, compute `Damage / AttackInterval`; for support, specify exactly what multiplier is applied and to which allies. **Done when:** each tower's base rate and support assumptions appear in the worksheet.
3. **Estimate route exposure.** Measure the path distance intersecting each tower's range and divide by the applicable segment speed. Add slow duration and uptime separately. **Done when:** each key enemy/tower matchup has an exposure estimate with a stated continuous-model limitation.
4. **Check discrete and group cases.** Count plausible attack ticks for a single enemy and estimate actual splash group size from spawn spacing; do not grant every attack maximum splash. **Done when:** likely first-shot timing and cluster-dependent output have a bounded estimate or a planned test case.
5. **Build the spawn timeline.** Assign every enemy an ordered spawn time and estimate its travel/kill/leak end; sweep active intervals to estimate peak overlap. The target note's 0.7-second spawn spans and 212-stud route-time projections are only starting calculations. **Done when:** each wave has a named order, predicted end-time range, and peak-active estimate, explicitly separated from the no-tower projection and actual results.
6. **Ledger each economy decision.** Reconcile opening cash, kill/clear income, purchases, upgrades, refunds, remaining money, leaks, and objective health. List affordable choices after every wave. **Done when:** all cash and health totals balance and no purchase is assumed without enough funds.
7. **Flag risk cases.** Select matchups near the damage threshold, late-wave peak overlap, boss exposure, low-cash turns, and compositions that might leak. **Done when:** the matrix contains the cases that could falsify the model's key assumptions.
8. **Run a comparable Studio pass later.** Use a named build and the same route, player count, device/network profile, and choice policy. Record actual hit timing, leaks, cash, peak alive, clear time, and server/client performance. **Done when:** prediction and observation fields are both filled with run-log evidence; preflight estimates alone do not mark balance complete.
9. **Change one input and repeat.** Version the change, rerun the affected waves and neighboring progression choices, and preserve failed runs. **Done when:** each claimed improvement has same-condition before/after evidence and no hidden regression.

## Quality checks

- Continuous DPS is used only as a first screen; discrete attack phases and target switches are considered.
- Splash and slow benefits use realistic group/uptime assumptions.
- Currency and objective-health ledgers reconcile per wave.
- Peak enemy load is estimated and later profiled on target client/server conditions.
- Every balance claim links to a named build/config and actual test evidence.

## Pitfalls

- Treating nominal DPS as guaranteed damage or ignoring time before a first attack.
- Counting maximum splash targets on every shot.
- Applying slow as permanent without duration, refresh, immunity, or stacking rules.
- Calling cash affordability proof that a tower is useful.
- Testing with different tower choices and attributing the outcome only to stat changes.
- Treating estimated peak concurrency as a measured server limit.

## Lessons from tests


**Back:** [[Workflow Index]]
