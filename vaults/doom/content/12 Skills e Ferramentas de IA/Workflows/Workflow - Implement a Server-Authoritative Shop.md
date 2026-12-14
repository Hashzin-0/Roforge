---
tags: [workflow, roblox, shop, purchases, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
---
# Workflow - Implement a Server-Authoritative Shop

## Goal

Build a catalog and purchase flow that shows clear offers, validates soft-currency purchases on the server, and grants Robux products from verified receipts.

## Tools

- Roblox Studio
- Server-side catalog and purchase modules
- `MarketplaceService`
- `DataStoreService` through the player data layer
- Client UI and RemoteEvents

## Steps

1. **Define catalog entries.** Give every item a stable ID, purchase type, server-owned price/grant, availability, and UI fields. **Done when:** every visible offer maps to one server definition.
2. **Build the UI from catalog display data.** Show the exact reward, eligibility, and owned state. Use GetProductInfoAsync with the correct InfoType to fetch the local player's current effective pass/developer-product price on the client; optional discount fields are only shown when returned. **Done when:** a player can compare offers without opening a prompt and each visible Robux price is dynamically sourced for that player.
3. **Implement soft-currency requests.** Client sends only an item ID; server checks type/length, existence, balance, limits, and eligibility before deducting and granting. **Done when:** forged IDs, prices, repeated clicks, and insufficient funds produce no reward.
4. **Add pass ownership checks.** Prompt the correct current-experience pass and assign its privileges on the server after purchase and when the player joins. **Done when:** existing owners receive the benefit and cancelled prompts do not.
5. **Process developer-product receipts.** Choose one documented pattern: `ProcessReceipt` returns `Enum.ProductPurchaseDecision.PurchaseGranted` or `Enum.ProductPurchaseDecision.NotProcessedYet`; `BindReceiptHandler(Enum.ReceiptType.DeveloperProduct, ...)` returns `Enum.ReceiptDecision.Processed` or `Enum.ReceiptDecision.NotProcessedYet`. Route every product ID and record each `PurchaseId` so repeated delivery cannot double grant. **Done when:** a simulated failure returns the matching retry enum and a repeated receipt grants at most once.
6. **Replicate accepted state.** Server sends purchase result and updated inventory/balance; client shows success only after acceptance. **Done when:** two clients see consistent server-owned state.
7. **Test failure paths.** Check data-store errors, disconnected players, duplicate receipts, and rejoin after a pending purchase in a safe test experience. **Done when:** pending purchases are retried without silent loss or duplication.

## Quality checks

- Product prompts start from player input.
- No developer product is granted from a prompt-finished event.
- Do not mix the receipt enums or register overlapping handlers that can grant the same receipt twice.
- Prices and benefits are never accepted from a client payload.
- A dynamic-price check does not rely on hard-coded UI labels; unavailable price data shows a retry/error state instead of a guessed global price.
- Product-info display data is not used as receipt, grant, or transfer authority.
- Receipt logging avoids storing unnecessary personal information.
- Use a separate test experience for data-store testing.

## Pitfalls

- Defining more than one legacy `ProcessReceipt` callback.
- Using a deprecated product-info method or assuming all players see the same price when price optimization is enabled.
- Treating optional product-info discount fields as guaranteed across item types.
- Acknowledging a receipt before the durable grant is complete.
- Assuming Studio's mocked purchase proves the live product belongs to the experience.
- Letting a retry deduct soft currency or grant inventory twice.

## Lessons from tests


**Back:** [[Workflow Index]]
