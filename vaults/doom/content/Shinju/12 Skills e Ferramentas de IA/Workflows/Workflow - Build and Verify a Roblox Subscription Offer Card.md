---
tags: [workflow, roblox, subscriptions, pricing, ui, accessibility, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionState
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionExpirationReason
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionPaymentStatus
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Workflow - Build and Verify a Roblox Subscription Offer Card

## Goal

Build a clear in-game subscription card that uses Roblox's localized product information and prompt, while granting recurring benefits only from server-verified subscription status. Use [[Roblox Subscription Offer Cards and Entitlement State]], [[Passes Developer Products Subscriptions and Creator Rewards]], and [[Roblox Subscription Offer Card Test Matrix]].

## Tools

- Roblox Studio with client/server testing and supported device emulation
- MarketplaceService subscription product-info, prompt, status, and status-changed APIs
- Server-owned subscription catalog and session-locked player profile
- [[UI Foundations and Responsive Layout]], [[Gamepad and Console UI Navigation]]
- Separate test experience, disposable profiles, server status traces, screenshots, and [[Roblox Playtest and Tuning Run Log Template]]

## Steps

1. **Define the subscription promise.** Map SubscriptionId to exact recurring benefits, product type, duration, platform consistency, and any separately permanent legacy pass benefit. **Done when:** each offer has distinct value and no mutually exclusive tier assumption or extra post-purchase task.
2. **Check the current platform contract.** Verify sale state, payment type, supported platforms/countries, price-edit rules, and current subscription guideline text in Creator Hub. **Done when:** the design records its check date and describes mutable restrictions without hard-coding them into client logic.
3. **Load display information on the client.** Use GetSubscriptionProductInfoAsync from a client-context Script. Show the returned DisplayPrice and DisplaySubscriptionPeriod exactly, with safe handling for unsupported-region text and API errors. **Done when:** no client card guesses a price, currency, or cadence.
4. **Build the card states.** Implement LoadingOffer, OfferReady, PriceUnspecified, unavailable/error, PromptOpen, VerificationPending, Subscribed, SubscribedNoRenewal, RenewalPaymentPending, Expired, NeverSubscribed, and StatusUnknown. **Done when:** every transition is readable, missing dates stay absent, and the prompt event cannot set subscribed state.
5. **Prompt from user action.** Use PromptSubscriptionPurchase with the local Player and server-approved SubscriptionId; connect PromptSubscriptionPurchaseFinished only to local prompt state and a later status refresh. **Done when:** duplicate activation is suppressed and focus returns after closure.
6. **Check status and optional lifecycle details on the server.** Query GetUserSubscriptionStatusAsync on join and after UserSubscriptionStatusChanged; use IsSubscribed for ongoing access and IsRenewing for renewal intent. If the UI needs a next-renewal or expiry label, call server-only GetUserSubscriptionDetailsAsync and map only its documented SubscriptionState/date fields. **Done when:** off-experience purchases reconcile on join, missing dates stay hidden, and the client cannot grant or revoke an entitlement.
7. **Gate cycle-based durable rewards on payment history.** If the product grants an item or currency for each paid cycle, use the server-side GetUserSubscriptionPaymentHistoryAsync result and require a current-cycle PaymentStatus of Paid; handle renewal processing where status remains subscribed but the pending history row is absent. **Done when:** ongoing access and per-cycle rewards use distinct rules and no pending/unavailable history creates a duplicate or unconfirmed grant.
8. **Persist benefit changes safely.** Apply status-based access flags through the profile session lock and serialized mutation path; make duplicate events idempotent and revoke only subscription-dependent access after verified inactive status. **Done when:** repeated checks do not duplicate rewards or erase permanent/earned assets.
9. **Support the required screen behavior.** Show exact benefit, localized price/cadence, lifecycle state/date only when documented and present, dismissal, touch targets, safe-area layout, and stable controller/keyboard focus. **Done when:** the card remains usable on all supported input modes and does not direct players to buy elsewhere.
10. **Add aggregate observability.** Use Creator Dashboard subscription metrics for aggregate business review and [[Roblox Subscription Webhook Delivery and Reconciliation]] for authenticated operational event intake. Treat neither as per-user gameplay entitlement proof. **Done when:** no payment details, full history, location, or client status claim enters gameplay analytics.
11. **Verify the planned matrix.** Execute applicable rows of [[Roblox Subscription Offer Card Test Matrix]] in an isolated test experience. **Done when:** each executed row has a build revision, device, expected/actual result, and evidence; unsupported platform/account scenarios remain explicitly unrun.

## Quality checks

- Current localized price and period text come from GetSubscriptionProductInfoAsync on the client.
- The Roblox prompt owns checkout; prompt-finished is not successful payment proof.
- The server verifies status on join and after subscription-status change notifications.
- Active subscription benefits remain through the paid term even when renewal is off.
- GetUserSubscriptionDetailsAsync is supplemental server-side lifecycle detail; nil dates are valid and do not override a successful current status result.
- A renewal-payment-pending state can have a past NextRenewTime and IsSubscribed=true; do not mislabel it expired.
- Per-cycle durable item/currency rewards require a confirmed Paid history entry; ongoing access and cycle rewards have separate rules.
- Status API errors produce Unknown and retry rather than false grant or immediate revocation.
- The Beta Open Cloud subscription lookup is optional backend support evidence; it does not replace the active-player MarketplaceService check or profile lock.
- Inactive subscription benefits do not erase permanent pass or earned entitlements.
- Current active/off-sale state and mutable price rules are checked in Creator Hub.
- Price, period, benefit, focus, and dismissal remain readable across touch, desktop, and console.
- The offer does not direct users to buy on another platform or imply a one-time payment.

## Pitfalls

- Using a static price or assuming the same subscription price is shown to every user.
- Showing a local-currency amount on a platform or country where the plan cannot be bought.
- Treating PromptSubscriptionPurchaseFinished.didTryPurchasing as IsSubscribed.
- Granting an experience benefit from client state or a prompt animation.
- Removing access immediately when renewal is canceled even though the paid term remains active.
- Treating renewal-payment-pending, a missing date, or an absent pending history row as a confirmed expiration or paid cycle.
- Treating payment-cycle timestamps as a documented webhook event ID or an event-order guarantee.
- Reusing developer-product PurchaseId logic for subscription entitlement, or treating a subscription as a permanent pass.
- Deleting or taking a plan off sale without checking existing subscriber renewal and refund consequences.
- Recording local currency, payment history, or account location in general gameplay analytics.

## Lessons from tests


**Back:** [[Workflow Index]]


