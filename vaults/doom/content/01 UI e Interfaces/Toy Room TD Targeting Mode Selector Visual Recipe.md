---
tags: [roblox, tower-defense, toy-room, ui, targeting, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Toy Room TD Targeting Mode Selector Visual Recipe

This note gives the proposed attacking-tower mode selector in [[Toy Room TD Targeting Mode and Priority Contract]] a specific visual and input treatment. It preserves every target-mode, default, permission, and timing choice as a proposal. The Toy Train is support-only and does not get an enemy-target selector.

## Selector and option-list recipe

Place a labeled `TARGET PRIORITY` field in the selected-tower inspector, below the tower identity and above the upgrade footer. The field is 48 px high with a cream `#FFF4D8` face, 8 px corner, 2 px cocoa `#563B2C` outline, 8 px horizontal inset, 16 px value text, and a 20 px dropdown chevron. Keep the accepted value as `First`, `Last`, `Closest`, or `Strongest`, paired with a small distinct glyph; do not shorten the word to an icon.

On open, compare these two candidate option layouts:

| Option | Proposed dimensions | Tradeoff |
|---|---|---|
| Four-row list | 240 px wide; 4 rows × 48 px; 8 px outer padding; 8 px row gap; 208 × 48 px option buttons | Easier to scan full labels and navigate linearly; uses about 224 px of vertical panel space. |
| Two-by-two grid | 2 columns × 2 rows; each option 104 × 48 px; 8 px gaps; 224 px total width | Saves vertical space; labels can wrap or feel cramped on narrow/localized layouts. |

Use separate `GuiButton` instances for options and one shared list/grid layout rather than manually positioning each choice. Give each choice a text label and a simple icon cue (forward arrow, backward arrow, crosshair, and bold health bar are candidates). The glyphs are visual aids, not definitions: keep the full mode name visible. `GuiButton.Activated` supports the shared activation path; layout and proportions are proposed values. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

## State visuals

| State | Proposed treatment | Meaning boundary |
|---|---|---|
| Accepted current mode | Lemon `#F2C94C` 3 px inner marker and a check icon; keep the full word and fixed row geometry. | Shows latest server-accepted mode. |
| Controller/keyboard focus | Independent cream `#FFF4D8` 3 px outer ring with 2 px cocoa offset; focus does not change the selected/accepted mode. | Local navigation focus only. |
| Pending change | Keep the prior accepted option checked; add a 20×20 px sky `#4EAFC6` spinner/chip beside the requested option and show `CHANGING…` in a 14 px status line. Ignore repeat activation for that request. | Request is pending; no mode change has been accepted. |
| Accepted change | Move the check to the returned accepted value only after the newer `StateRevision` arrives. Briefly show a static `UPDATED` label; no checkmark animation is required. | Server response/state is authoritative. |
| Rejected change | Leave the previous accepted value checked; show a tomato `#EE665E` outline around the field for one stable state and display a short server-provided reason beneath it. | Rejection does not change target priority. |
| No eligible target | Keep the accepted mode visible and add `NO TARGET IN RANGE` as a separate 14 px status row only when the current server snapshot reports it. | Mode selection and current target availability are separate facts. |
| Unsupported option | Do not render a choice missing from the current tower allow-list; keep the accepted mode labeled until the authoritative options refresh. | Client-created options cannot expand server support. |

Keep row dimensions, value position, and focus behavior stable across states. Color always pairs with text, border, check, or status label. Roblox accessibility guidance recommends state cues beyond color and readable text; verify contrast against the toy-room panel. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility) · [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject)

## Input and server boundary

- Mouse or keyboard: activate the labeled field to open; choose a labeled option; Escape/back closes without a request.
- Touch: use the full 48 px field and 48 px rows; place the menu within the selected panel and keep its close/cancel route visible.
- Gamepad: move from the selected tower's prior action to the field, open the menu, move among the available choices, confirm, or cancel; after close, return focus to the field. `GuiObject` selection and `GuiService.SelectedObject` remain focus cues, not accepted game state. [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService)

Send only the selected tower identity, request ID, requested mode, and expected state revision as allowed by the current contract. Validate the result against the tower's server allow-list. A request may show pending presentation immediately, but it must not move the accepted check or current-target indicator until the accepted response is current. Ignore responses for a removed tower, old round, older request, or stale revision. The server-validation and ownership/phase rules remain in [[Toy Room TD Targeting Mode and Priority Contract]]; this visual recipe does not select them. [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary)

Toy Train state is different: show the support/aura label and its affected-tower list from [[Toy Room TD Toy Train Aura Membership and Feedback]]. Do not reuse the attack-priority field or show an empty enemy-mode menu.

## Responsive and review options

On a 280–400 px inspector, the 240 px four-row menu fits inside most of the proposed side panel; clamp to the panel width minus 16 px if necessary. On portrait layouts, compare the same list as a popover inside the bottom sheet against a full-width 2×2 grid; the list preserves long labels, while the grid takes less vertical space. On text scaling, allow row height to grow rather than reducing the label size. Roblox's adaptive guidance calls for responsive layout and input-aware prompts; these target values remain untested. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

1. Capture all supported values in accepted, focused, pending, rejected, no-target, and unsupported states. **Done when:** accepted mode, requested mode, focus, and target availability can be named independently without color alone.
2. Navigate with mouse/keyboard, touch, and controller in landscape and portrait. **Done when:** every enabled option is reachable, cancel preserves the accepted value, and focus returns to the field.
3. Deliver a stale rejection after a newer accepted change, then remove the tower while another response is pending. **Done when:** the field never rolls back, applies an old mode, or remains attached to a removed instance.
4. Compare four-row and two-by-two layouts with long translated strings and large preferred text. **Done when:** full mode names remain visible, touch targets remain reachable, and the route is not obscured by an oversized panel.

These are planned UI/device checks, not completed tests. Use `TD-TMODE-05`, `TD-TMODE-07` through `TD-TMODE-09` in [[Toy Room TD Test Matrix]] and [[Workflow - Configure and Verify Toy Room TD Target Modes]].

**Back:** [[UI Index]]
