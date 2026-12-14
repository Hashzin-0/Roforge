---
tags: [roblox, workflow, tower-defense, projectile, trajectory, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Workspace
  - https://create.roblox.com/docs/reference/engine/datatypes/Vector3
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Workflow - Tune a Tower Defense Projectile Arc

## Goal

Choose whether tower travel is gameplay or cosmetic, derive a server-owned trajectory, and tune it against map geometry and enemy movement. This future-use workflow does not make the toy-room's Block Lobber values or arc tested.

## Tools

- [[Tower Defense Projectile Arc and Aiming Recipes]]
- [[Server-Owned Projectile Simulation and Client Presentation]] and [[Workflow - Build and Verify a Server-Owned Projectile]]
- [[Toy Room Tower Defense Target]] and [[Toy Room TD Test Matrix]]
- Studio Server & Clients, MicroProfiler, Developer Console, and network/device simulation
- [[Roblox Playtest and Tuning Run Log Template]] and [[Roblox Target Decision Register Template]]

## Steps

1. **Choose the gameplay rule.** Select instant impact with cosmetic travel, fixed ballistic launch, path-predicted intercept, or server-guided steering. **Done when:** notes state whether travel affects target survival, DPS, blockers, and splash location.
2. **Choose the aim point and flight time.** Record the server launch point, target aim point/path sample, positive flight time, world gravity/custom acceleration, and maximum launch speed. **Done when:** all inputs are server-owned and bounded and the no-valid-solution case is written.
3. **Derive and inspect the arc.** Use the constant-acceleration equation from the guide to calculate candidate initial velocity or desired apex. **Done when:** measured start, apex, flight time, and endpoint match the authored map-space intent within a recorded tolerance.
4. **Set curved-path collision sampling.** Use a server ray/sphere/shape cast for each path segment, handle start overlap, and choose a chord-deviation limit for gravity steps. **Done when:** the chosen step/subdivision policy has a documented bound and the cast filters include the intended walls and hitboxes.
5. **Choose target motion behavior.** Define launch-lock, route-predicted intercept, homing, retarget, or miss behavior when the enemy moves, dies, leaks, or leaves range. **Done when:** each state transition has one server outcome and deterministic target priority where needed.
6. **Define the impact and splash point.** Choose contact surface, projectile center, target aim point, or authored location; apply one attack ID and the selected enemy eligibility/effect rules. **Done when:** damage, splash, slow, and rewards follow [[Tower Defense Attack Effects and Status Rules]] exactly once.
7. **Match the visual to the server path.** Send bounded launch/impact facts and render the trajectory locally. **Done when:** delayed, dropped, or stale cosmetics cannot change server target, health, or wave state.
8. **Test a geometry set.** Run near/far range, elevation differences, thin blockers, launch overlap, target turns, and death/leak before impact. **Done when:** TD-PROJ and TD-ARC outcomes match the written rule and failures have captured positions and attack IDs.
9. **Profile and compare policies.** Compare feasible times/arc heights and, if needed, cosmetic, swept, and physical models under sparse and peak waves. **Done when:** server queries/physics time, active counts, replication, and client cost are recorded on named device profiles.
10. **Tune from recorded runs.** Change one target-specific parameter at a time and preserve failed runs. **Done when:** the decision register and balance worksheet name chosen values, evidence, build revision, and remaining unrun cases.

## Quality checks

- Formula uses actual server muzzle and configured gravity/custom acceleration.
- Target lead comes from server-owned path/motion state; no client chooses impact coordinates.
- Server collision uses sweeps along the arc, including explicit initial overlap and obstacle filters.
- Chord deviation and query cost are both considered; frame steps are not chosen only for visual smoothness.
- Target death/leak, moving cover, splash center, and duplicate impact follow explicit rules.
- Every changed trajectory value has matched test evidence and remains labeled as target-specific.

## Pitfalls

- Treating the engine's default `Workspace.Gravity` as a required game value or changing global gravity for one tower.
- Choosing flight time without checking derived launch speed, apex, obstacle clearance, or route height.
- Aiming at a moving target's current position while expecting a future impact.
- Treating a chord sweep as the exact parabolic curve without bounding its deviation.
- Using a client-rendered collision or visual endpoint to award damage.
- Claiming the Block Lobber's 20-stud range or any arc value is balanced before tests.

## Lessons from tests

**Back:** [[Workflow Index]]
