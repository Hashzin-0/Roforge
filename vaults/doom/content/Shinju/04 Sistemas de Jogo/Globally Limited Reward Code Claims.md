---
tags: [roblox, game-systems, redeem-codes, datastore, persistence, concurrency, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/cloud-services/data-stores-vs-memory-stores
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/cloud-services/memory-stores/best-practices
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Globally Limited Reward Code Claims

This is a proposed application-level protocol for experience-owned codes that have a finite global use count or one-use token. It extends [[Roblox Purchase Receipt and Redeem Code Reward Delivery]]. A global quota key and a player's profile key are two independent DataStore entries; Roblox does not document a transaction that commits both at once. The protocol uses a durable reservation and recovery journal, not a platform multi-key atomicity guarantee. No implementation or test has been run.

## Choose the code's meaning first

| Code type | Limit source | Claim identity | Main tradeoff |
|---|---|---|---|
| Shared, once per account | Player profile marker | CampaignId + UserId | Simple; no global use cap |
| One shared code with a global cap | One durable campaign ledger key | Stable ClaimId and UserId entry | Exact cap is simple to reason about, but the key is hot and grows with claims |
| One unique bearer token per use | One durable record per token ID | TokenId and ClaimId | Avoids one shared counter; anyone holding the code may be first to claim it |
| One unique account-bound token | One token record with expected UserId | TokenId + bound UserId | Prevents transfer; requires correct recipient mapping |

Version CampaignId and reward configuration. A changed reward, eligibility rule, or expiration should create a new campaign revision or an explicit migration. Do not silently change the meaning of an already-reserved claim.

## Durable claim record

For a shared code with a hard global maximum, the campaign ledger needs the maximum, an issued/reserved/completed count or equivalent state, and a bounded ClaimId-to-user/status record. One possible stable ClaimId for a once-per-user campaign is a server-derived combination of CampaignId, campaign revision, and UserId. The client supplies only the displayed code; it never selects ClaimId, reward, counter key, or status.

For a campaign with N unique one-use tokens, mint no more than N token records. Each successful token record can be claimed once, so the number of issued tokens bounds the total awards without a shared decrementing counter. Use an account binding where the product promise is account-specific; otherwise explain that a bearer token goes to the first eligible account to claim it.

Keep the campaign ledger bounded. A DataStore value has a documented 4 MiB maximum, requests can be throttled at experience, server, and per-key levels, and UpdateAsync consumes both read and write request budgets. A single shared code key is therefore suitable only for a measured, bounded redemption volume. For larger distribution, consider a preallocated set of one-use token records or quota shards whose total allocations cannot exceed the advertised cap. Sharding can leave some quota unused when traffic is uneven; treat that as an explicit availability tradeoff, not extra capacity. Recheck current limits before launch. [Data store limits](https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits) · [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)

Do not use MemoryStore as the source of truth for campaign capacity, a completed claim, or a promised reward. MemoryStore is fast temporary coordination state that expires; DataStore is the durable layer for state that must survive sessions. A short MemoryStore lease may reduce duplicate work, but durable DataStore checks must decide whether a slot is reserved or a reward is granted. [Memory stores](https://create.roblox.com/docs/cloud-services/memory-stores) · [Choose between cloud services](https://create.roblox.com/docs/cloud-services/data-stores-vs-memory-stores)

## Reservation and grant sequence

All inventory, currency, eligibility, reward, and claim-marker changes must go through the profile's current session-lock owner and per-key ordered write path. Keep each UpdateAsync transform deterministic and non-yielding. The following sequence is a proposal:

1. **Validate and identify.** Normalize bounded input, resolve a server-owned campaign, confirm its time window and user eligibility, and derive the stable ClaimId. Check that the profile is loaded, writable, and not already claimed.
2. **Persist a pending pointer.** Under the profile session lock, write PendingClaim with CampaignId, revision, ClaimId, and status before reserving a global use. This lets a returning player discover an interrupted claim.
3. **Reserve one campaign use.** Update the campaign ledger with UpdateAsync. If the same ClaimId already exists, return its saved state without consuming another use. If the user's existing claim is complete, return it. If no use remains, reject without creating a reservation. Otherwise, atomically add this ClaimId/UserId as Reserved and consume one slot. For a unique token, reserve that token's record and bind it to the intended account if applicable.
4. **Apply the reward to the profile.** Through the session-locked profile mutation queue, verify the pending pointer and claim revision. If ClaimId is already marked applied, do not award again. Otherwise apply the fixed reward and durable claim marker together; keep PendingClaim until the campaign ledger reaches a terminal state.
5. **Finalize the campaign record.** Update the same campaign/token record from Reserved to Granted only after the profile save confirms the reward and marker. If this write fails or its result is ambiguous, keep the claim pending and retry with the same ClaimId.
6. **Clear the profile pointer and show success.** After the campaign record is durably Granted, clear PendingClaim through the profile owner and return the confirmed result. If pointer cleanup fails, later reconciliation observes the profile claim marker and terminal campaign state, then clears it idempotently.

A reserved slot belongs to its ClaimId while it is unresolved. Do not give it to another account just because a TTL or campaign end time passed; an update that timed out may have persisted, and a reward may already be durable. Stop new reservations at expiry, but resolve already-reserved claims under the original reward revision. A lease may schedule recovery work, but lease expiry is not proof that a claim can be released.

## Recovery and release

On profile load, reconcile PendingClaim before exposing the related reward or allowing another claim for that campaign. On a fresh request, use the same server-derived ClaimId to resume or report the existing state. A repeated operation is not a new claim.

- **Pending profile pointer, no campaign reservation:** safely retry reservation if the campaign remains open; if it is closed or exhausted, clear the pointer only after a durable read confirms no reservation exists.
- **Reserved campaign record, no profile reward marker:** retry the profile grant using the original campaign revision and ClaimId. Do not allocate that use to another player.
- **Profile reward marker exists, campaign still Reserved:** verify the marker under the owning session lock, then mark the campaign record Granted.
- **Campaign is Granted, profile pointer remains:** clear the pointer and replicate the saved result; do not issue another reward.
- **DataStore call returns an error or times out:** the final state may be unknown. Re-read without cache when needed, or repeat the idempotent same-key transform with the same ClaimId. Never generate a fresh claim identity after an ambiguous result. [Data store errors and limits](https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits) · [Versioning, listing, and caching](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching)
- **Manual release of an orphaned reservation:** first acquire the player's writable session lock and prove the reward marker is absent; clear PendingClaim through that profile owner; only then move the campaign record to Released with a compare-on-ClaimId update. Keep the profile lock until the release update is durably confirmed. If the server closes or any step is uncertain, leave the slot reserved and recover by the same ClaimId; do not make that quota available to another account. A released ClaimId may be reserved again only after the same account passes eligibility and the profile proves no claim marker exists.
- **Missing or contradictory campaign/profile state:** fail closed and preserve both records for review. Never reset a missing campaign key to its original maximum after claims may have occurred.

Use an append-only, versioned event history or bounded diagnostic fields for claim/release outcomes. Do not log raw bearer codes. For an account-bound code, verify the binding on the server before reservation. A public shared code is not a secret; rate-limit attempts and keep validity messages general. See [[Roblox Purchase Receipt and Redeem Code Reward Delivery]] and [[Session Locking and Shutdown Saves]].

## Capacity, sharding, and monitoring

- Count Reserved and Granted uses against the campaign's maximum. Count Released only after the recovery procedure proves that no reward remains.
- Keep global cap and claim records in the same canonical campaign key when using one-key reservation semantics. A separate global counter and per-claim key would add another cross-key consistency problem.
- Enforce a finite maximum campaign size, serialized value-size check, request budget, per-key throughput, and per-user server rate limit before enabling a large campaign.
- A single shared campaign key can become a hot key. Preallocated quota shards can distribute writes only if the sum of shard capacities is no greater than the advertised maximum and routing never double-allocates a claim.
- Monitor reservation age, oldest unresolved claim, available/reserved/granted/released counts, request throttling, save failures, and recovery duration. Alert on impossible counts or campaign records approaching the DataStore key size limit.
- Use MemoryStore only for temporary worker leases or wakeups. If that entry expires or is evicted, durable claim recovery must still work.

This protocol trades immediate availability for correctness when stores fail: a previously reserved use may remain unavailable until its owner returns or a safe repair runs. Any campaign-specific maximums, shard counts, UI values, or reliability claims remain hypotheses until fault and concurrency tests are run.

Use [[Workflow - Reserve and Deliver a Limited Reward Code]] and [[Global Reward Code Claims Test Matrix]] before any future implementation. Every case is planned and unrun.

**Back:** [[Game Systems Index]]
