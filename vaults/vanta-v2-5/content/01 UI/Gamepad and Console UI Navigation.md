---
tags: [roblox, ui, gamepad, console, input]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/console-guidelines
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/production/publishing/adaptive-design
---
# Gamepad and Console UI Navigation

Gamepad users move through a focus path instead of pointing at any screen position. Every important action must be reachable with directional input, select, and back. Roblox supplies default directional navigation and a virtual cursor, but custom layouts often need deliberate focus paths. [Console guidelines](https://create.roblox.com/docs/production/publishing/console-guidelines)

## Make focus visible and predictable

- Set `Selectable = true` on interactive buttons, tabs, cards, and toggles. Leave decorative labels and images unselectable.
- Use `GuiObject.SelectionGained` and `SelectionLost` to show focus. A clear 2–3 px outline, scale change, or brighter border works; do not rely on color alone.
- Use `SelectionImageObject` when Roblox's default focus adornment does not fit the style. Keep the custom object large enough to surround the whole control.
- Set `GuiService.SelectedObject` when a screen opens so focus starts on the primary action. Clear or replace it when hiding that screen.
- For non-linear layouts, set `NextSelectionUp`, `NextSelectionDown`, `NextSelectionLeft`, and `NextSelectionRight` explicitly. A missing direction can leave the selector stuck. These properties are not compatible with `ClipsDescendants` on the navigation object. [GuiObject reference](https://create.roblox.com/docs/reference/engine/classes/GuiObject)
- `SelectionOrder` controls the starting order when selecting a group, not directional movement. Do not use it as a substitute for a correct navigation map. [GuiService reference](https://create.roblox.com/docs/reference/engine/classes/GuiService)

## Build the screen flow

1. Draw focus as a graph before wiring controls. Each button is a node; each D-pad direction is an edge.
2. Place focus first on a useful action such as Play, Deploy, or the first shop tab.
3. Make tabs move horizontally and their content move vertically. Define where the last item goes so focus never disappears at a row edge.
4. Give each modal an obvious close/back action, and return focus to the control that opened it.
5. Put essential actions within a few presses. Split large screens into progressively disclosed pages instead of long controller mazes.
6. Keep vital text and controls inside TV-safe areas. Use relative sizing and positions, then check the layout at low resolutions and at the large display size. [Console guidelines](https://create.roblox.com/docs/production/publishing/console-guidelines)
7. Show input-matched button labels. `UserInputService:GetImageForKeyCode()` can return platform button imagery; `GetStringForKeyCode()` returns a platform-aware label. [Console guidelines](https://create.roblox.com/docs/production/publishing/console-guidelines)

## Verify

Test every screen with a real gamepad or Studio gamepad emulation. Check all four directions, select, back, scrolling, disabled items, modal open/close, and returning focus. Also test mouse/touch and confirm prompts change when preferred input changes. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

For a repeatable pass, use [[Workflow - Verify Gamepad UI Navigation]]. See also [[UI Foundations and Responsive Layout]], [[UI Component Kit]], and [[Menu, Lobby, Loadout, and Deploy Screens]].

**Back:** [[UI Index]]
