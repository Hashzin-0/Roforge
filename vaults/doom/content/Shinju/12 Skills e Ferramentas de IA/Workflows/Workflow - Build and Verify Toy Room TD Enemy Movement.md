---
tags: [roblox, workflow, tower-defense, enemy-ai, movement, verification]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/reference/engine/classes/Model
  - https://create.roblox.com/docs/reference/engine/classes/PVInstance
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/scripting/scheduler
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/client-server
---
# Workflow - Build and Verify Toy Room TD Enemy Movement

## Goal

Implement and measure deterministic enemy movement and server route progress for the toy-room tower-defense path. This workflow is for a future authorized Studio build phase; it was not executed during the research pass.

## Tools

- Roblox Studio and a versioned target place with server/client test mode
- [[Toy Room TD Fixed-Lane Enemy Movement]] and [[Toy Room TD Playmat Dimensions and Route Blockout]]
- [[Toy Room TD Test Matrix]] and [[Roblox Playtest and Tuning Run Log Template]]
- Output, Developer Console, MicroProfiler, network ownership visualization, and animation inspection

## Steps

1. Confirm the route revision, approved movement choice, server authority policy, enemy templates, target device/server profile, and unrun case IDs.
   - **Done when:** the decision record names the route version, model, transform/movement implementation, numeric movement values, device/server conditions, and cases to run.
2. Create a versioned ordered route table from the measured Studio route and record world points, segment lengths, cumulative distances, root offset, and goal tolerance.
   - **Done when:** a second person can calculate the same route distance and bend coordinates from the stored route data and Studio measurement evidence.
3. Implement the selected movement candidate and one centralized server update/scheduler; if using Humanoid `MoveTo()`, implement explicit timeout refresh/recovery and waypoint completion checks.
   - **Done when:** every live enemy advances only through the approved server route manager and no one-off loop or stale event can advance its route.
4. Store route progress in studs and normalized form, add stable enemy IDs, and connect First/Last targeting to the same route state.
   - **Done when:** server logs show monotonic progress from `0` to `1`, deterministic equal-progress ties, and target order that matches the recorded movement state.
5. Implement speed modifiers from base speed plus active slow data, then test change/refresh/expiry while an enemy is between waypoints.
   - **Done when:** effective speed matches the approved policy, slow expiry restores the derived base value, and route progress does not jump backward or forward when the effect changes.
6. Connect defeat/leak transitions to tower targeting, status cleanup, reward, objective health, and wave completion.
   - **Done when:** each enemy enters one terminal state once, a leak updates objective health once, and no terminal enemy remains targetable or advances a wave.
7. Set up server ownership/transform replication and client visual presentation for the chosen physical or kinematic model; inspect movement, turns, animation, and late joins.
   - **Done when:** server and every test client observe the same enemy identity, route state, terminal result, and sufficiently smooth presentation under recorded conditions.
8. Compare both movement approaches if feasible, then profile the densest wave and record server compute, active models, transform traffic, ownership, and client frame behavior.
   - **Done when:** the selected approach and its measured tradeoffs are recorded against the same test setup, with no assumed universal enemy or tick budget.
9. Run TD-MOVE cases for route distance, corners, fast crossings, slow expiry, target order, terminal races, and multi-client replication.
   - **Done when:** each executed case has a reproducible run record with route/model revision, server/client configuration, expected/actual outcome, and captured evidence.
10. Update the decision register, target note, matrix, and progress record; leave any unrun case explicitly planned/unrun.
   - **Done when:** verified facts are separated from proposals, every remaining failure/open choice is listed, and no unrun case is described as passing.

## Quality checks

- One server route table drives movement and First/Last progress; no client owns a wave or leak decision.
- High speed, slow speed, delta-time variation, corner turns, and goal arrival cannot skip or duplicate a route segment.
- Slow, death, leak, reward, attack invalidation, and wave counters agree with the enemy's single terminal state.
- Humanoid timeout handling or kinematic transforms match the selected movement model; physical NPC ownership is observable and intentional.
- The densest wave is captured on server and clients; frame work, replication, and visual motion are measured before selecting limits.

## Pitfalls

- Confusing `Model:MoveTo()` with `Humanoid:MoveTo()` or assuming Model movement preserves rotation and collision behavior.
- Treating `MoveToFinished(false)` as a reached waypoint; the Humanoid goal can time out after 8 seconds.
- Reaching route progress from a client position, cosmetic animation, or incidental `Touched` event.
- Updating effective speed by multiplying an already-slowed value and compounding repeated effects.
- Letting a fast enemy cross a waypoint without advancing the segment index, or using a fixed-path length after replacing corners with a spline.
- Assigning unanchored assemblies to server ownership without measuring the resulting jitter and physics cost.
- Adding one per-enemy frame loop and many synchronous transform updates without profiling the target's peak wave.

## Lessons from tests

**Back:** [[Workflow Index]]
