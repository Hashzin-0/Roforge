---
tags: [roblox, workflow, tower-defense, targeting, performance, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/performance-optimization/identify
---
# Workflow - Profile and Tune Tower Target Acquisition

## Goal

Choose a correct server-owned target-selection method and update cadence for a tower-defense game, then measure its cost under a crowded wave. This is a future-use workflow for an authorized Studio test build; it does not provide performance evidence until the matrix is run.

## Tools

- [[Tower Target Acquisition Cadence and Spatial Query Budgets]]
- [[Tower Defense Placement and Targeting]] and [[Wave Scheduling and Spawning]]
- [[Toy Room Tower Defense Target]] and [[Toy Room TD Test Matrix]]
- Studio multi-client mode, Developer Console, and client/server MicroProfiler
- [[Roblox Playtest and Tuning Run Log Template]] and [[Roblox Target Decision Register Template]]

## Steps

1. **Define target rules.** Specify each tower mode's primary field, exact range point, line-of-sight policy, and deterministic tie-break. **Done when:** First, Last, Closest, and Strongest each resolve two equally ranked candidates the same way.
2. **Record a baseline.** Name map, tower cap, enemy models/counts, route, targeting modes, attack intervals, target device, and server test mode. **Done when:** another tester can reproduce the sparse and densest intended waves from the run record.
3. **Implement the simple candidate path.** Start with the server active-enemy registry and filter by lane/range; use a spatial query only if the measured baseline needs it. **Done when:** each scheduled attack picks only a registered live enemy or idles without client authority.
4. **Configure a spatial query candidate when justified.** Use `GetPartBoundsInRadius()` with `OverlapParams` restricted to enemy parts, deduplicate returned parts to enemy models, then exact-check the target aim point. **Done when:** bounding-box false positives cannot be selected and the filter does not include unrelated map parts. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [OverlapParams](https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams)
5. **Check query caps and ordering.** Keep the default uncapped result or verify any `MaxParts` cap at peak enemy density; sort by the written target comparator rather than returned array order. **Done when:** a high-priority target cannot disappear because another part or enemy filled an unvalidated cap.
6. **Separate search and attack schedules.** Measure a target-refresh interval and stagger searches if same-frame spikes occur; keep each tower's attack deadline unchanged. **Done when:** scans do not run every frame without need and a retarget cannot create an extra attack.
7. **Revalidate before damage.** Check target alive/leaked state, exact range, and required obstruction at the attack deadline. **Done when:** a dead, removed, out-of-range, or newly invalid target receives no damage and the tower reacquires or idles by policy.
8. **Instrument the search.** Capture towers, live enemies, query parts, unique candidates, exact candidates, searches/second, retargets, acquisition time, damage time, server heartbeat, and errors. **Done when:** both server and client performance evidence is in the run log. [Identify performance issues](https://create.roblox.com/docs/performance-optimization/identify)
9. **Compare matched approaches.** Run the same sparse and peak waves with a direct scan and any candidate query/scheduler under the same device and network profile. **Done when:** the chosen approach preserves target results and reduces or acceptably bounds measured server work without harming client presentation.
10. **Record limits and revisit triggers.** Save the selected implementation, measured enemy/tower range, cadence, evidence, and next-scale trigger. **Done when:** the decision register explains when to profile or replace the approach as the game grows. [[Workflow - Capture Roblox Target Decisions and Evidence]]

## Quality checks

- Server owns candidates, priority, range, target validity, and damage.
- First/Last/Closest/Strongest have explicit fields and deterministic ties.
- Spatial radius queries are treated as broad-phase candidates and exact-checked.
- Target refresh and attack cadence are separate; attack target is revalidated before damage.
- Comparison includes both server and client evidence and has no invented universal thresholds.

## Pitfalls

- Calling a workspace query for every tower on every frame without profiling.
- Assuming `GetPartBoundsInRadius()` returns exact target geometry or one result per enemy model.
- Choosing `parts[1]` as the First/Strongest enemy.
- Setting `MaxParts` too low and silently omitting a high-priority enemy.
- Reacquiring after a target dies and applying an extra attack in the same cadence window.
- Profiling only the client and missing server compute spikes.

## Lessons from tests

**Back:** [[Workflow Index]]
