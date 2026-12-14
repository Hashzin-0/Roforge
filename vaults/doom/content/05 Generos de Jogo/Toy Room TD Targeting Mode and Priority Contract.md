---
tags: [roblox, tower-defense, toy-room, targeting, server-authority, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/input
---
# Toy Room TD Targeting Mode and Priority Contract

This is a proposed target-specific setting for [[Toy Room Tower Defense Target]]. The general [[Tower Defense Placement and Targeting]] note lists First, Last, Closest, and Strongest, but the target does not choose which modes are available or set a default per tower. The proposal below keeps the existing four tower jobs, stats, and upgrade values unchanged. No targeting control has been built or tested.

## Modes by tower

| Tower | Default | Proposed player choices | Role guard |
|---|---|---|---|
| Button Popper / `TOWER_BUTTON_POPPER` | First | First, Last, Closest, Strongest | Changing priority changes only which eligible enemy it selects; it remains one-target damage. |
| Block Lobber / `TOWER_BLOCK_LOBBER` | First | First, Last, Closest, Strongest | Mode selects the primary eligible target; splash membership and impact rules remain the attack policy in [[Tower Defense Attack Effects and Status Rules]]. |
| Bubble Blower / `TOWER_BUBBLE_BLOWER` | First | First, Last, Closest, Strongest | Target priority never implies a slow has applied; only the server slow state controls that result. |
| Toy Train / `TOWER_TOY_TRAIN` | Not applicable | No enemy-target selector | Train is a support aura with no direct damage; show affected eligible towers/aura instead of an enemy mode control. |

The choices and First defaults are proposed, not target-owner decisions. A later test may narrow a tower's list if a mode adds confusing or unhelpful behavior. Don't show a fake target mode for the Train.

## Server selection and deterministic tie rules

First filter the server's registered enemy candidates to those that are alive, not leaked, on an eligible lane/type, within the tower's actual server range, and otherwise attackable under the current attack policy. Use the server's registered aim point and route data. A client preview, visual marker, collision-query ordering, or client-reported target never grants damage.

| Mode | Primary ordering | Tie break proposal |
|---|---|---|
| First | Greatest cumulative route progress toward the goal | Lowest stable `EnemyId` |
| Last | Least cumulative route progress from the start | Lowest stable `EnemyId` |
| Closest | Lowest squared distance from the tower's server target origin to the enemy aim point | Greater route progress, then lowest stable `EnemyId` |
| Strongest | Greatest current server health, not maximum health | Greater route progress, then lowest stable `EnemyId` |

These comparisons use authoritative values from [[Toy Room TD Fixed-Lane Enemy Movement]] and [[Tower Target Acquisition Cadence and Spatial Query Budgets]]. Stable IDs and explicit ties prevent incidental registry order, model hierarchy, or spatial-query return order from changing the result. Calculate all supported modes from the same eligible set and current state.

## Mode-change request and timing

Proposed owner policy: only the player recorded as tower owner may change its mode; teammates can inspect it. Confirm or replace that rule for cooperative rounds in [[Roblox Target Decision Register Template]]. Allow changes during build intermission or an active wave, reject after the round ends, and apply a valid change on the next target acquisition. Do not reset an attack deadline or retarget a projectile already committed under the existing projectile policy.

The client can send `TowerInstanceId`, `RequestId`, `RequestedMode`, and the `ExpectedStateRevision` it last read. It cannot send an enemy ID, route progress, health, position, damage, range, aura, or successful result. The server validates payload type/length, mode is in the attacking tower's allow-list, tower exists, player has permission, round phase permits changes, and revision is current. Rate-limit rapid mode cycling. Roblox recommends server validation of all client-provided values and permissions; `RemoteEvent` supports non-yielding one-way requests/results. [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Remote events](https://create.roblox.com/docs/scripting/events/remote)

Reply with request ID, authoritative mode, outcome/reason, and state revision. The selected panel updates only after acceptance and reconciles to the latest revision after delayed or reordered updates. Do not treat local button activation as a successful mode change. Roblox's `GuiObject.SelectionGained` and `GuiService.SelectedObject` describe local gamepad focus; that focus state is not the server mode. [RemoteEvent](https://create.roblox.com/docs/reference/engine/classes/RemoteEvent) · [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService)

## Selected-tower UI and input proposal

- Show the selected tower's name and stable identity first. For attacking towers, show a labeled `Target: First` control with the four choices, current selection, pending state, and a short rejection reason. For exact proposed field/list/grid sizes and each state, see [[Toy Room TD Targeting Mode Selector Visual Recipe]]. For Toy Train, show `Support aura` and the affected-tower list instead.
- Mouse/keyboard opens a compact select menu. Touch opens a large tap-friendly menu in the selected panel. Gamepad can focus the mode field, open the options, move through four labeled choices, confirm or cancel, then return focus to the field.
- Keep mode selection separate from the upgrade action. Moving focus or opening a menu changes no gameplay state. Pressing a mode option sends a request; only the server response changes the accepted label.
- For the locally selected tower only, an optional thin line/outline can point to the current server-selected enemy. Compare exact [[Toy Room TD Selected Target Indicator Visual Recipes]] using Highlight, Beam, or BillboardGui. Hide it on deselection, stale target, invalid target, or when it would obscure the lane. Use text/shape as well as color. The indicator is presentation, not an attack or targeting input.
- Reuse the safe-area and focus behavior in [[Toy Room TD HUD and Tower Panel Layout]] and semantic action guidance in [[Target Input Mapping for FPS TD and Collection UI]]. The Input Action System can map semantic actions across hardware, while GuiObject selection events remain local UI signals. [Roblox input](https://create.roblox.com/docs/input) · [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject)

## Planned checks

Use the planned `TD-TMODE` cases in [[Toy Room TD Test Matrix]] and follow [[Workflow - Configure and Verify Toy Room TD Target Modes]]. All defaults, controls, result payloads, query work, and graphics remain untested. The open questions include the cooperative owner policy, whether each tower should expose all four modes, no-target attack-deadline behavior, and how to represent a changing current target without clutter.

**Back:** [[Genres Index]]
