---
tags: [roblox, game-systems, redeem-codes, testing, datastore, persistence, concurrency]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits
  - https://create.roblox.com/docs/cloud-services/data-stores-vs-memory-stores
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/studio/testing-modes
---
# Global Reward Code Claims Test Matrix

Planned cases for [[Workflow - Reserve and Deliver a Limited Reward Code]]. No case has been run. Use a separate test experience, disposable profiles, and a small test quota. Capture build revision, server/session IDs, ClaimId, campaign ledger state, profile snapshots, request errors, device mode, and screenshots. Do not run failure injection against production campaign state.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| GCODE-01 | Redeem a valid capped shared code with quota remaining | One reservation, one profile reward/marker, one Granted campaign record | ClaimId, ledger/profile before and after |
| GCODE-02 | Two players claim the final remaining use simultaneously on separate servers | At most one new ClaimId reserves the last slot; the other sees exhausted | Both server IDs, campaign key revision, reservation count |
| GCODE-03 | One player sends duplicate requests on one server and from a second session attempt | Same server-derived ClaimId is returned; profile lock and ledger do not create another use | Session lock, ClaimId, ledger entry count |
| GCODE-04 | Campaign ledger write times out after the reservation may have persisted | Retry uses the same ClaimId and observes Reserved or safely confirms no reservation; no second slot is consumed | Error, uncached/readback or retry state |
| GCODE-05 | Campaign reservation persists but profile reward save fails | Slot remains Reserved to that user; response says pending; rejoin retry grants once | Ledger status, PendingClaim, profile save result |
| GCODE-06 | Player reward save succeeds but campaign Granted update fails | Reward marker prevents re-award; reconciliation finalizes the same campaign ClaimId | Profile marker, ledger retry, final count |
| GCODE-07 | Server stops after PendingClaim is saved but before quota reservation | Rejoin can resume the same claim or clear it only after proving no reservation exists | Profile pointer, ledger lookup, recovery action |
| GCODE-08 | Server stops after quota reservation but before profile grant | Rejoin follows the Reserved record and original campaign revision; no other account receives the slot | Ledger reservation, profile state, rejoin result |
| GCODE-09 | Campaign expires after a valid reservation but before the player reconnects | New reservations are denied; existing Reserved claim remains deliverable under its saved reward revision | Expiry time, reserved revision, recovery result |
| GCODE-10 | Attempt to release a stale reservation while a profile session lock is active elsewhere | Release is blocked until the owning lock can prove no reward marker and clear PendingClaim | Lock owner, release decision, state snapshots |
| GCODE-11 | Corrupt or remove the campaign ledger after possible use | Claim flow fails closed; it does not reset the maximum or issue a fresh grant | Error path, unchanged profile, operator alert |
| GCODE-12 | Submit invalid, oversized, Unicode-confusable, expired, or account-bound-to-another-user code | Server rejects before quota reservation and gives a general response | Bounded input class, ledger unchanged, response |
| GCODE-13 | Submit code requests above the server rate limit | Requests are rejected before campaign DataStore writes | Rate-limiter counters and request budget |
| GCODE-14 | Run a unique bearer token claim from two users at once | Exactly one account reserves that token ID; the loser cannot reuse it | Token record, both account IDs, final state |
| GCODE-15 | Run a unique account-bound token from the wrong account | No reservation or reward is applied to the wrong account | Bound UserId check, unchanged profile/token |
| GCODE-16 | Use a MemoryStore lease, then let it expire before durable recovery runs | DataStore ledger/profile remain sufficient to resume; no expired lease frees a reserved slot | MemoryStore TTL, durable ClaimId, recovery log |
| GCODE-17 | Fill the capped ledger toward the configured serialized-value size and request budget target | Writes stay within the chosen tested envelope; alert/deny safely before the hard key limit | JSON encoded size, request units, throttling |
| GCODE-18 | Run a sharded quota campaign with intentionally skewed user distribution | Sum of shard reservations never exceeds total cap; stranded uses and denial rate are measured | Per-shard allocation/use and distribution |
| GCODE-19 | Complete the redemption UI on touch, keyboard/mouse, and controller with pending/error states | Code input, focus, status, and retry are operable without color, sound, or motion alone | Device screenshots and input/focus log |

Use [[Roblox Playtest and Tuning Run Log Template]] for later execution. All 19 cases remain planned/unrun.

**Back:** [[Game Systems Index]]
