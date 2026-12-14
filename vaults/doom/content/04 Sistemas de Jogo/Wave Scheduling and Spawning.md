---
tags: [roblox, game-systems, waves, spawning]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/scripting/scheduler
  - https://create.roblox.com/docs/characters/pathfinding
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Wave Scheduling and Spawning

Represent waves as server-owned data, not scattered wait calls. Each wave can define an ordered list of enemy type, count, spawn interval, lane, and reward. A wave director tracks `Intermission`, `Spawning`, `InProgress`, `Complete`, and `Failed`, with one authoritative counter for alive enemies and base health.

## Wave loop

1. Show the next wave and its start timer.
2. Spawn configured groups at valid spawn nodes with a controlled cadence.
3. Track enemies created, defeated, and leaked; do not use a client event to complete a wave.
4. End the wave when spawning is finished and the alive count reaches zero, or when the objective fails.
5. Grant server-calculated rewards, update the round state, then start the next intermission.

This structure links minute-to-minute play to a repeatable progression loop. Roblox's core-loop guide frames a game around repeated interaction, repeated action, and progression; the state names and fields here are an implementation pattern. [Core loops](https://create.roblox.com/docs/production/game-design/core-loops)

For the Toy Room TD's objective-zero failure, same-update terminal-event order, and wave-clear reward gate, see [[Toy Room TD Objective Failure and Result Ordering]] and [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]]. Its tie-break and result payload are target proposals pending a server/client run.

Use `task` scheduling for delayed work rather than legacy global `wait()`/`spawn()` patterns, and keep the spawn interval in configuration. Avoid a per-frame loop for a timer that only needs discrete scheduled steps. [Schedule code](https://create.roblox.com/docs/scripting/scheduler) · [Task library](https://create.roblox.com/docs/reference/engine/libraries/task)

## Load and cleanup

Set a target baseline from device playtests for the maximum live enemies, active effects, and physics assemblies. Reuse simple NPC templates, avoid unnecessary per-enemy physics, disconnect events and destroy temporary effects on cleanup, and profile the busiest wave. Roblox performance guidance identifies excessive physics and complex replicated instance trees as common costs. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

For deterministic tower-defense lanes, use authored waypoints. See [[Enemy AI and Pathfinding]] and [[Tower Defense Placement and Targeting]]. When enemy count grows, choose a measured target-scan cadence with [[Tower Target Acquisition Cadence and Spatial Query Budgets]].

**Back:** [[Game Systems Index]]
