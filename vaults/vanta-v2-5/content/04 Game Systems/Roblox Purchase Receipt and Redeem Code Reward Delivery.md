---
tags: [roblox, game-systems, monetization, purchase-receipts, redeem-codes, persistence, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Roblox Purchase Receipt and Redeem Code Reward Delivery

Use this note for durable developer-product fulfillment and experience-owned code claims. Roblox receipt APIs are for verified developer-product purchases. A redeem code is an experience's own input and reward system; its code, eligibility, and reward rules must be defined by the experience. The workflows below are design guidance, not a tested implementation.

## Developer-product receipt contract

1. Resolve each receipt's ProductId through a server-owned catalog with a fixed reward definition. Validate PlayerId, ProductId, and the receipt type/shape for the selected API.
2. Choose one supported receipt route for each product. MarketplaceService.ProcessReceipt is one server callback for all products and returns ProductPurchaseDecision values. MarketplaceService:BindReceiptHandler can route filtered developer-product receipts and returns ReceiptDecision values. A bound handler may claim a receipt before ProcessReceipt; do not register duplicate grant paths, overlap product filters, or mix the enums. Check the current [[Shops and Purchase Handling]] note and [MarketplaceService reference](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) before choosing.
3. Treat PurchaseId as a stable idempotency key for that specific purchase. A player's profile must record the PurchaseId with the durable grant. The official player-data guide's receipt flow first verifies the profile is loaded and session-locked, checks whether PurchaseId was already handled, applies the reward and marker to the in-memory profile, then saves before acknowledging the receipt. [Player data and purchasing systems](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)
4. Acknowledge only when the durable profile save confirms both reward and marker. If the player/profile is unavailable, the write fails, the product is unknown, or eligibility is unresolved, return the selected API's retry result. Never use PromptProductPurchaseFinished as proof of purchase; Roblox says this event can fire when the prompt closes, errors, or is cancelled. [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)
5. On a duplicate receipt, find the saved PurchaseId marker and acknowledge without applying the grant again. Preserve the marker or another proven idempotency record for as long as that receipt could be delivered again.

Receipt processing has important failure behavior. Roblox documents that multiple pending receipts can be delivered in non-deterministic order, the same ProcessReceipt callback can run on two servers at once, an acknowledgement can fail to record at the platform even after the callback returns success, and unresolved receipts do not simply expire into a refund. There is no time-based ProcessReceipt retry. Therefore, use session locking and the ordered profile write path, and never assume a receipt callback is a one-time event. [MarketplaceService reference](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Player data and purchasing systems](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)

Roblox's API reference shows a purchase-history key keyed by PurchaseId, but notes a possible duplicate-grant case if the reward was applied and the separate receipt-history write then failed. The safer profile-owned design records the reward and PurchaseId together under the player's session lock. If a design splits the reward and marker across keys, document and test the recovery protocol; do not call two datastore keys one atomic commit. [MarketplaceService reference](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)

## Code-redeem contract

Treat a redeem code as a bounded request to select a server-defined campaign, not as a client-selected reward or arbitrary DataStore key.

- Normalize a short, bounded ASCII code form on the server and reject invalid or oversized input before lookup. Keep reward definitions, campaign ID, start/end time, and account eligibility in server-owned configuration.
- Use a profile marker keyed by the stable campaign ID so the same player cannot claim that campaign twice. Apply the deterministic reward and the marker together in that player's profile update. Serialize it with normal profile saves, receipt grants, and any active session lock.
- A shared campaign code can be one claim per profile. Avoid a global limited-redemption counter in the first implementation: decrementing a global code key and granting a player's reward span independent keys and need a separate durable journal/saga with recovery.
- For a global cap, unique token, or account-bound code, use [[Globally Limited Reward Code Claims]]; do not turn the shared-code example into a global counter without its reservation and recovery protocol.
- Do not use a shared word as a secret. It can be copied or guessed. Apply a server-side rate limit to attempts and give the same general response for invalid, expired, already-used, or unavailable codes so the UI does not become a code-validity oracle. Roblox requires server validation of client data and recommends server rate limits for client-triggered actions. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
- If codes carry random rewards, use a fixed server-side reward contract and apply the relevant paid-random item rules when the code requires payment or paid currency. This basic flow assumes a deterministic reward that does not require a paid random roll.
- Record campaign ID, coarse result, and server time for support/analytics. Do not log raw codes or unnecessary personal data.

## Gift boundary

An owned, tradeable game item gifted to another player is an ownership transfer. Reuse [[In-Experience Player Trading Protocol]] for recipient review, consent, restrictions, durable transfer, and recovery. A code shared as a bearer reward goes to the first eligible account that redeems it; it does not prove that the sender selected or authenticated a specific recipient.

A developer-product receipt identifies purchase data such as PurchaseId, PlayerId, and ProductId; it does not carry a custom recipient chosen in your UI. Do not trust a client-supplied recipient field as proof that a receipt was intended for that person. The currently documented receipt contract does not prove a selected friend as the recipient. For a safer payer-owned reward followed by a separate, policy-gated item trade, see [[Paid Developer Product Gifts and Recipient Delivery]] and [[Workflow - Build and Verify a Paid Gift Delivery]]. Direct recipient-bound products remain unavailable until a durable receipt-to-recipient correlation mechanism is documented. The receipt's payer and intended recipient are different identities and must remain explicit in any future design.

Do not represent a Roblox platform promotional code, badge, pass, subscription, commerce product, Robux transfer, or avatar-item entitlement as an experience-owned redeem code. Use the owning Roblox API and current rules for those platform systems.

Platform Robux transfers are separate from developer-product purchases and use sender/receiver receipts with TransferRequestId. See [[Roblox Platform Robux Transfers]] and [[Workflow - Implement and Verify Roblox Robux Transfers]].

## User experience and evidence

Tell the buyer the product price and exact reward before prompting. Show a receipt-backed purchase as pending until the profile save confirms the grant. After a code is submitted, show a result only after the server confirms the profile update. For a gift, confirm the recipient and item identity, show the recipient's accept/decline state, and distinguish waiting from completed delivery.

Keep code-entry and reward screens usable on touch, keyboard/mouse, and controller. Use readable text, clear focus, and non-color status cues; do not rely on sound or animation as the only proof of a result. Use [[Gamepad and Console UI Navigation]] and [[UI Foundations and Responsive Layout]] for checks.

Use [[Workflow - Deliver Roblox Purchase and Redeem Code Rewards]] and [[Purchase Receipt and Redeem Code Test Matrix]]. Their cases are planned and unrun. No custom code system, gift flow, receipt handler, purchase, profile mutation, or Studio test was run for this note.

**Back:** [[Game Systems Index]]
