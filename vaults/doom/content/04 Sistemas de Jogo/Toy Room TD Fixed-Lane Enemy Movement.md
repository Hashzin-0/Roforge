---
tags: [roblox, tower-defense, enemies, movement, waypoints, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/characters/pathfinding
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/reference/engine/classes/Model
  - https://create.roblox.com/docs/reference/engine/classes/PVInstance
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/scripting/scheduler
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/client-server
---
# Toy Room TD Fixed-Lane Enemy Movement

This is a proposed server movement contract for the single authored A–F route in [[Toy Room TD Playmat Dimensions and Route Blockout]]. Its 212-stud length and enemy speeds are untested target values. The movement choices below are engineering candidates, not a confirmed implementation or Studio result.

## Choose a movement model for the fixed lane

The toy-room target uses a known, fixed route. Roblox's pathfinding APIs solve navigable paths and handle blocked routes, but this target does not need NPCs to search a changing world. For this target, compare these approaches on the same greybox:

| Approach | Best fit | Main tradeoff for this target |
|---|---|---|
| `Humanoid:MoveTo()` between authored waypoints on a deliberately server-owned NPC assembly | Rigged enemies that need built-in humanoid locomotion and standard animation behavior | Actual motion can vary around corners/obstacles, so measure position-based route progress. `MoveToFinished` reports timeout versus reach, and one `MoveTo()` goal times out after 8 seconds unless refreshed. The target's 52-stud segments take about 17.3 seconds at its proposed slowest 3-stud/s speed, so a single call can time out before the route point is reached. |
| Server-owned kinematic route distance plus `PVInstance:PivotTo()` | Small, deterministic arcade enemies on a fixed lane where the authored path is the gameplay path | Gives direct route-distance progress and reliable First/Last order, but repeated server transform updates and animation integration need profiling. Roblox documents the pivot API, not a universal update frequency or NPC performance budget. |
| Physical unanchored assembly | An enemy whose physical collisions and momentum are part of gameplay | Requires a deliberate network-ownership policy, adds physics work and possible path deviation, and server ownership can look jittery to clients. Use only if physical interaction matters and is measured. |

The `Model:MoveTo()` model helper is not the same as `Humanoid:MoveTo()`: Model movement can move a model upward when the destination is obstructed and does not preserve rotation; Roblox recommends `PVInstance:PivotTo()` when that behavior is unwanted or rotation must be preserved. [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid) · [Model](https://create.roblox.com/docs/reference/engine/classes/Model) · [PVInstance:PivotTo](https://create.roblox.com/docs/reference/engine/classes/PVInstance) · [Pathfinding](https://create.roblox.com/docs/characters/pathfinding)

For a physics-driven Humanoid candidate, a server movement command is not by itself a network-ownership policy. Unanchored parts near a player may become client-owned automatically. Keep gameplay-critical movement server-owned when required, and profile the client-visible smoothness: Roblox cautions that manually forcing server ownership can cause jitter. [Network ownership](https://create.roblox.com/docs/physics/network-ownership)

### Version A movement candidate

Start with **server-owned route state** as the authority in either implementation. For a fixed-lane toy-room prototype, first compare an anchored visual model moved by a central server kinematic update against a server-controlled Humanoid. The kinematic option is the deterministic baseline candidate because movement distance, path progress, and tower priority can share one scalar. Do not treat this as selected until rig animation, collision, replication, and peak-wave performance are measured.

For a kinematic candidate, store the authored route as ordered world points and cumulative segment distances. On one shared server simulation update, advance `routeDistance` by `effectiveSpeed * deltaTime`; loop through any crossed segment ends so a fast enemy cannot skip a waypoint. Find the active segment from cumulative distance, interpolate between its endpoints, and orient the visual model along that segment's horizontal direction. Keep route-point height and root-pivot offset explicit. Do not create one independent per-enemy frame connection if a central manager can update the live registry.

```text
routeDistance = min(totalLength, routeDistance + effectiveSpeed * deltaTime)
while routeDistance >= endDistance[segmentIndex] and segmentIndex < segmentCount:
    segmentIndex += 1
segmentDistance = routeDistance - startDistance[segmentIndex]
alpha = segmentDistance / segmentLength[segmentIndex]
worldPosition = lerp(routePoint[segmentIndex], routePoint[segmentIndex + 1], alpha)
progress01 = routeDistance / totalLength
```

This is an algorithm sketch, not tested Luau. Use the server route table as the source for both movement and target order, version the table with the map, and clamp terminal progress to `1`. If corners use eased turns or a smoothed spline instead of the map proposal's polyline, recompute actual arc length; straight-line A–F distance will no longer be the exact travel distance.

## Canonical route progress and targeting

For the current one-lane board, define `progress01 = routeDistance / totalRouteLength`, ranging from `0` at spawn to `1` at the goal. Keep higher precision in studs internally and use the normalized value only as a convenient display/comparison form. The server enemy record should include:

- stable `enemyId`, `routeVersion`, and movement mode;
- current state (`Spawning`, `Moving`, `Defeated`, or `Leaked`);
- `segmentIndex`, `routeDistance`, `progress01`, base speed, effective speed, health, and target aim point;
- active slow sources/expiry data needed to derive effective speed;
- terminal timestamp/result so defeat and leak transitions cannot run twice.

For First, choose greatest server `routeDistance`; for Last, choose least. Break equal progress with the smaller stable server ID rather than Instance, table, or spatial-query order. If multiple lanes are added later, compare lane identity and route progress only within the tower's valid lane/target rules. See [[Tower Target Acquisition Cadence and Spatial Query Budgets]].

For a Humanoid implementation, derive progress from the server-observed root position projected onto the current authored segment, while advancing waypoint state only after the chosen reach/tolerance rule passes. Record both measured position and segment progress at turns; do not infer exact travel from `MoveToFinished` alone. A timeout is a movement failure that needs a recovery or fail-safe policy, not proof that the enemy reached the node. [Humanoid:MoveToFinished](https://create.roblox.com/docs/reference/engine/classes/Humanoid)

## Speed modifiers, terminal states, and authority

Keep `BaseSpeed` separate from active slow data. Derive `EffectiveSpeed` from the existing explicit stacking policy and remaining effects; when a slow refreshes or expires, recompute from base state instead of multiplying an already-modified speed. Movement distance uses the current effective speed for each elapsed interval, so progress remains monotonic while speed changes. A full stun is a separate state with an expiry, not an accidental zero-speed slow. See [[Tower Defense Attack Effects and Status Rules]].

Use one guarded server transition from `Moving` to exactly one terminal result: `Defeated` or `Leaked`. On a leak, freeze route advancement, remove the enemy from targeting, invalidate attacks/status effects, then apply the configured objective loss once. Do not use a client animation, client `Touched`, or local waypoint event to end a wave or damage the pillow fort. Wave completion still waits for the server's spawning-finished and live-enemy state. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [[Wave Scheduling and Spawning]] · [[Tower Defense Attack Effects and Status Rules]]

Anchored `BasePart`s are server-owned by Roblox. For gameplay-critical unanchored physics assemblies, choose and verify network ownership explicitly; `SetNetworkOwner(nil)` can keep simulation server-side but Roblox cautions it may appear jittery, so use it conservatively. If physical movement is selected, keep gameplay state and damage decisions server-owned even if a client simulates motion. [Network ownership](https://create.roblox.com/docs/physics/network-ownership) · [Client-server runtime](https://create.roblox.com/docs/projects/client-server)

Use one central movement update for the active registry and measure it on the densest target wave. Roblox's scheduler identifies `PreSimulation` as the phase for setting physics state, `PostSimulation` for reading physics results, and warns against frame callbacks unless necessary. There is no universal movement tick, active-enemy cap, or replication budget here; profile server compute, replication, animation, and client smoothness at the configured wave peak. [Task scheduler](https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler) · [Schedule code](https://create.roblox.com/docs/scripting/scheduler) · [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve)

## Planned verification

Add the following planned, unrun cases to [[Toy Room TD Test Matrix]] before implementation:

- Compare Humanoid `MoveTo()` and a route-distance/`PivotTo()` candidate with the same models, waypoint route, speeds, and corner sizes.
- Verify total traveled distance, segment transitions, and progress at start, every bend, and the objective; include a large-delta or high-speed waypoint crossing.
- Confirm the slowest 52-stud segment does not get mistaken for a successful Humanoid reach after the documented `MoveTo()` timeout.
- Apply, refresh, overlap, and expire slows; confirm progress remains monotonic, speed derives from base stats, and expiry restores the expected speed.
- Compare First/Last ordering for enemies on the same segment, different segments, and equal progress; repeat after a corner and speed change.
- Trigger defeat and leak near the same time; confirm one terminal result, one objective decrement or reward path, and no later targeting/damage.
- Run the densest configured wave on a server with multiple clients; capture server movement cost, transform replication, ownership visualization if physical, animation, corner appearance, and client/server progress.

Use [[Workflow - Build and Verify Toy Room TD Enemy Movement]] and preserve the target's unrun status until a named Studio server/client build produces measured evidence.

For the target's event identity, objective health revision, deduplication, and client-only leak presentation after this guarded transition, use [[Toy Room TD Leak and Objective Damage Feedback]] and [[Workflow - Build and Verify Toy Room TD Leak Feedback]]. Its one-health loss and zero-health result still need target decisions and build evidence.

**Back:** [[Game Systems Index]]
