---
tags: [roblox, game-systems, monetization, gifting, receipts, trading, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/reference/engine/classes/PolicyService
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Paid Developer Product Gifts and Recipient Delivery

## Recommendation

Do not sell a developer product that promises to deliver directly to a recipient selected in the experience. The documented developer-product receipt contract supplies the purchase identifier, purchaser `PlayerId`, and `ProductId`; it does not expose a custom recipient or a custom gift-intent ID. A client-selected recipient and a local prompt event cannot fill that gap. The safer first design is a fixed, deterministic product granted to the payer's profile. If the resulting item may be traded, a later, separate recipient-confirmed trade can transfer it under the existing trade journal. This is a proposed design and has not been implemented or tested. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)

If paid-item trading is unavailable for either participant, the product must remain useful to the payer or the purchase button must not offer a gift promise. Roblox's current policy page says `IsPaidItemTradingAllowed` controls whether a user can trade items they purchased with Robux or game currency, and says users who are not eligible must not access trading for paid items. Read it from the per-player policy dictionary and fail closed if a required lookup fails. [Paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items) · [PolicyService](https://create.roblox.com/docs/reference/engine/classes/PolicyService)

## Receipt facts and the recipient gap

- Use one server receipt route for each product. `MarketplaceService.ProcessReceipt` is a single server callback using `ProductPurchaseDecision`; the current reference also documents `MarketplaceService:BindReceiptHandler()` with filtered handlers and `ReceiptDecision`. Select one deliberate route and its matching result enum. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- Grant from the receipt handler, never from `PromptProductPurchaseFinished`. Roblox says that event does not confirm that a purchase succeeded. Listed developer products can also be bought outside the experience and granted when the player later joins. [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)
- A product purchase can be represented by `PurchaseId`, payer `PlayerId`, and `ProductId`. Save the deterministic benefit and its `PurchaseId` marker through the payer's session-locked profile path before acknowledging. Duplicate receipts must find the marker and make no second grant. [Player data and purchasing systems](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)
- Pending receipts may be delivered in non-deterministic order and a `ProcessReceipt` callback can occur simultaneously on two servers. The official reference warns that acknowledgement persistence can fail; unresolved receipts do not receive a time-based retry guarantee or an automatic refund. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- A durable pre-prompt `GiftIntent` can record a proposed recipient, product, and reward version. It does not prove which receipt belongs to that intent when the callback has no intent or recipient field. A local selected-user value, prompt-finished event, or “current intent” pointer cannot safely map an old or delayed receipt to a newer recipient. A one-prompt-at-a-time rule reduces overlap but does not create a documented receipt correlation contract.

Do not add a direct recipient-bound sale until an official, durable association mechanism can map each receipt to exactly one saved recipient intent across retries, delayed/out-of-order callbacks, server changes, and any supported external purchase path. Do not guess a recipient for an unmatched receipt. Keep the receipt unresolved and make the product configuration recoverable; never acknowledge payment against a client-only gift claim.

## Safer two-stage gift pattern

This design grants a product to the buyer first. Gifting is a separate ownership transfer, not a recipient field on the receipt.

1. **Make the product deterministic and payer-owned.** Map each `ProductId` to one server-defined fixed item or benefit. The purchase screen says the purchase grants to the buyer. Do not call a payer-owned voucher “delivered to a friend.”
2. **Persist the payer grant.** Under the session-locked profile owner, check the stable `PurchaseId`, apply the fixed item and receipt marker together, save, and only then acknowledge the receipt. Keep the item's unique instance ID and paid provenance. See [[Roblox Purchase Receipt and Redeem Code Reward Delivery]] and [[Session Locking and Shutdown Saves]].
3. **Allow gifting only through an explicit trade path.** The item must be on a server-owned trade allowlist. Before the trade, retrieve IsPaidItemTradingAllowed for both players and fail closed when either player is ineligible or lookup fails. If the item's provenance is tied to a managed-priced developer product or pass, also query fresh sender/recipient values through MarketplaceService:GetUsersPriceLevelsAsync. A proposed default following Roblox's example allows a one-way gift only when sender PriceLevel is greater than or equal to recipient; an unavailable/invalid lookup blocks the transfer before reservation. This is an experience rule, not a Roblox-mandated threshold, and the number is never shown as a player score. The payer's product purchase is still useful if a later trade is unavailable; do not sell a gift-only entitlement under this pattern. [Paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items) · [Regional pricing and gift/trade examples](https://create.roblox.com/docs/production/monetization/regional-pricing)
4. **Confirm the recipient's exact transfer.** Use [[In-Experience Player Trading Protocol]] for the item identity, recipient review/consent, final confirmation, profile reservations, durable TradeId journal, idempotent profile legs, and recovery. A product receipt must not start or complete a trade by itself.
5. **Recover each promise through its own durable identity.** Receipt recovery is keyed by `PurchaseId` on the payer profile. The later item transfer is keyed by `TradeId` in the trade journal and affected profiles. These are separate ledgers, not one transaction across receipt and recipient profile. Reconcile them independently and do not make an item available twice.

If the product is listed for external sales, its receipt still represents a purchase by the payer. The product must remain correctly fulfillable for the payer without a live recipient selection. Do not depend on a local gift screen or in-memory intent for listed-product fulfillment. [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)

## Direct gift intent: rejected design until correlation exists

The following tempting design is not sufficient: save `{PayerUserId, RecipientUserId, ProductId, GiftId}` before opening a prompt, then let the next receipt for that payer/product consume the current intent. The receipt callback can be delayed, duplicated, concurrent, or ordered differently from purchase prompts; it has no `GiftId` or `RecipientUserId` in the documented product contract. A callback for a prior purchase could therefore be delivered while a newer recipient is selected. Locking the UI to one open prompt is useful input control, but is not proof of a one-to-one receipt-to-intent mapping.

Do not clear a paid intent merely because a prompt UI closed, and do not assign an unmatched receipt to a replacement recipient. Roblox documents that prompt-finished is not purchase confirmation, while receipt retry/acknowledgement behavior is not a bounded timeout. A timeout cannot prove that no paid receipt will arrive later. [Developer products](https://create.roblox.com/docs/production/monetization/developer-products) · [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)

## UI, moderation, and observability

- Before purchase, name the exact payer-owned reward and price. State that a later transfer is a separate action and depends on recipient consent and paid-item policy eligibility. Never imply checkout itself delivers the item to a friend.
- If managed pricing affects the transferred item, describe a blocked transfer with a generic eligibility message; do not reveal or rank either participant's numeric price level. The price-level check is separate from paid-item eligibility and recipient consent.
- After prompting, show “purchase processing” only. Show ownership after the server receipt path confirms a durable payer-profile grant. Show “gift pending” only while the trade journal records a pending trade; show delivered only when both profile legs are durable.
- Let the payer review recipient identity and exact item. The recipient must accept the same immutable trade offer. A decline or pre-commit cancellation leaves the item with the payer; post-commit recovery follows the trade journal. Do not add free-form gift notes without a separate filtering and moderation design.
- Apply server-side rate limits, eligibility checks, and any proportionate moderation restrictions to gift/trade actions. Client requests select an action only; they never authorize ownership, price, product, item value, or reward.
- Make pending, rejected, policy-limited, and completed states readable by text and focus. Support touch, keyboard/mouse, and controller navigation. Do not rely on color, sound, or animation as the only status cue. See [[UI Foundations and Responsive Layout]] and [[Gamepad and Console UI Navigation]].
- Record coarse server-confirmed outcomes such as `receipt_pending`, `payer_granted`, `trade_pending`, `trade_completed`, and `trade_rejected`. Avoid raw gift messages and unnecessary recipient identity in analytics.

## Verification boundary

The linked workflow and matrix are a test plan. No real purchase, receipt injection, voucher, profile mutation, trade, Studio change, or playtest was run for this note. The direct recipient-bound path remains rejected; the payer-owned product plus later policy-gated trade is a proposed architecture that still needs isolated implementation and fault testing.

**Back:** [[Game Systems Index]]
