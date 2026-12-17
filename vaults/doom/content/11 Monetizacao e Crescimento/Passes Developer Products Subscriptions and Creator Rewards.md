---
tags: [roblox, business, monetization, passes, subscriptions]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/creator-rewards
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/price-optimization
---
> [!tip] Updated guide: [[Monetization and Economy Guide (2026)]]
# Passes, Developer Products, Subscriptions, and Creator Rewards

Choose a product by the promise it makes and how often it can be purchased. Roblox describes passes as one-time purchases for lasting privileges, developer products as repeat purchases, and subscriptions as auto-renewing monthly benefits. This note was checked against Creator Hub on 2026-11-01; confirm current platform terms before release. [Passes](https://create.roblox.com/docs/production/monetization/passes) · [Developer products](https://create.roblox.com/docs/production/monetization/developer-products) · [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)

## Match product to benefit

| Product | Purchase pattern | Good fit | Implementation concern |
|---|---|---|---|
| Pass | One time | Permanent access or benefit | Check ownership on join and grant the benefit on the server |
| Developer product | Repeatable | Consumable currency, continue, or temporary boost | Grant only from the server receipt handler; process receipts safely |
| Subscription | Auto-renewing monthly | Ongoing benefits for the full paid term | State price and duration; entitlement is conditional on the active subscription |

Do not sell the same promise under confusing product types. A subscription benefit that lasts only while subscribed must be revoked when entitlement ends. A durable entitlement should be modeled and granted accordingly.

## Current platform constraints

Creator Hub says cross-game sales of passes and developer products are disabled starting May 30, 2026. That effective date has passed; treat cross-game sale dependencies as unavailable for new designs, and check the current dashboard for any legacy-product handling. This is an inference from the published effective date, which the current pages still phrase prospectively. [Passes](https://create.roblox.com/docs/production/monetization/passes) · [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)

Subscriptions can be priced in Robux or local currency. They auto-renew, can be owned simultaneously rather than as mutually exclusive tiers, and Robux-priced plans have regional pricing enabled by default. Give the same plan benefits across platforms, state its price and duration, honor benefits for the full paid term, and do not direct players in-app to buy elsewhere or gate paid benefits behind extra requirements. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)

## Safe purchase flow

1. Define a stable product ID and a server-side reward function for it.
2. Show the player the real price and a plain description of the outcome before prompting.
3. For a pass, check current ownership when the player joins and after a successful purchase prompt; apply privileges on the server.
4. For a developer product, use the current MarketplaceService receipt-processing API documented by Roblox (for example, ProcessReceipt where applicable). Grant from the receipt, not from a client prompt-finished event.
5. Choose one server receipt pattern: `MarketplaceService.ProcessReceipt` returns `Enum.ProductPurchaseDecision.PurchaseGranted` or `Enum.ProductPurchaseDecision.NotProcessedYet`; `MarketplaceService:BindReceiptHandler(Enum.ReceiptType.DeveloperProduct, ...)` returns `Enum.ReceiptDecision.Processed` or `Enum.ReceiptDecision.NotProcessedYet`. Do not mix the enums or register duplicate grant paths for the same receipt. Make the selected handler idempotent by `PurchaseId`, and only acknowledge after the durable grant succeeds.
6. Persist purchase-derived entitlements in the server-owned data model when the game needs its own history. Roblox documentation notes that creators must track product and purchase information they need.
7. Test retry, duplicate delivery, player leaving during purchase, failed data writes, and rejoining before release.

For displayed catalog details, use the current `MarketplaceService:GetProductInfoAsync()` API; the API reference marks `GetProductInfo()` deprecated. If price optimization is enabled, Roblox says the display-price script should run on the client so the player sees their personalized price. The server still treats the Roblox receipt as the grant authority. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Passes](https://create.roblox.com/docs/production/monetization/passes) · [Developer products](https://create.roblox.com/docs/production/monetization/developer-products)

Current API options can change. Check [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) and the current developer-product documentation before choosing the receipt handler. Never treat a local UI message as proof that Robux was charged or a reward granted.

## Fair offer design

- State what changes in play, whether the benefit is permanent, and any important limits.
- Keep the core loop understandable and enjoyable without requiring a purchase.
- Avoid false scarcity, misleading countdowns, or claims that an offer is nearly sold out when that is not true.
- For paid random rewards, use Roblox's current randomized virtual item policy and eligibility APIs; requirements vary by product and location. [Monetization and policy](https://create.roblox.com/docs/production/monetization)
- Check offers on each supported device and local price presentation.

## Creator Rewards and the old Premium payout label

As checked on 2026-11-01, Roblox's Creator Rewards page says Engagement-Based Payouts and Creator Affiliate programs have been discontinued and replaced by Creator Rewards. Daily Engagement currently pays 5 Robux when an Active Spender accumulates at least 10 minutes in one of their first three experiences that day. An Active Spender has at least $9.99 USD of qualifying purchases in the past 60 days and is not a New or Reactivated User during that period.

Audience Expansion currently pays a 35% share of the first $100 in a qualifying New or Reactivated User's purchases during their first 60 days, when the user is attributed through an eligible share link, direct link, or exact-name search path, plays for at least 10 minutes that day, and the experience maintains an average of at least 100 DAU for 60 days. The account must meet current ID-verification and good-standing rules; group experiences have a group-revenue permission requirement. The program excludes artificial engagement and duplicate-account farming. Check current Creator Dashboard eligibility and the [Creator Rewards terms](https://create.roblox.com/docs/creator-rewards) before making plans. These rules are not an earnings forecast; don't manipulate playtime or referrals to chase rewards.

See [[Currency and Virtual Economy]], [[Shops and Purchase Handling]], [[Paid Random Items and RNG Policy]], and [[Retention and Ethical Progression Design]].

For the current Roblox Plus subscriber discounts, in-game signup incentive, paid private-server earnings, transfer share, and optional offer flow, see [[Roblox Plus Monetization and Player Offers]] and [[Workflow - Promote Roblox Plus Offers Responsibly]]. These terms are dated and do not guarantee a particular player's payment or experience earnings.

For the separate Managed Pricing price-optimization test lifecycle, including dynamic-price readiness, current volume guidance, test/review reporting, and subscription exclusion, use [[Roblox Managed Pricing Price Optimization Playbook]], [[Workflow - Run and Review a Roblox Price Optimization Test]], and [[Roblox Price Optimization Review Matrix]].

For in-game subscription price/period cards and recurring server entitlements, see [[Roblox Subscription Offer Cards and Entitlement State]], [[Workflow - Build and Verify a Roblox Subscription Offer Card]], and [[Roblox Subscription Offer Card Test Matrix]]. Subscription prompts are not developer-product receipts; verify current status on the server.

**Back:** [[Business Index]]



