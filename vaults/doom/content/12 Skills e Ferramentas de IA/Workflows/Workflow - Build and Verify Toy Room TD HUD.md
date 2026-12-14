---
tags: [roblox, workflow, ui, tower-defense, toy-room]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/reference/engine/classes/UIListLayout
  - https://create.roblox.com/docs/reference/engine/classes/UIGridLayout
  - https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint
  - https://create.roblox.com/docs/reference/engine/classes/UIAspectRatioConstraint
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/production/localization
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Workflow - Build and Verify Toy Room TD HUD

## Goal

Build the Toy Room TD wave HUD, tower catalog, selection/upgrade panel, and result state with server-owned values and responsive mouse, touch, and gamepad navigation. This future Studio workflow has not been run.

## Tools

- Versioned Toy Room TD target, playmat camera, and server placement/wave contracts
- Roblox Studio, Controller Emulator or connected gamepad, touch and viewport profiles
- [[Toy Room TD HUD and Tower Panel Layout]], [[Toy Room Tower Defense Target]], and [[Toy Room TD Asset Cutlist]]
- [[UI Component Kit]], [[HUD Layout Recipes]], and [[Gamepad and Console UI Navigation]]
- [[Toy Room TD Test Matrix]], [[Workflow - Implement and Verify the Toy Room TD Camera]], and [[Workflow - Self-Check a Roblox Build]]

## Steps

1. Confirm board dimensions, required HUD fields, supported orientations, tower actions, wave-state contract, and owner decisions.
   - **Done when:** each label/control has a data source, state owner, action, and explicit unresolved decision before layout work begins.
2. Create the ScreenGui and safe-area root using a deliberate ScreenInsets value; separate playfield overlays, status strip, card tray, inspector, and result layer.
   - **Done when:** interactive controls sit inside the measured safe area and the board camera/GUI insets use the same viewport assumptions.
3. Bind wave, timer, objective health, currency, availability, and result labels to server-replicated state; add pending/error presentation for actions.
   - **Done when:** a client-only preview or local timer cannot change displayed funds, health, wave completion, reward, or accepted placement.
4. Build the four tower cards with stable tower IDs, distinct icons/silhouettes, cost, availability, selection, pending, and focus states.
   - **Done when:** each card maps to the intended tower catalog entry and no icon/name/cost is baked into or mismatched with another asset.
5. Build the selected-tower inspector with current server level/stats, target mode, next upgrade effect/cost, and close/deselect behavior.
   - **Done when:** the panel follows one stable selected tower ID and refreshes or closes cleanly when that tower changes or leaves the board.
6. Wire placement and upgrade requests to explicit request IDs and server responses; do not change currency or panel values optimistically.
   - **Done when:** accepted, rejected, pending, duplicate, and stale responses produce the documented state once and preserve the true server values.
7. Implement lobby, intermission, active wave, and terminal result compositions; disable controls that are invalid for the current state.
   - **Done when:** wave start/fast-forward and result actions follow the server phase, and a terminal result supersedes temporary wave/reward notices.
8. Add landscape, portrait, narrow-screen, and console-safe layout behavior using scale/constraints/layout objects, preferred text size, and a clear focus route.
   - **Done when:** all required labels/actions fit without obscuring the lane, and focus returns predictably after selection, cancel, rejection, and result dismissal.
9. Run TD-HUD cases for state accuracy, panel layout, touch, mouse, controller, localization, accessibility, and terminal results.
   - **Done when:** each executed row records build/device/orientation/input, expected and actual server/UI state, screenshots, and remaining issue; unrun rows remain planned.
10. Update the target, asset cutlist, input/sound references, indexes, and matrix with measured layout values and decisions.
   - **Done when:** every value is labeled measured or proposed, every HUD state has an authoritative source, and the result remains readable on all named profiles.

## Quality checks

- Server owns wave, health, currency, placement, upgrade, and result values; local selection and preview remain presentation only.
- Each control has a visible selected, disabled, pending, rejected, and gamepad-focus state where applicable.
- No panel covers the complete route, objective, or valid pad on a supported viewport.
- Four tower cards remain identifiable by icon and label, not color alone.
- Localization, preferred text size, safe insets, touch size, and controller focus are captured.
- All numeric proportions are treated as proposals until measured in the target build.

## Pitfalls

- Binding a UI counter to a local timer or preview instead of the authoritative round state.
- Updating currency before an accepted placement or upgrade response.
- Drawing one fixed desktop layout and shrinking all text/controls for a phone.
- Hiding the lane behind the selected-tower panel or result card.
- Losing gamepad focus when a card disappears during a phase change.
- Making win/loss, locked/available, or valid/invalid state depend on color alone.
- Adding a sale/pause/action not present in the approved target.

## Lessons from tests

**Back:** [[Workflow Index]]
