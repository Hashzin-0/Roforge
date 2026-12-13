---
tags: [workflow, roblox, shop, purchases, pricing, ui, accessibility, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/reference/engine/enums/InfoType
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Workflow - Build a Personalized Robux Shop Product Card

## Goal

Build an accessible card for a pass or developer product that shows the current local-player price, opens the correct Roblox prompt, and leaves entitlement/grant authority on the server. Use [[Personalized Robux Shop Product Cards]], [[Shops and Purchase Handling]], and [[Robux Shop Price Display Test Matrix]]. This is a design workflow; no purchase or Studio work has been run.

## Tools

- Roblox Studio with client/server test modes and supported device emulation
- MarketplaceService current API reference and Creator Hub Dynamic Price Check tool
- Server-owned offer catalog, client card UI, receipt handler/profile persistence path
- [[UI Foundations and Responsive Layout]], [[Gamepad and Console UI Navigation]]
- [[Roblox Purchase Receipt and Redeem Code Reward Delivery]], [[In-Experience Player Trading Protocol]]
- Separate test experience, disposable profiles, redacted server logs, screenshots, and [[Roblox Playtest and Tuning Run Log Template]]

## Steps

1. **Define the offer contract.** List OfferId, purchase type, ProductId, display name, icon, exact reward, availability, provenance, pass entitlement or developer-product grant path, and any later transfer rule. **Done when:** every card maps to one server-owned definition and makes a precise payer-owned promise.
2. **Fetch the current display price.** On the local client, call GetProductInfoAsync with Enum.InfoType.Product for developer products or Enum.InfoType.GamePass for passes. Use GetDeveloperProductsAsync only when loading a developer-product catalog. Do not use deprecated GetProductInfo or a hard-coded Robux amount. **Done when:** each visible price is from the current local-player response and no response is shared between users.
3. **Validate the price and optional discount.** Require a valid PriceInRobux; read UserBasePriceInRobux and PriceDiscountDetails only when present and correctly typed. Show a Roblox Plus discount detail only when the returned entry explicitly supports it. **Done when:** missing fields never create a fake price or discount.
4. **Implement load, refresh, and failure UI.** Show LoadingPrice, PriceReady, Refreshing, and PriceUnavailable states. Retry errors and missing prices, keep stale values marked and non-purchasable during refresh, and refresh when the shop opens. **Done when:** no shared, stale, or guessed number is presented as current.
5. **Connect player action to the right prompt.** Start the matching pass or developer-product prompt only from the purchase button; prevent duplicate activation and restore focus after closure. **Done when:** prompt close changes only local UI and does not show a grant or receipt-confirmed success.
6. **Bind fulfillment to server authority.** Resolve receipt ProductId through the server catalog, apply the fixed reward and PurchaseId marker through the session-locked serialized profile path, then acknowledge. Verify pass ownership through the separate pass entitlement flow. **Done when:** client-supplied prices, rewards, receipt IDs, and prompt events cannot authorize a grant.
7. **Apply transfer policy to managed-price provenance.** For affected gifts/trades, fetch both users' price levels at join and freshly before transfer; apply the proposed sender-at-least-recipient gift and equal-level symmetric-trade defaults, plus the separate paid-item policy. Fail closed on an unavailable required lookup. **Done when:** no transfer reserves or commits under stale, missing, or failing price-level data.
8. **Build the card for touch, desktop, and console.** Make reward, effective price, action, unavailable state, and optional discount readable; respect safe areas, text growth, and stable focus order. **Done when:** every offer remains operable at the smallest supported viewport and after prompt/error focus restoration.
9. **Add limited observability and checks.** Record coarse server-confirmed lifecycle states, display failures, transfer-policy outcomes, and device-layout issues; do not log raw location or numeric price levels. **Done when:** metrics distinguish impressions, attempts, receipt outcomes, and display/policy failures without treating button clicks as purchases.
10. **Verify the planned matrix safely.** Run applicable rows of [[Robux Shop Price Display Test Matrix]] in an isolated test experience and use Creator Hub's Dynamic Price Check for hard-coded labels. **Done when:** each executed row has build revision, expected/actual result, device mode, and evidence; inaccessible purchase/receipt cases remain explicitly unrun.

## Quality checks

- Product and pass card paths use the correct product type and API enum from the current engine reference.
- The effective display price is per local player and is not hard-coded or accepted as server purchase authority.
- Optional discount fields are not assumed to exist for every product.
- The card names the exact reward and distinguishes durable pass entitlement from repeatable product fulfillment.
- Developer products resolve through PurchaseId-backed durable grants; prompt closure is not proof.
- Managed-price item transfer checks use fresh price levels and do not expose them to players.
- Paid-item policy and Roblox price-level checks remain separate.
- Loading, unavailable, pending, owned, and error states remain readable without color or sound.
- Focus returns to the same card after prompt close, refresh error, or receipt update.

## Pitfalls

- Using deprecated GetProductInfo or trusting a hard-coded price that only looks correct in one region.
- Calling an API with the wrong InfoType or assuming the price dictionary has every optional field.
- Reusing one player's product info or transfer price level for another player.
- Treating prompt-finished or prompt-close as receipt, pass ownership, or durable grant.
- Trusting client price, discount, product reward, recipient, or receipt claim.
- Granting a developer product before PurchaseId and reward are durable together.
- Allowing a paid gift/trade when a required paid-item policy or managed-price level lookup failed.
- Using a generic discount badge that cannot be supported by the current API response.
- Claiming tested prices based only on mocked Studio prompts; use the current Creator Hub dynamic-price check and actual isolated evidence where available.

## Lessons from tests


**Back:** [[Workflow Index]]
