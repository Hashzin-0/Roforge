---
tags: [workflow, roblox, datastores, privacy, data-lifecycle]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore/RemoveAsync
  - https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching
  - https://create.roblox.com/docs/cloud/reference/features/storage
  - https://create.roblox.com/docs/cloud/reference/scopes
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten
  - https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure
---
# Workflow - Process a Roblox Player Data Removal Request

## Goal

Process an authorized player-data removal request across the experience's inventoried stores without allowing an active writer to recreate data or claiming more deletion than was verified.

## Tools

- Current Roblox process/policy for request scope and response
- Store/key inventory, session-lock owner, and approved deletion operator
- Engine `DataStoreService:RemoveAsync()` or an authorized Open Cloud v2 data-store entry operation
- [[Player Data Inventory and Removal]], [[DataStore Version History and Recovery]]
- [[Roblox Player Data Inventory and Removal Template]], [[Player Data Removal Test Matrix]]

## Steps

1. **Validate the request path and scope.** Confirm it is a real request through the approved process and check current Roblox requirements. Do not infer legal scope or ask for passwords. **Done when:** the affected experience, request, and required handling path are recorded minimally.
2. **Check automated RTBF coverage.** Roblox recommends automated Right to Be Forgotten templates for supported data-store patterns. Review the live templates and identify standard/ordered keys they cover; use a signed right-to-erasure webhook or the approved manual path only for data the templates cannot handle, such as external personal data or unsupported schemas. **Done when:** each inventory row is assigned to an active template or an explicit fallback path. [RTBF templates](https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten) · [Webhook fallback](https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure)
3. **Build the inventory.** Use the maintained data map to identify standard stores, scopes, key patterns, indexes, analytics, caches, and external systems actually owned by the experience. **Done when:** every applicable location has an owner and deletion method; unknown locations have an assigned follow-up.
4. **Locate the keys.** Use the known profile key pattern or documented user-key index. `UserIds` associations assist with tracking/removal, but do not assume Roblox's `GetAsync()` can discover arbitrary keys by user ID. **Done when:** each key is mapped to the account and scope before mutation.
5. **Stop active writes.** Acquire the profile lock or otherwise pause the owning writer and its autosave. Keep new sessions from creating a replacement record during the operation. **Done when:** one operator owns the deletion window and no server can save the old profile back.
6. **Delete uncovered records.** Use a server-owned `RemoveAsync()` for a known key or the approved Open Cloud delete endpoint with the required least-privilege permission. Do not repeat manual deletion for data already covered by the platform's processed RTBF template. Do not use a whole-store deletion for a single player's request. **Done when:** each fallback call has a protected result and per-key status.
7. **Clear derived state.** Remove or reconcile secondary indexes, transient caches, ordered scores, temporary records, and external copies that the inventory says belong to the request. **Done when:** the inventory lists each system's final state or an explicit unresolved failure.
8. **Verify current state.** For uncertain writes, read without cache; normal `GetAsync()` can return a four-second local cache. Record tombstone/current-key status and note that historical versions remain accessible until Roblox's documented expiration period. **Done when:** each store has a timestamped verification result and limitations are clear.
9. **Close and communicate accurately.** Record a minimal completion/failure summary, remove temporary operator access, and reply through the approved route. **Done when:** the response distinguishes current record removal from historical retention and no claim exceeds observed evidence.

## Quality checks

- The request used an authorized handling path and the current process was checked.
- All stores, key patterns, mirrors, caches, and relevant writers were inventoried.
- User ID association is present where supported, but discovery is not assumed automatic.
- RTBF templates are reviewed first for supported Roblox DataStore patterns; webhook or manual work covers only known gaps.
- Active sessions cannot re-save removed data.
- Partial failures remain visible, retryable, and scoped to affected keys.
- The final statement distinguishes a tombstoned key from historical version purge.

## Pitfalls

- Deleting only the main profile while a save loop or another store recreates or retains data.
- Assuming `RemoveAsync()` immediately erases all historical versions.
- Treating a Data Stores Manager whole-store delete as a per-user removal action.
- Logging or exposing the old value returned by `RemoveAsync()`.
- Using `GetAsync()`'s cached value as proof when an uncached verification read is needed.
- Claiming legal completion based only on a successful API response.

## Lessons from tests


**Back:** [[Workflow Index]]
