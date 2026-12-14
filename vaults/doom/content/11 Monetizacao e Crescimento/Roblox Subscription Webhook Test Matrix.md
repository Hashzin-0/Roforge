---
tags: [roblox, business, subscriptions, webhooks, security, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/webhooks/webhook-notifications
  - https://create.roblox.com/docs/cloud/reference/Subscription
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/studio/testing-modes
  - https://github.com/Roblox/creator-docs/blob/main/content/en-us/cloud/webhooks/webhook-notifications.md
  - https://devforum.roblox.com/t/subscription-webhook-not-invoked-for-robux-purchases/4556019
---
# Roblox Subscription Webhook Test Matrix

Planned and unrun cases for [[Workflow - Ingest and Reconcile Roblox Subscription Webhooks]]. Use an isolated endpoint and test experience, disposable identities, and a non-production secret. Do not send real subscription events, change a production subscription, or inspect private payment history to run this matrix. The official webhook Test Response sends SampleNotification and does not validate a subscription EventPayload schema. Keep synthetic fixtures separate from a provenance-reviewed authentic sample. Record backend/build revision, parser version, source class and capture date, redacted NotificationId, expected/actual result, HTTP response timing, status query, profile revision, and redacted logs. The public Developer Forum casing example is anecdotal and is a compatibility test input, not a normative schema.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| SUBHOOK-01 | Send a fixture signed with the configured secret and current timestamp | Documented timestamp-period-JSON HMAC-SHA256 verifies; only a valid request reaches parsing | Signature result, timing |
| SUBHOOK-02 | Change one JSON payload value after signing | Signature fails and no inbox row is created | Redacted request hash, rejection |
| SUBHOOK-03 | Omit the secret and send only a timestamp header | Request cannot mutate entitlement or enter the trusted inbox | Configuration and rejection |
| SUBHOOK-04 | Send an invalid signature | Request is rejected without processing | HTTP result, zero profile changes |
| SUBHOOK-05 | Send a timestamp outside the configured replay window | Request is rejected and flagged as stale | Timestamp age, rejection |
| SUBHOOK-06 | Send a malformed or missing roblox-signature header | Request is rejected safely without an unhandled exception | Sanitized error category |
| SUBHOOK-07 | Send an oversized body or wrong content type | Request is rejected before expensive parsing or durable storage | Size/type, bounded response |
| SUBHOOK-08 | Send a valid common envelope with a reviewed subscription payload fixture | Required fields and reviewed adapter parse without accepting extra authority fields | Fixture provenance, ParserVersion |
| SUBHOOK-09 | Omit NotificationId, EventType, EventTime, or object EventPayload | Envelope is quarantined/rejected; no entitlement changes | Parser error, profile unchanged |
| SUBHOOK-10 | Send an unknown EventType or parser version | Durable quarantine and alert; no entitlement changes | Quarantine row, alert |
| SUBHOOK-11 | Compare the documented capitalized generic envelope and event trigger labels with a fixture using the lower-case keys and token spellings reported in the Developer Forum | Each exact schema revision has a separate explicit adapter; unconfigured casing/aliases are durably quarantined without case-folding or entitlement changes | Fixture provenance, allowlist/parser revision, quarantine result |
| SUBHOOK-12 | Use a wrong experience, unknown SubscriptionId, or invalid subscriber identity in a reviewed fixture | Adapter rejects/quarantines the identity; no profile mutation | Normalized identity decision |
| SUBHOOK-13 | Deliver the same NotificationId and same content twice | One inbox record and one reconciliation; second request is safely acknowledged | Inbox key, invocation count |
| SUBHOOK-14 | Reuse a NotificationId with conflicting event content/hash | Conflict is quarantined and alerted; original row is not overwritten | Both hashes, audit event |
| SUBHOOK-15 | Make durable inbox storage unavailable before acknowledgment | Endpoint returns retryable non-2XX and does not claim acceptance | Storage error, HTTP status |
| SUBHOOK-16 | Persist a valid row and run slow downstream processing | Endpoint acknowledges within five seconds; worker continues asynchronously | Response duration, queue state |
| SUBHOOK-17 | Retry a durably accepted event after a worker crash | Reprocessing is idempotent and does not duplicate benefits | Attempt IDs, profile revision |
| SUBHOOK-18 | Reproduce exhaustion of the documented five Roblox retries in a controlled harness, then join the player | Delivery-health alert appears; successful join status check still reconciles access | Retry fixture, join status |
| SUBHOOK-19 | Deliver old cancellation after a newer active status | Fresh server status preserves current paid-term entitlement | EventTime, query result, profile |
| SUBHOOK-20 | Receive Subscription Cancelled while status still returns IsSubscribed true | Active benefits remain; renewal-off is represented separately | Status response, UI/profile |
| SUBHOOK-21 | Receive Subscription Refunded while status lookup errors | State stays unknown/retryable; the webhook alone does not grant or revoke | Error trace, unchanged state |
| SUBHOOK-22 | Receive a stale Subscription Purchased event while current status is false | No benefit is granted from the stale event | Event receipt, current status |
| SUBHOOK-23 | Receive Subscription Resubscribed and status returns active | Configured benefits become active once after a durable profile save | Status, marker, save revision |
| SUBHOOK-24 | Receive repeated Subscription Renewed events for one active subscription | Ongoing access remains idempotent; no undocumented cycle reward is duplicated | Notification IDs, grant count |
| SUBHOOK-25 | Make status API fail after a previously verified active snapshot | Unknown/retry state follows explicit bounded grace policy without refreshing verification time | Last verified time, policy state |
| SUBHOOK-26 | Player purchased outside the experience, then joins without webhook delivery | Join status check reconciles the active benefit | Join trace and status |
| SUBHOOK-27 | Fire UserSubscriptionStatusChanged repeatedly while an older query is pending | Latest successful status wins; older response cannot overwrite a newer revision | Query generations, final state |
| SUBHOOK-28 | Player is offline when a valid webhook arrives | Backend keeps minimal reconciliation pending; it does not write an offline profile | Inbox state, no profile write |
| SUBHOOK-29 | Profile lock is busy or save fails during reconciliation | Profile owner retries; benefit is not reported applied before durable save | Lock/save result, retry state |
| SUBHOOK-30 | Process valid subscription notifications and inspect operational/business analytics | Only minimal fields are retained; secret, raw body, payment/location data are absent | Redacted schema and retention rule |
| SUBHOOK-31 | An authorized operator repairs a quarantined event | Repair records actor, reason, reference, prior/new state, and successful status evidence through the normal profile owner | Redacted repair audit |
| SUBHOOK-32 | Click Creator Dashboard Test Response | SampleNotification verifies connectivity/signature only; it cannot pass subscription-payload or entitlement cases | Sample event, matrix rows still open |
| SUBHOOK-33 | Review a candidate authentic subscription sample before adding it as a fixture | Source class, capture date, isolated environment, trigger, and completeness are recorded; IDs, provider/payment fields, signatures, and secrets are redacted; no raw signed request is stored | Provenance record, sanitized fixture, access/retention location |
| SUBHOOK-34 | Compare the subscription path, product identity, subscriber field, and universe against the current Open Cloud Subscription resource schema | The adapter accepts only the exact identity mapping proven by that sample/schema; it does not infer that path segments or `user/{id}` equal `users/{id}` | Redacted paths, mapping decision, parser revision |
| SUBHOOK-35 | Compare envelope event time, subscription resource timestamps, and observed arrival order in a controlled fixture set | Timestamp roles remain distinct; no ordering or billing-cycle guarantee is inferred; current status reconciliation remains authoritative | Redacted timestamps, ordering assumption list, status result |
| SUBHOOK-36 | Receive a renewal notification while MarketplaceService reports active but payment history omits the pending current cycle | Preserve ongoing access according to current status but withhold a durable item/currency cycle reward until PaymentStatus.Paid exists | Status/history snapshot, reward journal, webhook ID, profile revision |

All 36 cases are planned and unrun. Exact subscription EventPayload keys and EventType tokens remain unverified; an authentic sample can establish observed shape only and cannot establish completeness, future compatibility, or ordering guarantees.

**Back:** [[Business Index]]


