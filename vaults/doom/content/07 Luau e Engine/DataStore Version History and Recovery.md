---
tags: [roblox, datastores, persistence, recovery, versioning]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching
  - https://create.roblox.com/docs/reference/engine/classes/DataStore
  - https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore
  - https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
---
# DataStore Version History and Recovery

Standard `DataStore` keys retain versioned copies, but Roblox's history is a recovery aid with limits, not a full backup system. Version writes happen on the first Set, Update, or Increment to a key in each UTC hour; successive writes to that key within the same UTC hour permanently overwrite the previous data. A versioned backup expires 30 days after a later write overwrites it; the latest version does not expire. [Data store versioning](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching)

## Read a previous version

Use `DataStore:ListVersionsAsync(key, sortDirection, minDate, maxDate)` to get version pages, then `DataStore:GetVersionAsync(key, version)` for a chosen version. `GetVersionAtTimeAsync()` can retrieve a version near a timestamp. These version-list/read APIs fetch from the backend and do not use the normal local cache. Each call can fail or throttle, so protect it and keep operational tools bounded. [DataStore reference](https://create.roblox.com/docs/reference/engine/classes/DataStore) · [Data store limits](https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits)

Versioning applies to standard data stores, not `OrderedDataStore`. Use a normal store if an application needs versioned player profile history; do not mistake a leaderboard ranking record for a recoverable profile. `RemoveVersionAsync()` is deprecated in the current reference. [GlobalDataStore reference](https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore) · [DataStore reference](https://create.roblox.com/docs/reference/engine/classes/DataStore)

`RemoveAsync()` creates a tombstone so current `GetAsync()` reads return `nil`, but previous versions remain readable until they expire. Roblox documents that removed objects are permanently deleted after 30 days. This delay matters for deletion work; do not describe `RemoveAsync()` as immediate removal of all historical copies. See [[Player Data Inventory and Removal]]. [GlobalDataStore `RemoveAsync`](https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore/RemoveAsync)

## Recover without overwriting a newer profile

1. Stop or gate the affected save path and confirm the exact store, scope, key, user, and incident time.
2. List and inspect candidate versions. Compare schema version and known-good fields with a sanitized expected record before choosing one.
3. Preserve the current value separately before changing anything. Prefer a controlled repair that writes a validated value through the normal server-owned profile path and respects session locks.
4. Use `UpdateAsync()` if recovery depends on the latest value or other servers might write the key. Ensure the transform preserves `DataStoreKeyInfo` user IDs and metadata unless intentionally changing them. Roblox's reference sample restores a selected previous value by writing it as a new latest version; restoration does not rewind time or remove later history. [Data store versioning](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching) · [GlobalDataStore reference](https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore)
5. If a write returns an error, verify the backend result with `DataStoreGetOptions.UseCache = false` before retrying; the failed response does not prove the write failed, and a normal `GetAsync()` may return its four-second local cache. [Error codes and limits](https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits) · [Versioning and caching](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching)

Roblox documents a daily Snapshot Data Stores Open Cloud API. Treat it as a separate backup option and verify current availability, restore semantics, quotas, and permissions before depending on it. Hourly key versions can miss intermediate writes, and old overwritten versions expire, so they do not replace independent snapshots for broad migrations. [Data store versioning](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching)

Use [[Profile Schema Versioning and Migration for Roblox]] for release-time transformations and [[Roblox Profile Migration Plan Template]] to prepare a controlled recovery path.

**Back:** [[Roblox Engine and Luau Index]]
