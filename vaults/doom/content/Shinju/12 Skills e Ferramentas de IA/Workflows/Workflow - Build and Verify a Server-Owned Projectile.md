---
tags: [roblox, workflow, projectile, tower-defense, networking, performance]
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
# Workflow - Build and Verify a Server-Owned Projectile

## Goal

Implement one projectile attack whose collision and result are decided on the server, while clients render a responsive visual. This workflow is for a later authorized Studio build. No projectile has been built or tested in this research phase.

## Tools

- [[Server-Owned Projectile Simulation and Client Presentation]]
- [[Tower Defense Attack Effects and Status Rules]]
- [[Toy Room Tower Defense Target]] and [[Toy Room TD Test Matrix]]
- Studio Server & Clients, Developer Console, MicroProfiler, and network/device simulation
- [[Roblox Playtest and Tuning Run Log Template]] and [[Roblox Target Decision Register Template]]

## Steps

1. **Choose the gameplay need.** Compare instant server resolution with travel cosmetics against a true traveling attack. **Done when:** the design states what travel time changes for strategy, target behavior, and counterplay.
2. **Select the simulation model.** Choose a server swept query, server-owned physical assembly, or server trajectory data with local visuals. **Done when:** the owner of position, collision, damage, and visual motion is written for server and client separately.
3. **Write target and collision policy.** Define launch blockers, query filters, target lock/retarget behavior, target snapshot, impact rule, penetration/splash, and what happens when an enemy dies or leaks. **Done when:** every collision type has one server outcome and initial overlap is handled.
4. **Define motion and limits.** Set server speed/velocity, gravity, range, age, steering, catch-up/substep rule, and allowed query shape from the game design. **Done when:** configuration is server-owned, finite and bounded, with no client-supplied damage or trajectory authority.
5. **Make impact idempotent.** Assign a server attack ID and track resolved state or processed target IDs; apply health, status, and reward in one protected commit. **Done when:** repeated parts, callbacks, or impact messages cannot apply a disallowed extra hit.
6. **Define lifecycle cleanup.** Specify expiry, out-of-world, impact, cancellation, source tower removal, round end, and shutdown behavior. **Done when:** each terminal path removes the active record, visual, and any connections or pooled resources exactly once.
7. **Design presentation messages.** Send compact server launch and impact facts with attack/round identity and a visual revision. **Done when:** clients can recreate and retire cosmetics, while no client field can select a target or outcome. [Remote events](https://create.roblox.com/docs/scripting/events/remote)
8. **Render without client authority.** Simulate/interpolate the visual locally and reconcile it to server impact or cancellation. **Done when:** disabling, delaying, or altering client visuals cannot change server collision, health, status, score, or rewards.
9. **Profile the dense scenario.** Run matched sparse and peak cases with representative devices and network conditions. **Done when:** server query/update time, active counts, replication, client frame cost, and cleanup counts are recorded for the same build revision.
10. **Run collision and stale-state cases.** Use TD-PROJ cases for thin blockers, initial overlap, tunneling, moving targets, duplicate impact, late visuals, and round cleanup. **Done when:** every outcome matches the written policy and the matrix/run log contains evidence or a clear unrun status.
11. **Tune after evidence.** Adjust shape, update policy, travel timing, effects, and caps only from measured outcomes. **Done when:** each changed value is in the decision register and balance worksheet, with the reason and remaining uncertainty recorded.

## Quality checks

- Server owns trajectory authority, collision/impact policy, target eligibility, damage, status, rewards, and attack identity.
- Sweeps cover the traveled segment; spawn overlap, long frames, and curved-path sampling have explicit handling.
- A physical projectile never relies on a client-owned `Touched` callback as proof of a hit.
- Single-hit and piercing/splash policies prevent duplicate hits outside their written rules.
- Launch/impact data is bounded and only drives cosmetics on clients.
- Performance and cleanup are measured at peak expected use on server and client.

## Pitfalls

- Testing only low projectile speed, short paths, or empty waves, then assuming no tunneling or scale issue.
- Using a single ray for a projectile with meaningful width without choosing that collision approximation intentionally.
- Spawning a cast inside collision geometry and assuming the cast will report initial overlap.
- Letting a target selected at launch receive damage after death/leak without an explicit policy.
- Making a physical part unanchored near players and assuming the server automatically owns it.
- Sending per-frame position updates or treating a client path as gameplay evidence.
- Treating a scheduled delay as exact impact time; scheduler delay can vary.

## Lessons from tests

**Back:** [[Workflow Index]]
