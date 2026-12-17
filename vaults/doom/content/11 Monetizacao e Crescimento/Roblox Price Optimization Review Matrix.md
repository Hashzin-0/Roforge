---
tags: [roblox, business, monetization, managed-pricing, price-optimization, testing, analytics]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/production/monetization/subscriptions
---
# Roblox Price Optimization Review Matrix

Planned, unrun review cases for [[Workflow - Run and Review a Roblox Price Optimization Test]]. They do not authorize starting or changing a live test. Use Creator Hub only when an account owner has chosen to run the experiment. Capture current documentation/dashboard date, test reference, product scope, catalog and UI revision, product transaction baseline, report period/definitions, and redacted evidence. Do not store player locations, price groups, or individual price histories.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| PRICEOPT-01 | Inspect a proposed test containing a subscription product | Subscription is excluded; only supported pass/developer-product items are selected | Product types, current limitation text |
| PRICEOPT-02 | Review prior 30-day sales below the current 60,000 transaction guidance | Record low-volume uncertainty and defer or document reason; do not claim a guaranteed platform cutoff | Dated transaction total, decision |
| PRICEOPT-03 | Review volume at or above current 60,000 guidance | Treat as current rule-of-thumb readiness evidence, not guaranteed significance or outcome | Dated total and documentation version |
| PRICEOPT-04 | Run Dynamic Price Check with a pinned Robux value on up to five test accounts | All relevant UI prices respond; hard-coded labels are found before test start | Test setup, UI screenshots, issue list |
| PRICEOPT-05 | Run Dynamic Price Check with a pinned economic location | Runtime price labels update dynamically, and no account location is copied into game analytics | Test type, redacted UI results, analytics schema |
| PRICEOPT-06 | Prepare test scope with all eligible products and passes | Scope matches Creator Hub's best-results guidance or lists deliberate exclusions | Product IDs, exclusions, catalog revision |
| PRICEOPT-07 | Attempt to change a selected product price during an active test | Owner follows the current limitation and does not edit that price until test is stopped/completed | Dashboard status, action blocked/deferred |
| PRICEOPT-08 | Start a test and revisit with a user who has not rejoined | Explain that users see test prices after rejoining; do not infer the user's cohort from the card | Start date, rejoin behavior note |
| PRICEOPT-09 | Check test after the approximate three-week point without completion notice | Continue to use Creator Hub status; do not mark complete from elapsed time alone | Dated status snapshot, communications |
| PRICEOPT-10 | Review a completion notice and current Managed Pricing page | Confirm exact test/product scope, recommendation, date, and completion before interpreting | Email/page status, report snapshot |
| PRICEOPT-11 | Stop an active test from Creator Hub | Product prices revert to original; the record does not claim refund or receipt reversal | Stop date, status, price display check |
| PRICEOPT-12 | Review a dashboard recommendation with negative or non-positive incremental total revenue | No unsupported price application is claimed; follow the current platform gate | Recommendation, dashboard state |
| PRICEOPT-13 | Review positive incremental total revenue and use Review & Apply prices | Applied state follows the dashboard's current supported action and is recorded with date/revision | Report and applied-state evidence |
| PRICEOPT-14 | Compare test period and four-week review-period revenue | The time windows stay distinct and use the current glossary's revenue definition | Dated period definitions and report views |
| PRICEOPT-15 | Review tested-products revenue increase and overall revenue increase | Explain the documented 98% tested-price and 2% original-price exposure definitions; don't combine them incorrectly | Glossary snapshot, selected report fields |
| PRICEOPT-16 | Compare conversion, paying users, sales, total playtime, DAU, revenue, and ARPPU | Metrics use current definitions and their denominators; conversion or ARPPU alone does not prove a win | Metric glossary and review notes |
| PRICEOPT-17 | Review recommendation counts for increase, decrease, and no change | Each category is recorded by tested product set and not generalized to untested offers | Recommendation totals and scope |
| PRICEOPT-18 | Observe an automatic recurring test notice or changed dashboard cadence | Record current platform timing; do not assume a fixed schedule beyond the documentation checked that day | Current timing text, review date |
| PRICEOPT-19 | Apply a price recommendation while a major sale, catalog revision, or UI change is also occurring | Decision record identifies confounding changes and schedules follow-up instead of attributing all movement to price | Event calendar, revisions, caveat |
| PRICEOPT-20 | Audit analytics and decision records after test review | Records contain aggregate scope/results but no player location, numeric price group, or individual price history | Event schema, redaction check |

All 20 PRICEOPT cases remain planned/unrun. Creator Hub reporting is mutable and platform-controlled. Do not start a live test or apply prices merely to complete this matrix.

**Back:** [[Business Index]]
