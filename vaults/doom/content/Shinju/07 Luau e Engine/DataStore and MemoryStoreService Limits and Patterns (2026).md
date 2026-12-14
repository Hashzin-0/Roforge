---
tags: [datastore, memorystore, persistence, limits, server-authority, guide, deepwork]
verified: 2026-12-09
confidence: high
---

# DataStore and MemoryStoreService Limits and Patterns (2026)

> [!info] DeepWork Verification
> Checked against official Roblox Creator Documentation (`create.roblox.com`) on 2026-12-09. Confidence: **High** (primary engine documentation).

## 1. DataStoreService Limits (Durable Persistence)
- **Naming limits:** DataStore name, key, and scope are each capped at **50 characters**.
- **Value size limit:** **4,194,304 characters (4 MB)** per key (JSON-encoded).
- **User metadata:** max **300 characters** total per metadata pair (keys <= 50 chars, values <= 250 chars).
- **Request queues & throttling:** exceeded budgets queue up to **30 requests per queue** (`Set`, `Get`, `Ordered Get`, etc.). Overflow drops immediately with **error codes 301–306**.
- **Per-key throughput:** enforced per key across all servers over a rolling **60-second window**.

### Production Rules
1. **Use `UpdateAsync`, not `SetAsync`:** prevents blind overwrites and multi-server race conditions.
2. **Wrap in `pcall` + exponential backoff with random jitter:** avoids synchronized retry storms across servers.
3. **Static immutable keys:** `"User_" .. player.UserId` (never display names/usernames).
4. **In-memory cache + batched flush:** mutate in server memory; save on interval, `PlayerRemoving`, and `game:BindToClose`.

## 2. MemoryStoreService Limits (Ephemeral Cross-Server State)
- **Use for:** matchmaking queues, live cross-server leaderboards, session locks, short-lived caches. Never for permanent player progress.
- **Request Unit Quota:** `1000 + (120 * Concurrent Users)` request units per minute.
- **Structures:** Hash Maps, Sorted Maps, Queues.
- **Partition bottleneck:** Sorted Maps and Queues use **single-partition architectures**; oversized maps/queues or hot-loop polling will throttle.
- **TTL required:** data expires automatically when TTL elapses; keep TTLs tight to free memory budget.
- **Stagger polling:** add random jitter to recurring cross-server polls so servers don't spike simultaneously.
- **Observability:** monitor quota health and errors in the Creator Dashboard **Memory Store Observability Dashboard**.

## Related Notes
- [[Roblox Engine and Luau Index]]
- [[Player Data Persistence Basics]]
- [[Session Locking and Shutdown Saves]]
- [[DataStore Version History and Recovery]]
