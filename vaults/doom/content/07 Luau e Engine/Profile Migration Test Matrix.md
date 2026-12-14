---
tags: [roblox, datastores, migration, testing, matrix]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits
  - https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching
  - https://create.roblox.com/docs/studio/testing-modes
---
# Profile Migration Test Matrix

These cases are **planned, not run**. Use a separate test experience and synthetic player records. Never use production profiles for migration testing. Record schema versions, build revision, store name/scope, result, and recovery evidence in [[Roblox Profile Migration Plan Template]].

| Case | Input / action | Expected result | Evidence |
|---|---|---|---|
| First-time user | Successful read returns no key | Create defaults only after successful no-record result; store current schema | API result and created schema |
| Current profile | Load latest supported schema | Validated values load without an unnecessary rewrite | Schema and write count |
| Each supported legacy schema | Load v1, v2, … through ordered chain | Final profile equals expected synthetic mapping; version advances once | Before/after values and migration ID |
| Retry same migration | Rerun migration transform for same record | Output is identical; no duplicate rewards, purchases, or side effects | Repeated output comparison |
| Missing optional field | Load supported old profile lacking a newly optional field | Default applied after successful load and validation | Field value and schema |
| Missing required/corrupt field | Use malformed type, invalid range, or impossible catalog ID | Load fails/quarantines safely; no empty default overwrites the record | Validation error and unchanged record |
| Future schema | Load a record version newer than this code | Older server refuses a writable session and does not downgrade/save | Session response and write count |
| Concurrent session | Two servers attempt to acquire same profile | Only lock owner can migrate/write; second session waits or fails safely | Lock owner IDs and write result |
| Transform retry | Simulate UpdateAsync re-evaluation | Pure transform returns same next value and performs no external side effect | Repeated invocation evidence |
| Read/write transient error | Fail load or save, then retry with bounded policy | No defaults after failed load; save retry is ordered and capped | Retry timings and error class |
| Ambiguous write response | Write reports error after possible backend commit | Follow-up read bypasses cache before retry/compensation | UseCache=false read and final state |
| Version restore | Read a historical version in isolated test data | Candidate is inspected and written as a new validated state, not assumed to rewind history | Source version, new version, metadata |
| Ordered store misuse | Attempt to use ordered leaderboard data as profile recovery | Plan rejects this store for versioned profile backups | Data contract and store type |
| Compatibility window | New and old server code touch compatible test profiles | Old code does not delete/downgrade new fields; rollout can be stopped safely | Code/schema compatibility grid |

For lock contention and shutdown paths, combine this matrix with [[Session Locking and Shutdown Saves]] and the main persistence tests. These cases still need a later approved test build.

**Back:** [[Roblox Engine and Luau Index]]
