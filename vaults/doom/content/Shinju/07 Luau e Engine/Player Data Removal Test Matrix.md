---
tags: [roblox, datastores, privacy, testing, matrix]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore/RemoveAsync
  - https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching
  - https://create.roblox.com/docs/cloud/reference/features/storage
  - https://create.roblox.com/docs/cloud/webhooks/webhook-notifications
  - https://create.roblox.com/docs/cloud/reference/scopes
  - https://create.roblox.com/docs/cloud-services/data-stores/data-stores-manager
  - https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten
  - https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure
---
# Player Data Removal Test Matrix

These cases are **planned, not run**. Use a separate test experience and synthetic records. Never test deletion against production player data. The matrix checks application behavior; it does not determine legal request scope or deadlines. Record details in [[Roblox Player Data Inventory and Removal Template]].

| Case | Setup/action | Expected result | Evidence |
|---|---|---|---|
| User ID association | Save a synthetic profile through each supported write path | User ID is associated with the entry; UpdateAsync preserves it | DataStoreKeyInfo.GetUserIds and schema |
| Automated RTBF template | Configure a static `{UserId}` template in a test experience and inspect its sample output | The preview resolves to only the intended synthetic store/key/scope; case and pattern match persisted records | Template preview, published config, test-entry removal |
| RTBF end-to-end | Use a separate test experience and dummy account with synthetic standard and ordered entries | Roblox processes the test request and removes every intended matching entry while unrelated entries remain | Request notification and before/after synthetic-key checks |
| Webhook API status | Inspect the current feature index before implementing an unsupported-schema fallback | The implementation uses a currently supported API version rather than blindly copying the tutorial's v1 Beta/Not Recommended sample calls | Dated API status and chosen endpoint schema |
| Webhook signature and replay | Send synthetic valid, invalid, stale, and duplicate `NotificationId` payloads to a test receiver | Only valid signed, recent, unseen requests enter the idempotent processing queue | Signature checks, timestamp decision, deduplication record |
| Webhook downtime | Simulate an unreachable test receiver until Roblox stops retries | Missed events are detected, webhook configuration is repaired, and outstanding test requests are reconciled | Delivery state, alert, and recovery record |
| Fixed profile key | Remove a synthetic `Player_<UserId>` key | Current read returns nil; operation is recorded without logging old profile value | Removal result and uncached read |
| Historical versions | Create test versions, remove current key, inspect history | Current tombstone hides the key; historical versions remain until expiry | Version IDs/timestamps and expected retention |
| Active session | Attempt processing while a controlled profile session is active | Writer is stopped/locked before delete and cannot autosave the key back | Lock owner and post-delete state |
| Multiple stores | Map a profile, leaderboard, event key, and temporary cache | Every applicable store is processed or marked not applicable; no stale index remains | Inventory table with per-system status |
| Missing key | Remove an already missing test key | Request is idempotent and records a verified no-entry state | API result and follow-up read |
| Partial failure | Force one controlled store call to fail in a multi-store run | Other successes remain recorded; failure is retryable without redoing unsafe side effects | Per-key status and retry ID |
| Ambiguous response/cache | Simulate an error after request; verify with UseCache=false | Decision is based on uncached backend state, not stale local cache | pcall result and uncached value |
| Open Cloud permissions | Use a test key limited to the required list/delete scopes | Unauthorized operation fails; authorized test entry deletion follows current schema | API key scope names and response code; no secret values |
| Data Stores Manager cooldown | Mark a disposable test key/store for deletion, then restore during cooldown | Operator understands whole-store risk and restore path | Test object status before/after |
| Retention communication | Review current key/version/tombstone state after removal | Completion message distinguishes current key deletion from historical purge timing | Approved wording and timestamp |

Use [[Workflow - Process a Roblox Player Data Removal Request]] and recheck current Creator Hub behavior before a real request. All tests remain unrun.

**Back:** [[Roblox Engine and Luau Index]]
