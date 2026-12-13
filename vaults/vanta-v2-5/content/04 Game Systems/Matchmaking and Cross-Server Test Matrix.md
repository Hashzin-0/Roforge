---
tags: [roblox, game-systems, matchmaking, cross-server, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/memory-stores/queue
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/projects/teleport
  - https://create.roblox.com/docs/reference/engine/classes/TeleportService
---
# Matchmaking and Cross-Server Test Matrix

This is a planned test set for [[Workflow - Build a Cross-Server Matchmaking Queue]]. No case has been run. Use a published test experience for the teleport cases because `TeleportService` teleports do not work in Studio. Record build revision, server IDs, client/server Output, temporary state, and screenshots in [[Roblox Playtest and Tuning Run Log Template]].

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| MM-01 | One eligible solo player joins the queue | One active entry with the expected short TTL | Queue key, party ID, enqueue timestamp |
| MM-02 | Client repeats queue request rapidly | One active queue/reservation record; no duplicate match grant | Server validation and record count |
| MM-03 | Party joins from two lobby servers at once | Party is accepted once and remains together | Match ID and membership before teleport |
| MM-04 | Two workers read a queue item concurrently | Only one reservation commits the party | Worker IDs, lease result, idempotency key |
| MM-05 | Worker stalls beyond queue invisibility timeout | Reappearing item is safe to reprocess and cannot create a second match | Queue item ID and reservation state |
| MM-06 | Player leaves after enqueue, before match assignment | Stale player is removed or the whole party is rejected cleanly | Leave event and cleanup record |
| MM-07 | Queue/reservation record expires before a consumer claims it | No stale assignment; user receives a clear requeue or lobby state | TTL and user-visible state |
| MM-08 | Matchmaking receives throttling or transient MemoryStore error | Bounded retry/backoff; no busy loop or false match success | API error, delay, queue state |
| MM-09 | `TeleportAsync()` throws before starting | Protected failure path returns players to an explicit retry/lobby state | Error, match record cleanup, UI state |
| MM-10 | `TeleportInitFailed` fires after an initiated teleport | Bounded retry occurs for transient result; permanent error is surfaced | Teleport result and attempt count |
| MM-11 | One member of a group teleport fails | Remaining/failed players do not end up in inconsistent duplicate matches | Per-player destination and reservation state |
| MM-12 | Destination receives forged or stale `TeleportData` | Server validates membership from authoritative match record and rejects invalid data | Incoming data and server decision |
| MM-13 | Match completes or is abandoned | Queue items, leases, and transient match records are removed or expire soon | Cleanup result and MemoryStore usage |
| MM-14 | Multiple servers process regular queue traffic | Request rate and item size remain below current quotas | Observability dashboard and request counts |

Use [[Roblox Cross-Server Session Contract Template]] to keep the state, expiry, and retry expectations consistent across queue workers and the destination server.

**Back:** [[Game Systems Index]]
