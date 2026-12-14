---
tags: [roblox, game-systems, enemies, ai, pathfinding]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/characters/pathfinding
  - https://create.roblox.com/docs/reference/engine/classes/PathfindingService
  - https://create.roblox.com/docs/workspace/streaming/techniques
---
# Enemy AI and Pathfinding

Give each enemy a small server-controlled state machine, for example `Spawn → AcquireTarget → Move → Attack → Recover → Defeated`. Define valid transitions and cancel movement/attack work when the enemy dies or its target becomes invalid. Keep decisions that affect damage, drops, and round outcome on the server.

## Pathfinding pattern

Use `PathfindingService:CreatePath(agentParameters)` and `Path:ComputeAsync(start, goal)`. Agent radius and height should reflect the NPC collision body; `AgentCanJump` and `AgentCanClimb` should match its actual rig. Move Humanoid NPCs waypoint to waypoint with `Humanoid:MoveTo()`/`Move()` and respond to blocked paths by recomputing when the blocked waypoint is ahead. [Pathfinding](https://create.roblox.com/docs/characters/pathfinding) · [PathfindingService](https://create.roblox.com/docs/reference/engine/classes/PathfindingService)

Use path costs or `PathfindingModifier` labels to prefer safe routes or avoid hazards. Do not recompute every frame; update when the goal changes materially or a path is blocked. Visualize the navigation mesh in Studio while debugging. [Pathfinding](https://create.roblox.com/docs/characters/pathfinding)

## Choose pathfinding only when needed

For a tower-defense enemy on a fixed lane, authored waypoint nodes are usually easier to control and cheaper than dynamic pathfinding. Use `PathfindingService` for NPCs that need to navigate changing maps or pursue moving targets. This is a design choice inferred from the engine's path computation and blocked-path behavior; measure it in the actual experience.

For the toy-room target's concrete A–F route, server route-distance progress, slow-aware movement, and First/Last order, see [[Toy Room TD Fixed-Lane Enemy Movement]] and [[Workflow - Build and Verify Toy Room TD Enemy Movement]]. Its kinematic and Humanoid implementations remain untested candidates.

With instance streaming, server scripts see the full Workspace, but client path logic can fail when destinations are not streamed in. For server-controlled NPCs, compute paths on the server and handle blocked-path events. [Pathfinding streaming compatibility](https://create.roblox.com/docs/characters/pathfinding) · [[Streaming and Large-World Replication]]

See [[Wave Scheduling and Spawning]].

**Back:** [[Game Systems Index]]
