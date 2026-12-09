---
tags: [roblox, ui, shop, pets, settings, test-matrix]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/production/localization
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/ui/labels
  - https://create.roblox.com/docs/reference/engine/classes/ImageLabel
  - https://create.roblox.com/docs/reference/engine/classes/ImageButton
  - https://create.roblox.com/docs/reference/engine/enums/ScaleType
---
# Shop, Pet Index, and Settings Test Matrix

This is a **planned** regression matrix for the reference-guided shop, pet index, and settings target. Every row is **Not run**. It defines functional and quality checks without guessing the unseen video's screen count, labels, art, prices, or navigation. After the clip arrives, add source-specific states to [[Roblox UI Reference Capture Sheet Template]] and expand this matrix to cover each observed control.

## Run record

| Build revision | Test mode / client count | Device and input | Locale | Reference sheet revision | Tester | Date | Evidence folder |
|---|---|---|---|---|---|---|---|
| Not run |  |  |  |  |  |  |  |

## Functional and server-authority cases

| ID | Setup and action | Expected result | Evidence to record | Status |
|---|---|---|---|---|
| UI-SHOP-01 | Open the shop with catalog entries available. | The server-backed catalog view shows the correct stable item identity, price source, and ownership state; the client cannot change a price or grant. | Client capture; server result; catalog ID and revision. | Not run |
| UI-SHOP-02 | Request a soft-currency purchase with enough funds. | The server validates item ID and price, deducts and grants once, then sends the accepted state to the UI. | Before/after profile and currency; accepted request ID; screenshot. | Not run |
| UI-SHOP-03 | Request a purchase with insufficient funds or a locked item. | No currency or ownership changes; the UI explains the rejected action without showing success. | Server rejection; unchanged profile; error-state capture. | Not run |
| UI-SHOP-04 | Send an unknown item ID, altered price, duplicate request, and out-of-order response. | The server ignores client-provided prices, rejects invalid IDs, deduplicates repeated actions, and the UI reconciles to the latest accepted state. | Request/response ordering; server log; currency/ownership before and after. | Not run |
| UI-SHOP-05 | If the catalog uses a Robux developer product, complete, cancel, and interrupt the purchase flow; then exercise receipt redelivery. | Only the server's receipt handler grants. Prompt-finished UI events alone never prove purchase. A repeat receipt does not grant twice; unresolved processing remains retryable under the selected handler contract. [Developer products](https://create.roblox.com/docs/production/monetization/developer-products) · [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) | Receipt `PurchaseId`, handler result, durable grant record, prompt UI state. | Not run |
| UI-SHOP-06 | If the catalog includes a pass, buy or cancel, then rejoin and refresh ownership. | The server-confirmed pass ownership controls the durable privilege; a client prompt event alone does not grant it. [Passes](https://create.roblox.com/docs/production/monetization/passes) | Ownership query result; rejoin state; UI state. | Not run |
| UI-SHOP-07 | Make the catalog request fail or return no entries. | Loading ends in a recoverable error or clearly labeled empty state; retry does not duplicate purchases or preserve stale success. | Network/backend result; empty/error capture; retry outcome. | Not run |
| UI-INDEX-01 | Open the index with owned, discovered, and undiscovered entries. | Each entry shows the correct collection state and stable item identity; undiscovered entries do not leak hidden inventory details. | Server inventory view; each visible state screenshot. | Not run |
| UI-INDEX-02 | Filter or sort the collection, including a filter with no matching entries. | Results match the selected filter; an empty result is distinct from loading or failure; clearing the filter restores the expected entries. | Input/focus path; displayed stable IDs; empty-state capture. | Not run |
| UI-INDEX-03 | Equip and unequip a valid owned item. | The server accepts only a player-owned usable ID; replicated equipped state and UI agree after the response. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) | Request, server decision, inventory/equipped state, UI capture. | Not run |
| UI-INDEX-04 | Equip an unknown, stale, unowned, unusable, or wrong-slot item ID; rapidly repeat the request. | Invalid requests are rejected and deduplicated; no other player's item or unauthorized state is exposed; focus and selection remain usable. | Rejection result; unchanged inventory; client/server Output. | Not run |
| UI-INDEX-05 | Remove an item from the catalog or change its display metadata while an old index view is open. | The server resolves stable IDs using the current catalog rules; the client refreshes or explains a stale item without equipping an invalid instance. | Catalog revision; request result; stale-view capture. | Not run |
| UI-SET-01 | Load a first-time profile with settings missing. | Documented defaults appear without overwriting unrelated profile data; every setting is within its defined range. | Loaded profile version; default values; UI capture. | Not run |
| UI-SET-02 | Change each observed toggle/slider using its specified immediate or Apply path, then reopen the panel. | The displayed value and active effect agree; Cancel/Reset behavior matches the reference or is explicitly labeled as a project decision. | Input, resulting setting value, before/after screen. | Not run |
| UI-SET-03 | Submit an out-of-range, wrong-type, unknown, or obsolete setting key. | Server validation rejects or safely normalizes it according to the contract; unrelated settings remain unchanged. | Submitted value; validation result; profile diff. | Not run |
| UI-SET-04 | Save a preference, leave, rejoin, and load it under the same profile version. | Only intended persistent fields survive; runtime-only state is not saved; the new session displays the saved setting. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) | Profile before/after; rejoin capture; schema version. | Not run |
| UI-SET-05 | Simulate load failure, save failure, and an older schema requiring migration. | The UI reports a safe recoverable state; failed loads do not silently replace saved progress with defaults; migration is ordered and unrelated fields remain intact. | Failure code; migration plan/version; profile snapshots; UI recovery. | Not run |

