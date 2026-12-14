---
tags: [roblox, business, monetization, roblox-plus, pricing, subscriptions, analytics]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/roblox-plus
  - https://create.roblox.com/docs/production/monetization/robux-transfers
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://en.help.roblox.com/hc/en-us/articles/47967913158164-Roblox-Plus
  - https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Roblox Plus Monetization and Player Offers

Roblox Plus affects the price users see, creator incentives, private-server use, and platform transfers. Treat each as a separate platform program. These terms were checked against Creator Hub and Support on 2026-11-01; product eligibility, payout terms, and support limits can change. This note is not an earnings forecast. [Roblox Plus](https://create.roblox.com/docs/production/monetization/roblox-plus)

## Separate the money flows

| Flow | Current documented behavior | Product/UI consequence |
|---|---|---|
| Eligible Robux purchase | Plus subscribers receive a 10% discount during the first two months, then 20% from month three; Roblox subsidizes the discount, and Creator Hub says creator earnings per eligible purchase do not decrease. Canceled subscribers who return restart at 10% for two months. | Show each user's current platform price. Never hard-code the undiscounted price into a checkout label. |
| In-game Plus signup | Creator Hub currently describes up to 250 Robux per month for the first three consecutive paid months, up to 750 Robux per acquired subscriber. Free-trial time is not paid, earnings have a 60-day hold, and the payout requires the subscription to be acquired through `PromptRobloxSubscriptionPurchase` in the experience. | A prompt attempt is not a signup or payout. Do not promise an individual payout to the player. |
| Paid private-server engagement | Creator Hub currently bases compensation on the Plus subscriber's time in a paid private server they created. It evaluates the previous 30 days and the subscriber's top five Roblox private servers; a qualifying server needs at least 60 cumulative minutes. The page describes up to 100 Robux per subscriber based on server price. Invited users' time does not count for the server owner. | Do not reward or message invited users as if their time created this payout. Do not forecast a payment from an in-game minute counter. |
| In-game Robux transfer | When a Plus subscriber starts `PromptRobuxTransferAsync` in the experience, current Creator Hub says the recipient gets 90% and the experience gets 10%; the experience share is DevEx eligible. The user-received transfer Robux are not DevEx eligible. | This is a separate platform transfer, not a developer product or in-game item purchase. See [[Roblox Platform Robux Transfers]]. |

For scale, the current Creator Hub purchase example uses a 100 Robux listed item: a non-subscriber pays 100 and the creator earns 70; a 10% Plus discount means the user pays 90, Roblox contributes a 10 Robux subsidy, and the creator still earns 70; at a 20% discount, the user pays 80, Roblox subsidy is 20, and creator earnings remain 70. This is the page's example, not a promise that every product, region, legacy setting, or program has the same effective share. [Roblox Plus](https://create.roblox.com/docs/production/monetization/roblox-plus)

## Product price and entitlement flow

- Use current `MarketplaceService:GetProductInfoAsync()` or `GetDeveloperProductsAsync()` results for displayed catalog details. Roblox warns that hard-coded prices can disagree with the subscriber's actual discounted price. If price optimization is enabled, the documented developer-product guidance says the display-price script must run on the client for the player's personalized price. Client price display is UI data; it does not authorize the server to grant an item. Plus discount details, regional price localization, and price-optimization test cohorts are separate pricing inputs; for test operations use [[Roblox Managed Pricing Price Optimization Playbook]]. [Roblox Plus](https://create.roblox.com/docs/production/monetization/roblox-plus) · [Developer products](https://create.roblox.com/docs/production/monetization/developer-products) · [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- For developer products, the server grants from its receipt handler and persists the `PurchaseId` with the benefit before acknowledging. See [[Roblox Purchase Receipt and Redeem Code Reward Delivery]].
- For a game feature that offers an optional Roblox Plus benefit, the current Creator Hub example checks server-side `HasRobloxSubscription`. `PromptRobloxSubscriptionPurchaseFinished` only says the prompt closed/was attempted; confirm the actual property change before granting the optional experience reward. Do not treat a click or prompt close as proof that the player subscribed. [Roblox Plus](https://create.roblox.com/docs/production/monetization/roblox-plus) · [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- Roblox also documents `MarketplaceService:GetRobloxSubscriptionDetailsAsync(player)` for the separate Roblox Plus membership. It returns `IsSubscribed`, `IsOriginExperience`, and optionally `StartTime`. `IsOriginExperience` means the user originally subscribed inside the current experience universe. `StartTime` is returned only when that flag is true; if the user subscribed on the web or in another experience it is withheld. A nil start time does not mean the user is new or inactive. The Roblox Plus feature guide shows a `LocalPlayer` example, and the MarketplaceService reference shows a `Players.PlayerAdded` example; the API reference does not state a context-only restriction. Treat client detail data as display-only. For any reward based on origin or tenure, query the method with the server's Player and also confirm active membership with server `HasRobloxSubscription`; if a trusted server result is unavailable, omit that reward. This is not the experience's own subscription-product status API (`GetUserSubscriptionStatusAsync`) and it does not prove Creator Dashboard signup payout eligibility, which requires the documented in-game `PromptRobloxSubscriptionPurchase` path. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Player](https://create.roblox.com/docs/reference/engine/classes/Player) · [Roblox Plus](https://create.roblox.com/docs/production/monetization/roblox-plus)
- Subscription entitlements still follow the active plan and current cancellation/renewal rules in [[Passes Developer Products Subscriptions and Creator Rewards]]. A temporary Plus signup campaign must not turn a monthly subscription entitlement into a permanent game unlock without a separate product decision.

## Player-facing offer rules

1. Make the base game loop playable without subscribing or buying. Present a Plus offer as an optional platform choice at a relevant, calm moment, with a clear close action.
2. State the platform-controlled benefit accurately. Do not imply that Plus guarantees better matchmaking, an exact future price, a guaranteed creator reward, or a player-specific payout.
3. Before a Robux product prompt, display the user's current product price and the exact deterministic benefit. Use [[Shops and Purchase Handling]] and [[Workflow - Implement a Server-Authoritative Shop]].
4. When the Roblox Plus subscription prompt closes, show “checking subscription” until the server confirms `HasRobloxSubscription`; then show the eligible in-experience state. For false, unavailable, or unchanged status, keep the original game path usable.
5. If a design uses membership origin or tenure, request only the documented `IsOriginExperience` and conditional `StartTime` details. Use them for a disclosed optional feature, not to infer a player's full Roblox-wide subscription history, Creator Rewards payout, or a new-subscriber status from a nil date. Require a server-confirmed active property before any reward.

Treat origin and tenure as sensitive account information. Read it only for a feature that needs it, compute any threshold in memory, and do not put `StartTime`, origin history, or account-wide subscription observations in routine logs, player analytics, or persistent profiles. If a qualifying feature needs a durable unlock, persist the minimum reward marker and policy revision, not the exact date or raw detail dictionary.
6. For transfers, clearly show recipient and amount before the Roblox-controlled confirmation; follow [[Workflow - Implement and Verify Roblox Robux Transfers]]. Do not present transfer money as buying an item unless a separate compliant reward exists.
7. Use text and focus for information on touch, desktop, and controller. Do not rely on a color flash, sound, countdown, or animation to describe price or subscription status. Give players a way to dismiss the offer without losing normal progress.

## Measure outcomes without forecasting

Track in-game exposure and player actions separately from platform-earned amounts:

- Experience events may record offer shown, prompt opened, prompt closed/attempted, server-confirmed subscription state change, product receipt saved, and transfer receipt processed. Prefer aggregate or pseudonymous measurements; do not log age, parent status, raw Robux balances, or unnecessary identity data.
- Use Creator Hub's Roblox Plus earnings page for actual program attribution and payments. Creator Hub says earnings can be tracked for subscribers acquired by the in-game prompt, in-game Robux transfers, and qualifying private-server time, including eligible users who join from outside the experience. An in-game “minutes played” or “prompt clicked” metric is not proof of the payout.
- Compare cohorts and time periods without claiming the Plus prompt caused retention or revenue. Separate purchase conversions, subscriber signups, private-server eligibility, transfer volume, and Creator Rewards results.
- Recheck official program terms before each release. Keep the current 10–20% discount, 250/750 signup amounts, 60-day hold, private-server thresholds, and transfer split date-stamped rather than embedding them as permanent rules.

See [[Analytics Events and Decision Loops]], [[Retention and Ethical Progression Design]], [[Passes Developer Products Subscriptions and Creator Rewards]], and [[Roblox Platform Robux Transfers]]. Follow [[Workflow - Promote Roblox Plus Offers Responsibly]] and review [[Roblox Plus Offer Review Matrix]]. All review cases are planned and unrun.

**Back:** [[Business Index]]
