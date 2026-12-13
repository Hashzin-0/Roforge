---
tags: [roblox, datastores, privacy, data-lifecycle, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching
  - https://create.roblox.com/docs/cloud/reference/features/storage
  - https://create.roblox.com/docs/cloud/reference/scopes
  - https://create.roblox.com/docs/cloud-services/data-stores/data-stores-manager
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten
  - https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure
---
# Player Data Inventory and Removal

Roblox recommends associating user IDs with standard DataStore keys to assist with GDPR tracking/removal. Pass the correct user IDs to `SetAsync()` and `IncrementAsync()` and preserve them through `UpdateAsync()`'s callback return values. This association is useful metadata, not an automatic inventory of every key your experience, analytics tool, or external service created. Maintain a store/key map and verify the current platform process before responding to a data request. [GlobalDataStore reference](https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore) · [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

## Inventory before removal

Record each store name, scope, key pattern, owning service, data categories, user-ID association, writer/session lock, cache, mirror, and deletion method. Include player profiles, separate inventory/quest keys, ordered leaderboard entries, temporary MemoryStore data, local caches, analytics, moderation records, and any external systems the experience actually uses. A fixed `Player_<UserId>` profile key is easy to locate; generated or multi-user keys need an explicit reverse index or other documented discovery path. Do not assume `UserIds` lets `GetAsync()` discover arbitrary keys for a user.

Use [[Roblox Player Data Inventory and Removal Template]] to keep a minimal map and track each store/key's verification. Avoid copying profile values, chat content, credentials, or unnecessary identifiers into the inventory.

## Roblox removal paths

For a server-owned standard data-store key, `GlobalDataStore:RemoveAsync(key)` marks the current key deleted with a tombstone, returns the prior value and `DataStoreKeyInfo`, and causes later `GetAsync()` calls to return `nil`. Avoid logging or exposing the returned profile value. [GlobalDataStore `RemoveAsync`](https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore/RemoveAsync)

Removal is not an immediate erase of every historical copy. Roblox says previous versions remain accessible through `ListVersionsAsync()` and `GetVersionAsync()` until they expire; removed objects are permanently deleted after 30 days. Standard-store versions also have hourly checkpointing and retention rules, so do not promise a deletion state beyond what the current Creator Hub process confirms. See [[DataStore Version History and Recovery]]. [Versioning and caching](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching) · [GlobalDataStore](https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore)

Current Open Cloud v2 exposes stable list/get/delete entry endpoints for external operations. The delete scope is `universe-datastores.objects:delete`; listing uses `universe-datastores.objects:list`. Use least-privilege scopes and verify the current OpenAPI schema and response state. Open Cloud serialization and create/update permissions differ from the engine API. Do not use a client secret or unreviewed tool to perform a deletion. [Storage endpoints](https://create.roblox.com/docs/cloud/reference/features/storage) · [Open Cloud scopes](https://create.roblox.com/docs/cloud/reference/scopes) · [Open Cloud data stores](https://create.roblox.com/docs/cloud/guides/data-stores)

The Creator Hub Data Stores Manager can mark an entire key or data store for deletion and provides a cooldown during which it can be restored. It is a broader operator surface; do not delete a whole store to remove one player's entry. [Data Stores Manager](https://create.roblox.com/docs/cloud-services/data-stores/data-stores-manager)

For eligible player data in standard or ordered stores, Roblox's preferred request path is automated Right to Be Forgotten (RTBF) processing. Define deletion templates with static data-store/key/scope patterns and the case-sensitive `{UserId}` token; Roblox applies them when it processes an eligible request. Static keys such as `User_{UserId}` also make player records easier to inventory. If a schema or external personal-data system cannot use those templates, Roblox documents a signed right-to-erasure webhook as a custom fallback. Both paths still require an inventory that covers every matching record and owned external copy. [Data-store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices) · [RTBF templates](https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten) · [Right-to-erasure webhooks](https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure)

The webhook tutorial's example deletion calls currently use Open Cloud v1 endpoints labeled Beta/Not Recommended. Check the feature index and current endpoint schema before implementing any fallback; use a currently supported endpoint. See [[Roblox Data Store Right to Be Forgotten Templates]]. [Data-store API status](https://create.roblox.com/docs/cloud/reference/features/storage)

## Keep deletion idempotent and complete

Before removing a key, stop the active profile writer or acquire its session lock so an autosave cannot recreate the record. Delete all inventoried keys, clear relevant in-memory/replicated caches and secondary indexes, and handle partial errors with an idempotent retry record. Verify the current key state with an uncached read when a call outcome is uncertain; normal `GetAsync()` uses a four-second local cache. Do not treat a successful primary profile deletion as proof that unrelated systems or historical versions are already erased. [Versioning and caching](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching) · [[Session Locking and Shutdown Saves]]

This note describes Roblox data-store mechanics, not legal deadlines or a universal request scope. Follow the current Roblox process and applicable requirements for the experience's actual data and retention. Use [[Workflow - Process a Roblox Player Data Removal Request]] and [[Player Data Removal Test Matrix]].

**Back:** [[Roblox Engine and Luau Index]]
