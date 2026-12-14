---
tags: [roblox, game-systems, shops, purchases, pricing, ui, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/production/monetization/roblox-plus
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/reference/engine/enums/InfoType
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
> [!tip] Updated guide: [[Monetization and Economy Guide (2026)]]
# Personalized Robux Shop Product Cards

This is a proposed contract for in-experience cards that show current user-specific Robux prices for passes and developer products. It covers presentation and the handoff to Roblox's purchase prompt. It does not make the displayed client price authoritative, grant products from a prompt event, or cover subscriptions. Price optimization applies to passes and developer products; subscription pricing has a separate contract. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization) · [[Roblox Managed Pricing Price Optimization Playbook]] · [[Shops and Purchase Handling]]

## What the platform returns

- Managed Pricing can vary the item price by a user's economic location. For one pass or developer product, Roblox documents MarketplaceService:GetProductInfoAsync(); for a developer-product catalog, it also documents GetDeveloperProductsAsync(). The current returned runtime price is intended to match the purchase prompt. [Regional pricing](https://create.roblox.com/docs/production/monetization/regional-pricing)
- Use the current MarketplaceService:GetProductInfoAsync method. The class reference marks GetProductInfo as deprecated. Pass Enum.InfoType.GamePass for a pass and Enum.InfoType.Product for a developer product, following the current [InfoType enum](https://create.roblox.com/docs/reference/engine/enums/InfoType). The price-optimization page currently shows the plural GamePasses enum name in its example; treat that as a documentation inconsistency and follow the current API enum. [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization)
- The returned dictionary may include Name, PriceInRobux, UserBasePriceInRobux, and PriceDiscountDetails. The reference warns that fields may not be present or relevant for every item type. Require a valid PriceInRobux before showing a numeric price. Treat base price and discount details as optional, validate their type and contents, and show a discount only when the response supports it. [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- A PriceDiscountDetails entry can identify a Roblox Plus discount and include an amount or percentage. A regional price level is different: it is a relative level, not an exact purchase history or a reliable record of what one person paid for a particular item. Do not use it to display savings or infer a receipt. [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Regional pricing](https://create.roblox.com/docs/production/monetization/regional-pricing)
- Price optimization tests different prices across user groups, users see test prices after rejoining, and tests can recur. Hard-coded UI prices are not dynamically updated; Creator Hub provides a Dynamic Price Check tool for finding them. Keep all in-game numeric price labels dynamic. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization) · [Regional pricing](https://create.roblox.com/docs/production/monetization/regional-pricing)

## Product-card contract

Each server-owned offer definition should have:

| Field | Contract |
|---|---|
| OfferId | Stable experience catalog key. It is not a Robux price or proof of purchase. |
| PurchaseType | Pass or developer product. Do not route subscriptions through this card flow. |
| ProductId | Platform ID mapped by the server to the allowed offer and its fulfillment rule. The client may need the ID to open Roblox's prompt; that does not authorize a reward. |
| DisplayName and Icon | Clear game-facing name and approved reward icon from the experience catalog. Do not infer the game's reward from MarketplaceService's item name or icon. |
| RewardDescription | Exact deterministic benefit, including quantity, duration, or permanence. A pass entitlement and a repeatable developer-product grant use different fulfillment contracts. |
| Availability | Server-owned eligibility, sale, region, and game-state conditions. The client can present these conditions but cannot override them. |
| Provenance | Whether the resulting item is free, earned, developer-product-funded, pass entitlement, or tied to a managed-priced item. Preserve the source needed for later paid-item and transfer policy checks. |

The client can retrieve the current display price for its local player and send a narrow offer action. Never accept a client-supplied price, discount, reward definition, recipient, ownership claim, or receipt outcome. Product IDs are identifiers, not secrets; the security boundary is server catalog resolution and server fulfillment. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Price load and refresh states

1. **LoadingPrice** — show the reward and a readable loading label. Do not insert a global default price while the local request is pending.
2. **PriceReady** — show the validated current PriceInRobux as the primary price. If valid discount fields exist, show a concise secondary explanation; otherwise omit discount decoration. The prompt remains the final checkout surface.
3. **PriceUnavailable** — if the call throws, the product is missing, or the effective price is absent or malformed, show “Price unavailable” and a retry action. Do not silently reuse a different user's price or a prior-session cached price. Keep the purchase action disabled until a current usable price loads.
4. **Refreshing** — refresh when the shop opens and after a failed load. If refreshing an open card, keep the old number visually marked as stale and disable purchase until the new response arrives; do not present stale data as current.

Fetch display data from the local client for that local player. Keep any in-memory result scoped to that player and active session. Do not share one player's price dictionary with another client, store a per-user price across sessions, or hard-code fallback Robux amounts. Because prices and tests can change, refresh before a purchase attempt when practical and let Roblox's prompt show the final checkout price. [Regional pricing](https://create.roblox.com/docs/production/monetization/regional-pricing) · [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization)

## Purchase and grant states

Keep the UI flow explicit:

| State | Meaning and UI |
|---|---|
| Ready | Current display price and exact reward are visible; the player can activate the purchase button. |
| PromptOpening / PromptOpen | The client starts the matching pass or developer-product prompt from the player's action. Disable duplicate activation for this card and preserve focus. |
| PromptClosed | Roblox prompt closure only ends the local prompt state. It does not prove payment, cancellation settlement, or grant. Restore focus and await authoritative state. |
| ReceiptPending | For a developer product, show “Purchase processing” until the server receipt path resolves. Prompt-finished is not purchase proof. |
| GrantDurable | The developer-product reward and PurchaseId marker have been saved together through the profile's serialized write path; only then can the server acknowledge the receipt. Show ownership or balance after the accepted server result. [Player data and purchasing](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing) |
| Unresolved | A missing player profile, failed save, unknown ProductId, or ambiguous receipt stays pending/retryable. Do not claim failure as a refund or success as a grant. |
| PassEntitled | Verify pass ownership and assign the server-side benefit using the pass flow; do not treat a pass prompt close as the ownership check. [Passes](https://create.roblox.com/docs/production/monetization/passes) |

The client may ask the server for updated owned/balance state, but a local animation, prompt result, RemoteEvent response, or analytics event is not the durable grant. A developer-product receipt is resolved by PurchaseId; the server catalog maps ProductId to the exact reward. See [[Roblox Purchase Receipt and Redeem Code Reward Delivery]] and [[Workflow - Implement a Server-Authoritative Shop]].

## Managed-price gifts and trades

Roblox warns that Managed Pricing can create arbitrage when players gift or trade items purchased at different regional prices. For assets whose provenance is tied to a managed-priced pass or developer product, the server should get fresh sender and recipient values from MarketplaceService:GetUsersPriceLevelsAsync at player join and again for the parties involved before a transfer. Validate that each returned UserId matches the requested participant and PriceLevel is an integer from 1 through 1000. Do not persist price levels across sessions or reuse a different user's result. The level is a relative expected-price measure; it is not the exact amount paid for a specific purchase. [Regional pricing](https://create.roblox.com/docs/production/monetization/regional-pricing)

Proposed default transfer policy, adapted from Roblox's examples:

- For a one-way gift, permit the transfer only when the sender's price level is greater than or equal to the recipient's.
- For a symmetric trade, permit it only when the two participants' price levels are equal.
- If the affected item's managed-price provenance is unknown, a required lookup fails, or either user's result is missing or invalid, fail closed before reservations or commit. Keep the item usable by its current owner.
- Apply the existing IsPaidItemTradingAllowed check independently for paid items. A price-level pass does not replace that policy check. [Paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items)

These are suggested experience rules, not a platform-mandated threshold. Show a generic eligibility message; never expose or rank a player's numeric PriceLevel. Use [[In-Experience Player Trading Protocol]], [[Paid Developer Product Gifts and Recipient Delivery]], and [[Robux Shop Price Display Test Matrix]].

## Card layout and input

- Lead with the reward icon and exact benefit. Put the effective Robux price immediately next to the primary purchase action; a discount badge is secondary and optional.
- Use a consistent card grid with flexible wrapping, a readable minimum width, and text that can wrap or grow without clipping. Anchor the shop to the safe area and test the smallest supported viewport, not just a desktop mock-up. See [[UI Foundations and Responsive Layout]].
- Keep the purchase button large enough for touch, with clear text and a focused/selected state for controller. Use a stable focus order across rows and restore focus to the same offer after prompt close or error. See [[Gamepad and Console UI Navigation]].
- Use text, icon shape, and state together. Do not communicate “sale,” “owned,” “unavailable,” or “processing” by color or animation alone.
- Keep optional purchase pressure out of the layout: show the game action and dismissal route without blocking core play. For Roblox Plus offer framing, see [[Roblox Plus Monetization and Player Offers]].

The exact dimensions and visual style are target-specific proposals. Tune them from the target screen and verify on touch, desktop, and console; the reference-guided shop target still needs its user-provided click-through clip.

## Minimal analytics

Record coarse server-confirmed events for offer impression, prompt attempt, developer-product receipt pending/granted/unresolved, pass entitlement result, product-info display failure, transfer-policy allow/deny, and device/layout issue. Use stable offer IDs and reason categories. Avoid raw profile payloads, full receipt IDs in analytics, account economic location, numeric price level, and purchase price history. Keep any diagnostic receipt IDs redacted and access-controlled under the game's existing retention policy. See [[Analytics Events and Decision Loops]].

## Verification boundary

This is a design and research note. No shop UI, prompt, purchase, receipt, profile mutation, managed-price transfer, device test, or Studio work has been run. Every case in [[Robux Shop Price Display Test Matrix]] is planned and unrun. Build and verify through [[Workflow - Build a Personalized Robux Shop Product Card]].

**Back:** [[Game Systems Index]]
