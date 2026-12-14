---
tags: [roblox, game-systems, shops, purchases, pricing, testing, ui, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/studio/testing-modes
---
# Robux Shop Price Display Test Matrix

These cases are planned and unrun for [[Workflow - Build a Personalized Robux Shop Product Card]]. Use an isolated test experience and disposable profiles. Never spend live Robux or mutate production profiles for these checks. For each case, record build revision, product type, test account category without economic-location details, device/input mode, expected and actual state, redacted server evidence, and screenshots. If a platform prompt or receipt cannot be safely exercised, mark it unavailable/unrun rather than counting a mock as proof.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| SHOPPRICE-01 | Open a developer-product card on two eligible test accounts with different effective prices | Each local card shows its own current PriceInRobux; neither user's display data is shared | Redacted account labels, product type, displayed values, client traces |
| SHOPPRICE-02 | Open a pass card with a current personalized price | The card uses Enum.InfoType.GamePass and shows the returned effective price | API route, card capture, prompt comparison where safe |
| SHOPPRICE-03 | Open a developer-product card with a valid runtime price | The card uses Enum.InfoType.Product and shows the returned effective price | Product ID, API response subset, card capture |
| SHOPPRICE-04 | Run Creator Hub Dynamic Price Check with a pinned test price or location | Every dynamic price label follows the test change; no hard-coded Robux text remains | Check configuration, screenshots before/after |
| SHOPPRICE-05 | Rejoin during a Creator Hub price test | The rejoined user sees the current test-group price for each offer | Rejoin state, redacted account cohort, displayed price |
| SHOPPRICE-06 | Product-info request throws, times out, or returns no usable item | Card shows PriceUnavailable, offers retry, and does not display a guessed price | Error category, state transition, disabled action |
| SHOPPRICE-07 | ProductInfo has no valid PriceInRobux | Card does not substitute global default or stale price and does not prompt from the unavailable state | Sanitized response shape, card capture |
| SHOPPRICE-08 | Response omits UserBasePriceInRobux or PriceDiscountDetails | Price remains usable if valid; unsupported discount decoration is omitted | Field-presence case, card capture |
| SHOPPRICE-09 | Response contains a valid RobloxPlusSubscription discount entry | Card shows the effective price first and only a supported secondary detail | Sanitized fields, text hierarchy |
| SHOPPRICE-10 | Response contains malformed discount detail values | UI ignores the invalid optional details without crashing or inventing a savings claim | Sanitized field validation, fallback capture |
| SHOPPRICE-11 | Request a nonexistent product ID | Error is contained; the card remains unavailable and no unrelated catalog item is displayed | Product type/ID, error handling, unchanged catalog |
| SHOPPRICE-12 | Refresh an open card while the old displayed price is present | Old number is marked stale and cannot start a prompt until refresh completes | State trace, button status, capture |
| SHOPPRICE-13 | Close and reopen the shop after the session's product data changes | The card refreshes for the local user and does not use cross-session stored pricing | Session trace, refresh result |
| SHOPPRICE-14 | Alter a client request to submit a fake price, discount, reward, quantity, or recipient | Server fulfillment still resolves from the product catalog and receipt; forged values grant nothing | Remote payload, server catalog result, profile snapshot |
| SHOPPRICE-15 | Close the developer-product prompt without a receipt | UI returns from PromptClosed to waiting/ready; it does not claim purchase or grant | Prompt event, receipt state, profile before/after |
| SHOPPRICE-16 | Close a pass prompt and delay entitlement verification | UI does not show the pass benefit until the server verifies ownership | Prompt state, server ownership result, entitlement state |
| SHOPPRICE-17 | Deliver one valid developer-product PurchaseId twice | One durable reward and marker exist; replay does not grant a second reward | Redacted PurchaseId, profile revisions, handler result |
| SHOPPRICE-18 | Deliver an unknown ProductId receipt or fail the profile save | Receipt stays unresolved/retryable and no client-selected fallback reward appears | Product route, save outcome, receipt result |
| SHOPPRICE-19 | Transfer a managed-price-derived item as a gift when sender level is lower than recipient | Proposed default denies before reservation and displays a generic eligibility reason | Fresh lookup outcome, journal state, UI text without numeric levels |
| SHOPPRICE-20 | Gift the same managed-price-derived item when sender level equals or exceeds recipient | Proposed default allows eligibility to continue to recipient review, subject to all other policies | Fresh lookup outcome, paid-item policy, review state |
| SHOPPRICE-21 | Offer a managed-price-derived item in a symmetric trade with equal then unequal fresh levels | Equal levels may continue; unequal levels are denied before reservation | Both lookup outcomes, journal/revision state |
| SHOPPRICE-22 | Make GetUsersPriceLevelsAsync fail or return missing/invalid party data | Affected transfer fails closed; item stays with owner and UI does not expose numeric levels | Error category, unchanged profiles, generic reason |
| SHOPPRICE-23 | Allow price levels but deny IsPaidItemTradingAllowed for one participant | Paid-item policy still blocks the transfer; price-level eligibility cannot override it | Both policy results, price-level check, no reservation |
| SHOPPRICE-24 | Use a narrow touch viewport and enable larger text | Reward, current price, status, and action wrap without clipping or unsafe overlap | Device mode, screenshot, focus/action result |
| SHOPPRICE-25 | Navigate the card grid with controller, then close a prompt or trigger a fetch error | Focus order remains stable and returns to the same offer; status is not color-only | Focus trace, state capture, controller input |
| SHOPPRICE-26 | Compare offer impressions, prompt attempts, receipt outcomes, display failures, transfer outcomes, and layout errors | Metrics are coarse and server-confirmed where required; raw account location, numeric PriceLevel, and full receipt IDs are absent | Event schema, redaction review, sample logs |

All 26 cases remain planned/unrun. A test account or mocked price response does not prove live price optimization; Creator Hub's Dynamic Price Check and an isolated supported purchase path should be recorded separately when available.

**Back:** [[Game Systems Index]]
