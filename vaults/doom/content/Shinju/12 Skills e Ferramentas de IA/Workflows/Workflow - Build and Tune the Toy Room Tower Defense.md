---
tags: [workflow, roblox, tower-defense, toy-room, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
---
# Workflow - Build and Tune the Toy Room Tower Defense

## Goal

Build the four-tower, 15-wave toy-room target as a server-authoritative round with readable placement, upgrades, pacing, and evidence for each wave.

## Tools

- Studio project or a recoverable test copy
- [[Toy Room Tower Defense Target]] Version A roster and wave hypothesis, [[Roblox Tower Defense Balance Worksheet Template]], and [[Tower Defense Balance Math and Wave Budgeting]]
- Server tower catalog, placement service, wave director, and objective state
- Toy-room blockout, four tower assets, enemy animations, VFX, and audio
- Solo and multi-client Studio tests, Output, and performance capture

## Steps

1. **Preflight Version A values.** Separate the map-only observations in Test 003 - Toy Room TD Board and Lighting from the unrun combat/economy hypotheses in [[Toy Room Tower Defense Target]]. Use [[Workflow - Preflight a Roblox Tower Defense Balance Pass]] to calculate nominal DPS, lane exposure, wave cash choices, and peak enemy overlap. Choose tower costs/stats, enemy health/speed, economy, placement cap, and loss rule. **Done when:** one versioned worksheet and configuration exist, the 6.5/10 map pass is not described as an integrated build, and every untested value remains labeled as a hypothesis.
2. **Block out the board.** Create the chest spawn, winding path, legal pads, and pillow-fort goal; show the full route from the default camera. **Done when:** players can identify path, objective, and build zones without relying on color alone.
3. **Implement the server round model.** Keep wave state, enemy counts, route progress, objective health, currency, placement, attacks, upgrades, and rewards on the server. **Done when:** client-forged placement, damage, and wave-complete requests cannot change authoritative state.
4. **Prove one enemy and one tower.** Spawn a beetle along authored waypoints and place one Button Popper through client preview plus server validation. **Done when:** the server counts damage and kills correctly, and an invalid placement is rejected with no currency loss.
5. **Add the remaining tower roles.** Implement splash, slow, and aura support with clear range/upgrade feedback and an explicit target-mode rule. **Done when:** each tower has a useful, distinct case and a visible attack result.
6. **Load the 15-wave schedule.** Use data entries for group, count, spacing, and rewards; add the boss and each new enemy pressure in the versioned table. **Done when:** each wave ends only after spawning is complete and all surviving enemies are defeated or the objective fails.
7. **Complete screens and controls.** Add start/lobby, placement shop, tower inspection/upgrade, wave HUD, and results. Wire mouse, touch, and gamepad focus paths. **Done when:** every core action works on all target input paths and every disabled action explains why.
8. **Apply the toy-room presentation.** Build tower/enemy silhouettes, themed board props, readable animations, layered attacks, lighting, and spatial/UI audio. **Done when:** route and objective remain visible during the busiest effect combination.
9. **Test all waves and capture metrics.** Run fresh-start and repeat runs with the same configuration. Compare predicted versus actual wave duration, damage thresholds, peak enemies, leaks, currency, tower choices, boss time, Output, and client/server performance. **Done when:** all 15 waves have a result and the difficulty curve has no unexplained spike or unwinnable configuration.
10. **Tune one variable at a time.** Adjust one stat, reward, spawn interval, or count, change the version ID, and rerun affected waves. **Done when:** each change has before/after evidence and no regression is hidden by a different build.
11. **Verify the full round.** Test win, objective failure, reconnect/departure behavior, cleanup, and a new round with two clients. **Done when:** results and rewards occur once and no enemies, towers, connections, or HUD state leak into the next round.

## Quality checks

- Server validates placement, affordability, target choice, damage, leaks, wave completion, and rewards.
- Range previews and enemy path remain readable at phone and desktop scale.
- Versioned tuning values and test outcomes are stored together.
- Performance is checked during waves 11, 13, and 15, not just wave 1.
- Asset scale, pivots, collision, and animation are verified in Studio after import.

## Pitfalls

- Calling the Version A stats balanced before completing a run.
- Using an enemy count alone to end a wave while spawns are still pending.
- Letting every tower solve every enemy equally well.
- Adding tiny decorative clutter to the build path or obscuring enemies with effects.
- Tuning economy without recording upgrades, leaks, and remaining currency.

## Lessons from tests

- 2026-11-01 Test 003 - Toy Room TD Board and Lighting: v3 scored 6.5/10 on the board and lighting task only. The saved run supports the 100×100 layout, 8-stud lane, bend overlap, mid-value felt mat, clear curb, and pad contrast. It does not test tower combat, economy, the gameplay camera, or any of the 15 waves. Treat the target's Version A stats as hypotheses until the integrated workflow is run.


**Back:** [[Workflow Index]]
