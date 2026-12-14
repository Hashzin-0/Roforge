---
tags: [roblox, game-systems, monetization, gifting, receipts, trading, testing, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/reference/engine/classes/PolicyService
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/studio/testing-modes
---
# Paid Gift Delivery Test Matrix

Planned cases for [[Workflow - Build and Verify a Paid Gift Delivery]]. Every case is unrun. Use an isolated test experience, test-only product configuration, disposable profiles, and a documented safe receipt harness. Do not spend live Robux or mutate production profiles. If the platform does not expose a safe way to inject a receipt state, mark that case unavailable/unrun rather than simulating it as proof. Capture build revision, redacted PurchaseId/TradeId, payer and recipient profile revisions, handler result, save outcome, policy result, input device, and screenshots.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| GIFT-01 | Purchase one fixed giftable product in the isolated experience with payer profile locked | Exactly one deterministic item and PurchaseId marker save in the payer profile before receipt acknowledgement | ProductId, redacted PurchaseId, profile before/after, handler result |
| GIFT-02 | Deliver the same receipt again after the durable marker exists | Receipt resolves without a second item instance or reward | Duplicate callback, unchanged item IDs/count |
| GIFT-03 | Deliver the same receipt concurrently to two server attempts | Session/profile serialization yields one durable payer grant | Server/session IDs, lock owner, marker, final inventory |
| GIFT-04 | Deliver two different pending receipts for the same payer/product in reverse order | Each PurchaseId grants exactly its fixed product effect; no gift recipient is inferred from callback order | Receipt IDs/product IDs, profile revision sequence |
| GIFT-05 | Fail payer profile load or session-lock acquisition when the receipt arrives | Receipt remains unresolved; no gift or item is claimed complete | Lock/load state, retry decision, later reconciliation |
| GIFT-06 | Fail the profile save after staging reward and PurchaseId | No success acknowledgement before durable state; replay cannot duplicate | Injected failure point, stored profile, replay result |
| GIFT-07 | Save reward but simulate ambiguous acknowledgement/re-delivery | Durable PurchaseId marker resolves replay with one item | First save result, replay, final profile |
| GIFT-08 | Submit unknown ProductId or malformed receipt data to the selected test handler | No fallback/guessed reward is granted; actionable server error and unresolved state | ProductId, route, callback result |
| GIFT-09 | Close purchase prompt with either prompt-finished boolean and no receipt | No ownership or gift result is presented as receipt-confirmed | Prompt event, receipt state, UI state |
| GIFT-10 | Buy a listed product through a supported outside-experience surface, if safely available in the test setup | Receipt grants to payer profile without any local GiftIntent or selected recipient | Listing state, payer receipt, profile reward |
| GIFT-11 | Select a friend in the client and alter the remote payload to a different recipient/product/reward | Server ignores/rejects the forged selection; no receipt mapping or ownership change | Request payload, server validation, unchanged state |
| GIFT-12 | Attempt a direct recipient-bound purchase with no documented receipt correlation field | Feature is unavailable; no current-intent or next-receipt mapping is used | UI/server gate, product catalog, unchanged recipient profile |
| GIFT-13 | Create a newer recipient selection while an older receipt could still be delayed | New direct gift intent is blocked or independent; old receipt cannot be assigned to the new recipient | Intent states, receipt trace, recipient profiles |
| GIFT-14 | Attempt to transfer a purchased item when payer policy returns `IsPaidItemTradingAllowed = false` | Trade is blocked; item remains payer-owned and usable | Policy response, TradeId absence/rejection, inventory |
| GIFT-15 | Attempt to transfer a purchased item when recipient policy returns false | Trade is blocked; no recipient credit is applied | Both policy results, journal, profiles |
| GIFT-16 | Make either paid-item policy lookup fail or omit the expected field | Trade fails closed without reserving or moving the item | Error/field state, action result, profiles |
| GIFT-17 | Both policies allow; recipient reviews exact item and accepts unchanged offer | One TradeId moves the item through durable reservations and profile legs | Offer revisions, accept record, both profile markers |
| GIFT-18 | Recipient declines before trade preparation | No profile transfer occurs; payer retains the same item instance | Decline state, profiles, journal status |
| GIFT-19 | Change recipient or item after either side marks ready | Ready state clears and final confirmation cannot apply to the changed offer | Revision numbers, ready states, UI capture |
| GIFT-20 | Disconnect recipient before any durable trade preparation | Trade can safely cancel; payer retains item | Phase, release markers, profile snapshots |
| GIFT-21 | Disconnect or shut down after one profile commit leg is durable | Rejoin recovery follows the journal to one consistent completed state; it does not duplicate or silently refund | TradeId, both applied markers, recovery sequence |
| GIFT-22 | Deliver item while recipient is offline only after a valid trade has been durably accepted/prepared | Pending credit remains hidden and is discoverable/recoverable on recipient rejoin | Journal, recipient pointer, rejoin profile state |
| GIFT-23 | Payer profile loads before trade recovery or trade journal lookup fails | Item mutation remains blocked for affected assets until reconciliation; no pointer is silently cleared | Load/recovery logs, escrow state |
| GIFT-24 | Navigate product, pending, restriction, review, decline, and completion states with touch, keyboard/mouse, and controller | Focus and readable state are consistent; no color/audio-only status; no client event creates completion | Device/input mode, focus order, screenshots |
| GIFT-25 | Review analytics after receipt replay, blocked policy, decline, and success | Only coarse server-confirmed state is logged; no raw gift message or unnecessary identity appears | Event names/properties, redaction review |
| GIFT-26 | Attempt to gift a managed-price-derived item when sender's fresh price level is below recipient's | Proposed experience rule denies before reservation; payer keeps the item and UI shows a generic eligibility reason | Fresh lookup result, journal/profile state, UI capture without levels |
| GIFT-27 | Attempt the same gift when sender's fresh price level equals or exceeds recipient's | Price-level check permits continuation to recipient review, subject to paid-item policy and consent | Both fresh results, policy response, review state |
| GIFT-28 | Attempt a managed-price gift with GetUsersPriceLevelsAsync error, missing user, invalid value, or only a prior-session value available | Transfer fails closed before reservation; prior-session data is not reused | Error/result shape, cache trace, unchanged item ownership |
| GIFT-29 | Review a blocked managed-price gift and a successful eligible gift on touch/controller | Generic textual eligibility is readable; numeric price levels are not exposed and focus remains operable | Device captures, UI strings, focus path |

All 29 GIFT cases remain planned/unrun. Receipt injection may require platform-specific test support; unavailable cases must remain explicitly unrun. Use [[Roblox Playtest and Tuning Run Log Template]] if a later isolated test phase executes them. Managed-price level rules are proposed experience policy inspired by Roblox examples, not platform requirements.

**Back:** [[Game Systems Index]]
