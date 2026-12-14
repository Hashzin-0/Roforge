---
tags: [roblox, workflow, redeem-codes, datastore, persistence, concurrency, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/cloud-services/data-stores-vs-memory-stores
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Reserve and Deliver a Limited Reward Code

## Goal

Design and later implement a globally capped or unique-token code claim with a strict maximum, a durable per-player reward, and restart-safe recovery. Use [[Globally Limited Reward Code Claims]] and [[Global Reward Code Claims Test Matrix]]. The campaign ledger and player profile are independent keys; this workflow does not assume a cross-key transaction. No implementation or test has been run.

## Tools

- Roblox Studio server and multi-client tests with disposable profiles in a separate test experience
- [[Globally Limited Reward Code Claims]], [[Global Reward Code Claims Test Matrix]]
- [[Roblox Purchase Receipt and Redeem Code Reward Delivery]], [[Session Locking and Shutdown Saves]], [[Player Data Persistence Basics]]
- DataStore request/size observability, profile snapshots, campaign ledger snapshots, logs, and screenshots
- [[Roblox Playtest and Tuning Run Log Template]]

## Steps

1. **Choose the code model.** Decide shared-per-account, capped shared code, unique bearer token, or account-bound token. Record maximum uses, campaign revision, reward, eligibility, expiry, and support owner. **Done when:** one table states whether the limit is global or per account and what a code holder is allowed to do.
2. **Set a bounded campaign ledger.** Choose one campaign key or a preallocated shard/token model. Set a finite key-size and write-rate budget based on the current DataStore limits. **Done when:** the strict maximum is the sum of durable allocations and each key's peak writes fit a measured test target.
3. **Define stable claim identity and profile fields.** Derive ClaimId on the server from campaign revision and account, then define PendingClaim and the durable claimed marker. **Done when:** duplicate requests and a retry after an unknown write response reuse the same ClaimId.
4. **Implement server validation.** Normalize short bounded input, resolve reward/config on the server, verify campaign status, profile session lock, eligibility, and server-side attempt limit. **Done when:** a client cannot choose a key, quota, recipient, reward, or claim state.
5. **Persist the player pending pointer.** Save PendingClaim under the current profile lock before the global reservation. **Done when:** a profile load can find and resume a claim interrupted before or after its quota update.
6. **Reserve capacity idempotently.** Use UpdateAsync on the canonical campaign/token key to return an existing ClaimId or atomically reserve one available use. **Done when:** parallel attempts at the last slot cannot produce reservations above the configured cap.
7. **Grant and finalize in order.** Apply the fixed reward and claim marker together in the player profile, save, mark the campaign record Granted, clear the profile pointer, then show success. **Done when:** a failed or ambiguous step can retry without double-award, quota duplication, or a false success message.
8. **Implement restart and orphan recovery.** Reconcile PendingClaim, Reserved, Granted, and Released states on rejoin. Release capacity only after the profile's session-lock owner proves no reward was granted and clears the pointer. **Done when:** campaign expiry and a temporary lock expiry never cause a reserved use to be reassigned prematurely.
9. **Build feedback and operations.** Show pending/claimed/exhausted/expired states accessibly; monitor oldest reservation, key size, request load, throttles, and count invariants. **Done when:** players understand pending claims and operators can identify an unresolved ClaimId without logging raw codes.
10. **Run the planned concurrency and fault matrix.** Execute parallel cap-boundary, write-timeout, reconnect, shard-skew, and device checks with the target build revision. **Done when:** each row records expected/actual results and evidence; no planned case is counted as passed before execution.

## Quality checks

- Campaign total is immutable for a revision and cannot be reset by a missing or malformed record.
- All claim IDs and rewards are server-derived; client input is short, bounded, and rate-limited.
- Pending profile pointer is durable before reservation; a repeated claim resumes the same ClaimId.
- Reservation count can never exceed the advertised global maximum.
- Reward and per-profile claim marker are applied in one player profile update/save.
- Campaign completion occurs only after the profile save proves the reward marker.
- An ambiguous error never creates a fresh ClaimId or frees a possibly consumed slot.
- Campaign expiry stops new reservations but does not discard promises already reserved.
- Released quota requires a lock-protected absence proof and idempotent compare-on-ClaimId transitions.
- MemoryStore is a temporary coordination aid only; durable recovery works after its TTL expires.

## Pitfalls

- Decrementing a global counter and granting a player reward as if the separate keys were atomic.
- Using a MemoryStore TTL, lock, or queue as proof that a claim completed or a quota use is free.
- Starting a fresh quota from defaults when the campaign ledger is missing.
- Returning success after a reservation but before the reward profile save.
- Releasing a timed-out reservation without checking whether either write persisted.
- Letting reserved claims expire and assigning the same promised slot to another player.
- Storing an unbounded claim map without checking the DataStore key-size and hot-key limits.
- Sharding quotas without making total allocations sum to no more than the published cap.
- Recording raw bearer codes in logs or returning distinct messages that reveal valid codes.
- Treating an unrun Studio plan or request-limit estimate as reliability evidence.

## Lessons from tests

**Back:** [[Workflow Index]]
