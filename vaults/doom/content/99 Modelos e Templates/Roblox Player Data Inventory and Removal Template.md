---
tags: [roblox, template, privacy, datastores, data-lifecycle]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore
  - https://create.roblox.com/docs/cloud/reference/features/storage
  - https://create.roblox.com/docs/cloud/reference/scopes
  - https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching
  - https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten
---
# Roblox Player Data Inventory and Removal Template

Copy for a data-lifecycle review or an authorized removal request. Track locations and status, not profile contents. Do not put passwords, API keys, raw chat, or unrelated player identifiers here. Confirm the current Roblox process and applicable requirements before communicating completion. See [[Player Data Inventory and Removal]].

## Request record

- **Internal request ID:** TODO
- **Experience/universe:** TODO
- **Requested user ID:** TODO (restrict access to this record)
- **Request received at (UTC):** TODO
- **Reviewer/authorized operator:** TODO
- **Applicable policy/process checked:** TODO
- **Request scope and exclusions:** TODO
- **Target completion/response rule:** TODO (from current policy; do not guess)

## Store and key inventory

| Store/system | Scope | Key pattern / index | Data category | UserIds attached? | Writer/cache | Removal method | Status / verification |
|---|---|---|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO | TODO | TODO | TODO |

Include only systems that the experience actually uses, such as profile, ordered leaderboard, temporary store, event index, analytics, support/moderation record, or external service.

## RTBF template coverage

| Template type/name | Store pattern | Scope pattern | Key pattern | Template owner/reviewer | Live/draft version | Tested in isolated experience? | Uncovered data/fallback |
|---|---|---|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO | TODO | TODO | TODO |

Use exact case-sensitive `{UserId}` patterns and check the sample path against live key-building code. See [[Roblox Data Store Right to Be Forgotten Templates]] and [[Workflow - Configure Roblox RTBF Data Store Templates]].

## Execution log

| Store/key reference | Writer stopped/lock held | Delete result | Retry/partial error | Uncached current-state check | Historical retention note |
|---|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO | TODO |

## Review and communication

- **All inventoried locations reviewed:** TODO
- **Caches and secondary indexes cleared/reconciled:** TODO
- **Historical version/cooldown behavior explained:** TODO
- **Open failures or external systems:** TODO
- **Final state and timestamp:** TODO
- **Player response sent through approved route:** TODO
- **Minimal audit retention rule:** TODO

## Acceptance

- Every store/key pattern in scope was inventoried or marked as not applicable with a reason.
- Every supported DataStore location maps to a reviewed RTBF template or a documented fallback.
- Active writers cannot recreate deleted entries during processing.
- Partial failures remain visible and retryable.
- Current and historical deletion state are described accurately.
- No profile values or secrets were copied into the record.

**Back:** [[Templates Index]]
