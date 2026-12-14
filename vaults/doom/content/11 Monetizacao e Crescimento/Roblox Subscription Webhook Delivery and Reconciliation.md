---
tags: [roblox, business, subscriptions, webhooks, security, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/webhooks/webhook-notifications
  - https://create.roblox.com/docs/cloud/reference/Subscription
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://github.com/Roblox/creator-docs/blob/main/content/en-us/cloud/webhooks/webhook-notifications.md
  - https://devforum.roblox.com/t/subscription-webhook-not-invoked-for-robux-purchases/4556019
---
# Roblox Subscription Webhook Delivery and Reconciliation

Use subscription webhooks as external event notifications and operational signals. Do not treat a webhook, prompt result, dashboard metric, or client message as proof that a benefit should be active. The experience server checks current status with MarketplaceService and applies benefit changes through its session-locked profile path.

The contract below was checked against Creator Hub and the public Creator Docs repository on 2026-11-01. The subscription page does not enumerate subscription EventPayload keys or ordering guarantees. Its Subscription reference link currently redirects to the general Users reference. A dated developer report includes a conflicting, lower-case envelope and example subscription payloads. That report is useful evidence of a possible implementation, not a Roblox schema guarantee. Keep the parser versioned and fail closed until an exact payload schema is published or captured and reviewed for the current integration.

## What Roblox documents

Creator Hub lists these subscription trigger labels:

| Trigger label | What the notification represents |
|---|---|
| Subscription Purchased | A user purchases a subscription; the message contains the subscription and subscriber. |
| Subscription Renewed | A user renews a subscription; the message contains the subscription and subscriber. |
| Subscription Resubscribed | A user resubscribes; the message contains the subscription and subscriber. |
| Subscription Cancelled | A user cancels; the message contains the subscription, subscriber, and cancellation reason. Cancellation is not proof that the paid term has ended. |
| Subscription Refunded | A user receives a subscription refund; the message contains the subscription and subscriber. |

These are documented trigger descriptions, not a complete wire-schema table or exact EventType token list. The general webhook page documents a capitalized fixed envelope: NotificationId, EventType, EventTime, and EventPayload. Roblox says repeated NotificationId values identify duplicate notifications. The subscription section does not define the exact event tokens, EventPayload property names/types, schema version, event ordering, or a billing-cycle identifier. Do not derive a permanent event-name mapping or per-renewal reward key from undocumented fields. [Webhook notifications](https://create.roblox.com/docs/cloud/webhooks/webhook-notifications)

The current Creator Hub page's Subscription reference points to a Cloud API path that redirects to Users; the current Creator Docs repository contains the same trigger descriptions and generic envelope, but no subscription-specific schema or example. A Developer Forum bug report dated April 2026 includes user-reported examples with lower-case `notificationId`, `timestamp`, `type`, and `payload` keys and `SubscriptionPurchased` / `SubscriptionRenewed` values. It reports a webhook-delivery issue and uncertainty about missing events/timestamps; a reply says the issue was resolved, but the poster still questions completeness. This is anecdotal, time-bound evidence. It conflicts with the public capitalized envelope and does not establish an alternate supported contract. Do not case-fold keys, map trigger labels directly to EventType tokens, or accept either shape for entitlement changes without a current, reviewed sample. [Developer Forum report](https://devforum.roblox.com/t/subscription-webhook-not-invoked-for-robux-purchases/4556019)

The webhook page says custom endpoints must be publicly reachable HTTPS POST services and respond with a 2XX response within five seconds. On delivery failure Roblox retries five times with a fixed window; the interval is not specified on the page. After those retries fail, Roblox stops delivery and treats the URL as invalid. The page does not promise that retries cover every missing notification or that events arrive in order. A Creator Dashboard Test Response sends SampleNotification with a UserId; it checks connectivity and signature handling, not the subscription payload schema. [Webhook notifications](https://create.roblox.com/docs/cloud/webhooks/webhook-notifications)

## Authenticate before parsing or accepting work

Configure a webhook secret for a custom endpoint. With a secret, Roblox sends a roblox-signature header in the form t=<timestamp>,v1=<signature>. The documented signature is Base64 HMAC-SHA256 over the timestamp, a period, and the JSON string of the request body, using the configured secret as the key. Creator Hub's custom-endpoint sample parses JSON and computes JSON.stringify(req.body); match the current Roblox signing input and verify it with the Dashboard SampleNotification before enabling entitlement-related processing. Do not change payload values or ordering during parsing. Compare signatures in constant time. Apply a bounded timestamp window to limit replay; Creator Hub gives ten minutes as an example, not a mandated setting.

Without a secret, the custom-endpoint header contains only a timestamp. A timestamp alone does not authenticate Roblox as the sender. Do not allow such requests to mutate entitlement state. Keep the secret only in the endpoint's server-side secret store; never put it in a Roblox client, place file, public repository, profile, or logs. Reject missing/malformed headers, invalid signatures, stale timestamps, oversized bodies, and unsupported content before creating an event record. [Webhook security](https://create.roblox.com/docs/cloud/webhooks/webhook-notifications#verify-webhook-security)

## Separate notification, status, and analytics paths

- **Webhook endpoint:** external service receives a Roblox HTTP notification. After authentication and validation, it can durably record a minimal inbox event, alert operators, or request a later server-side status reconciliation through an authenticated server-to-server path. The webhook itself does not run MarketplaceService or own an in-game Player profile.
- **In-experience status:** the game server calls GetUserSubscriptionStatusAsync for a Player and configured SubscriptionId when the player joins and when UserSubscriptionStatusChanged signals a recheck. Use returned IsSubscribed for current access and IsRenewing for renewal intent. If the call fails, status is unknown; do not infer payment, refund, or expiration. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- **Purchase prompt:** PromptSubscriptionPurchase opens platform checkout. PromptSubscriptionPurchaseFinished.didTryPurchasing reports an attempt, not a completed entitlement. A user can also subscribe from the experience Store page, so join reconciliation must work without an in-game prompt. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- **Creator Dashboard analytics:** subscription metrics are aggregate platform reports with platform-defined dimensions and periods. They support business review; they are not a per-user entitlement API or a webhook replay log. [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)

Roblox also lists a Beta Open Cloud Get Subscription endpoint that can read one user/product resource when a trusted backend has the required permission. Its subscription_id is the subscriber user ID; the self-read OAuth scope only covers the requesting user, while all-user universe reads require universe:write. The API is not available through in-game HttpService API-key calls. Treat it as an optional restricted support/offline lookup, not a client API or direct profile writer; see [[Roblox Subscription Open Cloud Lookup and Reconciliation]] and [[Workflow - Query Roblox Subscription Status Through Open Cloud]]. If there is no authenticated backend route, rely on join and MarketplaceService status-change checks. Do not add a client RemoteEvent that lets the webhook or player assert subscription state. [Roblox OpenAPI document](https://create.roblox.com/docs/cloud/openapi.json)

## Proposed ingestion contract

Treat the public payload and the application parser as separate schemas. The public page documents NotificationId, EventType, EventTime, and EventPayload, but does not document an inbound schema-version field. Store an internal ParserVersion with every accepted record. Increment it when a reviewed adapter changes; never pretend Roblox sent this value.

1. Read a bounded request body, reproduce the documented timestamp-period-JSON signing input, verify roblox-signature and timestamp, then parse the event.
2. Validate a source-specific envelope against its exact reviewed key casing and types. The published generic contract uses NotificationId, EventType, EventTime, and object EventPayload; a public user report shows different lower-case keys. Do not create a case-insensitive parser or infer that the trigger label is the actual EventType token. Quarantine an authenticated but unrecognized shape without entitlement changes.
3. Use a reviewed adapter to extract subscriber UserId, SubscriptionId, product ID, and any experience/universe identifier that the actual payload documents. Validate exact path/resource syntax and types against the current sample and server-owned catalog. The Open Cloud Subscription resource schema and a webhook example are separate contracts; do not infer that a path component is a user ID or that `user/{id}` and `users/{id}` are interchangeable. If identity or product mapping is unknown or ambiguous, quarantine it; do not guess from names or display text.
4. Store a unique inbox row keyed by NotificationId before responding 2XX. Keep only the normalized identity, EventType, EventTime, receipt time, ParserVersion, a payload hash, and processing state needed for deduplication and support. Discard the raw payload after signature verification unless a short, access-controlled incident retention is necessary.
5. For a repeat NotificationId with the same normalized event/hash, return 2XX without repeating work. If the same ID arrives with conflicting content, quarantine and alert rather than overwrite the first record.
6. Acknowledge a valid event only after durable inbox insertion. If storage is temporarily unavailable, return a retryable non-2XX response. Enqueue processing asynchronously so the endpoint can meet Roblox's five-second response requirement.
7. Unknown but authenticated event labels or parser versions enter quarantine, make no entitlement change, and alert for review. After the quarantine record is durable, acknowledge it so retries do not create an infinite duplicate storm.

The NotificationId is the documented webhook delivery deduplication key for the published common envelope. It does not prove event order, a unique paid term, or permission to grant a renewal bonus. Confirm the actual ID field and casing in a current subscription sample before wiring it to the inbox key. The webhook reference publishes no stable cycle/transaction identity. MarketplaceService payment history separately exposes CycleStartTime, CycleEndTime, and PaymentStatus, but current-cycle completeness and eligibility must be validated before those fields are used for any paid-period reward; pending cycles can be absent. Until that separate server-side contract is reviewed, implement subscriptions as time-bounded access flags based on current status; do not award repeatable currency from each webhook delivery. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)

## Reconcile current entitlement safely

A webhook can prompt a recheck, but its EventType does not directly set IsSubscribed. Purchased, renewed, resubscribed, cancelled, and refunded notifications all lead to the same sequence: validate and record the event, then ask the experience server to query current MarketplaceService status for that Player/SubscriptionId when available. The current status result decides whether subscription-only access is active. Keep access while IsSubscribed remains true even when IsRenewing is false. Do not revoke on a cancellation notification alone, because cancellation stops renewal but can leave the paid term active.

Separate ongoing access from per-cycle durable rewards. IsSubscribed can remain true while a renewal payment is pending, even when the current pending cycle is absent from payment history. Do not grant currency or durable per-cycle items for that cycle until an authorized server-side payment-history entry confirms PaymentStatus.Paid. The history fields are not part of the webhook payload; see [[Roblox Subscription Offer Cards and Entitlement State]] for their scope and grace-period caveats. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)

For profile mutation, acquire the normal session lock and use the existing serialized profile writer. Store a compact projection keyed by SubscriptionId (verified active state, last successful status-check time, and a profile schema/revision marker) rather than replaying the webhook as a benefit grant. Make repeated identical snapshots idempotent. Revoke only subscription-dependent features after a successful inactive status check. Never erase permanent passes, earned inventory, or unrelated profile fields.

- **Status API succeeds:** apply the current status snapshot once under the profile lock.
- **Status API fails:** mark the reconciliation unknown and schedule bounded retry/backoff. Do not grant, extend, or revoke from the webhook. Keep prior verified state only according to an explicit, bounded product grace policy; do not reset its verification time or silently extend that grace.
- **Player is offline:** keep the minimal backend inbox/reconciliation request pending. Do not attempt to write that player's profile from the webhook service. Recheck when the player joins.
- **Profile is locked or save fails:** retry through the profile owner. Do not claim the state was applied until the profile writer confirms the durable save.
- **Event is old or out of order:** record arrival and EventTime for diagnostics, but do not use arrival order or EventTime as the entitlement state. A fresh successful status lookup wins.
- **Notification is missing after delivery exhaustion:** surface endpoint delivery health and reconcile on the next join or status-change signal. Roblox's retry policy is bounded; do not assume webhook delivery is a complete event ledger.

## Privacy and operations

User IDs can be personal information. Limit access to the webhook inbox, use a retention period tied to support/reconciliation needs, and delete or aggregate rows after that period. Do not store payment credentials, local currency, precise location, full payment history, or raw subscription dictionaries for gameplay analytics. Keep secret values, signature headers, and unredacted request bodies out of logs. Record operator repairs with actor, reason, ticket/reference, prior state, resulting state, current status evidence, and timestamp; repairs still use the normal profile owner and save path. [Webhook notifications](https://create.roblox.com/docs/cloud/webhooks/webhook-notifications)

Operational counters can include signature failures, malformed payloads, durable inbox failures, duplicate IDs, quarantined events, delivery latency, processing retries, backlog age, and status-query outcomes. Keep these separate from Creator Dashboard business metrics and player-facing gameplay analytics.

## Sample provenance and implementation gate

Before treating any subscription JSON as a parser fixture, record its source class (official schema/example, Creator Dashboard SampleNotification, or observed subscription delivery), capture date, environment, configured trigger, known product/experience, and whether it is complete or redacted. A dashboard SampleNotification is only a generic connectivity sample and cannot stand in for a subscription. For an observed event, obtain it only through an authorized isolated experience and controlled account in a later test phase; do not trigger a production purchase for research. Remove or replace user IDs, product/subscription IDs, universe IDs, provider/payment details, signatures, secrets, and any other private values before storing a fixture. Preserve only the minimum structure needed to test a parser; do not put signed raw bodies in the vault or logs.

Do not enable entitlement processing until one current sample or official event-specific schema proves (1) envelope key casing and EventType token values, (2) subscriber, product, subscription, and universe identity mapping, including path syntax, (3) duplicate identifier and conflicting-ID behavior, (4) timestamp meaning and whether event time differs from resource billing times, and (5) what ordering or replay guarantees are actually documented. Where ordering remains unspecified, the system must remain order-independent and reconcile from current MarketplaceService status. An authentic sample can establish observed shape for its capture only; it does not prove completeness, future compatibility, or ordering guarantees. A parser may support an explicitly reviewed version, but all other shapes must be durably quarantined with no benefit change.

## Evidence boundary

This is a researched design, not an implementation. No webhook endpoint, secret, request, live subscription event, profile mutation, Studio change, or test was created or run. Official public documentation still omits subscription-specific wire keys and exact EventType tokens. The lower-case forum examples remain anecdotal and conflict with the published generic envelope; neither source resolves identity mapping, delivery completeness, or ordering. The separate Open Cloud Beta resource schema does not define the webhook payload. Use [[Workflow - Ingest and Reconcile Roblox Subscription Webhooks]] and [[Roblox Subscription Webhook Test Matrix]] for a later isolated validation plan.

**Back:** [[Business Index]]



