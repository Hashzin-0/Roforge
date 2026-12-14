---
tags: [roblox, game-systems, tower-defense, balance, waves, economy]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/performance-optimization/identify
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Tower Defense Balance Math and Wave Budgeting

Use this as a **preflight estimate**, not a proof that a tower or wave is balanced. It makes costs, tower output, route exposure, spawn load, and player choices comparable before Studio testing. The formulas are a planning model derived from the target's configured values; actual attack timing, path geometry, clustering, network, and player decisions must be measured. Roblox recommends a clear repeated core loop and performance diagnosis on both client and server. [Core loops](https://create.roblox.com/docs/production/game-design/core-loops) · [Identify performance issues](https://create.roblox.com/docs/performance-optimization/identify)

## Single-target output and path exposure

For a tower with damage `D` and attack interval `A`, the nominal single-target rate is:

```text
NominalDPS = D / A
```

Estimate enemy exposure by measuring the distance along its route while it is inside that tower's attack region. For constant speed `V`:

```text
ExposureSeconds = PathDistanceInsideRange / V
ContinuousDamageEstimate = NominalDPS × ExposureSeconds × TargetingUptime × HitFraction
```

For routes with different speeds or slow effects, sum time across route segments rather than dividing total route length by one speed. `TargetingUptime` and `HitFraction` are measured/design inputs from 0 to 1, not Roblox constants. The continuous estimate hides discrete attack phase: a target can enter range just after a shot and wait nearly one full attack interval. Use it only to flag likely underpowered/overpowered cases; simulate individual attack times for the final estimate.

Applying the target's Version A values gives a quick comparison:

| Tower | Version A single-target estimate | What the number omits |
|---|---|---|
| Button Popper: 6 damage / 0.45 s | 13.33 nominal DPS; 28 HP beetle needs about 2.1 s continuous exposure before uptime/hit loss | Attack phase, retarget delay, path overlap, server timing |
| Block Lobber: 24 damage / 1.5 s | 16 nominal DPS against one target | Splash benefit depends on how many enemies actually occupy the radius together |
| Bubble Blower: 3 damage / 0.8 s | 3.75 nominal DPS | Slow value depends on uptime, duration, overlap, and the extra route exposure it creates |
| Toy Train: 15% faster cadence | If defined as 1.15 attacks per baseline attack, affected towers gain 1.15× nominal rate while in the aura | Aura overlap, ally uptime, placement opportunity cost |

Define “faster cadence” precisely in the data: a 1.15 rate multiplier and a 15% shorter interval are different values. Do not compare support purely by its own DPS.

Using the Version A intervals, the two interpretations produce these per-tower rates at full aura uptime. This assumes one Train, no stacking, and no time lost to targeting or range; it is arithmetic, not a measured support result.

| Tower | Base interval / nominal DPS | 15% higher attack rate (`interval ÷ 1.15`) | 15% shorter interval (`interval × 0.85`) |
|---|---:|---:|---:|
| Button Popper | 0.45 s / 13.33 DPS | 0.391 s / 15.33 DPS | 0.383 s / 15.69 DPS |
| Block Lobber | 1.50 s / 16.00 DPS | 1.304 s / 18.40 DPS | 1.275 s / 18.82 DPS |
| Bubble Blower | 0.80 s / 3.75 DPS | 0.696 s / 4.31 DPS | 0.680 s / 4.41 DPS |

Choose one representation for the Toy Train's server-owned aura value. Do not implement both multipliers together or infer aura stacking from these rates. The target's exact decision remains open in [[Toy Room Tower Defense Target]].

## Version A discrete kill thresholds and wave budgets

The table below applies the target's proposed HP, damage, and attack intervals. `Shots to kill = ceil(EnemyHP / DamagePerShot)`. The time window assumes a tower can begin targeting immediately, then fires at its stated interval. The first shot may be ready immediately or may wait almost one full interval, so `n` shots take about `[(n - 1) × interval, n × interval)`. This is only a single-target arithmetic floor: it omits travel into range, retarget delay, missed shots, splash, slow, aura support, and server scheduling.