## Navigation, device, and accessibility cases

| ID | Setup and action | Expected result | Evidence to record | Status |
|---|---|---|---|---|
| UI-NAV-01 | Open each screen with keyboard/mouse, touch, and gamepad. | Core controls are visible and usable for the active input mode; gamepad focus starts on a useful control and is clearly visible. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [Gamepad input](https://create.roblox.com/docs/input/gamepad) | Device/viewport, input mode, initial focus, capture. | Not run |
| UI-NAV-02 | Traverse every tab, card, toggle, slider, modal, and back/close path with a gamepad. | No direction traps or unreachable controls; closing a modal restores focus to its opener or a documented fallback. | Focus graph and navigation recording; fail case if focus is lost. | Not run |
| UI-NAV-03 | Switch tabs while scrolled, focused on a card, loading, or showing a modal; repeat inputs rapidly. | Hidden controls lose focus; list/selection behavior is deterministic; stale requests cannot update the wrong tab; modal state is cleaned up. | State before/after; focus target; request IDs; client Output. | Not run |
| UI-LAYOUT-01 | Check the reference viewport plus phone, tablet, desktop, and safe-area conditions; include the narrowest supported layout. | Important controls remain visible and tappable; cards and icons retain intended proportions; text does not overlap or clip. [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets) | Viewport size, inset mode, screenshots, failed bounds. | Not run |
| UI-ACCESS-01 | Enable reduced motion and preferred transparency/text settings where available. | Motion reduces without hiding state changes; text remains readable; state is not communicated by color alone. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility) | Preference state; before/after captures; affected controls. | Not run |
| UI-ACCESS-02 | Mute UI audio and inspect low-contrast, focus, selected, owned, disabled, success, and error states. | All critical information still has a clear visual/text signal; disabled controls explain why when actionable. | Muted-audio capture; contrast/readability notes. | Not run |
| UI-LOC-01 | Run supported locales and pseudolocalized/elongated text on the shop, index, settings, errors, and modal states. | Full messages and dynamic values remain understandable; text expansion does not hide prices, controls, item identity, or gamepad focus. [Localization](https://create.roblox.com/docs/production/localization) | Locale, viewport/input mode, screenshots, clipped-string list. | Not run |
| UI-REF-01 | After the user clip is available, compare every observed state at its known viewport and trace each asset to the capture sheet. | Each visual claim maps to a timestamp/frame; unknowns stay labeled; no unseen state is reported as matched. | Capture-sheet row/frame IDs; build revision; side-by-side screenshots. | Not run |

## Image asset identity and loading

These cases are planned and unrun. Use [[Roblox UI Icon Production from Blender Renders]] and [[Workflow - Produce and Verify a Roblox UI Icon from Blender]].

| ID | Setup and action | Expected result | Evidence to record | Status |
|---|---|---|---|---|
| UI-ICON-01 | Open shop/index entries whose catalog IDs map to rendered image assets | Each entry shows the correct source icon for the stable item ID; labels/prices/rarity remain separate text and UI state | Catalog ID, source PNG, image asset ID, card capture. | Not run |
| UI-ICON-02 | Scale square transparent PNGs to the smallest phone card over light/dark backgrounds | Proportions are preserved with intended `ScaleType`; silhouette remains readable with no visible black halo or crop | Viewport, rendered pixel size, backgrounds, alpha-edge screenshots. | Not run |
| UI-ICON-03 | Delay or fail an image load, including a declined/unavailable asset | The card keeps its layout and shows a deliberate fallback without showing the wrong item's icon or implying ownership | `IsLoaded`, catalog ID, fallback state, request/asset result. | Not run |

## Use and limits

- All rows are planned and unrun. A future result must include Studio test mode, build revision, client/server context, and evidence, using [[Workflow - Self-Check a Roblox Build]]. Roblox supports separate Studio testing modes; the chosen mode must be recorded. [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes)
- Rows marked “if” apply only if that purchase type appears in the eventual catalog. The missing reference video prevents screen-specific assertions about category names, order, layout, prompts, copy, and transitions.
- Add one test row per control/state discovered in the user video. Do not treat this generic matrix as proof of an exact visual match.
- Use [[Workflow - Build the Reference-Guided Shop Pet Index and Settings UI]] and [[Workflow - Reconstruct UI from a Reference Video]] to prepare and run the pass.

**Back:** [[UI Index]]
