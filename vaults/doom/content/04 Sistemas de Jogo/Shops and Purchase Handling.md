---
tags: [roblox, game-systems, shops, purchases]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/shop
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
---
> [!tip] Updated guide: [[Monetization and Economy Guide (2026)]]
# Shops and Purchase Handling

Separate the visual catalog from purchase authority. Each catalog entry should have a stable ID, display name, icon, description, price source, purchase type, and grant rule. For soft-currency purchases, the server validates the ID and price, checks funds and limits, then performs the deduction and grant together. See [[Currency and Virtual Economy]] and [[Secure Client-Server Actions]].

## Roblox purchase types

- **Pass:** a one-time Robux purchase for a durable privilege. Check ownership and assign the benefit on the server when players join. [Passes](https://create.roblox.com/docs/production/monetization/passes)
- **Developer product:** a repeatable Robux purchase such as currency or a consumable. Grant it through receipt processing. [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)
- **Subscription:** an auto-renewing monthly plan whose benefits apply for the paid term. Users can own multiple subscriptions in one game; mutually exclusive tiers are not supported. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- The Creator Hub shop is also a discovery surface; it does not replace your in-game catalog or server grant logic. [Shop](https://create.roblox.com/docs/production/monetization/shop)
- Creator Hub's published May 30, 2026 cutoff for cross-game pass and developer-product sales has passed; do not design a new shop around cross-game sales. Recheck Creator Hub for legacy cases. [Passes](https://create.roblox.com/docs/production/monetization/passes) · [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)

## Receipts are the grant signal

Prompt completion events are not proof that a developer product was purchased. Choose one of the current server receipt patterns:

| Pattern | Handler | Success return | Retry return |
|---|---|---|---|
| Single callback | `MarketplaceService.ProcessReceipt` | `Enum.ProductPurchaseDecision.PurchaseGranted` | `Enum.ProductPurchaseDecision.NotProcessedYet` |
| Bound handler | `MarketplaceService:BindReceiptHandler(Enum.ReceiptType.DeveloperProduct, handler, filter?)` | `Enum.ReceiptDecision.Processed` | `Enum.ReceiptDecision.NotProcessedYet` |

For `ProcessReceipt`, use one assignment in one server Script and route every product ID. `BindReceiptHandler` can use a filter for selected product IDs; avoid overlapping grant handlers. In either pattern, persist a receipt's `PurchaseId` and grant idempotently so repeated or cross-server delivery cannot grant twice. Acknowledge only after the durable grant succeeds. Roblox's developer-product guide says `PromptProductPurchaseFinished` does not prove purchase success; use the receipt handler. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Developer products](https://create.roblox.com/docs/production/monetization/developer-products) · [Player data and purchasing](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)
The current MarketplaceService reference documents non-deterministic delivery order for multiple pending receipts, possible concurrent delivery of one ProcessReceipt callback to two servers, and an acknowledgement that may fail to persist even after the callback returns. Unresolved developer-product receipts are not automatically refunded. Keep the reward and PurchaseId marker in the same session-locked profile write path; a separate receipt-history key does not make a cross-key commit atomic. See [[Roblox Purchase Receipt and Redeem Code Reward Delivery]] for the recovery boundary. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Player data and purchasing](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)

## Shop interaction flow

1. Client displays catalog data and starts the platform prompt after a player action. Use MarketplaceService:GetProductInfoAsync() for one pass or developer product and GetDeveloperProductsAsync() for a developer-product catalog; the class reference marks GetProductInfo() deprecated. Use the local player's effective PriceInRobux and treat base-price/discount fields as optional. If price optimization or regional pricing is enabled, Roblox expects in-game display prices to be dynamically scripted on the client. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Regional pricing](https://create.roblox.com/docs/production/monetization/regional-pricing) · [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization) · [Passes](https://create.roblox.com/docs/production/monetization/passes) · [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)
2. Server independently validates soft-currency requests.
3. Roblox routes Robux receipts to the server receipt handler.
4. Server records the receipt and grants the benefit once.
5. Server sends the accepted result; client updates owned/available states.

Do not grant a developer product from `PromptProductPurchaseFinished`; the official product guide says this event does not prove purchase success. [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)

For per-user pass/developer-product price states, optional discount details, accessible product-card layout, and managed-price transfer checks, see [[Personalized Robux Shop Product Cards]] and [[Robux Shop Price Display Test Matrix]]. For subscription cards and server-verified recurring benefits, see [[Roblox Subscription Offer Cards and Entitlement State]] and [[Roblox Subscription Offer Card Test Matrix]]. For Creator Hub's separate price-test and review lifecycle, see [[Roblox Managed Pricing Price Optimization Playbook]] and [[Roblox Price Optimization Review Matrix]]. Follow [[Workflow - Build a Personalized Robux Shop Product Card]], [[Workflow - Build and Verify a Roblox Subscription Offer Card]], and [[Workflow - Run and Review a Roblox Price Optimization Test]] alongside [[Workflow - Implement a Server-Authoritative Shop]].

**Back:** [[Game Systems Index]]
