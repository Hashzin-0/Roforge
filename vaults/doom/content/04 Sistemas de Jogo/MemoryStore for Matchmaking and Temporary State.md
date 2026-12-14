---
tags: [roblox, game-systems, memory-store, matchmaking, ephemeral-data]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/cloud-services/memory-stores/queue
  - https://create.roblox.com/docs/cloud-services/memory-stores/best-practices
  - https://create.roblox.com/docs/cloud-services/data-stores-vs-memory-stores
---
# MemoryStore for Matchmaking and Temporary State

`MemoryStoreService` shares low-latency, short-lived records between live servers in one experience. Use `DataStoreService` for durable player profiles and progression. MemoryStore entries expire and have game-wide memory and request quotas, so queue entries and temporary locks need an explicit time-to-live (TTL) and cleanup plan. [Memory stores](https://create.roblox.com/docs/cloud-services/memory-stores) · [Choose between cloud services](https://create.roblox.com/docs/cloud-services/data-stores-vs-memory-stores)

## Choose a structure

- Use `MemoryStoreHashMap` when readers know a key and ordering is not needed. A short-lived reservation keyed by `partyId` or `matchId` is a natural use.
- Use `MemoryStoreSortedMap` when a key-value set needs score/time ordering, such as ranking players by enqueue time or skill score.
- Use `MemoryStoreQueue` when entries should be processed in order. Queue reads return item IDs, and a worker should remove processed IDs. A default 30-second invisibility timeout hides a read item from other workers; a failed worker can let the item become visible again, so matching must tolerate reprocessing. [Memory store queue](https://create.roblox.com/docs/cloud-services/memory-stores/queue)

## TTL, cleanup, and current quotas

Set the shortest useful TTL. The current default is 45 days for `MemoryStoreQueue:AddAsync()` and `MemoryStoreSortedMap:SetAsync()`, which is far longer than a matchmaking request should live. Explicitly remove processed items; use expiration as a cleanup safety net. Protect every asynchronous call with `pcall()`, handle throttling with delay/backoff, and monitor Memory Store Observability. [Memory stores](https://create.roblox.com/docs/cloud-services/memory-stores) · [Best practices](https://create.roblox.com/docs/cloud-services/memory-stores/best-practices)

As of 2026-11-01, the documented game-level memory quota is `64 KB + 1.2 KB × users`, and the request-unit quota is `1,000 + 120 × concurrent users` per minute. One sorted map or queue is limited to 1,000,000 items and 100 MB total size. Roblox also documents estimated per-partition limits that can change; treat dashboard quotas and throttling as live signals rather than designing at the maximum. [Memory store limits](https://create.roblox.com/docs/cloud-services/memory-stores)

Queues and sorted maps are each on a single partition. If a feature grows, reduce item sizes, reduce polling, spread work, and evaluate sharding. Do not store secrets in MemoryStore, and do not use `TeleportData` for secure match state; teleport data is visible to the client. [Teleport between places](https://create.roblox.com/docs/projects/teleport)

See [[Cross-Server Messaging]], [[Lobbies and Matchmaking]], and [[Workflow - Build a Cross-Server Matchmaking Queue]].

**Back:** [[Game Systems Index]]
