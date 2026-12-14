---
tags: [roblox, datastores, session-locking, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/cloud-services/data-stores
---
# Session Locking and Shutdown Saves

Session locking prevents two game servers from loading and saving the same player's profile as if each were the sole owner. Without a lock, a new server could load old data before the previous server has saved, then later overwrite the newer progress. This race can duplicate or lose valuable inventory, especially in games with trading. [Implement player data and purchasing systems](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)

## Lock lifecycle

1. **Acquire atomically:** When loading the key, use an `UpdateAsync()` transform to establish a unique session lock as part of the same operation. If another live session owns it, do not load that profile as writable.
2. **Keep ownership fresh:** Refresh the lock during autosaves so another server does not treat an active session as abandoned.
3. **Save and release:** On player departure, save the latest in-memory state and release the lock. Repeat safe cleanup during `BindToClose()` for server shutdown.
4. **Handle stale locks:** A crashed server may not release its lock. Use an expiry/lease strategy and takeover rules so abandoned profiles can recover without allowing simultaneous writers.
5. **Fail closed:** If load/lock acquisition fails, do not start a normal writable session with default data. Show a retry or graceful failure path rather than risk overwriting the profile.

Roblox's player-data guide describes locking through key metadata in the same `UpdateAsync()` operation and warns that locks must be refreshed and released. The documented `SessionLockedDataStoreWrapper` is a reference implementation/approach, not a built-in `DataStoreService` method. Review the current guide before adopting its API or code. [Player data and session locking](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)

## Important engineering details

- Make `UpdateAsync()` transforms deterministic and non-yielding; retries can re-run the transform. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)
- Use a unique session identifier, and compare it before save or unlock so one server cannot release another server's lock.
- Track whether each profile is loaded, saving, closing, or released; prevent duplicate shutdown saves.
- Test two simultaneous sessions and forced failures in a separate test experience. Do not test destructive save behavior against live player data.

This describes the required safety properties, not a drop-in lock implementation. See [[Player Data Persistence Basics]].

Run schema migration only after the session lock establishes this server as the writable profile owner. Keep the migration transform deterministic and non-yielding; a concurrent UpdateAsync can re-run it. During a rolling release, keep old/new profile fields compatible until older servers can no longer save. See [[Profile Schema Versioning and Migration for Roblox]] and [[Workflow - Migrate a Roblox Player Profile Safely]].

**Back:** [[Roblox Engine and Luau Index]]
