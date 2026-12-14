---
tags: [workflow, roblox, business, monetization, managed-pricing, price-optimization, analytics]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/production/monetization/subscriptions
---
# Workflow - Run and Review a Roblox Price Optimization Test

## Goal

Prepare, run, and review a Creator Hub Managed Pricing price-optimization test for passes or developer products using current dynamic display prices and a dated decision record. Do not treat the test as a guarantee of revenue lift or a replacement for server-side fulfillment. Use [[Roblox Managed Pricing Price Optimization Playbook]] and [[Roblox Price Optimization Review Matrix]].

## Tools

- Roblox Creator Hub Monetization → Managed Pricing, with current test and review reporting
- Current Creator Hub price-optimization and regional-pricing documentation
- Pass analytics and Developer Product analytics
- [[Personalized Robux Shop Product Cards]], [[Roblox Plus Monetization and Player Offers]], and the current shop build/revision record
- A dated price-test worksheet, report snapshots, and [[Roblox Playtest and Tuning Run Log Template]]

## Steps

1. **Verify current eligibility.** Confirm the selected items are developer products or passes and review current volume guidance using the prior 30-day transaction totals. Treat 60,000 as Creator Hub's current rule-of-thumb guidance, not a guaranteed eligibility threshold. **Done when:** the owner records current eligibility, volume, and any reason to defer a low-volume test.
2. **Prove display prices are dynamic.** Run Creator Hub Dynamic Price Check with a pinned price or location for safe test accounts. Inspect every relevant card and sales surface. **Done when:** each in-experience numeric price responds to the check and any hard-coded labels are fixed before the optimization run.
3. **Freeze the test scope.** List all intended pass and developer-product IDs, deliberate exclusions, catalog revision, current baseline, sale/event context, and owner. Include all products where practical, as Creator Hub recommends. **Done when:** product scope is approved and no selected item needs a price edit during the test.
4. **Write the experiment question.** State the pricing decision the test should inform, the audience/product context, and the observations that would change the decision. Do not choose a winner or promised lift in advance. **Done when:** the hypothesis and decision criteria are dated before test start.
5. **Start the Creator Hub test.** Use Monetization → Managed Pricing, confirm product scope, and start the test. Record the date and expected check-in, but do not treat the estimated three-week duration as a completion guarantee. **Done when:** Creator Hub shows the test running and the decision record has the current test status.
6. **Monitor without intervening.** Let Creator Hub assign cohorts and prices; users see test prices after rejoining. Do not infer or expose a user's cohort and do not edit test product prices. **Done when:** the test status and any operational issue are recorded without changing test scope or claiming early success.
7. **Handle a stop deliberately.** If stopping is necessary, use Creator Hub's Stop test action and verify the displayed prices returned to the original values. **Done when:** the reason, date, current status, and price restoration are documented; no receipt or entitlement is altered.
8. **Review the completed report.** Record the test and product scope, recommendation categories, approximate impact, conversion, paying users, sales, and the current glossary definitions. Read the four-week review report separately from the test period. **Done when:** the result is interpreted with its denominator, period, and product set, not as a universal or guaranteed forecast.
9. **Apply or retain prices.** Use the current Review & Apply prices flow and obey the current Creator Hub's positive-incremental-total-revenue gate. Record applied, unchanged, or stopped decisions and schedule the post-apply price-review window. **Done when:** every change has a dashboard-confirmed state, date, revision, and reason.
10. **Run the safe review matrix.** Execute applicable rows of [[Roblox Price Optimization Review Matrix]] with dated evidence; keep inaccessible dashboard or transaction cases unrun. **Done when:** every executed case has expected/actual state and screenshots or report evidence, with no live purchase or unverified result implied.

## Quality checks

- The current Creator Hub page is checked before a run; mutable dashboard terms are date-stamped.
- The products are supported types, and subscription products are excluded.
- Dynamic Price Check passes before price optimization starts.
- Price scope and baseline are recorded; no test product is repriced while the test is active.
- Rejoin behavior, approximate test duration, stop/revert behavior, and review-period definitions are recorded accurately.
- Creator Hub recommendations and the positive incremental total revenue gate are treated as platform-owned.
- Reports preserve product scope, period, denominator, catalog/UI revision, and relevant event context.
- Player-level location, cohort, numeric PriceLevel, and exact purchase history are not added to analytics.
- A price change is not reported as a guaranteed lift; receipt grants and entitlements remain on their own server-authoritative paths.

## Pitfalls

- Treating 60,000 transactions as a hard universal minimum rather than current Creator Hub guidance.
- Starting before every in-experience price display is dynamic.
- Editing a tested product's price during an active experiment.
- Applying conversion rate alone without total revenue or the report's defined review period.
- Confusing Roblox Plus discount details or regional prices with optimization price groups.
- Assuming a three-week estimate is an exact end date or that recurring tests follow a fixed calendar.
- Stopping a test and assuming that it refunds purchases; the documented effect is price reversion.
- Treating approximate revenue impact as a guarantee or adding the estimate to unrelated creator payout programs.
- Logging a user's experimental group, economic location, or numeric price level.

## Lessons from tests


**Back:** [[Workflow Index]]
