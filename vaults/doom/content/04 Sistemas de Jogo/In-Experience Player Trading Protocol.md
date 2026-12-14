---
tags: [roblox, game-systems, trading, inventory, security, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/reference/engine/classes/PolicyService
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/security/server-side-detection
---
# In-Experience Player Trading Protocol

This note covers items and game currency that one Roblox experience owns in its player profiles. It does not describe Roblox's platform Limited-item trading, resale, or Marketplace. The protocol below is a proposed application design; no trade system or test has been built.

## Start with a narrow trade scope

- Begin with catalog entries explicitly marked tradeable and ordinary earned currency. Keep Robux, paid currency, passes, developer products, account-bound progression, equipped/active items, and items with unclear provenance out of the initial offer catalog.
- Give every transferable item instance a stable, unique ID. Keep shared name, icon, rarity, and tradeability in a server-owned catalog; never accept client-supplied item definitions or values. See [[Inventory Data Model and Equip Flow]].
- Record provenance needed by policy checks, such as free/earned, purchased directly, or resulting from a paid random generator. Do not infer that two identical item definitions have identical trade eligibility.
- If a later design trades paid items or outcomes of paid random items, call PolicyService:GetPolicyInfoForPlayerAsync(player) on the server and read the returned IsPaidItemTradingAllowed field for each affected player. Roblox says ineligible users must not access the ability to trade those paid items. If policy lookup fails or is missing, fail closed for the affected trade. See [[Paid Random Items and RNG Policy]] and the [paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items).
- If an item's provenance is tied to a managed-priced pass or developer product, also check fresh relative price levels for both participants with MarketplaceService:GetUsersPriceLevelsAsync. Roblox warns managed prices can create gift/trade arbitrage, recommends querying users at join and for transfers, and says not to cache price-level results after a session. Proposed defaults adapted from Roblox's examples: one-way gifts require sender PriceLevel greater than or equal to recipient; symmetric trades require equal levels. These are experience rules, not platform-mandated thresholds. If a required lookup fails, is missing, or is invalid, fail closed before reservation while leaving the item usable by its current owner. A price-level pass does not replace IsPaidItemTradingAllowed. [Regional pricing and transfer examples](https://create.roblox.com/docs/production/monetization/regional-pricing) · [[Personalized Robux Shop Product Cards]]
- Apply any experience moderation restriction to the trade capability on the server. The client may display a restriction, but cannot decide that a player is allowed. Prefer quietly rejecting the trade action or temporarily disabling trading while a case is reviewed; use proportional and reversible responses. [Server-side detection and consequencing](https://create.roblox.com/docs/scripting/security/server-side-detection)
- Do not include free-form chat or user-authored notes in the first trade UI. This keeps trade offers structured and avoids turning the trade panel into an unfiltered communication feature.

## Trade state and identifiers

Use a random server-created TradeId for one trade attempt. Bind it to two distinct UserIds, the active server/session IDs, expiry time, and the current offers. Each participant has a monotonically increasing offer revision. A final confirmation is valid only for the exact pair (TradeId, OfferRevisionA, OfferRevisionB) shown on screen.

Suggested phases:

1. **InviteSent** — one player invites a nearby, eligible player. The recipient can accept or decline; accepting only opens a review session.
2. **Review / Editing** — both can add or remove allowed items and bounded ordinary currency. Each accepted server-side edit increments that side's revision and clears both ready flags.
3. **Ready** — each player marks the current revisions ready. Any offer edit, policy change, moderation restriction, or session loss clears readiness.
4. **FinalConfirm** — show both complete offers and net balances. Each player confirms the same immutable revision pair. A changed offer starts review again; no confirmation is reused.
5. **Preparing** — create a durable journal record, then reserve both offers in their profiles. Each profile update verifies its own session lock, revision, item ownership, eligibility, currency, and capacity. Reservations cannot be equipped, spent, deleted, or offered elsewhere.
6. **Committing** — only after both profile reservations are durably confirmed, apply one idempotent profile update per participant. The update removes the outgoing escrow and adds the incoming assets as hidden pending credits, with a per-profile applied marker for this TradeId.
7. **Completed** — mark the journal complete only after both profile legs are confirmed. Then make the pending credits visible and clear the active-trade pointer through idempotent profile updates.
8. **Aborted / Expired** — allowed before any commit leg is applied. Release reservations idempotently and clear profile pointers. Cancel and expiry requests cannot roll back a commit already in progress.
9. **NeedsReview** — fail closed if journal/profile data is missing, contradictory, or corrupt. Keep affected assets inaccessible and record enough server evidence for a safe, auditable repair.

Before Preparing, either player can cancel, decline, or time out the review. A disconnect before any durable preparation cancels the attempt. If one or both profiles are prepared, recovery follows the journal: abort and release only if no commit leg was applied; otherwise finish forward. Once committing begins, disconnect, cancellation, server shutdown, or retry is not a reason to abandon the transaction.

## Profile and journal contract

Keep the player's inventory, balances, profile revision, session-lock data, active trade pointer, reservations, pending credits, and applied-trade IDs in a profile record that the profile system updates as one key. Roblox describes UpdateAsync() as a read-transform-write for a single entry; it counts against read and write limits, may fail, and its transform cannot yield. Keeping related values together makes a single profile update easier to reason about, but two player keys are still two independent updates. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) · [Player data and purchasing systems](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)

Store a durable journal keyed by TradeId with both UserIds, the immutable offers and revisions, reservation/commit markers, timestamps, schema version, and status. Also store the active TradeId in each participant profile when reserving, so a profile load can discover work that needs reconciliation. The profile's session-lock owner remains the only writer for that profile; route trade updates through the same per-key serialized write path as saves. See [[Session Locking and Shutdown Saves]].

This is an application-level journal/saga, not a Roblox multi-key transaction. A successful write to one key does not prove that the other key changed. Use deterministic, non-yielding UpdateAsync() transforms and idempotency markers so a retry after an ambiguous result checks current state instead of applying the transfer twice. Roblox's player-data guide warns that datastore calls can fail, requests need ordered handling per key, and retries must not race newer state. [Player data and purchasing systems](https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing)

### Invariants

- One item instance has exactly one authoritative owner or one explicit, inaccessible trade escrow/pending state. A reservation is still owned by its original profile until the profile leg commits.
- Both profiles hold the same TradeId while prepared or committing. A normal inventory action cannot use, equip, delete, sell, or re-offer reserved or pending assets.
- Each leg checks its applied marker before changing balances/items. Replaying a leg with the same TradeId changes nothing after its first application.
- The journal cannot become Completed until both profile legs have durable applied markers. Pending credits stay hidden until that state is confirmed.
- An aborted trade is possible only if no commit leg applied. If a commit marker exists, recovery continues forward; it does not refund one side and leave the other paid.
- If the journal cannot be read, the profile remains locked for normal item mutation until the record is recovered or safely reviewed. Do not silently clear a pointer or recreate missing items from client claims.
- Apply capacity to the post-trade inventory, counting pending credits. Check currency integer bounds and both balances before reserving.

## Server validation for each request

Treat every remote as a request to change server state. Roblox requires the server to validate client-supplied values and context, including type, structure, permission, range, rate, and NaN/infinity cases. The server should receive stable IDs and revisions, then resolve all definitions and ownership from authoritative profile/catalog state. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

For every invite, edit, ready, final confirmation, cancel, and retry:

- Confirm both Player objects are present, distinct, in the expected same-server trade session, and permitted by the experience's moderation/capability policy.
- Check the request's TradeId, participant role, phase, offer revision, payload size, item-count limit, and server-side rate budget. Reject stale, duplicate, out-of-order, spoofed, or oversized requests without changing the offer.
- Resolve each item ID in the offering profile. Verify ownership, stable instance ID, catalog tradeability, provenance restrictions, equipped/quest/escrow status, and current profile revision.
- Validate currency as a finite, non-negative integer within a game-defined cap. Never trust a quoted balance, price, item definition, or UI total from the client.
- Recheck both players' policy and moderation eligibility before preparation, even if it was checked at invite time. Policy and access can change during review.
- For transfers involving managed-priced item provenance, call GetUsersPriceLevelsAsync with both participant UserIds on the server at join and again immediately before preparation. Never persist levels across sessions or use another user's cached response. Apply the documented experience rule (gift sender >= recipient; equal levels for symmetric trades); if either current value is unavailable or invalid, do not reserve or commit. Tell players only that the transfer is unavailable under the current eligibility rules; do not expose numeric levels. [Regional pricing](https://create.roblox.com/docs/production/monetization/regional-pricing)
- Compare final confirmations against both current revisions. A stale confirmation returns the current review state and asks both players to inspect it again.
- Let the server announce a result only from the durable journal/profile state. Client animations, button responses, RemoteEvent delivery, or a local success toast are not proof that ownership changed.

## Recovery and shutdown rules

Use the durable active-trade pointer to reconcile on profile load before exposing inventory mutation. Read the journal and inspect the profile's reservation/applied markers. Run each recovery operation through the owning profile's lock and ordered write queue.

- **Journal open, no reservations:** expire or abort; no profile changes are needed.
- **One reservation, neither leg committed:** mark abort intent and release that reservation idempotently. If the second reservation is safe and the design chooses forward completion, do so only from the original immutable offers after fresh eligibility checks; otherwise abort before commit.
- **Both reserved, no leg committed:** either abort and release both, or proceed with the exact accepted revisions. Do not alter the offers during recovery.
- **One leg committed:** finish the second leg from the immutable journal. Do not expose pending credits or let either profile use reserved assets until the journal is terminal.
- **Both legs committed, journal incomplete:** retry marker checks, then mark Completed. Reveal pending credits only after this durable terminal status.
- **Journal completed, profile cleanup incomplete:** promote pending credits and clear pointers idempotently when each profile is available.
- **DataStore error, server shutdown, or repeated timeout:** keep the trade pending, bound retries, preserve journal state, and surface a truthful "trade processing" state. Do not report success or release items because a request timed out.
- **Contradictory or missing records:** quarantine the affected trade assets and alert the operational review path. Any repair needs an auditable before/after record and a proof that the same item is not live in another profile.

Do not describe these steps as a guarantee of global atomic visibility. DataStore APIs can fail and the platform does not document a two-key transaction here. The design goal is durable eventual resolution with no duplicated item/currency creation, no silent loss, and no use of one-sided pending assets; the planned fault-injection matrix must challenge that claim before release.

## Interface and minimal measurement

Show an invite, editable two-sided offer, currency totals, ready state, final comparison, explicit confirmation, and terminal result. After any edit, visibly clear both readiness/confirmation states. Show item names, quantities, item provenance restrictions, and a concise reason when an offer is disallowed. Offer cancel/decline and a visible timeout. Preserve the selected player, focus location, and readable layout across touch, keyboard/mouse, and controller; do not rely on color, motion, or sound alone. Use [[Gamepad and Console UI Navigation]] and [[UI Foundations and Responsive Layout]] for input and layout checks.

Record only what is needed to debug reliability and abuse: trade lifecycle event, coarse terminal reason, phase durations, retry/error counts, and anonymized stable participant references under the game's retention policy. Avoid logging full inventory payloads, free-form text, or unnecessary sensitive data. Use server-confirmed events; a clicked button is not a completed trade. See [[Analytics Events and Decision Loops]] and [[Proportionate Moderation Consequences]].

Use [[Workflow - Build and Verify In-Experience Player Trading]] and [[Player Trading Test Matrix]] before any later build. Every matrix case is planned and unrun.

**Back:** [[Game Systems Index]]
