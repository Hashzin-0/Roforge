---
tags: [roblox, business, monetization, managed-pricing, price-optimization, analytics]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
---
> [!tip] Updated guide: [[Monetization and Economy Guide (2026)]]
# Roblox Managed Pricing Price Optimization Playbook

This playbook covers Roblox's Creator Hub workflow for testing and reviewing prices on developer products and passes. It does not set prices, run an experiment, or promise revenue growth. Roblox controls cohort assignment, test prices, and current dashboard operations. Check the live Creator Hub page before each test because eligibility, reports, and the interface can change.

## Separate the pricing concepts

| System | What it changes | How to reason about it |
|---|---|---|
| Price optimization | Tests different price points for a developer product or pass across user groups, then reports recommendations | Use the Managed Pricing test and review workflow. Only developer products and passes are eligible; subscriptions are not. |
| Regional pricing | Adjusts a selected item's price for a user's economic location | This can vary per user even outside an optimization test. Display current runtime prices dynamically. |
| Roblox Plus discount | Changes the price eligible Plus subscribers see for supported purchases | Use current per-user product information and optional returned discount details. It is not the optimization cohort or creator reward. |
| Experience fulfillment | Grants a pass entitlement or a developer-product receipt reward | Price experiments do not replace server ownership checks or durable PurchaseId-based receipt processing. |

Price optimization is part of Managed Pricing, which combines price testing and regional price management. Keep report interpretation scoped to the tested product set and period; do not mix Creator Rewards, subscription payouts, Robux transfers, or in-game currency value into product-price revenue. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization) · [[Roblox Plus Monetization and Player Offers]] · [[Shops and Purchase Handling]]

## Readiness before starting

1. **Check eligibility and volume.** Only developer products and passes can be optimized. Roblox says a successful test needs enough transactions for significant data and that, in most cases, this means at least 60,000 product transactions in the previous 30 days. This is guidance, not a universal guarantee or a minimum account entitlement. Use the current Pass analytics and Developer Product analytics totals. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization)
2. **Make prices dynamic first.** Use the Creator Hub Dynamic Price Check before starting. It can pin a fake Robux price or economic location for up to five test accounts. Confirm every in-game label follows the changed runtime product data. A hard-coded label prevents optimization from collecting complete price-display evidence. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization) · [[Personalized Robux Shop Product Cards]]
3. **Choose the product scope.** Creator Hub recommends including all products for best results. Record the products and pass IDs selected, current catalog revision, test owner, and any deliberate exclusions. Do not change the price of a product while its test is running; Creator Hub lists that as a limitation. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization)
4. **Write a neutral hypothesis.** State which price points are being compared and why, then list the evidence that would change the decision. Do not predeclare a winner, assume a percentage price change, or promise a specific lift.
5. **Record a baseline.** Snapshot the existing product scope, current global/base prices, date, recent transaction volume, shop-card build, major sale/events, and relevant reporting definitions. Keep personal account price, location, and price-level records out of the report.

## Test lifecycle

Creator Hub automatically assigns users to price groups and chooses the smallest cohort it considers suitable. Each group sees a different price while Roblox measures conversion. Users see test prices when they rejoin. The documentation describes an approximately three-week test, after which the Managed Pricing page updates and an email is sent. Treat the duration as an estimate; the current dashboard state and completion message are authoritative. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization)

1. Open the experience's Monetization → Managed Pricing page in Creator Hub.
2. Select the chosen developer products and passes, review the complete product set, and start the test.
3. Record the start date and expected review checkpoint. Do not edit prices included in a running test.
4. Let Roblox's cohort and price assignment run. Do not attempt to infer or expose a user's test group from shop behavior.
5. If stopping early, use Stop test in Creator Hub and verify the displayed prices returned to their original values. Roblox documents that stopping a test reverts the test products to original prices. Do not confuse that action with a receipt refund or an entitlement change.
6. When Creator Hub reports completion, inspect the recommendations, product scope, test period, reporting values, and approximate long-term revenue impact.
7. Use the Creator Hub Review & Apply prices flow to apply a chosen result. Roblox's documentation says optimized prices are applied only when the test results in positive incremental total revenue; follow the current dashboard's supported decision state and do not claim a local experiment can override it.
8. After applying, run a price review period and compare its reporting with the pre-test baseline. Record the follow-up window, catalog/UI revision, and resulting decision.

Roblox says price optimization tests recur automatically at least every 90 days, or sooner when prices may no longer be optimized. Record the current date and re-check the live configuration; do not treat that cadence as a fixed guarantee. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization)

## Interpret the report carefully

The current Creator Hub glossary defines:

- **Test period / price review period:** the price-optimization test or follow-up review window.
- **Paying users:** users who bought at least one tested product during that period.
- **Sales:** tested products sold during the period.
- **Revenue:** Robux spent on tested products during the four-week price-review period.
- **Approximate revenue impact:** projected long-term revenue increase if optimized prices are applied.
- **Tested-products revenue increase:** revenue for tested products shown to 98% of users during review.
- **Overall revenue increase:** combined revenue that includes the 2% of users shown original prices.
- **ARPPU:** average revenue per paying user during the review period.
- **Recommended price increase / decrease / no change:** counts of tested products in each recommendation category.

These definitions are date-sensitive; read the current dashboard glossary before comparing snapshots. A recommendation is not a promise that the product will earn more in a different season, cohort, or audience. Record the tested product set and review period alongside the report. [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization)

Use total revenue and the dashboard's incremental-revenue decision as the primary platform outcome. Read conversion, paying users, sales, total playtime, DAU, and ARPPU as context rather than substitutes for revenue. A conversion increase can coincide with lower revenue, and a higher ARPPU can come from a smaller payer group; the report's full product and period scope matters.

## Decision record and guardrails

For each run, retain a concise creator-side decision record:

- test ID or Creator Hub reference, start/completion/apply dates, selected product IDs, and catalog/shop build revision
- pre-test baseline scope and transaction-volume snapshot
- current recommendation category and approximate revenue impact per product set
- test and review-period report snapshots, with the reporting definitions used
- whether prices were applied, stopped, or left unchanged, with the creator's reason
- a dated post-apply review decision and any known season/event or catalog changes that limit comparison

Do not store an individual player's price group, economic location, numeric PriceLevel, or exact price history in gameplay analytics. Do not change prices mid-test, claim a causal result from unrelated changes, or describe an approximate forecast as guaranteed earnings. Do not repackage test prices as a paid randomized reward. For in-game product cards use [[Personalized Robux Shop Product Cards]]; for experience-owned grants use [[Roblox Purchase Receipt and Redeem Code Reward Delivery]].

## Verification boundary

This is an operations guide based on current published documentation. No Managed Pricing test was started, stopped, reviewed, or applied. No price was changed, no purchase was made, and no live dashboard/account data was accessed. Use [[Workflow - Run and Review a Roblox Price Optimization Test]] and the planned/unrun [[Roblox Price Optimization Review Matrix]].

**Back:** [[Business Index]]
