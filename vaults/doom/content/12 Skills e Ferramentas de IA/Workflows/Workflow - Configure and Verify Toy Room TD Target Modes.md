---
tags: [roblox, workflow, tower-defense, toy-room, targeting, server-authority, cross-platform]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Configure and Verify Toy Room TD Target Modes

## Goal

Configure the Toy Room TD's tower target modes with server-owned priority rules and a responsive inspector control. This is a future-use workflow; the proposed defaults and tie breaks have not been implemented or tested.

## Tools

- [[Toy Room TD Targeting Mode and Priority Contract]]
- [[Tower Defense Placement and Targeting]], [[Tower Target Acquisition Cadence and Spatial Query Budgets]], and [[Toy Room TD Fixed-Lane Enemy Movement]]
- [[Toy Room TD Tower Upgrade Progression and Data Contract]], [[Toy Room TD HUD and Tower Panel Layout]], and [[Toy Room TD Test Matrix]]
- Roblox Studio server/client modes, multi-client test, Controller Emulator or target devices, Output, Developer Console/MicroProfiler, and [[Workflow - Self-Check a Roblox Build]]

## Steps

1. **Confirm target decisions.** Record per-tower allowed modes, defaults, owner permission, change timing, no-target behavior, and current-target display policy. **Done when:** each is either approved or explicitly unresolved in the decision register before coding.
2. **Build the eligible-enemy set.** Reuse the server enemy registry, stable IDs, alive/leaked state, lane/type filters, range check, aim point, route progress, and current health. **Done when:** candidates are identical regardless of client view or spatial-query result order.
3. **Implement deterministic mode comparators.** Add First, Last, Closest, and Strongest as explicit sort keys with stable tie-breaks; define Strongest as the chosen health metric. **Done when:** repeated selection on identical state always returns the same enemy and every comparison is logged.
4. **Configure the towers.** Give the three attacking tower definitions their approved mode allow-list/default; represent the Toy Train as a support aura with no enemy selector. **Done when:** server definitions match the four stable tower IDs and the Train cannot request an enemy-target mode.
5. **Handle server mode requests.** Validate tower, owner, round phase, enum, expected revision, request ID, and rate limit; write the mode and increment revision only on acceptance. **Done when:** invalid, duplicate, stale, unauthorized, and post-round requests cannot change accepted state.
6. **Apply changes at a safe targeting point.** Invalidate only the relevant cached target; reacquire on the next target update without resetting tower cadence or changing an already committed projectile. **Done when:** mode changes affect the next eligible acquisition exactly once and attack deadlines remain correct.
7. **Build the inspector control.** Show current mode, options, pending/rejected state, and the Train support variant. **Done when:** focus, menu open/close, cancel, accepted label, and rejection recovery work without moving or placing a tower.
8. **Bind mouse, touch, and gamepad.** Use one semantic target-mode action and device-appropriate prompts; preserve gamepad focus return and touch safe areas. **Done when:** each mode can be reached and canceled on every supported input without activating Upgrade or placement.
9. **Run TD-TMODE cases.** Exercise route/health/distance ties, stale targets, mode changes, multiplayer authority, UI focus, and peak wave load. **Done when:** the matrix records server-selected IDs, state revisions, mode outcomes, target work, device, and screenshots; unrun rows stay marked unrun.
10. **Record the chosen contract.** Update target, cutlist, inspector, index pages, and decision register from evidence. **Done when:** defaults, allowed modes, tie rules, ownership, timing, and unresolved cases agree across all notes and no proposal is labeled measured.

## Quality checks

- Only the server decides the eligible enemy, mode state, and selected target; the client cannot send an enemy to damage.
- First/Last use server route progress; Closest uses the chosen server aim point; Strongest uses a documented health metric; ties use a stable ID.
- Mode control is absent or replaced with support information for Toy Train.
- Mode changes preserve attack cooldown and any already committed projectile policy.
- Local selection/focus and visual target previews never imply the server accepted a mode change.
- The same server outcome appears in the tower inspector and test evidence on supported devices.

## Pitfalls

- Sorting by table, Instance, or spatial-query return order.
- Calling maximum health “Strongest” while the code sorts current health, or vice versa.
- Letting a mode change reset attack cooldown or alter an in-flight attack without an explicit policy.
- Showing a selection preview as a successful server result.
- Giving the Toy Train a meaningless enemy target selector because it shares a panel template.
- Making all mode information rely on color or hiding selection/cancel behavior on touch/gamepad.
- Running target selection more often than needed or adding spatial-query complexity before profiling.

## Lessons from tests

**Back:** [[Workflow Index]]
