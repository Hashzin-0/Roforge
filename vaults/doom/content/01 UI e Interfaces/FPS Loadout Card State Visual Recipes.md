---
tags: [roblox, fps, ui, loadout, cards, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/ImageLabel
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# FPS Loadout Card State Visual Recipes

This note gives the loadout card states in [[Dark Minimal FPS UI Style Recipe]] a repeatable treatment for weapon and operator catalogs. It follows the stable ID, catalog-version, ownership, and accepted-selection rules in [[FPS Operator Selection and Identity Contract]]. It does not choose the weapon list, operator count, unlock policy, or cosmetic-only versus ability-bearing roles.

## Shared card face

Start with the existing proposed 160×104 px card, 8 px internal padding, 16:10 weapon-art well or square operator portrait, one-line item name, and fixed lower status row. Use `#151B22` face, `#202832` image well, 1 px `#35414D` border, and 4 px corner. Keep the full item name/availability in text separate from the image. The responsive grid remains two columns on a narrow window and four on a wide desktop; use a scrollable catalog or single-column phone layout when names and actions otherwise clip.

| Card layer | Proposed treatment |
|---|---|
| Artwork | 112×64 px weapon well for 16:10 art, or 72×72 px portrait in the left column. Preserve the item silhouette and use a neutral fallback with the same dimensions if `ImageLabel.IsLoaded` is false. |
| Item name | 16 px `#F0F3F5`, one line at the base size; permit height growth/wrap for large preferred text settings and longer locales. |
| State line | 14 px, minimum 20 px high; reserve a fixed row so changing `AVAILABLE`, `LOCKED`, `SELECTED`, or `PENDING` does not move other card content. |
| Card spacing | 8 px grid gap, 8 px padding, 8 px between name/art/status. Keep one stable internal `ItemId` per card, independent of displayed name or grid order. |

The official `ImageLabel` API exposes image/load state and `UIStroke` exposes color/thickness; dimensions, palette, and stroke values are authoring proposals. [ImageLabel](https://create.roblox.com/docs/reference/engine/classes/ImageLabel) · [UIStroke](https://create.roblox.com/docs/reference/engine/classes/UIStroke)

## Composable selection states

| State | Proposed visual | Data boundary |
|---|---|---|
| Loading catalog/profile | Keep grid geometry; show a 112×64 px neutral skeleton and `LOADING` status. Disable Confirm until the server-resolved catalog and saved selection are ready. | Never infer a default while profile/catalog state is pending. |
| Available | Base card with readable art/name and `AVAILABLE` status; focus/open may preview locally if the mode allows preview. | Availability/ownership comes from the presentation-safe server catalog. |
| Local preview | 2 px amber `#E2B84A` inner outline and `PREVIEW` label; keep accepted selection marked separately. | Does not equip, grant ownership, or change profile state. |
| Server-accepted selected | 3 px amber outer border plus a 16 px check badge and `SELECTED` label; keep the accepted card fixed when focus moves away. | `EquippedWeaponId`/`EquippedOperatorId` from the latest accepted profile/catalog result. |
| Focused, not selected | 3 px `#F0F3F5` focus ring with a 2 px dark offset. Do not replace the amber selected border if both states apply. | `GuiObject` focus is navigation state, not a profile write. |
| Selected and focused | Keep the 3 px amber selected border and add the 3 px white outer focus ring/offset. Show both the check and current-input action prompt. | Selection and controller focus are independent states. |
| Locked / unowned | Keep name and art visible; add an 18 px lock glyph and a fixed status row with the actual known requirement. Use 50% image opacity only as a supporting cue. | Do not invent requirements or trust client-owned flags. |
| Unavailable for mode/team | Keep full-opacity art and show `NOT AVAILABLE IN THIS MODE` or the actual shorter catalog reason. Prevent confirm if no preview is allowed. | Eligibility comes from current server mode/team state. |
| Request pending | Preserve the last accepted selection; put a 20×20 px friendly `#62C5D8` spinner beside the requested item and add `APPLYING…`. Disable duplicate submission for the matching request. | Local request only; do not mark it selected before acceptance. |
| Rejected | Return to the prior accepted border/check; add a stable 1 px danger outline and one-line server reason. Keep local preview separate or clear it after rejection according to the screen's stated cancel behavior. | Server's bounded rejection reason and current catalog/profile revision. |
| Saved ID missing or retired | Show a top-of-grid 36 px danger/cocoa message, `SAVED CHOICE UNAVAILABLE`; keep valid choices visible but do not silently mark a locked card selected. | Follow the explicit migration/default/error rule from the operator/profile contract. |

The same card may combine `selected + focused`, but `pending`, `rejected`, and `unavailable` must never look like accepted selection. Use words, check/lock icons, and border shape together; do not rely on color or reduced art opacity alone. Accessibility guidance recommends readable text, contrast, and non-color cues. [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Selected preview and confirm flow

The preview panel shows catalog-backed name, allowed description, art/model preview, and only defined weapon or role fields. If the approved operator policy is cosmetic-only, omit ability UI. If ability-bearing roles are selected, display only the catalog's ability ID/description and the final server-accepted role effects; the local card preview is not an equip. Keep weapon card selection and operator card selection as separate stable IDs.

Use a 48 px high primary Confirm/Deploy button in the fixed footer. Enable it only when the server says the current selected weapon/operator combination and match phase are deploy-eligible. On selection request, show `APPLYING…`; on accepted response, update the card/check and preview from the returned IDs/catalog version; on rejection, preserve the prior accepted card and show the reason. The deploy action itself follows the state rules in [[FPS Port Deploy Action Visual States]]. `GuiButton.Activated` supports mouse, touch, and gamepad; use explicit selection links and return focus to the originating card after the preview closes. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

## Review checklist

1. Capture available, preview, selected, focus, selected+focus, locked, unavailable, pending, rejected, and invalid-saved-ID states. **Done when:** selected identity, focus, eligibility, and request result can be named separately.
2. Navigate weapon/operator catalogs with mouse, touch, and controller at wide, narrow, and phone layouts. **Done when:** every valid card and the fixed Confirm/Back actions are reachable with visible focus and no clipped reason.
3. Submit an unknown, unowned, stale-catalog, phase-locked, and duplicate choice request. **Done when:** the accepted choice stays selected until the server response and invalid requests do not equip/grant an item.
4. Compare the cosmetic-only and ability-bearing card/preview fields only after the target policy is selected. **Done when:** no unapproved role effect appears and each shown ability field maps to the server catalog.

These are planned UI/device/client-server checks, not completed tests. Use `FPS-UI-01` through `FPS-UI-04` and `FPS-OP-01` through `FPS-OP-09` in [[FPS Port Test Matrix]], plus [[Workflow - Verify Gamepad UI Navigation]].

**Back:** [[UI Index]]
