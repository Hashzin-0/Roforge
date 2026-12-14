---
tags: [roblox, workflow, business, monetization, roblox-plus, pricing, accessibility, analytics]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/roblox-plus
  - https://create.roblox.com/docs/production/monetization/robux-transfers
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Promote Roblox Plus Offers Responsibly

## Goal

Plan an accurate, optional Roblox Plus offer that keeps the base game loop available, displays current per-user purchase prices, verifies subscription state on the server, and measures actual program outcomes separately from in-game clicks. Use [[Roblox Plus Monetization and Player Offers]] and [[Roblox Plus Offer Review Matrix]].

## Tools

- Roblox Studio in a test place with disposable profiles; no paid subscription, purchase, or production profile change during this research phase
- [[Roblox Plus Monetization and Player Offers]], [[Roblox Plus Offer Review Matrix]], [[Passes Developer Products Subscriptions and Creator Rewards]], [[Roblox Platform Robux Transfers]]
- [Roblox Plus Creator Hub](https://create.roblox.com/docs/production/monetization/roblox-plus), [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService), [[Shops and Purchase Handling]], [[Analytics Events and Decision Loops]], [[Screen Shake and Camera Motion with Accessibility Controls]]
- Screenshots of touch, desktop, and controller layouts; server logs with redacted receipt/request IDs; Creator Hub aggregate earnings report when a later authorized release exists

## Steps

1. **Choose one relevant optional offer moment.** Define which player need the Plus feature addresses and how a player dismisses it. **Done when:** the core game loop remains fully usable without the offer.
2. **Recheck the current program terms.** Record the verification date for purchase discount timing, subscriber acquisition, private-server incentives, transfer share, account eligibility, and dashboard measurement. **Done when:** every variable value has a source link and date, with no fixed earning promise.
3. **Separate each business flow.** Distinguish a Plus purchase discount, a subscription signup prompt, paid private-server compensation, and a Robux transfer. **Done when:** the design states who pays/receives what in each flow and uses no combined “Plus reward” number.
4. **Resolve the product price for display.** Use MarketplaceService catalog data. If price optimization is enabled, place its personalized display query on the client as required by current docs; keep the actual product reward server-owned. **Done when:** the displayed price matches the user's current platform amount and the server never trusts a client price for authorization.
5. **Build the optional subscription prompt and status path.** Avoid repeat prompting while a prompt is open, then read server `HasRobloxSubscription` after the prompt closes/status updates. If an optional feature uses origin or tenure, request `GetRobloxSubscriptionDetailsAsync` for that Player in a server Script and consume only its documented `IsOriginExperience` and conditional `StartTime`; the Creator Hub feature guide also shows a LocalPlayer example, so client values never authorize a server reward. **Done when:** a closed prompt without verified active server status grants no subscription-only benefit, and nil StartTime or non-origin state is not treated as proof that the user is new or inactive.
6. **Keep subscription entitlements honest.** Decide whether any in-game benefit is temporary or permanent and bind it to the current active subscription contract. **Done when:** cancellation/renewal behavior is clear and no monthly benefit becomes permanently owned by accident.
7. **Use separate transfer and purchase flows.** Route user-to-user Robux through `PromptRobuxTransferAsync` and its sender/receiver receipts; route developer products through the receipt handler and owned items through the trade system. **Done when:** UI, analytics, and reward code identify the correct platform transaction type.
8. **Define minimal event and payout measurement.** Separate offer impressions/clicks, server-confirmed state, saved purchase grants, transfer receipts, and Creator Dashboard earnings. **Done when:** no in-game event is labeled an actual payout and the event schema omits unnecessary identity/age data.
9. **Review accessibility and pressure.** Verify readable price/benefit, visible close action, focus, and no color/audio-only state on touch, desktop, and controller. **Done when:** a player can decline the offer and continue normal progress.
10. **Run the planned isolated review matrix.** Use safe test settings; do not spend Robux or alter live profiles to create test evidence. **Done when:** each runnable case has a build revision and evidence, and unsupported subscription or payout injections stay labeled unrun.

## Quality checks

- The Roblox Plus offer is optional and does not interrupt a critical input or block the base loop.
- Current price comes from supported product information; it is not hard-coded.
- Personalized pricing runs on the client only for display and never controls server reward eligibility.
- Subscription benefits follow a server-confirmed current `HasRobloxSubscription` state.
- `GetRobloxSubscriptionDetailsAsync` describes platform-wide Plus membership, not an experience subscription product; StartTime is optional and origin-scoped.
- `IsOriginExperience` is not Creator Dashboard payout proof; the in-game prompt path and platform earnings reporting remain separate.
- Read origin/StartTime only when a specific feature needs them; do not retain the raw date or account-wide detail response.
- Prompt-close/attempt events are not treated as confirmed subscription or payout.
- Purchase, subscription, private-server, and transfer payouts are reported separately.
- Dated program values and account rules are rechecked before release.
- The player's actual platform transfer, approval, and age UI remains Roblox-controlled.
- Analytics distinguish leading signals from dashboard earnings and avoid unnecessary personal data.
- Matrix cases remain unrun until isolated evidence exists.

## Pitfalls

- Showing a full base price when a Plus user has a live discounted price.
- Sending a server-authored hard-coded price as if it were the user's charged amount.
- Promising a signup payout to a player or treating an in-game prompt attempt as a creator payment.
- Counting invited private-server participants' time toward the owner's documented threshold.
- Applying a 10% transfer split to developer-product sales or confusing creator earnings with Robux the recipient receives.
- Granting a Plus-only benefit from `PromptRobloxSubscriptionPurchaseFinished` without checking subscription state.
- Treating `StartTime == nil` or `IsOriginExperience == false` as proof that the player has no active Plus subscription or is a brand-new member.
- Treating `IsOriginExperience` as proof of Creator Rewards signup-payout attribution.
- Hiding dismiss controls, blocking ordinary play, or using urgency that does not match the real offer.
- Treating a test click, in-game timer, or event count as Creator Dashboard payout evidence.
- Using today's age, region, cap, or discount rules as a permanent schema rule.
- Treating planned test rows as passed results.

## Lessons from tests

**Back:** [[Workflow Index]]
