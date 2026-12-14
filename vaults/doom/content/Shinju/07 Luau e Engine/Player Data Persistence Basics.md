---
tags: [roblox, datastores, persistence, economy]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore
---
# Player Data Persistence Basics

Use `DataStoreService` for data that must persist across sessions, such as player currency, inventory, or progression. Data stores are shared across places in the same experience. Only server Scripts can access them; a LocalScript cannot safely read or write player data. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

## Safe baseline

1. Create a named store with `DataStoreService:GetDataStore()` from server code.
2. Use a stable key such as `Player_<UserId>`; store an integer `SchemaVersion` inside the record, define a migration chain, and associate the correct user ID with the stored key for removal tracking. Static user-ID patterns can also feed automated [[Roblox Data Store Right to Be Forgotten Templates]]. See [[Profile Schema Versioning and Migration for Roblox]] and [[Player Data Inventory and Removal]].
3. Wrap network calls in `pcall()` because they can fail.
4. Keep the active profile in server memory and save at sensible checkpoints and on departure/shutdown. Avoid a data-store request for every small gameplay change; requests are asynchronous and rate-limited.
5. Validate loaded data and apply defaults only when the load succeeded and no record exists. If loading fails, do not overwrite unknown existing progress with a fresh default profile.
6. Use `UpdateAsync()` when concurrent servers may change the same key. Its transform callback must not yield; it can return `nil` to cancel the write.

The Creator Hub explains `GetAsync`, `SetAsync`, `UpdateAsync`, failure handling, and request limits. `SetAsync()` can cause inconsistency when two servers write the same key concurrently; `UpdateAsync()` reads the latest value before applying the transform, at the cost of using read and write budget. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) · [Error codes and limits](https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits)

```lua
local ok, result = pcall(function()
	return store:UpdateAsync(key, function(oldData)
		local data = oldData or makeDefaultData()
		data.Coins = math.max(0, data.Coins)
		return data
	end)
end)

if not ok then
	warn("Player data save failed:", result)
end
```

Do not treat this sketch as a full profile system. Real systems need an ordered migration chain, retry policy, session coordination, and a clear response when data cannot load. Use [[DataStore Version History and Recovery]] for the limited key-version backup behavior and the uncached verification read after an uncertain write. Studio API access should use a separate test experience because Studio can otherwise touch the same data as live servers. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) · [Best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)

See [[Session Locking and Shutdown Saves]] and [[Secure Client-Server Actions]].

**Back:** [[Roblox Engine and Luau Index]]
