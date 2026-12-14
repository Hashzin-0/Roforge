---
tags: [roblox, datastores, persistence, migrations, profiles]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
---
# Profile Schema Versioning and Migration for Roblox

Treat a saved player profile as a versioned contract. Put an integer `SchemaVersion` inside the record, validate every field after a successful load, and move old schemas forward through a small ordered migration chain. Roblox recommends keeping player data in one or a few keys when it fits the 4 MB per-key limit; related state in one key is easier to update and recover atomically. [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)

## Define migrations as pure transformations

Keep migration functions deterministic, bounded, and independent of yielding services. `UpdateAsync()` may re-run its transform when concurrent updates occur; Roblox requires the transform not to yield. A transform that awards currency, fires remotes, logs a one-time event, or changes global state can repeat those side effects. Keep side effects outside the callback and make the transformation itself idempotent. [GlobalDataStore](https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore) · [Player data and purchasing](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)

Use an ordered chain such as `migrateV1ToV2`, `migrateV2ToV3`, then validate the current schema. Each migration should:

1. Accept exactly the documented prior shape.
2. Rename/copy fields without discarding old values until the new field validates.
3. Add defaults only for optional fields, after confirming the record loaded successfully.
4. Set the next schema version only after all transformations and validation succeed.
5. Return an explicit error or quarantine state for corrupt, unknown, or future-version records. Never replace an unknown profile with empty defaults.

For a future `SchemaVersion` written by newer code, fail closed and do not save with older code. During rolling releases, keep code compatible with both old and new data until older servers can no longer write. Use an expand-and-contract release: first add/read the new representation while tolerating the old one; migrate safely; remove obsolete fields in a later release after compatibility is no longer needed. This is a release design pattern, not a Roblox platform API.

## Run migration under profile ownership

Acquire the session lock before making a writable profile. Load/validate/migrate as part of the one profile-owner path, not in a background script that races the active session. Prefer `UpdateAsync()` when migration must compare with and transform the latest key value; use the session lock to prevent independent live sessions from saving stale copies. Keep the transform non-yielding and preserve user IDs and metadata through `DataStoreKeyInfo` if the callback receives it. [Best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices) · [Session locking](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)

Do not default a failed `GetAsync()` result. Distinguish a successful `nil` for a first-time profile from an API error or a decoded record that fails validation. Retry only transient failures with capped attempts/backoff; if the load remains uncertain, keep the player out of writable gameplay and provide a graceful retry/failure message. [Best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)

## Plan release and recovery

Before release, document each old/new shape, synthetic example, conversion, default rule, validation, abort condition, compatibility window, and recovery step in [[Roblox Profile Migration Plan Template]]. Validate a sample of prior records in a separate test experience, then use a small controlled release and monitor load/migration/save failures before expanding. Never test destructive migrations against production player records.

For backups and version history, see [[DataStore Version History and Recovery]]. For lock, autosave, and shutdown ordering, see [[Session Locking and Shutdown Saves]] and follow [[Workflow - Migrate a Roblox Player Profile Safely]].

**Back:** [[Roblox Engine and Luau Index]]
