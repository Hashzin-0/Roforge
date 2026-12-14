---
tags: [workflow, roblox, ui, gamepad, console]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/console-guidelines
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/production/publishing/adaptive-design
---
# Workflow - Verify Gamepad UI Navigation

## Goal

Make every important menu action reachable, understandable, and reversible with a controller.

## Tools

- Roblox Studio UI editor and playtest
- Gamepad or Studio gamepad input emulation
- Screen-flow diagram or checklist

## Steps

1. List every screen, modal, interactive object, and primary action. **Done when:** no clickable control is missing from the list.
2. Draw the expected focus start and the up/down/left/right destinations for each control. Mark modal entry and return paths. **Done when:** every focus path has an intended end and back destination.
3. Set `Selectable` only for actionable controls. Use `NextSelection...` links where automatic navigation does not match the layout. **Done when:** decorative objects cannot steal focus and intentional paths are wired.
4. On screen open, set the `GuiService.SelectedObject` to a visible primary action. On close, restore focus to the opener or a sensible parent action. **Done when:** focus is visible after every screen transition.
5. Play through each screen with a gamepad. Check directional navigation, select, back, disabled controls, scrolling, tab changes, and modal closure. **Done when:** all controls can be reached and no path strands the selector.
6. Repeat on small and large display layouts, then switch to mouse/touch. **Done when:** text remains readable, controls stay within safe areas, and input hints match the active device.

## Quality checks

- Focus has a high-contrast visible treatment and does not depend on color alone.
- Main actions take only a few directional moves.
- Modal close returns focus to its opener.
- No invisible, off-screen, disabled, or decorative object traps selection.
- Back behavior is consistent across screens.

## Pitfalls

- `Selectable = false` does not clear an object that is already selected; explicitly change `GuiService.SelectedObject`.
- A directional link to a non-selectable object can make focus appear stuck.
- `SelectionOrder` affects initial selection order, not directional movement.
- Manual `NextSelection...` routing does not work with `ClipsDescendants` on the navigation object.
- Controller tests in Studio do not replace checks on actual display sizes and device input.

## Lessons from tests


**Back:** [[Workflow Index]]
