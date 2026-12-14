---
tags: [roblox, game-systems, projectile, combat, networking, performance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/scripting/security/network-ownership
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
  - https://create.roblox.com/docs/scripting/scheduler
---
# Server-Owned Projectile Simulation and Client Presentation

Use projectiles when visible travel changes the decision, timing, or counterplay. A fast bolt can instead be a cosmetic streak over an instant server hit. Roblox's hit-detection tutorial treats simulated projectiles and instant queries as different choices; it does not prescribe a single projectile architecture. Keep damage, target eligibility, collision, impact time, and rewards on the server. Clients may draw a responsive copy, but client collision never decides the outcome. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits) · [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Choose the simulation model

| Model | Server decides | Client draws | Best fit and cost to check |
|---|---|---|---|
| Instant server query with travel cosmetics | Target and damage at launch; no later collision | Beam, bolt, or tracer along a chosen path | Very fast attacks where travel is only feedback; lowest moving-projectile simulation work. |
| Server swept path | Position/velocity, each segment query, collision, target rule, and impact | A local visual follows the server-provided trajectory | Ballistic, curved, or fast attacks that need authoritative travel. Avoids a physics-owned part per shot, but each active shot adds query and Luau work. |
| Server-owned physical assembly | Physics state, eligible contacts, and impact commit | Replicated physical part or a smoothed local visual | Use only when physical interaction is part of the design. Unanchored assemblies can be assigned to nearby clients automatically; manually set server ownership for gameplay-critical parts only when justified, because server ownership can look jittery. |
| Server trajectory data with local cosmetic simulation | Initial trajectory, server collision checks, impact, and final result | Interpolated or locally simulated cosmetic mesh/particles | Usually a useful separation for tower-defense shots: replicate compact launch/impact facts, not a physics body for every cosmetic. Local rendering is never a hit test. |

These are architecture choices, not Roblox features that automatically provide a secure projectile. For server-owned physical parts, `SetNetworkOwner(nil)` makes the server the owner; use it conservatively. Anchored parts are already server-owned. The engine cannot verify physics calculations made by a client-owned part, and `Touched` can be manipulated by that owner. Never use client-reported contact as proof of damage. [Network ownership](https://create.roblox.com/docs/physics/network-ownership) · [Network ownership security](https://create.roblox.com/docs/scripting/security/network-ownership)

## Advance and sweep a server path

For a kinematic projectile, keep server state such as attack ID, source tower, position, velocity, age, selected collision policy, and processed target IDs. Advance it on a server update loop using measured `deltaTime`; for gravity, update velocity and then the next position using the chosen integrator. Sweep from the previous position to the next instead of checking only the final point. A ray catches a point-like shot; a spherecast can represent a round radius; a blockcast or `Shapecast` can represent other authored collision shapes. Use `RaycastParams` to exclude the source assembly and apply an intentional collision group/filter. `WorldRoot` documents these casts and their `RaycastResult`; Roblox recommends using frame events sparingly and matching work to the scheduler phase. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [Raycasting](https://create.roblox.com/docs/workspace/raycasting) · [Task scheduler](https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler)

Shapecasts do not find an object that already intersects the cast shape at its starting position. Place the muzzle/launch point outside blockers by construction or perform a deliberate initial-overlap check. Otherwise a projectile spawned inside a wall or target can travel out without reporting the initial contact. Do not increase query frequency blindly: measure query count, active projectiles, server script/physics time, replication, and client visual load at expected peak activity. Roblox identifies frequent replication and heavy per-frame work as scheduler/performance risks. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

Long frames create long sweeps. A single segment sweep prevents a fast projectile from skipping static geometry between endpoints, but the chosen trajectory integration and collision sampling can still affect a curved path or moving target. Bound catch-up work and define what happens after a stalled update; compare substep/sweep policies under peak load. There is no universal projectile speed, step, active-count, or query budget in the cited docs.

## Write the impact and target rule

Before tuning speed or effects, write these server rules:

- **Collision set:** which static blockers, enemy hitboxes, shields, and other projectiles are queryable; which parts are excluded; and how collision groups/`CanQuery` are configured.
- **Target snapshot:** lock a target at launch and follow its current position; steer toward it each update; or select eligible targets at impact. State whether the server uses the current world per segment or a separate bounded history policy. These rules produce different outcomes.
- **Impact result:** first eligible blocker ends the shot; a valid enemy gets one hit; or a configured penetration/splash policy continues. Recheck enemy alive/leaked/team state at the chosen resolution time. Do not damage a target merely because it was selected at launch.
- **Deduplication:** give each attack a server-generated ID. For a single-hit shot, mark it resolved before callbacks can commit another result. For piercing/splash, record each enemy ID (or a bounded target set) and enforce authored hit/penetration limits. Change health and reward state once in a non-yielding commit.
- **Lifecycle:** define maximum age/range, out-of-world handling, impact, cancellation, tower sell/upgrade, round end, target death/leak, and cleanup. Remove the active record and visual resources on every terminal path.

For a spherecast, the server receives the first collision along its swept sphere and can use the returned instance, position, normal, and distance. Filter query results to server-registered enemies and explicit blockers; broad geometry hits are not automatically valid enemy damage. For moving targets, a projectile sweep only covers the projectile's segment against the world state sampled for that query. If target motion between samples causes misses, separately measure swept target volumes or adopt a documented bounded history policy; a cast does not supply hitbox rewind. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [[Tower Defense Attack Effects and Status Rules]]

## Replicate launch and impact, not authority

Use a server-to-client `RemoteEvent` or other intentional replicated state to communicate compact presentation facts. A proposed message can contain:

- `AttackId` and round ID;
- server tower/catalog ID and projectile visual ID;
- launch position, initial velocity, gravity/trajectory parameters, and server launch time or sequence;
- expiry/range and a visual/config revision;
- on impact, impact position/normal, effect ID, and whether the server resolved a valid hit (plus public target identity only if the design permits it).

These fields are a target-specific message design, not a Roblox built-in schema. Validate and derive them from server state. A client must not send back a target, impact point, damage, or `Touched` claim that authorizes gameplay. Roblox `RemoteEvent`s are asynchronous one-way messages; `UnreliableRemoteEvent`s can drop or reorder data and suit replaceable cosmetic updates, not launch/impact facts that must reconcile with state. [Remote events](https://create.roblox.com/docs/scripting/events/remote) · [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary)

Clients can draw the trajectory locally between launch and impact. Use the server's sequence/attack ID to retire a pending visual when impact, cancellation, timeout, or a duplicate arrives. If a launch arrives too late to animate the full path, fast-forward the cosmetic toward the current estimated position or show a short impact transition; never delay server impact while waiting for a visual. Ignore stale round/attack messages. If visual prediction differs, correct only the visual, not health or score. Keep frequently changing cosmetic samples small and infrequent enough for measured network and rendering cost; the official guidance warns against unnecessary frame-by-frame replication. [Remote events](https://create.roblox.com/docs/scripting/events/remote) · [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

## Schedule, profile, and clean up

Choose between a central active-projectile update and per-projectile tasks based on maintainability and measured cost. `RunService` frame events run often, and `task.wait()`/`task.delay()` resume on scheduler steps whose actual delay may vary; do not treat a timer as exact impact authority. Put physics-affecting work before simulation and state reads after simulation when using physical assemblies. Profile both server and clients with the dense wave, all attack types, effects, and realistic device/network settings. Count active projectile records and queries, record lifetime/collision outcomes, and assert every terminal path releases records, connections, instances, and effect state. [Task scheduler](https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler) · [Schedule code](https://create.roblox.com/docs/scripting/scheduler)

For the toy-room's Block Lobber, decide whether the arc is a gameplay projectile or a cosmetic that represents launch-time/impact-time resolution. Then document splash center, eligible targets, one-hit-per-target behavior, and tower/target changes before tuning. Use [[Workflow - Build and Verify a Server-Owned Projectile]] with [[Toy Room TD Test Matrix]]. These decisions and all TD-PROJ cases are currently planned and unrun; the Version A values remain untested.

**Back:** [[Game Systems Index]]
