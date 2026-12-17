---
tags: [workflow, roblox, messaging, cross-server, events]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/cross-server-messaging
  - https://create.roblox.com/docs/reference/engine/classes/MessagingService
---
# Workflow - Publish Cross-Server Events with MessagingService

## Goal

Notify live servers about a small cross-server event while keeping durable state and authorization on their authoritative service.

## Tools

- `MessagingService:PublishAsync()` and `SubscribeAsync()` from server Scripts
- [[Cross-Server Messaging]] and [[Roblox Cross-Server Session Contract Template]]
- A published test experience and at least two Roblox client sessions for future verification

## Steps

1. **Classify the event.** Decide whether this is a notification, a durable transaction, or a user-to-user communication. Use another system for durable records and the native chat system for player conversation. **Done when:** the event's authority and fallback source are written down.
2. **Define a versioned payload.** Include an event type, schema version, unique event ID, origin server ID, and a small authoritative record key. Set a payload budget below the current 1 KB MessagingService limit. **Done when:** producer and consumer agree on each field and reject unknown versions safely.
3. **Create a coarse topic.** Use one stable topic per feature or event class. Avoid opening duplicate subscriptions per player if one server-level listener can route locally. **Done when:** the subscription plan fits current topic and subscription limits.
4. **Subscribe safely.** Call `SubscribeAsync()` from a server Script inside `pcall()`. Validate each incoming message's shape and schema before handling it. **Done when:** a failed subscription leaves the server usable and is visible in bounded server logs.
5. **Publish after state is durable.** Write the authoritative record first when other servers need to act on a state change; then publish the event. Wrap `PublishAsync()` in `pcall()` and retain a local reconciliation path if publishing fails. **Done when:** losing the notification cannot lose the underlying purchase, match, or inventory state.
6. **Make consumers idempotent.** Deduplicate a recently seen event ID using short-lived server state, then read and validate the authoritative record before acting. **Done when:** duplicate notifications cannot duplicate rewards or state transitions.
7. **Test across servers.** In a published test experience, send one valid message, a duplicate, a malformed payload, and a failed publish case. **Done when:** each receiver outcome and server log is recorded without relying on Studio-only messaging.

## Quality checks

- Payload remains below the current documented size and rate limits.
- No secret or raw user-generated text is included.
- Every notification maps to an authoritative record or safe local fallback.
- Consumers tolerate duplicates and unsupported schema versions.

## Pitfalls

- Treating pub/sub delivery as a durable transaction log.
- Publishing before validating server-owned state.
- Creating a subscription for each player without accounting for server limits.
- Retrying rapidly after throttling instead of delaying and reconciling.

## Lessons from tests


**Back:** [[Workflow Index]]