| Enemy | Button Popper: 6 / 0.45 s | Block Lobber: 24 / 1.5 s | Bubble Blower: 3 / 0.8 s |
|---|---:|---:|---:|
| Wind-up beetle (28 HP) | 5 shots; 1.80–<2.25 s | 2; 1.50–<3.00 s | 10; 7.20–<8.00 s |
| Toy race car (15 HP) | 3; 0.90–<1.35 s | 1; 0–<1.50 s | 5; 3.20–<4.00 s |
| Tin soldier (90 HP) | 15; 6.30–<6.75 s | 4; 4.50–<6.00 s | 30; 23.20–<24.00 s |
| Jack swarm unit (8 HP) | 2; 0.45–<0.90 s | 1; 0–<1.50 s | 3; 1.60–<2.40 s |
| Plush boss (800 HP) | 134; 59.85–<60.30 s | 34; 49.50–<51.00 s | 267; 212.80–<213.60 s |

These durations are not survival or balance predictions. For example, a 60-second Button Popper boss threshold matters only if that tower can keep the boss in range and keep firing without switching targets. The Block Lobber column counts one target only; it does not award hypothetical splash hits.

The Version A wave list can also be reduced to roster HP and full-clear reward ceilings. Reward is `20 clear coins + 2 coins × roster units`, assuming every unit is defeated and the clear bonus is granted. It excludes leaks, purchases, upgrades, refunds, and any failure rule.

| Wave | Units | First-to-last spawn span at 0.7 s gap | Nominal roster HP | Full-clear reward ceiling |
|---:|---:|---:|---:|---:|
| 1 | 6 | 3.5 s | 168 | 32 |
| 2 | 9 | 5.6 s | 252 | 38 |
| 3 | 11 | 7.0 s | 269 | 42 |
| 4 | 15 | 9.8 s | 355 | 50 |
| 5 | 9 | 5.6 s | 314 | 38 |
| 6 | 18 | 11.9 s | 264 | 56 |
| 7 | 9 | 5.6 s | 510 | 38 |
| 8 | 23 | 15.4 s | 484 | 66 |
| 9 | 9 | 5.6 s | 360 | 38 |
| 10 | 9 | 5.6 s | 1,024 | 38 |
| 11 | 30 | 20.3 s | 440 | 80 |
| 12 | 14 | 9.1 s | 510 | 48 |
| 13 | 37 | 25.2 s | 731 | 94 |
| 14 | 24 | 16.1 s | 640 | 68 |
| 15 | 29 | 19.6 s | 1,428 | 78 |
| **Aggregate** | **252** | **165.9 s across separate waves** | **7,749** | **804** |

The per-wave span is `(unit count - 1) × 0.7 s`; it measures only the first-to-last spawn interval inside each wave. The 165.9-second aggregate is not a match-duration estimate because it excludes intermissions, movement to the objective, kills, and the wave-clear rule.

If the proposed `212`-stud centerline from [[Toy Room Tower Defense Target]] is used with the target's base speeds, the no-stop route-time projections are:

| Enemy | Proposed speed | `212 / speed` route-time projection |
|---|---:|---:|
| Wind-up beetle | 5 studs/s | 42.40 s |
| Toy race car | 9 studs/s | 23.56 s |
| Tin soldier | 3 studs/s | 70.67 s |
| Jack swarm unit | 6 studs/s | 35.33 s |
| Plush boss | 3.5 studs/s | 60.57 s |

These are constant-speed no-tower calculations from an untested route proposal, not observed travel times. Because Version A provides mixed-wave counts but no exact within-wave spawn order, these values do not determine peak concurrency or clear duration. Set a named spawn order and movement behavior before calculating active intervals.

Wave 1 sends one 28-HP beetle every 0.7 seconds, a steady-state arrival rate of 40 nominal HP per second after the first spawn. Three Button Poppers also sum to 40 nominal DPS (`3 × 6 / 0.45`). This equality is a useful risk flag for the opening, not a failure prediction: time spent traveling through tower range can let towers catch up, while first-shot phase and retargeting can reduce output. Compare it against measured path exposure later.

If no later purchases are made, the two proposed openings have these available-cash milestones:

| Opening | Cash after placement | After Wave 1 clear | After Wave 2 clear |
|---|---:|---:|---:|
| Three Button Poppers (150 cost) | 10 | 42 | 80 |
| Toy Train + Button Popper (160 cost) | 0 | 32 | 70 |

These are affordability milestones only. They do not imply a viable opening, and the full-clear assumption can overstate income if enemies leak or the wave fails. All inputs are the untested Version A values in [[Toy Room Tower Defense Target]].

For a slow affecting distance `L_s` at baseline speed `V` by fraction `S`, the maximum extra traversal time while that whole distance is slowed is:

```text
ExtraTime = L_s / (V × (1 - S)) - L_s / V
```

Clamp the slowed distance/time to the actual slow duration and refresh/stack rules. If application is intermittent, record the real slow uptime rather than assuming 100%.

For splash, estimate total damage per attack as `DamagePerTarget × ActualTargetsHit`. The actual target count depends on spawn spacing and geometry; do not substitute the splash radius's theoretical maximum for every attack. Use a short discrete simulation for attack ticks and group positions.

## Wave economy and choices

Track money and objective health separately. For a wave that awards kill and clear rewards after resolution:

```text
CashAfterWave = CashBeforeWave + KillRewards + ClearBonus - TowerPurchases - UpgradeCosts + SaleRefunds
ObjectiveHealthAfterWave = ObjectiveHealthBeforeWave - LeakCount × HealthLostPerLeak
```

List every purchase/upgrade decision in the order the player can make it. Record the cash available, affordable choices, expected benefit, and leftover cash. This reveals dead zones where no choice is available and snowball zones where one cheap tower funds all later answers. For the current TD Version A seed, 160 starting cash can buy three Button Poppers (150) or one Toy Train plus one Button Popper (160). This is an affordability fact only; it does not show which opening survives Wave 1.

For each wave, show: enemy types/counts, kill reward, clear bonus, expected leaks, cash before/after the build phase, tower choices, upgrades, and objective health. Keep victory at Wave 15 and objective failure at zero health as explicit test assumptions until the target owner changes them. Avoid adding or removing cash during a test without recording the event.

## Spawn duration and active enemies

Give every planned spawn a row: spawn time, enemy type, lane, health, speed, path length, and reward. With an unimpeded constant-speed route, estimate its arrival time as:

```text
EstimatedArrivalTime = SpawnTime + PathLength / Speed
```

Build an estimated active interval from spawn until predicted kill or leak, then count overlapping intervals to estimate peak enemy concurrency. A no-tower run provides an arrival/concurrency baseline, but combat changes survival time. Record actual peak-alive count and busiest-wave server/client performance in Studio; Roblox's diagnostic tools distinguish client frame work from server compute and network load. [Performance diagnostics](https://create.roblox.com/docs/performance-optimization/identify) · [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes)

If spawn gap is `G` and a same-type group has `N` enemies, its last spawn begins roughly `(N - 1) × G` after the first. This says nothing about when the wave is clear: include route travel, targeting, kills, leaks, and intermission in the measured duration. Track the whole active duration and the peak overlap; don't tune with wave count alone.

## Compare versions

Use the same map, target-device/network profile, player count, and run instructions when comparing tuning versions. Capture per wave: clear time, first and last spawn time, peak enemies alive, leaks, objective health, cash before/after, towers and upgrades selected, boss kill time, frame time, server heartbeat, and relevant replication/output errors. Roblox offers Developer Console, MicroProfiler, and Studio testing/network simulation tools; a client frame reading alone does not establish healthy server performance. [Identify performance issues](https://create.roblox.com/docs/performance-optimization/identify) · [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)

See [[Workflow - Preflight a Roblox Tower Defense Balance Pass]], [[Roblox Tower Defense Balance Worksheet Template]], [[Wave Scheduling and Spawning]], [[Tower Defense Placement and Targeting]], [[Tower Defense Attack Effects and Status Rules]], [[Workflow - Verify Tower Defense Attack Effects]], [[Toy Room Tower Defense Target]], and [[Toy Room TD Test Matrix]]. All target results remain hypotheses until a named configuration is tested and logged.

**Back:** [[Game Systems Index]]
