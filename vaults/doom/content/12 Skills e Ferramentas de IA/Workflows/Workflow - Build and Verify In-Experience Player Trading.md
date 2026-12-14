---
tags: [roblox, workflow, trading, inventory, security, persistence, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/reference/engine/classes/PolicyService
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/security/server-side-detection
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify In-Experience Player Trading

## Goal

Design and later implement a server-authoritative trade for game-owned items/currency that survives retries and disconnects without duplicating or silently deleting assets. Use [[In-Experience Player Trading Protocol]] and [[Player Trading Test Matrix]]. The protocol is a proposed journal/saga over two independently updated profiles, not a platform multi-key transaction. No implementation or test has been run.

## Tools

- Roblox Studio with server, multi-client, network simulation, device emulation, and Output
- [[In-Experience Player Trading Protocol]], [[Player Trading Test Matrix]], [[Inventory Data Model and Equip Flow]]
- [[Session Locking and Shutdown Saves]], [[Player Data Persistence Basics]], [[Secure Client-Server Actions]]
- A separate test experience and disposable test profiles; never test destructive save/recovery behavior against live player data
- Trade journal inspection, profile snapshots, request logs, screenshots, and the [[Roblox Playtest and Tuning Run Log Template]]

## Steps

1. **Set the allowed trade scope.** List catalog IDs, provenance types (including managed-priced pass/developer-product origins), currency classes, item exclusions, both-player policy rules, moderation gates, and capacity limits. Start with earned currency and explicitly tradeable items. **Done when:** every asset class has a named allowed/rejected rule and paid-item and managed-price handling cite current Creator Hub policy.
2. **Define the saved-data contract.** Specify stable item instance IDs, profile schema/revision, session-lock owner, active TradeId, reservations, pending credits, applied markers, currency bounds, and inventory capacity. **Done when:** a single profile record can distinguish available, reserved, pending, and owned assets without inferring from UI state.
3. **Write the phase/state contract.** Define invite, review/edit, ready, final confirmation, preparing, committing, completed, aborted, expired, disconnected, and rejoin behavior. Bind each confirm to the same TradeId and both offer revisions. **Done when:** each transition has a server condition and stale/duplicate transitions have an expected result.
4. **Implement server request validation.** Accept bounded IDs and revisions only; validate participant/session/phase, ownership, item provenance, moderation and paid-item policy, capacity, finite integer currency, request size, and rate. For affected managed-price items, query both users' price levels at join and freshly before preparation; apply the proposed sender-at-least-recipient gift and equal-level symmetric-trade rules, and fail closed on unavailable results. **Done when:** spoofed definitions, stale revisions, unauthorized players, and transfers with invalid or missing required policy data cannot alter an offer or reserve an item.
5. **Create the durable journal and prepare phase.** Persist the immutable final offer before reserving. Use each profile's session-lock owner and serialized UpdateAsync() path to reserve assets and set its active-trade pointer. **Done when:** recovery can find a trade from either profile and a partial preparation can be safely aborted before commit.
6. **Implement idempotent commit and forward recovery.** Apply one profile leg per update, moving outgoing assets to escrow and incoming assets to hidden pending credits with a per-profile applied marker. Complete the journal only after both markers are confirmed. **Done when:** a retry after an ambiguous datastore result cannot apply a leg twice and recovery finishes any one-sided commit without unlocking pending items.
7. **Build the review and confirmation UI.** Show both complete offers, totals, policy/capacity errors, revision changes, ready/final confirmation, cancel/decline, timeout, processing, and terminal result. Map touch, keyboard/mouse, and controller input and restore focus after errors. **Done when:** a player can compare the exact final revisions and cannot mistake an edited offer or local button response for a completed trade.
8. **Add moderation, recovery evidence, and minimal analytics.** Record phase and error transitions without unnecessary inventory or user-authored data. Add a server-only capability restriction and an auditable unresolved-trade review path. **Done when:** logs can correlate journal and profile legs by trade ID while avoiding client-authoritative evidence and excessive personal data.
9. **Run the planned fault and device checks in a test environment.** Execute every row in [[Player Trading Test Matrix]] with two clients, reconnects, throttling/failures, server shutdown, and supported input modes. **Done when:** each row has build revision, mode, expected/actual result, logs, and screenshots, with no planned row marked passed without evidence.
10. **Review the invariants and operational runbook.** Reconcile balances and item IDs across both profiles and the journal; review pending/aborted/completed cleanup, retention, and safe staff repair. **Done when:** evidence shows one owner or explicit inaccessible escrow per item, no uncommitted assets are usable, and unresolved cases have a documented recovery path.

## Quality checks

- The server resolves all catalog definitions, balances, ownership, eligibility, and final state.
- Both users confirm the same immutable offer revisions; any edit resets both sides.
- Each profile is session-locked and each key's update path is serialized with normal saves.
- Journal preparation is durable before profile reservations; active-trade pointers make profile-load recovery possible.
- Every profile leg has a TradeId idempotency marker and returns the same result on retry.
- Pending credits are inaccessible until both legs are confirmed and the journal is Completed.
- Cancellation/expiry cannot unwind a partially committed trade; committed work resolves forward.
- A datastore timeout never becomes a success toast, silent unlock, or blind retry against stale data.
- Paid-item trading checks each affected player's current server policy result; lookup failure fails closed for paid assets.
- Managed-price item transfers use fresh server-side price-level lookups for both users, never persisted across sessions; a failed lookup blocks the affected transfer before reservation.
- Gift and symmetric-trade price-level thresholds are labeled experience policy inspired by Roblox examples, not platform requirements; the UI does not expose numeric PriceLevel.
- Matrix evidence covers malicious remotes, concurrency, partial writes, retries, shutdown, rejoin, moderation, touch, and controller.

## Pitfalls

- Treating two UpdateAsync() calls as one atomic operation.
- Using SetAsync() from two servers or bypassing the profile session-lock/write queue.
- Trusting a client item instance, balance, offer total, ready flag, timeout, or success callback.
- Releasing one player's reservation because the other datastore request timed out; the first request may have committed.
- Marking the journal complete before both profile-leg markers exist.
- Exposing incoming items before the journal is terminal, or allowing reserved assets to be consumed/equipped.
- Reopening an expired or cancelled TradeId with changed offers.
- Checking paid-item policy only when the UI opens and failing open when policy lookup errors.
- Calling a journal/saga atomic across profiles or claiming availability during an unresolved recovery.
- Treating a planned matrix or a local Studio smoke test as production reliability evidence.

## Lessons from tests

**Back:** [[Workflow Index]]
