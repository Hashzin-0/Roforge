---
tags: [roblox, game-systems, trading, testing, persistence, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/studio/testing-modes
---
# Player Trading Test Matrix

These are planned tests for [[Workflow - Build and Verify In-Experience Player Trading]]. No case has been run. Use disposable profiles in a separate test experience. Capture build revision, server and client logs, profile snapshots, journal record, device/input mode, and screenshots. Never inject failures into live player data.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| TRADE-01 | Two eligible players invite, edit, ready, review, and confirm unchanged offers | One journal reaches Completed; each profile applies its leg once and both users see the result | TradeId, both revisions, journal phases, before/after profiles |
| TRADE-02 | Player A changes an item or currency after either player is ready | Both readiness flags clear; prior final confirmations become invalid | Revision sequence and client state |
| TRADE-03 | Replay an old confirmation after an offer revision changes | Server rejects it without preparing or changing either profile | Request ID, revisions, unchanged profile/journal |
| TRADE-04 | Send forged item definition, someone else's instance ID, untradeable/equipped item, or oversized offer | Server rejects request and leaves the offer/profile unchanged | Server validation reason and state snapshots |
| TRADE-05 | Send negative, fractional, NaN, infinite, or over-cap currency | Every invalid value is rejected; valid balance remains unchanged | Raw bounded request classification and server result |
| TRADE-06 | Both sides offer items that would exceed recipient capacity or violate currency bounds | Preparation is denied before any commit leg; offers remain reviewable | Capacity/balance check and journal status |
| TRADE-07 | Offer a paid-random outcome while one participant's policy field is false | Server denies that paid-item trade for the ineligible participant | Policy lookup result, item provenance, denial |
| TRADE-08 | Policy lookup errors or omits the paid-trading field during an affected offer | Affected paid-item offer fails closed; no reservation or commit occurs | Error handling, user message, unchanged profiles |
| TRADE-09 | Moderation service marks one participant temporarily unable to trade | Server rejects invite/preparation even if the client UI was already open | Capability decision and audit event |
| TRADE-10 | Disconnect one player before preparation, then reconnect | Trade cancels/expires without profile ownership change; stale UI cannot revive its TradeId | Journal phase, profile snapshots, reconnect state |
| TRADE-11 | Fail the second profile reservation after the first reservation persists | No commit begins; recovery aborts and releases the first reservation exactly once | Fault point, active-trade pointers, reservation markers |
| TRADE-12 | Fail or time out one profile commit after the other leg commits | Trade stays pending; both participants' assets remain unavailable as defined; recovery completes forward without duplicate transfer | Journal, both applied markers, item IDs and balances |
| TRADE-13 | Simulate a write that persisted but returned an ambiguous error, then retry the same leg | Existing applied marker prevents a second debit/credit | Retry trace and single marker/transfer in profile |
| TRADE-14 | Shut down server after both reservations, after one commit, and after both commits but before journal completion | On rejoin, recovery resumes from the durable state; no one-sided pending credit becomes usable | Shutdown point, journal state, rejoin reconciliation |
| TRADE-15 | Open a second server/session for a profile while a trade session lock is live | Second writer cannot modify or unlock the active profile; trade follows the owning lock queue | Session IDs, lock metadata, rejected write |
| TRADE-16 | Retry cancel, expiry, completion, and profile cleanup events multiple times | Terminal transitions and cleanup are idempotent; a committed trade cannot be rolled back | Repeated event IDs and final journal/profile snapshots |
| TRADE-17 | Complete the flow using touch and controller, including focus restoration after a validation error | Offers and final revision pair remain readable and operable; errors are not color-, sound-, or motion-only | Device mode screenshots, focus path, input log |
| TRADE-18 | Gift an item tied to managed pricing when the sender's fresh price level is below the recipient's | Proposed sender-at-least-recipient rule denies before reservation; current owner keeps the item | Fresh lookup result, unchanged profiles, generic eligibility message |
| TRADE-19 | Gift a managed-price item when sender level equals/exceeds recipient, then fail paid-item policy for one side | Price-level rule permits review, but IsPaidItemTradingAllowed still blocks the paid-item transfer | Both policy results, TradeId/journal, profile snapshots |
| TRADE-20 | Offer managed-price-derived items in symmetric trades with equal and unequal fresh levels | Equal levels may continue to final review; unequal levels are denied before reservation | Fresh results, offer revisions, reservation state |
| TRADE-21 | Make GetUsersPriceLevelsAsync fail or return missing/invalid party data, including after a prior-session value exists | Affected transfer fails closed and does not reuse persisted/cross-session data or expose numeric levels | Error category, cache/session trace, unchanged profiles, UI text |

Use [[Roblox Playtest and Tuning Run Log Template]] to record each case. All 21 cases remain planned/unrun until evidence from an identified build is attached. Managed-price levels are transfer policy inputs, not player-facing scores or exact purchase-history records.

**Back:** [[Game Systems Index]]
