---
tags: [roblox, business, subscriptions, pricing, testing, ui, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionState
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionExpirationReason
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionPaymentStatus
  - https://create.roblox.com/docs/studio/testing-modes
---
# Roblox Subscription Offer Card Test Matrix

Planned and unrun cases for [[Workflow - Build and Verify a Roblox Subscription Offer Card]]. Use an isolated test experience, disposable profiles, and platform-supported test accounts. Do not make a live purchase, cancel a real player's plan, inspect private payment details, or change a production subscription to run this matrix. Capture build revision, product type/payment method, platform/device, redacted subscription ID, expected/actual status, API error category, screenshots, and server evidence.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| SUBCARD-01 | Load a Robux-priced subscription in a client-context Script | Product info returns localized display price and period without a hard-coded amount | API fields, card capture |
| SUBCARD-02 | Load a local-currency subscription in a supported test context | Card uses returned localized currency price and period, not a Robux amount | Payment method, returned display text |
| SUBCARD-03 | Run display-info fetch from the server | Client-only API call is rejected or not attempted server-side; no server guessed-price fallback appears | Script context, error handling |
| SUBCARD-04 | Product info returns a no-specific-price string for an unsupported country | Card uses the returned text or approved generic checkout disclosure without inventing a number | Sanitized response, card text |
| SUBCARD-05 | Product-info call errors or a field is missing/malformed | Card displays a readable unavailable state and does not start from a fabricated price/duration | Error category, disabled/retry state |
| SUBCARD-06 | Load a plan with a long name and description on a narrow touch viewport | Name, recurring benefit, price, and period wrap without clipping | Device screenshot, text bounds |
| SUBCARD-07 | Load an inactive/off-sale plan in the server catalog | Subscribe action is unavailable while existing subscribed state remains separately checkable | Catalog state, card state |
| SUBCARD-08 | Start PromptSubscriptionPurchase from the offer action | Correct subscription ID reaches the platform prompt; card suppresses duplicate activation | Prompt event, subscription key, UI |
| SUBCARD-09 | Close the prompt with didTryPurchasing false | Card returns from prompt state without grant or failed-payment claim | Event args, unchanged entitlement |
| SUBCARD-10 | Close the prompt with didTryPurchasing true but delay status update | Card shows verification pending and waits for server status; no benefit is granted from the event | Prompt event, status query timeline |
| SUBCARD-11 | Buy through a supported platform flow outside the experience, then rejoin | Server join status check grants the configured benefit even without an in-game prompt intent | Join trace, status response, benefit flag |
| SUBCARD-12 | GetUserSubscriptionStatusAsync returns IsSubscribed true and IsRenewing true | Server enables configured active benefits and shows renewal state accurately | Status response, profile marker, UI |
| SUBCARD-13 | Status returns IsSubscribed true and IsRenewing false | Current-term benefits remain active; card communicates renewal off without inventing an expiry date | Status response, benefit access, text |
| SUBCARD-14 | GetUserSubscriptionStatusAsync returns IsSubscribed false after a verified term end | Only subscription-dependent benefits are removed; earned and permanent pass entitlements remain | Before/after profile, entitlement diff |
| SUBCARD-15 | GetUserSubscriptionStatusAsync errors during join | State remains unknown/retryable; no new grant or unsupported revocation occurs | Error trace, previous profile state, UI |
| SUBCARD-16 | Fire UserSubscriptionStatusChanged repeatedly for the same subscription | Server rechecks current status and benefit mutation is idempotent | Event IDs, status calls, profile revisions |
| SUBCARD-17 | A client submits a forged subscription ID, price, IsSubscribed flag, or benefit list | Server uses its catalog and platform status; forged data cannot grant access | Remote payload, validation, profile snapshot |
| SUBCARD-18 | Switch subscription payment type for new users while an older subscriber remains | Existing users retain their original payment method and entitlement behavior; new card uses current details | Test account status, product info, UI |
| SUBCARD-19 | Compare Robux and local-currency plan disclosures | Robux plan shows Regional Pricing caveat/current personalized price; local-currency plan does not claim Regional Pricing | Product setup, card text |
| SUBCARD-20 | Review price change or increase notice rules in a release checklist | Current Creator Hub constraints are verified and not presented as fixed UI constants | Dated dashboard source, checklist |
| SUBCARD-21 | Navigate with controller and close prompt, then refresh status | Focus returns to the same offer/status and no color/audio-only state is required | Focus trace, screenshots |
| SUBCARD-22 | Review analytics after prompt, renewal, cancellation, query error, and refund | Aggregate status and platform outcomes are recorded without payment details, exact history, or account location | Event schema, redaction review |
| SUBCARD-23 | Take a plan off sale while an existing test subscriber remains active | Card hides new sale action while server entitlement follows current paid-term status and Creator Hub renewal choice | Dashboard/test catalog state, status, UI |
| SUBCARD-24 | Review active subscription analytics for new, renewed, resurrected, canceled, platform, and estimated revenue | Dashboard definitions are attributed to the current period and are not confused with individual entitlement proof | Dated report view, metric definitions |
| SUBCARD-25 | Status is active with renewal off and details report SubscribedWillNotRenew with ExpireTime present or NextRenewTime nil | Card keeps ongoing access, shows renewal off, and displays only the available expiry date | Status/detail fields, date label, benefit state |
| SUBCARD-26 | Details report SubscribedRenewalPaymentPending with NextRenewTime in the past | Card shows renewal processing rather than expired; ongoing access follows IsSubscribed, while a per-cycle durable/currency grant waits for Paid history | State/status snapshot, date formatting, reward gate |
| SUBCARD-27 | Details report Expired with an ExpirationReason | Card removes ongoing access only after successful inactive status and maps the reason to approved player-facing copy | State, reason mapping, status, UI |
| SUBCARD-28 | Details report NeverSubscribed and nil date fields | Card displays not subscribed with no invented renewal/expiration date | Details fields, card capture |
| SUBCARD-29 | Details request errors, returns an unknown future enum, or conflicts with successful status | Show unknown detail/date; current successful IsSubscribed result remains the access input; no false expiration or grant | Both query results, UI state, profile diff |
| SUBCARD-30 | Read payment history containing Paid and Refunded cycles | Parse CycleStartTime/CycleEndTime/PaymentStatus newest-first and expose only the minimum data required by the authorized server workflow | Redacted rows, order, retention policy |
| SUBCARD-31 | Renewal is pending and its current cycle is absent from payment history while status still says IsSubscribed=true | Ongoing access remains status-based; no new durable item or currency benefit is granted for the unconfirmed cycle | State/status/history, reward journal, access check |
| SUBCARD-32 | Creator is not affiliated with the subscription product or requests data beyond the documented history window | Handle current-only/empty history limits and the one-year window without treating the response as a full transaction ledger | Authorization context, returned scope, fallback state |

All 32 SUBCARD cases remain planned/unrun. Creator Hub payment availability, country eligibility, subscription prices, payout/hold rules, and dashboard reporting can change; verify current platform information when implementation is authorized.

**Back:** [[Business Index]]
