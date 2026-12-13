---
tags: [roblox, business, monetization, subscriptions, pricing, ui, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionState
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionExpirationReason
  - https://create.roblox.com/docs/reference/engine/enums/SubscriptionPaymentStatus
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Roblox Subscription Offer Cards and Entitlement State

This note covers a proposed in-game subscription card and server entitlement flow. Roblox subscriptions are recurring benefits, not permanent pass ownership or developer-product receipts. The platform controls checkout, renewal, cancellation, and payment. The data below was checked against Creator Hub on 2026-11-01; verify current rules and API fields before implementation.

## Product facts that shape the card

- Subscriptions renew monthly and can be priced in Robux or local currency. Robux-priced subscriptions have Regional Pricing enabled by default and cannot disable it; local-currency subscriptions do not use Regional Pricing. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- Subscription product details use MarketplaceService:GetSubscriptionProductInfoAsync(subscriptionId). The method returns a dictionary and includes whether the subscription uses Robux or local currency. The API reference states it returns a localized price, so call it from a client-context Script. The returned data includes display-ready price and period text; treat missing or unsupported-region values as unavailable and never substitute a guessed amount. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions) · [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- Current product-info fields include Name, Description, IconImageAssetId, SubscriptionPeriod, DisplayPrice, DisplaySubscriptionPeriod, and SubscriptionProviderName. DisplayPrice is localized with the appropriate currency symbol. In unsupported countries it may be text without a specific price. DisplaySubscriptionPeriod is localized period text such as “/month.” Pair the two returned strings for display rather than formatting a hard-coded currency or duration. [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- Creator Hub currently lists Robux subscription prices at 49 Robux or more. Local-currency subscriptions use five tiers: $2.99, $4.99, $7.99, $9.99, or $14.99. Their current platform and country availability is restricted and changeable; use the current Creator Hub table rather than embedding the country list in a client catalog. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- Creator Hub currently says a Robux subscription price can be changed once every 60 days; an increase takes effect only after Roblox gives users at least 30 days' notice. A local-currency subscription price cannot be edited; changing it requires deleting and recreating the subscription. Treat these as dated publisher rules, not client behavior. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- A game can have up to 50 subscriptions between active and inactive entries. Active subscriptions can be sold; inactive ones are unavailable. Taking a plan off sale lets the creator choose whether current subscribers may renew or have future renewals canceled. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- Subscription options should be distinguishable, with clear benefit, price, and duration. A single game does not support mutually exclusive Bronze/Silver/Gold-style subscription tiers; users can own multiple different subscriptions. Benefits must be consistent across platforms and honored for the full paid term. Do not direct players in-game to buy on another platform or add extra requirements after they have paid. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)

## Card and catalog contract

Keep an experience-owned catalog keyed by a stable OfferId and server-approved SubscriptionId. Provide the client only the display and prompt data needed for the selected offer:

| Field | Card behavior |
|---|---|
| OfferId / SubscriptionId | Stable catalog key and platform subscription ID. Resolve eligibility and benefits from server-owned configuration. |
| Name / icon | Prefer the current product-info name and approved icon, with a known fallback if the icon is missing. |
| Benefit summary | State the precise recurring benefit, limits, and duration. Keep permanent ownership benefits separate from subscription-only benefits. |
| DisplayPrice | Use the returned localized string exactly; do not parse it into a number, add a second currency symbol, or replace a no-specific-price message with a guessed value. |
| DisplaySubscriptionPeriod | Show the returned period text next to the price so recurring cadence is explicit. |
| Availability | Show only a current active offer that is configured for sale. Treat current catalog state and platform prompt response as final eligibility. |
| Status | Read server-confirmed subscription state. Distinguish active, active with renewal off, not subscribed, and unknown/error. |

Do not accept a client-supplied price, subscription status, benefit list, product type, or renewal state as authority. GetSubscriptionProductInfoAsync is display data; GetUserSubscriptionStatusAsync on the server is the per-user entitlement check. See [[Passes Developer Products Subscriptions and Creator Rewards]] and [[Roblox Managed Pricing Price Optimization Playbook]].

## Display and purchase states

1. **LoadingOffer** — load server-approved offer text and request current product info in a client-context Script.
2. **OfferReady** — show the exact benefit, DisplayPrice, and DisplaySubscriptionPeriod as returned. If the product is not currently for sale or the API errors, show an unavailable state.
3. **PriceUnspecified** — if DisplayPrice has no specific amount for the user's context, show the returned platform text or a clear “Price shown at checkout” explanation; do not invent an amount or block access to other game features.
4. **PromptOpen** — after the player activates the subscribe action, call PromptSubscriptionPurchase with the local Player and the selected SubscriptionId. Suppress duplicate activation and preserve UI focus.
5. **PromptClosed / VerificationPending** — PromptSubscriptionPurchaseFinished reports whether the user tried purchasing, not whether the subscription became active. It can take time for the subscription to register. Show a neutral verification state and refresh server status; do not show an entitlement or “payment failed” from this event alone. [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
6. **Subscribed** — server GetUserSubscriptionStatusAsync returns IsSubscribed true. Enable the configured ongoing subscription access. If the product also grants durable items or currency for each paid cycle, grant that cycle only after its payment-history entry reports Paid.
7. **SubscribedNoRenewal** — if IsSubscribed is true and IsRenewing is false, show current access with renewal disabled. Keep the benefit for the paid term. If the server successfully fetches the documented GetUserSubscriptionDetailsAsync response, show ExpireTime only when present; it can be nil when the subscription was not cancelled or the user never subscribed, so do not invent a date. A separate Open Cloud Beta resource also has expireTime, but it is not the in-experience status result; see [[Roblox Subscription Open Cloud Lookup and Reconciliation]].
8. **NotSubscribed / TermEnded** — server status returns IsSubscribed false. Revoke only subscription-dependent benefits through the normal profile owner; preserve unrelated permanent pass ownership and earned assets.
9. **StatusUnknown** — server API errors or is unavailable. Do not create or extend entitlement from client state; retry status lookup and show a readable verification message.

| Server status and optional detail | Card label | Benefit and display rule |
|---|---|---|
| IsSubscribed=true, IsRenewing=true; SubscriptionState=SubscribedWillRenew | Active, renews | Enable ongoing access. Show NextRenewTime only if present and successfully fetched. |
| IsSubscribed=true, IsRenewing=false; SubscriptionState=SubscribedWillNotRenew | Active, renewal off | Keep ongoing access through the paid term. Show ExpireTime only if present; NextRenewTime may be nil by design. |
| IsSubscribed=true; SubscriptionState=SubscribedRenewalPaymentPending | Renewal payment processing | Keep only the ongoing access allowed by current IsSubscribed status. NextRenewTime may be in the past; do not show that as expiry. Do not grant a durable item or currency benefit for the pending cycle until its history row is Paid. |
| IsSubscribed=false; SubscriptionState=Expired | Expired | Remove subscription-only access after the successful current status result. Show ExpireTime or a mapped expiration reason only when those fields exist. |
| SubscriptionState=NeverSubscribed | Not subscribed | Do not show an expiry date. Nil date fields are expected. |
| Status/details request fails, values conflict, or an unknown enum appears | Checking status / details unavailable | Keep the result unknown, retry, and do not derive a date or change benefits from missing detail data. If status succeeded but optional details failed, keep status-based access and hide supplemental dates. |

`GetUserSubscriptionDetailsAsync` is documented for a server `Script`; use it only when a lifecycle date/state is useful. If the only question is current access and renewal intent, Roblox recommends the faster `GetUserSubscriptionStatusAsync`. Treat the status call as authoritative for ongoing access; treat detail fields as supplemental display/support data. [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)

On the server, check status when a player joins and when MarketplaceService.UserSubscriptionStatusChanged fires. The event tells the experience to recheck; query GetUserSubscriptionStatusAsync again before granting or revoking. The current docs demonstrate IsSubscribed and IsRenewing. The purchase-finished event can prompt a delayed status recheck, but its result is never a receipt or entitlement. [Subscriptions integration guide](https://create.roblox.com/docs/production/monetization/subscriptions) · [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)

Subscriptions can be purchased on the game's Store page as well as through an in-experience prompt. Therefore, a selected card or prompt event is not required for fulfillment; the server status check on join must reconcile access for off-experience purchases too. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)

## Entitlement, persistence, and lifecycle

- The server maps a SubscriptionId to its benefit definition. Never grant from a client card or prompt-finished event.
- Treat IsSubscribed as current ongoing access and IsRenewing as renewal intent. Cancellation does not immediately erase the paid remainder of the current term; keep access while platform status remains subscribed. For a separate per-cycle durable item or currency grant, require a PaymentStatus.Paid history entry for that cycle; an active status alone can cover renewal payment processing.
- Apply or remove the benefits through the session-locked profile's serialized write path. Use an applied-state marker/version so a repeated status check or event does not duplicate currency or item grants. Prefer access flags for ongoing perks rather than repeatedly granting a consumable.
- If a status lookup fails, record an unknown state and retry. Do not treat an API failure as proof of renewal, expiration, refund, or successful payment.
- If Creator Hub takes a plan off sale, separately choose whether existing users can renew. Removing a card does not itself revoke an active paid term.
- MarketplaceService documents GetUserSubscriptionDetailsAsync(user, subscriptionId) as a server-Script method returning SubscriptionState, NextRenewTime, ExpireTime, and conditional ExpirationDetails. SubscriptionState can be NeverSubscribed, SubscribedWillRenew, SubscribedWillNotRenew, SubscribedRenewalPaymentPending, or Expired. NextRenewTime may be in the past while renewal payment is pending, and is nil when renewal is off, expired, or the user never subscribed. ExpireTime is the time the subscription expires; it can be nil for a non-cancelled or never-subscribed user. ExpirationDetails is nil unless state is Expired; when populated, its ExpirationReason is ProductInactive, ProductDeleted, SubscriberCancelled, SubscriberRefunded, or Lapsed. These are supplementary display/support details; use GetUserSubscriptionStatusAsync when only IsSubscribed and IsRenewing are needed, and use its current result for ongoing access. [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [SubscriptionState](https://create.roblox.com/docs/reference/engine/enums/SubscriptionState) · [SubscriptionExpirationReason](https://create.roblox.com/docs/reference/engine/enums/SubscriptionExpirationReason)

- GetUserSubscriptionPaymentHistoryAsync is a separate server-side history endpoint, sorted newest cycle first, with up to one year of entries for creators affiliated with the product. Each entry has CycleStartTime, CycleEndTime, and PaymentStatus (Paid or Refunded). Non-associated creators only get current subscription status or an empty array when no active subscription. During renewal payment processing, the pending cycle may be absent while GetUserSubscriptionStatusAsync still reports IsSubscribed=true; keep ongoing access consistent with the current status, but do not grant durable items or currency-style benefits for that unconfirmed cycle. Do not treat a past NextRenewTime or missing history row as proof that ongoing access ended. Cycle timestamps can be a candidate internal idempotency tuple only after controlled validation; they are not a documented webhook ID or event-order guarantee. Minimize history storage and use it only for an authorized support/reconciliation need. [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [SubscriptionPaymentStatus](https://create.roblox.com/docs/reference/engine/enums/SubscriptionPaymentStatus)

## Responsive and fair presentation

- Put the recurring benefit first, then the localized price and returned subscription-period text, then the subscribe action.
- Show a distinct selected/current status without a purchase button for an active subscription unless the current design offers a clearly separate action.
- Keep price and billing cadence readable on touch, keyboard/mouse, and controller. Respect safe areas, allow text wrapping, preserve stable focus, and restore focus after prompt close or status refresh.
- Use text and state labels alongside color. “Active,” “Renewal off,” “Price unavailable,” and “Checking status” must remain understandable without color, animation, or sound.
- Keep the offer dismissible and avoid blocking normal play. Do not imply a subscription is a one-time purchase, mutually exclusive tier, guaranteed creator payout, or required extra task.
- Local-currency offers may not be purchasable on every platform or country. Do not use a local-currency card as an instruction to switch platforms; Roblox prohibits in-game direction to purchase elsewhere.

See [[UI Foundations and Responsive Layout]], [[Gamepad and Console UI Navigation]], and [[Workflow - Build and Verify a Roblox Subscription Offer Card]].

## Minimal analytics

Record aggregate offer impressions, prompt attempts, server-confirmed subscribed status changes, renewals/cancellations/refunds where officially available, status-query errors, and platform breakdowns. Prefer Roblox's current subscription analytics and webhooks where they answer the question. Do not log full payment history, payment credentials, account location, or raw subscription detail dictionaries in gameplay analytics. Current Creator Hub dashboard metrics include active subscriptions, estimated net revenue, new/renewed/resurrected subscribers, cancellations, subscriptions by platform, and platform earnings; metric definitions and reporting windows should be checked at review time. [Subscription analytics](https://create.roblox.com/docs/production/monetization/subscriptions)

Subscription notifications can support external operational monitoring and request a later status recheck, but their event labels are not entitlement proof. The published webhook contract does not enumerate subscription payload fields or guarantee event ordering; follow [[Roblox Subscription Webhook Delivery and Reconciliation]] and its [[Workflow - Ingest and Reconcile Roblox Subscription Webhooks]]. Keep each SUBHOOK case planned until validated against a current authentic event schema.

## Verification boundary

This is a research guide. No subscription prompt, purchase, cancellation, refund, profile mutation, server entitlement check, Studio change, or device test was run. All rows in [[Roblox Subscription Offer Card Test Matrix]] are planned/unrun.

**Back:** [[Business Index]]


