---
tags: [roblox, workflow, subscriptions, webhooks, security, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/webhooks/webhook-notifications
  - https://create.roblox.com/docs/cloud/reference/Subscription
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Workflow - Ingest and Reconcile Roblox Subscription Webhooks

## Goal

Design a subscription webhook receiver that authenticates notifications, deduplicates durable delivery, and uses current server status before changing profile benefits. Read [[Roblox Subscription Webhook Delivery and Reconciliation]], [[Roblox Subscription Offer Cards and Entitlement State]], and [[Roblox Subscription Webhook Test Matrix]]. This workflow is a plan; it does not create an endpoint or handle secrets.

## Tools

- A separately hosted HTTPS endpoint and server-side secret storage, if webhooks are needed
- A durable inbox/queue with unique-key insertion, bounded retries, and restricted access
- An authenticated server-to-server reconciliation route, if the experience uses one
- Roblox MarketplaceService and the existing session-locked profile writer
- An isolated test experience, disposable test identities, redacted logs, and the planned test matrix

## Steps

1. **Choose the webhook's job.** Decide whether notifications only support operations/analytics or can request a later in-game status recheck. Keep the Roblox experience server as the owner of entitlement decisions. **Done when:** the diagram shows a one-way trust boundary and no webhook/client payload can directly set IsSubscribed.
2. **Define the accepted catalog.** List expected universe, active SubscriptionIds, and exact benefits from server-owned configuration. **Done when:** unknown subscriptions, wrong experiences, and unapproved benefit IDs have a reject/quarantine path.
3. **Configure a secret safely.** Store the webhook secret only in backend server-side secret storage and configure the Creator Hub endpoint with HTTPS. **Done when:** no client, place file, profile, source repository, or ordinary log can read the secret.
4. **Verify the documented signing input.** Read a bounded request body, reproduce the current Roblox timestamp-period-JSON HMAC-SHA256 input and timestamp window, compare signatures in constant time, and validate with Dashboard SampleNotification. **Done when:** changed-payload, missing-secret, invalid-signature, and stale-replay requests cannot enter the accepted inbox.
5. **Version the exact payload adapter.** The published generic envelope is capitalized, while a dated developer report shows a conflicting lower-case subscription envelope; trigger labels also do not establish exact EventType token values. Support only an explicitly reviewed schema revision and exact casing. Record an internal ParserVersion because Roblox does not document an inbound version field. **Done when:** a provenance-reviewed current subscription sample or official schema proves envelope/token casing, subscriber/product/universe mapping, and duplicate identifier; unknown variants are durably quarantined without entitlement changes.
6. **Insert a minimal durable inbox row.** Use NotificationId as a unique key; store normalized identity, event label/time, arrival time, parser version, payload hash, and processing state. **Done when:** the endpoint acknowledges valid work only after durable insertion, returns 2XX within five seconds, and duplicate or conflicting-ID behavior is explicit.
7. **Process asynchronously and recover.** Use bounded exponential backoff, retryable failure categories, and a restricted dead-letter/quarantine queue. Acknowledge the Roblox request separately from downstream processing after inbox durability. **Done when:** processor restarts and repeated deliveries cannot lose or duplicate an accepted event, and an operator can identify items requiring repair.
8. **Recheck platform status and paid-cycle history.** When a current Player is available, let the experience server call GetUserSubscriptionStatusAsync; otherwise defer benefit reconciliation to join. A restricted backend may use the Beta Get Subscription lookup for offline support evidence, following [[Workflow - Query Roblox Subscription Status Through Open Cloud]], but it never writes the offline profile. Treat webhook labels as hints and a successful live status query as the ongoing-access input. If the experience grants currency or durable items per paid cycle, require a server-side PaymentStatus.Paid history row for that cycle; pending cycles may be absent while IsSubscribed remains true. **Done when:** cancellation/refund events cannot revoke active paid-term access, pending cycles cannot receive unconfirmed durable rewards, and stale events cannot override fresh status.
9. **Apply a profile snapshot safely.** Route changes through the session-lock owner and serialized writer; make the update idempotent and change only subscription-specific benefits. **Done when:** a failed query/save does not create false entitlement and repeated active/inactive snapshots do not double-grant or delete unrelated assets.
10. **Set privacy, operations, and evidence rules.** Minimize PII, define retention/access, avoid logging secret/signature/raw body, and distinguish webhook health metrics from Creator Dashboard analytics. **Done when:** the runbook names alerts, repair evidence, retention, and explicit unknown/unrun subscription schema cases.
11. **Verify in isolation.** Follow [[Roblox Subscription Webhook Test Matrix]] and [[Workflow - Build and Verify a Roblox Subscription Offer Card]]. **Done when:** every executed case records build/backend revision, event schema revision, expected/actual result, redacted trace, and status-query/profile evidence; all unsupported and unrun cases remain labeled.

## Quality checks

- Signature verification uses the configured secret and current Roblox timestamp-period-JSON serialization, a bounded timestamp, and constant-time comparison; the Dashboard SampleNotification confirms the verifier.
- Valid notifications are durably inboxed before acknowledgment; the Roblox endpoint response stays within its five-second contract.
- NotificationId deduplicates delivery; internal parser version is not represented as a Roblox-provided field.
- No event order or billing-cycle identifier is assumed.
- MarketplaceService current status, not webhook EventType, prompt-finished, or client input, decides active access.
- Per-cycle currency/durable rewards require a confirmed Paid history row; IsSubscribed alone can include a renewal-payment-processing grace period.
- Cancellation does not remove a still-subscribed paid term; a failed status query is unknown.
- Profile changes use the existing session lock and serialized writer.
- Secrets, payment details, raw payloads, and unnecessary history are not retained in general logs or gameplay analytics.
- Subscription event payload keys, exact EventType tokens, identity/path mapping, delivery completeness, and ordering remain unverified. A current sample proves observed shape only, not future compatibility or ordering.
- Never case-fold or alias the anecdotal lower-case Developer Forum envelope into the documented capitalized generic envelope without a reviewed, versioned adapter.

## Pitfalls

- Treating a valid signature as proof that an event is current or ordered.
- Treating trigger display labels as exact wire tokens, or silently accepting different casing and field aliases.
- Reusing the Open Cloud Subscription resource schema as a webhook EventPayload schema.
- Using a body serialization different from Roblox's documented signing sample without validating it against Test Response.
- Acknowledging before durable storage and losing the only accepted event.
- Assuming Roblox's bounded retry policy is a permanent event log.
- Using a dashboard metric as a per-user entitlement lookup.
- Granting recurring currency from each renewal webhook without a stable documented billing-cycle key.
- Revoking access from Subscription Cancelled or Subscription Refunded alone.
- Writing an offline player's profile directly from an external webhook process.
- Storing an undocumented raw payload indefinitely or putting the webhook secret in a place/client.

## Lessons from tests


**Back:** [[Workflow Index]]



