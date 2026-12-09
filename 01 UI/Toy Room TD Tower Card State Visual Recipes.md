---
tags: [roblox, tower-defense, toy-room, ui, cards, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/TextLabel
  - https://create.roblox.com/docs/reference/engine/enums/Font
  - https://create.roblox.com/docs/reference/engine/classes/UserInputService
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Toy Room TD Tower Card State Visual Recipes

This note adds a state-by-state visual recipe for the four-card catalog in [[Toy Room TD HUD and Tower Panel Layout]]. It preserves the existing layout/palette proposals and does not select tower prices, unlock conditions, upgrade policy, or placement rules. Each card has one stable `TowerId`; visuals follow the latest server catalog and currency snapshot, while the server accepts or rejects a request.

## Shared card face

Start from the existing icon and card dimensions in [[Toy Room TD HUD and Tower Panel Layout]]: use a square 56–72 px desktop icon well, or the closest responsive size that still preserves a clear silhouette on phone. Keep the icon area, two-line tower name, cost footer, and action position fixed across states. The shared values below are proposed:

| Part | Proposed treatment |
|---|---|
| Card face | `#FFF4D8`, 8 px `UICorner`, 2 px `UIStroke` in cocoa `#563B2C` |
| Inner icon well | `#FFE7B3`, 6 px radius, 1 px inset `#8A6547` outline; keep the tower image on its own transparent layer |
| Name | `Enum.Font.GothamMedium`, 14 px, cocoa `#563B2C`, left aligned, `TextWrapped = true`, `TextScaled = false` |
| Cost footer | Fixed 28 px high; 16 px coin icon at left, cost as 14 px text, 8 px horizontal inset; never move the amount when card state changes |
| Card spacing | 8 px gap and 8 px internal padding; keep the 4 cards inside the safe region and use the target HUD's landscape/portrait tray rules |

These use API properties documented by UIStroke, GuiObject, and the adaptive-design guidelines. Roblox does not prescribe these colors or pixel values; verify preferred text sizing and contrast in Studio before treating them as final. [UIStroke](https://create.roblox.com/docs/reference/engine/classes/UIStroke) · [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

## Visual states

Use one base card plus state overlays. Selection and keyboard/gamepad focus are independent and may appear together.

| State | Proposed visual | Text / symbol | Data boundary |
|---|---|---|---|
| Available and affordable | Base face unchanged; 2 px cocoa border | Normal price footer; optional `BUILD` only in the tray's shared action prompt | Affordability uses the newest available currency snapshot; server still checks funds |
| Selected for placement | 3 px lemon `#F2C94C` inner outline; small 18 px check badge at top-right; selected plate rises 2 px | `SELECTED` in 12 px semibold, plus the stable cost footer | Local catalog selection only; does not imply a placed tower or accepted request |
| Focused, not selected | Separate 3 px cream `#FFF4D8` focus ring placed 3 px outside the card; 2 px offset cocoa backing behind the ring | Show the current-input action prompt beside the tray, not over the tower silhouette | `GuiObject.Selectable`/focus signals are navigation state, not server success |
| Selected and focused | Keep the 3 px lemon selected outline; add the cream outer focus ring and offset backing | Keep both a check/`SELECTED` cue and the current-input prompt | Selection remains apparent after focus moves away |
| Not enough currency | Preserve full-color icon and fixed price location; add a 2 px tomato `#EE665E` stripe on the footer only | Replace action text with `NEED N MORE`; show coin glyph and deficit derived from the latest known balance | A stale balance is provisional; never let a card-local calculation grant placement |
| Locked by a requirement | Keep face readable at full opacity; use a small 18 px lock badge and a bordered requirement row | `LOCKED` plus the actual server-supplied requirement text; no invented hint | Unlock status and any required value come from the target catalog/authoritative state |
| Request pending | Add a 22 px sky `#4EAFC6` status chip at top-right; do not pulse or shimmer | `PLACING…` or `UPGRADING…`; keep cost visible but disable duplicate submission for the matching request | Tie pending to the local `RequestId`; do not debit or animate an accepted result yet |
| Rejected | Restore the accepted card face, price, and selection; add a 2 px tomato outline for one stable state | Show a short server reason beside the selected panel (for example `PAD OCCUPIED` or `NOT ENOUGH COINS`); provide a retry/cancel path | Rejection preserves canonical currency/level/occupancy and must not look like success |
| Max level / no next action | Keep the card/inspector readable; replace the upgrade action region with a flat cream footer | `MAX LEVEL` with a small star or stop mark; do not show a zero-price button | Render only from the accepted tower-level snapshot |

The colors are secondary cues. Use icon, word, border shape, and stable price position so grayscale, color-vision settings, and focus movement do not erase the state. The accessibility guide explicitly recommends symbols alongside colors and readable contrast. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Input and state update pattern

- Make the full card a `TextButton` or `ImageButton` with `AutoButtonColor = false` so the custom state visuals stay consistent. Use `Activated` for mouse, touch, and gamepad activation. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton)
- Set catalog cards `Selectable = true`; wire `NextSelectionLeft/Right` in card order and keep the path to the selected panel's close/cancel action. Use focus gained/lost only to update the focus ring. Roblox documents `GuiObject.Selectable`, selection links, and selection events. [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject)
- Update control prompts from `UserInputService.PreferredInput`; keep prompt labels beside the tray or action, not inside the tiny icon well. Adaptive-design guidance recommends prompts that reflect the active input type. [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)
- On request, show the pending chip against the matching `TowerId` and `RequestId`. On accepted response, apply accepted server state; on rejection, restore the prior accepted cost/level and show its reason. Ignore a response for an obsolete request or stale state revision. Use [[Toy Room TD Tower Upgrade Progression and Data Contract]] for upgrade fields and [[Tower Defense Placement and Targeting]] for placement authority.
- Keep disabled/locked cards non-activating while preserving legibility. Do not use a hidden hover-only explanation for touch, or opacity alone to explain why a tower is unavailable.

## Review checklist

1. Capture each of the four tower cards in available, selected, focused, selected-plus-focused, unaffordable, locked, pending, rejected, and max-level states. **Done when:** price and name remain fixed and each state can be named without looking at color alone.
2. Use mouse, touch, and controller; switch `PreferredInput` while a card has focus. **Done when:** the prompt updates, focus ring differs from placement selection, and the path to close/cancel remains reachable.
3. Change currency and tower state rapidly while requests are pending; send a stale response after a newer revision. **Done when:** only the matching current server response updates cost, level, and accepted appearance.
4. Compare landscape and portrait layouts at large preferred text size. **Done when:** names, costs, lock reasons, and actions remain legible without shrinking the critical 14 px text proposal.

These are future visual and client/server checks, not executed tests. Use [[Toy Room TD Asset Cutlist]] to record the card capture and the catalog-data revision in the later target build.

**Back:** [[UI Index]]
