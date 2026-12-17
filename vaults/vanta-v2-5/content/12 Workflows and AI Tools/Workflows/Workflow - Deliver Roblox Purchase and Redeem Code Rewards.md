---
tags: [roblox, workflow, monetization, purchase-receipts, redeem-codes, persistence, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Deliver Roblox Purchase and Redeem Code Rewards

## Goal

Plan a durable developer-product reward and a deterministic experience-owned redeem-code claim. Both must grant once, persist before success, and remain safe under duplicate callbacks, profile-lock races, and retries. Use [[Roblox Purchase Receipt and Redeem Code Reward Delivery]] and [[Purchase Receipt and Redeem Code Test Matrix]]. Owned-item gifts reuse [[In-Experience Player Trading Protocol]]. For a payer-owned product that may later be gifted through a policy-gated trade, use [[Paid Developer Product Gifts and Recipient Delivery]] and [[Workflow - Build and Verify a Paid Gift Delivery]]. Direct recipient-bound developer-product gifts remain unavailable under the current receipt contract.

## Tools

- Roblox Studio with server, multi-client, and network simulation modes
- A separate test experience and disposable profiles; no live purchases or production profile writes
- [[Roblox Purchase Receipt and Redeem Code Reward Delivery]], [[Purchase Receipt and Redeem Code Test Matrix]]
- [[Shops and Purchase Handling]], [[Session Locking and Shutdown Saves]], [[Player Data Persistence Basics]], [[Secure Client-Server Actions]]
- Server receipt logs, profile snapshots, receipt/campaign markers, screenshots, and [[Roblox Playtest and Tuning Run Log Template]]

## Steps

1. **Choose the product catalog and receipt handler.** Map every ProductId to one fixed reward and select either ProcessReceipt or a filtered BindReceiptHandler route using the matching result enum. **Done when:** each listed product has exactly one intentional handler path and an unknown ProductId fails closed.
2. **Set the profile and lock contract.** Identify the single owner session, ordered profile mutation queue, profile-loaded signal, PurchaseId marker, campaign claim markers, and save-confirmation result. **Done when:** normal saves, code claims, and receipt grants serialize through the same profile owner.
3. **Implement receipt idempotency.** Validate receipt/player/product fields; if PurchaseId is already durable, acknowledge without another grant. Otherwise apply the deterministic benefit and PurchaseId marker in the profile, persist both, and only then return the success enum. **Done when:** a repeated or concurrently delivered receipt can produce no more than one durable grant.
4. **Define retry and offline behavior.** Return the retry enum if the payer/profile is not available, not loaded, locked elsewhere, or cannot be durably saved. Keep the receipt unresolved and show pending status; do not use the prompt-finished event to grant. **Done when:** every failure path preserves the receipt and never reports an unpersisted benefit as complete.
5. **Define the code registry.** Choose a bounded normalized code alphabet, stable campaign IDs, deterministic rewards, validity window, and one-claim-per-profile rule. Keep a global redemption quota out of scope unless its separate-key journal is designed. **Done when:** the client cannot provide the reward or turn arbitrary input into a datastore key.
6. **Apply the code claim in one profile update.** Check campaign timing/eligibility and existing claim marker; apply reward plus marker through the session-locked, serialized player-profile path. **Done when:** duplicate submissions have one effect and a save failure produces no success result.
7. **Add attempt abuse controls and messages.** Rate-limit code attempts on the server, bound payload length, avoid raw-code logs, and return a general unavailable message for invalid/expired/used cases. **Done when:** remote spam cannot create unbounded datastore calls and messages do not reveal code validity.
8. **Keep gifts within a proven boundary.** Reuse the player-trade journal for owned-item gifts. If considering a paid gift product, document the purchaser/recipient mapping, receipt association, pending-recipient discovery, and two-profile recovery as a new design before offering the prompt. **Done when:** no paid receipt is acknowledged against a client-only recipient claim and every available gift path has an auditable transfer identity.
9. **Build the pending/result interface.** Show price and reward before prompting, processing/pending after the prompt, and success only after durable confirmation. Provide readable code states and accessible gift/recipient status on touch, desktop, and controller. **Done when:** local prompt events and button taps cannot display a false completed result.
10. **Run the planned regression matrix.** Exercise duplicate/concurrent receipts, missing profile, failed write, delayed player join, code replay, expiry, abuse limits, and device flows in the separate test experience. **Done when:** each case has a build revision and recorded evidence; no planned case is treated as passed without a run.

## Quality checks

- Only server receipt callbacks grant developer products; the prompt-finished event is not a receipt.
- The selected receipt handler and matching enum are consistent for every product.
- The saved reward and PurchaseId idempotency marker move through the same locked profile mutation/save path.
- A duplicate receipt acknowledges from its durable marker without applying the reward a second time.
- An unresolved receipt returns the retry result; no automatic refund is assumed.
- Code rewards and claim markers are deterministic and atomic within one profile key.
- Global code-use limits are not claimed to be atomic with a separate profile write.
- Owned-item gifts use the existing trade protocol and its durable two-profile recovery.
- Paid gift products remain unavailable until recipient intent and cross-profile delivery are proven.
- Every matrix row includes server/profile evidence and remains planned until run.

## Pitfalls

- Granting from PromptProductPurchaseFinished or an optimistic local success animation.
- Letting an in-memory award be acknowledged before the profile save containing the PurchaseId succeeds.
- Assuming receipts arrive in order or only on one server.
- Keeping a receipt-history key separate from the player reward and calling the pair atomic.
- Clearing dedupe markers while the same receipt can still be unresolved.
- Treating a shared code as a secret or accepting a client-supplied reward.
- Adding a global redemption cap without a distributed reservation/recovery design.
- Assuming ProcessReceipt contains a recipient field for a custom paid gift.
- Confusing an experience-owned code with a Roblox platform promo code or entitlement.
- Calling an unrun Studio test or the Creator Hub sample itself proof of production reliability.

## Lessons from tests

**Back:** [[Workflow Index]]
