---
tags: [roblox, template, matchmaking, cross-server, contract]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/cloud-services/cross-server-messaging
  - https://create.roblox.com/docs/projects/teleport
---
# Roblox Cross-Server Session Contract Template

Copy this contract for one matchmaking/session-routing feature. Replace every TODO, remove unused fields, and keep sensitive values out of client-visible teleport data.

## Contract

- **Feature / version:** TODO
- **Authoritative server or service:** TODO
- **Durable state source:** TODO (for example, DataStore profile or match record)
- **Temporary coordination source:** TODO (MemoryStore key/queue/map and scope)
- **Notification topic, if used:** TODO (MessagingService topic and schema version)
- **Player/party identity:** TODO (server-derived IDs; client fields are hints only)
- **Eligibility rule:** TODO (server-verifiable facts)
- **Match ID / idempotency key:** TODO
- **Allowed state transitions:** TODO (queued → reserved → teleporting → active → complete/failed)
- **Audience/permissions:** TODO
- **Expiry / TTL:** TODO (shortest useful duration, explicit cleanup event)
- **Lease/invisibility behavior:** TODO (owner, timeout, reacquisition, duplicate worker handling)
- **Destination:** TODO (place ID, public or reserved server routing)
- **TeleportData fields:** TODO (non-secret hints only; destination revalidates)
- **Retry policy:** TODO (transient errors, bounded attempts, delay/backoff)
- **Permanent failure behavior:** TODO (lobby return, cancellation, or support signal)
- **Duplicate/replay handling:** TODO (event/message ID, saved state check)
- **Cleanup:** TODO (queue removal, lease removal, transient record expiry)
- **Rate, quota, and item-size budget:** TODO (current limits and monitoring source)
- **Privacy/security review:** TODO (no secrets, raw user text, or unnecessary personal data)
- **Evidence/test matrix:** [[Matchmaking and Cross-Server Test Matrix]]

## Acceptance

- Two servers cannot commit the same party to different matches.
- A retry cannot duplicate a durable reward or match state transition.
- Destination server confirms the match record and current player membership.
- Queue or messaging failures leave an explicit recoverable state.
- Every temporary record expires or is removed after use.

See [[MemoryStore for Matchmaking and Temporary State]], [[Cross-Server Messaging]], and [[Workflow - Build a Cross-Server Matchmaking Queue]].

**Back:** [[Templates Index]]
