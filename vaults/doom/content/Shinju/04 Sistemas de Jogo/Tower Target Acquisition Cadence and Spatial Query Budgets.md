---
tags: [roblox, game-systems, tower-defense, targeting, performance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/performance-optimization/identify
  - https://create.roblox.com/docs/scripting/scheduler
---
# Tower Target Acquisition Cadence and Spatial Query Budgets

Keep tower target choice on the server. Measure a simple candidate scan before adding spatial queries: for a toy room with a small tower cap and moderate enemy count, one pass over the active-enemy registry may be easier and faster to verify. At larger counts, a spatial query can narrow candidates, but it does not choose the game's priority rule or replace exact range checks. Roblox warns that expensive high-frequency callbacks can consume compute; profile server work before tuning. [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve) · [Identify performance issues](https://create.roblox.com/docs/performance-optimization/identify)

## Choose how to find candidates

### Authored route registry

For fixed lanes, keep a server registry of live enemies with their model, target/aim point, lane, route progress, current health, alive/leaked state, and stable server ID. Compare only enemies in the tower's lane or valid range. Route progress supports First/Last priority without recomputing a path every frame. The current TD guidance already recommends authored waypoints and route progress for deterministic lanes. [[Enemy AI and Pathfinding]] · [[Tower Defense Placement and Targeting]]

The toy-room path's proposed segment and distance state, corner transitions, movement choices, and slow-aware progress are specified in [[Toy Room TD Fixed-Lane Enemy Movement]].

### Radius query

`Workspace:GetPartBoundsInRadius(center, radius, overlapParams)` returns BaseParts whose bounding boxes overlap a sphere. `OverlapParams` can filter to an enemy folder with `IncludeInstances`, select a collision group, or cap the number of parts. The result is a candidate set, not a ranked enemy list. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [OverlapParams](https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams)

Use a server-owned enemy folder or collision group to avoid querying irrelevant map parts. Map each returned BasePart to its registered enemy Model, deduplicate models with a `seen` set, then perform an exact distance check against the chosen enemy aim point. A bounding box can overlap the query sphere even when the selected aim point is outside the tower's true range. Non-block-shaped MeshParts and other non-box shapes make the broad-phase distinction important. [WorldRoot spatial queries](https://create.roblox.com/docs/reference/engine/classes/WorldRoot)

`OverlapParams.MaxParts` defaults to 0, meaning no result cap. A capped result is not a targeting priority rule: do not select the first returned part as the First or Strongest target. If a cap is needed, test the densest wave to confirm that valid high-priority enemies cannot be omitted. Do not enable brute-force options for live queries without a measured reason. [OverlapParams](https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams)

For precise target selection, filter candidates by your own registered enemy state and exact range. If the design requires line of sight, raycast only at the attack decision with explicit server filters; do not run a ray for every distant candidate on every scheduler tick. `WorldRoot:Raycast()` accepts an origin, direction, and `RaycastParams`. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot)

## Define priority and deterministic ties

The targeting mode must compare game data, not query return order:

| Mode | Primary key | Stable tie-break example |
|---|---|---|
| First | Greatest route progress toward the goal | Smaller stable enemy ID |
| Last | Least route progress from the start | Smaller stable enemy ID |
| Closest | Least squared distance to the tower aim point | Greater route progress, then stable ID |
| Strongest | Highest current health, if that is the defined rule | Greater route progress, then stable ID |

These tie-breaks are a deterministic design proposal. State whether Strongest means current health, maximum health, or another authored value. Give each enemy a server-stable ID; do not use incidental table, Instance, or spatial-query ordering to break ties. See [[Tower Defense Placement and Targeting]].

## Separate target refresh from attack timing

Maintain an attack deadline per tower from its configured attack interval. Refresh a target on the initial acquisition, when the target becomes invalid, after a relevant range/mode/upgrade change, or on a measured target-refresh schedule. A tower does not need a full target search every frame just because its attack timer is checked every frame. Roblox recommends limiting expensive work on frame-based events and doing most work on less frequent or event-driven schedules. [Scheduling code](https://create.roblox.com/docs/scripting/scheduler) · [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve)

If profiling supports periodic scans, stagger towers across scheduler ticks so many searches do not spike together. Keep attack fire times separate from search times. At the scheduled attack, recheck that the enemy is alive, has not leaked, remains in range, and passes any required line-of-sight rule before applying one server-owned damage result. If invalid, reacquire without granting an extra attack outside the weapon's cadence. Invalidate cached targets when the enemy dies/leaks or the tower's relevant settings change.

There is no universal tower refresh interval or enemy-count threshold. Compare:

- A direct scan of the active enemy registry.
- A spatial candidate query followed by exact filtering and priority sorting.
- A centralized or staggered scheduler that spreads the same work over time.

Record tower count, live enemy count, parts returned, unique enemy candidates, exact-range candidates, searches per second, retargets, and time spent in acquisition and damage. Use Developer Console and MicroProfiler on both the client and server; client frame time alone cannot diagnose server compute. [Identify performance issues](https://create.roblox.com/docs/performance-optimization/identify)

For the toy-room target, start with the simplest server-owned approach that passes `TD-TARGET-01` and `TD-TARGET-02`, then compare it against the densest configured wave in [[Toy Room TD Test Matrix]]. Use [[Workflow - Profile and Tune Tower Target Acquisition]] before introducing a performance optimization. All target-specific values remain untested until a named build is profiled.

**Back:** [[Game Systems Index]]
