---
tags: [workflow, roblox, streaming, performance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/streaming
  - https://create.roblox.com/docs/workspace/streaming/techniques
---
# Workflow - Test Instance Streaming

## Goal

Find missing-instance, pop-in, and memory problems caused by Workspace content streaming.

## Tools

- Roblox Studio Workspace streaming properties
- Streaming debug overlay
- Output and Developer Console
- A traversal route with distant regions, respawns, and teleports

## Steps

1. **Inspect the place settings.** Check `StreamingEnabled`, `ModelStreamingBehavior`, `StreamingMinRadius`, and `StreamingTargetRadius` in Workspace. **Done when:** the current values and why they are used are written down.
2. **Audit model structure.** Break giant map containers into spatial/logical models. Mark only models that require initial all-at-once availability as Atomic; identify any Persistent model and justify its memory cost. **Done when:** every special streaming mode has a concrete consumer need.
3. **Find direct client references.** Review client scripts for direct indexing into Workspace descendants and cached references to character/world objects. Replace unsafe access with lifecycle-aware logic or `WaitForChild()` for required children. **Done when:** each referenced world object has a defined not-streamed behavior.
4. **Test at the minimum radius.** Set the test radius to 64 studs, then walk the full route, teleport away and back, respawn, and use tools. **Done when:** each transition has been completed with no nil-indexing errors or blocked gameplay.
5. **Inspect streaming evidence.** Watch the streaming overlay, Output, and Developer Console while testing. **Done when:** missing content, pop-in, memory pressure, and long loads have a recorded cause or are ruled out.
6. **Tune one setting at a time.** Change model grouping or a streaming property, then repeat the same traversal and compare results. **Done when:** the change improves a measured issue without breaking a different route.

## Quality checks

- Test with more than one client when gameplay depends on distant replicated state.
- Include spawn, death/respawn, teleport, tool, and revisit cases.
- Record device, map region, streaming settings, and observed outcome.

## Pitfalls

- Making too many models Persistent to hide script assumptions.
- Treating `WaitForChild()` as a fix when the object may never be parented.
- Assuming Atomic covers instances dynamically added after initial replication.
- Increasing streaming radii without checking client memory and network cost.

## Lessons from tests


**Back:** [[Workflow Index]]
