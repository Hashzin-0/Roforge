---
tags: [workflow, roblox, datastores, migration, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching
---
# Workflow - Migrate a Roblox Player Profile Safely

## Goal

Release an ordered player-profile schema change without losing valid data, racing another session, or writing defaults after an uncertain load.

## Tools

- Server-side `DataStoreService` profile owner and existing session-lock implementation
- Separate test experience with synthetic data
- [[Profile Schema Versioning and Migration for Roblox]], [[DataStore Version History and Recovery]]
- [[Roblox Profile Migration Plan Template]], [[Profile Migration Test Matrix]]

## Steps

1. **Inventory the old schema.** List every supported schema version, field type, catalog ID, maximum size, and owning code path. **Done when:** sanitized examples exist for each prior version.
2. **Write the migration plan.** Fill old/new field mappings, default conditions, validation, code compatibility window, rollout order, stop conditions, and recovery in [[Roblox Profile Migration Plan Template]]. **Done when:** another developer can review the change without guessing a field's meaning.
3. **Build a pure migration chain.** Add one deterministic non-yielding function per supported version transition. Validate output before setting the new `SchemaVersion`. **Done when:** repeated execution on the same synthetic profile produces the same final record and no external side effects.
4. **Gate the writable session.** Acquire the session lock before migrating; reject or wait when another server owns it. Treat `GetAsync()` errors, corrupt data, and future schema versions as distinct failure states. **Done when:** none of those states starts a normal writable default profile.
5. **Commit the migrated value.** Use the single profile writer and a safe `UpdateAsync()` path when the transform depends on the latest key. Keep callback code non-yielding and preserve key user IDs/metadata unless intentionally changed. **Done when:** the saved record has the validated current schema and correct profile ownership.
6. **Verify writes and retries.** If a write returns an error, follow the documented bounded retry policy; for an ambiguous result, read without cache before retrying or compensating. **Done when:** unknown outcomes cannot duplicate rewards or overwrite a newer profile.
7. **Test the migration matrix.** Run legacy/current/future/corrupt records, transform retry, lock contention, and failure paths in the separate test experience. **Done when:** every row has evidence or an explicit unrun status and no test touched production data.
8. **Roll out compatibly.** Keep old/new field compatibility while old servers can write; monitor load, validation, migration, save, and lock errors; stop expansion if a threshold fails. **Done when:** the release owner has a defined abort action and does not remove old fields prematurely.
9. **Confirm recovery readiness.** Inspect version history and any independent snapshot path without modifying live data. **Done when:** recovery identifies a validated source, authorized writer, restore rehearsal, and uncached verification plan.

## Quality checks

- Only a successful `nil` load creates a first-time default profile.
- Every supported legacy version migrates in order, and future/unknown versions fail closed.
- Update transforms are deterministic, non-yielding, and safe to re-run.
- Only the session owner can write; rollback/recovery uses the current serialized writer.
- A returned error is not assumed to mean a write did not happen.
- The test experience has isolated data and uses synthetic accounts/records.

## Pitfalls

- Releasing new code that removes fields while old servers may still save old-shaped data.
- Calling DataStore APIs, sending rewards, or yielding inside an `UpdateAsync()` transform.
- Catching any load error and replacing the profile with defaults.
- Blindly restoring a previous version over newer valid progress.
- Assuming hourly data-store versions are a full or permanent backup.
- Using Studio against the live experience's data store.

## Lessons from tests


**Back:** [[Workflow Index]]
