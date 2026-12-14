---
tags: [roblox, game-systems, monetization, robux-transfers, receipts, persistence, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/robux-transfers
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/roblox-plus
  - https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/studio/testing-modes
---
# Robux Transfer Test Matrix

Planned cases for [[Workflow - Implement and Verify Roblox Robux Transfers]]. No case has been run. Transfers move real platform Robux, so use only an approved isolated test arrangement that does not spend live Robux or touch production profiles. If the current platform offers no safe receipt injection for a case, record it as unavailable/unrun; do not mock a Roblox receipt and call that platform verification. Capture build revision, redacted intent/TransferRequestId, receipt type and PlayerId, profile revision, save result, UI state, and device.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| ROBTR-01 | Server starts a permitted transfer at the current minimum amount with eligible test accounts | Server prompt opens; a returned TransferRequestId is saved to the pending intent; no settlement is claimed yet | Server call, intent state, returned ID, UI state |
| ROBTR-02 | Server starts a permitted transfer at the current maximum amount | API accepts the range if accounts are eligible; platform prompt remains authoritative | Amount validation, prompt result, ID |
| ROBTR-03 | Request amount below minimum, above maximum, fractional, negative, NaN, or infinity | Server rejects invalid amount before API call | Payload, validation result, no transfer request |
| ROBTR-04 | Client substitutes another recipient or amount after UI confirmation | Server validates and rejects/normalizes to the immutable confirmed request; no forged request is opened | Client payload, server intent, prompt args |
| ROBTR-05 | Ineligible non-Plus user attempts to send | Platform prompt/eligibility checks prevent settlement; no sender or receiver perk is granted without a receipt | Prompt outcome, no receipt/reward |
| ROBTR-06 | Eligible sender selects a receiver who is not a Plus subscriber | Receiver subscription is not an experience gate; Roblox prompt applies current receiver eligibility | Account setup, platform result |
| ROBTR-07 | Transfer requires recipient acceptance or parental approval | UI remains pending; no experience reward is granted before settlement receipt | Pending prompt, receipt absence, profile state |
| ROBTR-08 | Recipient or parent rejects, or the platform cancels an unaccepted transfer | No settled receipt-backed perk is granted; pending intent is reconciled to a cancelled/rejected UI state when supported | Platform status, handler calls, unchanged profiles |
| ROBTR-09 | Complete one transfer and deliver sender and receiver receipts | Both receipt types use the same TransferRequestId; each PlayerId maps to the correct side and each side's durable policy is applied | Receipt types, PlayerIds, shared ID, server log |
| ROBTR-10 | Redeliver the sender receipt after its marker is durable | No second sender reward; sender receipt resolves | Side marker, reward count, callback result |
| ROBTR-11 | Redeliver the receiver receipt after its marker is durable | No second receiver reward; receiver receipt resolves independently | Side marker, reward count, callback result |
| ROBTR-12 | Process both side receipts concurrently on separate servers | Side-scoped idempotency keys prevent duplicates and do not suppress the other participant's valid reward | Server/session IDs, composite keys, both profiles |
| ROBTR-13 | Store one global Boolean keyed only by TransferRequestId in a test harness | Architecture review catches the collision risk; sender and receiver leg markers remain distinct | Design review and marker schema |
| ROBTR-14 | Receipt arrives with unknown TransferRequestId or conflicting side/user mapping | No reward is guessed; receipt stays unresolved and case is routed to controlled reconciliation | ID, side, ledger lookup, `NotProcessedYet` |
| ROBTR-15 | Persist TransferRequestId fails after API returns | UI does not show a tracked request; no reward is granted without the mapping; same request is reconciled without prompting again | API result, persistence failure, receipt state |
| ROBTR-16 | Callback arrives before the durable intent-to-request mapping is visible | Handler defers and does not grant; verify later receipt redelivery/reconciliation in the isolated test | Read result, callback decision, later handler |
| ROBTR-17 | Sender profile is offline or not present in the callback server | Sender receipt remains unresolved and is handled on a later eligible opportunity; no false success | Player lookup, receipt decision, rejoin callback |
| ROBTR-18 | Receiver is offline when the transfer settles | Receipt can be processed on a later receiver session; sender and receiver flows remain independent | Receipt timing, user sessions, receiver profile |
| ROBTR-19 | One participant's session lock is held on another server | Only the owning profile session can mutate; unavailable side returns `NotProcessedYet` | Lock owner, no conflicting revision, callback result |
| ROBTR-20 | Fail profile save after staging a side reward and marker | Receipt is not returned `Processed` until the saved profile proves both values | Fault point, data before/after, receipt decision |
| ROBTR-21 | Save succeeds but receipt acknowledgement is replayed or uncertain | Same side-scoped marker prevents duplicate effect | Stored marker, callback replay, final reward |
| ROBTR-22 | Prompt call throws before returning a request ID | Flow does not automatically start a duplicate; UI shows a safe unresolved/error state | Call error, intent state, prompt count |
| ROBTR-23 | Review sender/recipient payout amounts for a 100 Robux transfer | UI copy matches the current Creator Hub split and clearly says platform values may change | UI capture, documented source date |
| ROBTR-24 | User has reached an aggregate account transfer limit or region-specific check | Platform-controlled prompt explains eligibility; game does not hard-code an account-level conclusion or award a perk | Prompt result, no reward, current policy reference |
| ROBTR-25 | Navigate request, pending, rejection, and receipt-confirmed states on touch, keyboard/mouse, and controller | Focus, amount, recipient, and status are readable and no status relies only on color/audio | Device, focus order, screenshots |
| ROBTR-26 | Review analytics and support logs across success, rejection, retry, and duplicate receipts | Events are coarse and server-confirmed; access-controlled support data includes only needed identifiers; no unnecessary personal data | Event schema, redaction review |
| ROBTR-27 | Attempt to use platform transfer receipt as a developer-product purchase or item-trade receipt | System rejects the cross-type assumption; the correct feature handler remains separate | Handler routing, unchanged product/trade state |

All 27 ROBTR cases remain planned/unrun. Current support eligibility limits and age rules are changeable; recheck them before release. Use [[Roblox Playtest and Tuning Run Log Template]] for later execution.

**Back:** [[Game Systems Index]]
