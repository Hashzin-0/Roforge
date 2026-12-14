---
tags: [workflow, roblox, maps, procedural-generation]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/datatypes/Random
  - https://create.roblox.com/docs/parts/procedural-models
  - https://create.roblox.com/docs/characters/pathfinding
  - https://create.roblox.com/docs/reference/engine/classes/PathfindingService
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/workspace/streaming/techniques
  - https://create.roblox.com/docs/performance-optimization
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Generate and Verify a Roblox Map

## Goal

Produce a reproducible map layout from approved modules and constraints, validate its gameplay routes, and preserve evidence for failures and accepted seeds.

## Tools

- [[Procedural Map Generation for Roblox]] and [[Procedural Map Test Matrix]]
- A version-controlled module catalog with pivots, footprints, sockets, tags, and agent profiles
- A Roblox Studio test place, server/client test mode, PathfindingService visualization, Output, and performance tools
- A seed/configuration/generator revision record and a known-good fallback map

## Steps

1. **Choose a reason to generate.** Name the replay, personalization, or adaptation goal and list what must stay fixed for fairness and teaching. **Done when:** the brief explains the value of layout variation and names gameplay elements that cannot move freely.
2. **Set the generation boundary.** Decide whether generation runs in Studio as authored content, through a ProceduralModel, or at runtime for a match; assign one owner for the canonical gameplay layout. **Done when:** the chosen engine feature and runtime/editor boundary are recorded and supported by the current Creator Hub API.
3. **Version the inputs.** Define integer seed, generator revision, catalog revision, mode, player-count/difficulty inputs, retry limit, and fallback ID. **Done when:** one saved case can be regenerated from its recorded inputs and an older revision remains identifiable.
4. **Validate the module catalog.** Check every module's bounds, pivot, named sockets, clearances, tags, collision, agent dimensions, gameplay slots, and dependencies. **Done when:** invalid or missing assets fail preflight with a specific module/revision error.
5. **Build the required graph first.** Generate spawn, objective/exit, required rooms, and connected route before optional branches, hazards, rewards, or decoration. **Done when:** the canonical graph satisfies required connectivity and mode constraints before any optional content is added.
6. **Place and check physical modules.** Apply only compatible socket transforms; test footprint, bounds, overlap, clearance, and collision using the selected grid/bounds strategy. **Done when:** no module intersects illegally and every required connector has a matching neighbor or a documented terminal.
7. **Verify character-sized traversal and gameplay.** Compute required paths with the intended agent parameters, then check route length, line of sight, spawn safety, objective access, build zones, and resource distribution. **Done when:** each required route is physically reachable and each mode-specific constraint is either satisfied or causes candidate rejection.
8. **Publish the accepted layout and handle streaming.** Make gameplay geometry server-owned or use an approved canonical descriptor; keep client-only variation cosmetic. Wait for required gameplay geometry before starting, then test stream-out/in and cleanup. **Done when:** clients in one match agree on the same gameplay layout and no client-only state can move a spawn, collision, route, or objective.
9. **Run the regression corpus and profile worst cases.** Execute [[Procedural Map Test Matrix]] across known-good, boundary, and failing seeds; measure generation retries/time, instances, memory, path checks, and target-device/server performance. **Done when:** every attempted seed has complete inputs and evidence, and remaining cases are clearly marked unrun.
10. **Review changes and fallback.** Compare a new generator/catalog revision against the fixed corpus and known-good output; keep a fallback for invalid or timed-out candidates. **Done when:** accepted changes preserve required route/fairness constraints, failures terminate safely, and the revision/evidence record is updated.

## Quality checks

- One trusted owner chooses the gameplay layout, and server checks all state that affects movement, rewards, objectives, or combat.
- Every generated module resolves to a stable catalog ID and revision.
- Generation retries are bounded, and failures select a known-good fallback or safe non-start state.
- Tests include agent-sized physical traversal, client consistency, streaming, edge seeds, and worst-case performance.
- Decorative variation cannot alter gameplay collision or authority.

## Pitfalls

- Replaying only the seed while omitting generator, config, catalog, or mode revisions.
- Generating optional content before a required spawn-to-objective route is guaranteed.
- Treating a connected room graph as proof that the actual character can traverse the geometry.
- Using client-generated geometry for collision, spawn, objectives, or rewards.
- Retrying forever when the constraint set cannot be satisfied.
- Treating an attractive sample map as evidence that the seed space is valid.
- Assuming streaming clients always have every Workspace descendant loaded.

## Lessons from tests


**Back:** [[Workflow Index]]
