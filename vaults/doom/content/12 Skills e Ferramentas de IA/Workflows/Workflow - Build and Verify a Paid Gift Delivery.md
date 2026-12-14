---
tags: [roblox, workflow, monetization, gifting, receipts, trading, persistence, testing]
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
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Paid Gift Delivery

## Goal

Design a payer-owned deterministic developer-product reward that may later be gifted through a policy-gated, recipient-confirmed in-experience trade. Do not sell a recipient-bound product until the platform provides a documented durable receipt-to-recipient correlation mechanism. Use [[Paid Developer Product Gifts and Recipient Delivery]], [[Roblox Purchase Receipt and Redeem Code Reward Delivery]], [[In-Experience Player Trading Protocol]], and [[Paid Gift Delivery Test Matrix]].

## Tools

- Roblox Studio in an isolated test experience with test-only products/profiles; do not use a live purchase or live player profile for verification
- [[Paid Developer Product Gifts and Recipient Delivery]], [[Paid Gift Delivery Test Matrix]], [[Purchase Receipt and Redeem Code Test Matrix]], [[Player Trading Test Matrix]]
- [[Shops and Purchase Handling]], [[Player Data Persistence Basics]], [[Session Locking and Shutdown Saves]], [[In-Experience Player Trading Protocol]], [[Paid Random Items and RNG Policy]], [[Secure Client-Server Actions]]
- Server logs with redacted PurchaseId/TradeId, profile revision snapshots, policy results, and accessible UI captures

## Steps

1. **Choose the promise.** Write the exact product outcome, payer ownership at receipt, tradeability conditions, and no-direct-recipient boundary. **Done when:** purchase copy and product specification agree that checkout grants to the payer.
2. **Define a fixed catalog item.** Map each ProductId to one deterministic reward revision, item-instance creation rule, provenance, and payer fallback use. **Done when:** the client cannot choose product, reward, quantity, or recipient benefit.
3. **Select one receipt route.** Choose ProcessReceipt or a filtered BindReceiptHandler route and its matching result enum. Route every product once; do not let overlapping handlers grant the same ProductId. **Done when:** catalog, route, and durable receipt marker are documented together.
4. **Persist the buyer's reward idempotently.** Use the session-locked payer profile. Apply the item and PurchaseId marker through the serialized profile mutation path, save, then acknowledge. A duplicate marker must produce no second reward. **Done when:** an ambiguous save or repeated callback can be reconciled without losing or duplicating the payer's item.
5. **Keep the prompt out of the receipt path.** Use prompt completion only to update non-authoritative UI. Keep product fulfillment independent of a selected recipient, including if the product is listed outside the experience. **Done when:** no prompt event or client RemoteEvent can create a grant or gift transfer.
6. **Define paid-item and managed-price gates.** Add only explicitly allowed item IDs to the server trade catalog. Query IsPaidItemTradingAllowed for both participants. For items tied to managed-priced products or passes, also query both current price levels at join and immediately before transfer; use the proposed sender-at-least-recipient gift rule and fail closed on false, missing, invalid, or error results. Keep the item usable by the payer if transfer eligibility is unavailable. **Done when:** neither paid-item policy nor managed-price lookup can be bypassed or replaced by client state.
7. **Use recipient-confirmed trade states.** Bind the exact item instance and both offer revisions to a TradeId. Require recipient review and confirmation; clear readiness after any change. Use the durable trade journal and profile reservations for transfer. Show only a generic eligibility message, never numeric price levels. **Done when:** the client cannot change the recipient or item after the confirmed revision and no transfer commits with stale price-level data.
8. **Recover each durable record separately.** Reconcile receipt by PurchaseId on payer profile and transfer by TradeId across the trade journal/profile legs. Retry the same IDs after ambiguous writes. Do not use a second profile write as proof that the first succeeded. **Done when:** rejoin, duplicate, departure, and shutdown recovery converge without creating a second item or deleting the payer's only copy.
9. **Build accessible status and analytics.** Show exact payer reward/price, processing, policy restriction, recipient review, and durable completion. Provide readable text/focus on touch, desktop, and controller; log coarse server-confirmed state only. **Done when:** no local animation or prompt close appears as receipt or delivery proof.
10. **Run the planned regression matrix in isolation.** Test receipt replay, profile failures, policy blocks, trade decline, two-profile recovery, external listed purchase behavior where safely testable, and device states. **Done when:** each runnable case has a build revision and evidence, and any unavailable platform injection case stays labeled unrun with its limitation.

## Quality checks

- The product grants first to the purchaser's profile with PurchaseId in the same durable profile mutation/save path.
- No client-provided recipient is accepted as receipt data.
- No direct recipient-bound SKU is enabled without a documented durable correlation method.
- The payer-owned item remains useful if later trade is unavailable.
- Paid-item policy eligibility is checked for both parties; failure is closed.
- Managed-price transfers use fresh server-side levels for both parties; price levels are not persisted between sessions or displayed to players.
- Recipient consent and immutable offer revision are required for transfer.
- Receipt and trade recovery use separate stable IDs and explicit separate-key boundaries.
- Product listing outside the experience cannot make fulfillment depend on an in-memory recipient choice.
- UI status follows durable server evidence and remains understandable without color or audio.
- All planned cases stay unrun until an isolated build produces evidence.

## Pitfalls

- Treating `PromptProductPurchaseFinished` or an optimistic UI callback as proof of a purchase.
- Mapping the next payer/product receipt to whichever gift recipient is currently selected.
- Assuming one prompt at a time proves receipt order or clears delayed receipts.
- Listing a recipient-bound product externally while expecting a live recipient intent to exist.
- Acknowledging before the payer's item and PurchaseId marker are durable.
- Granting directly to a second profile without an independently recoverable journal and consent path.
- Trading a paid item without both users' current policy eligibility.
- Selling a gift-only item that the payer cannot use if a later transfer is denied.
- Claiming that separate player DataStore keys form one atomic transaction.
- Treating a planned matrix as passing evidence.

## Lessons from tests

**Back:** [[Workflow Index]]
