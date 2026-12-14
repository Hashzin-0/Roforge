---
tags: [workflow, roblox, matchmaking, memory-store, teleport]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/cloud-services/memory-stores/queue
  - https://create.roblox.com/docs/projects/teleport
  - https://create.roblox.com/docs/reference/engine/classes/TeleportService
---
# Workflow - Build a Cross-Server Matchmaking Queue

## Goal

Match compatible players across lobby servers, route the group to a reserved match server, and recover cleanly from queue and teleport failures.

## Tools

- `MemoryStoreService` queue/hash map/sorted map and an expiry policy
- Server Script with `TeleportService:TeleportAsync()` and `TeleportInitFailed`
- [[MemoryStore for Matchmaking and Temporary State]], [[Roblox Cross-Server Session Contract Template]], and [[Matchmaking and Cross-Server Test Matrix]]
- Published test experience and Roblox client for the later teleport playtest; Studio does not execute TeleportService teleports

## Steps

1. **Define the match contract.** Record schema version, party ID, player IDs, skill band, region/latency bucket if used, enqueue time, match ID, expiry, and the authoritative ownership key. Do not include secrets or trust client-provided rating. **Done when:** every field has a producer, validator, and expiry.
2. **Choose the queue structure.** Use a queue for FIFO work, a sorted map for score/order searches, and a hash map for specific-key locks or reservation records. Keep long-term profile state in DataStore. **Done when:** each field's service and TTL match its lifetime.
3. **Enqueue on the server.** Validate that the entire party is connected, eligible, not already queued, and within player-count rules. Write an idempotent queue/reservation record and a short TTL. **Done when:** repeated client requests cannot create duplicate active entries.
4. **Claim work safely.** Read a bounded batch from the queue. Use an expiring reservation/lease record so two matchmaker workers cannot both commit the same party to different matches. Treat queue invisibility timeout as temporary protection, not permanent proof that only one worker can ever process an entry. **Done when:** duplicate reads and worker timeout do not double-match players.
5. **Form the match.** Combine whole parties that meet the skill, capacity, and region rules. Validate each player again and create a versioned match record before routing. **Done when:** match membership and cleanup conditions are saved in server-owned ephemeral state.
6. **Route to a reserved server.** On the server, call `TeleportService:TeleportAsync(placeId, players, teleportOptions)`. For a reserved server, current docs support `TeleportOptions.ReservedServerId`; keep sensitive match state in MemoryStore/DataStore because `TeleportData` is visible to the client. **Done when:** destination reads the authoritative match record and rejects invalid membership.
7. **Recover failed teleports.** Protect the call with `pcall()` and handle `TeleportInitFailed`. Retry transient failures with a bounded delay; return players to a clear lobby/queue state on permanent failure. **Done when:** each failed player has a valid state and is not stranded as both queued and in-match.
8. **Clean the lifecycle.** Remove processed queue IDs, reservation locks, and expired match state. Record throttling and queue age in the test log. **Done when:** completed and abandoned matches free temporary records and observability has a useful signal.
9. **Playtest in the correct environment.** Publish to a test experience and exercise at least two client sessions; Studio does not support TeleportService teleports. **Done when:** the run log includes build revision, server IDs, queue state, teleport results, and failure recovery evidence.

## Quality checks

- DataStore owns durable player progress; MemoryStore owns only temporary match coordination.
- Parties remain intact and a player cannot reserve two matches at once.
- Queue items have short TTLs and explicit removal after processing.
- `TeleportInitFailed` and thrown API errors both have recovery paths.
- Match authority and eligibility are checked again in the destination server.

## Pitfalls

- Treating a 30-second queue invisibility timeout as a distributed lock with no expiry race.
- Passing trusted inventory, currency, or permissions in `TeleportData`.
- Retrying permanent invalid-place/option errors as though they were transient.
- Testing TeleportService only in Studio.
- Keeping stale party entries until the MemoryStore default 45-day expiration.

## Lessons from tests


**Back:** [[Workflow Index]]
