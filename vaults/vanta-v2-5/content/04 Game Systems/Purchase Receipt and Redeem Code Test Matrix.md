---
tags: [roblox, game-systems, monetization, purchase-receipts, redeem-codes, testing, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/studio/testing-modes
---
# Purchase Receipt and Redeem Code Test Matrix

Planned cases for [[Workflow - Deliver Roblox Purchase and Redeem Code Rewards]]. No case has been run. Use test-only products and disposable profiles in a separate published test experience. Capture build revision, receipt ID (redacted as appropriate), server logs, profile snapshots, save result, input mode, and screenshots. Never purchase or inject failure against a live experience as part of this research note.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| REWARD-01 | Complete one valid developer-product purchase with the profile loaded and locked | Reward and PurchaseId are durable before receipt success is returned; one grant appears | ProductId, PurchaseId marker, profile before/after, callback result |
| REWARD-02 | Deliver the same receipt again after its durable marker exists | Receipt is acknowledged with no second reward | Duplicate callback, unchanged count/balance |
| REWARD-03 | Deliver two receipts for the same player in reversed order | Each independent PurchaseId is granted once; order does not change reward meaning | Receipt IDs, product IDs, final profile |
| REWARD-04 | Deliver the same receipt concurrently to two servers/session attempts | One session owns the profile; one durable grant occurs and other handler observes or waits for the marker | Server/session IDs, lock, callback results, marker |
| REWARD-05 | Receipt arrives before profile load finishes | Handler waits only under a bounded lifecycle policy or returns retry; no false success | Load state, callback duration/result, rejoin delivery |
| REWARD-06 | Payer is unavailable to the current server when a receipt is handled | Receipt stays unresolved and is retried on a later eligible opportunity; no client prompt event grants it | Player lookup, retry enum, subsequent callback |
| REWARD-07 | Profile save fails after reward/marker is staged in memory | Receipt is not acknowledged until saved state proves grant; retry cannot double-award | Injected fault, persisted snapshot, second callback |
| REWARD-08 | Save succeeds but the platform does not record the acknowledgement, then redelivers | Durable PurchaseId marker prevents a duplicate grant and the receipt can be acknowledged again | First callback result, replay, one reward |
| REWARD-09 | PromptProductPurchaseFinished fires with false or true but no receipt is processed yet | No purchase benefit is granted from the prompt event | Prompt event, receipt state, unchanged profile |
| REWARD-10 | Receipt references an unknown or misconfigured ProductId | No guessed reward is granted; receipt stays unresolved and server records an actionable configuration error | ProductId, handler route, unresolved status |
| REWARD-11 | Redeem a valid public campaign code once | Fixed campaign reward and claim marker persist together; result is shown after save | CampaignId, profile before/after, response |
| REWARD-12 | Redeem the same code twice or send simultaneous duplicate requests | Only one reward is applied; subsequent requests receive the general unavailable/already-claimed response | Duplicate requests, claim marker, one grant |
| REWARD-13 | Submit invalid, expired, malformed, oversized, Unicode-confusable, or wrong-case variants | Server normalizes only the defined form, rejects safely, and does not reveal a validity oracle | Bounded input class, response, server validation |
| REWARD-14 | Spam code claims above the configured server rate | Excess requests are rejected before datastore work; legitimate retry remains available later | Rate-limit counters and datastore call count |
| REWARD-15 | Profile update fails during a valid code claim | No success message appears and no claim marker/reward is partially applied; safe retry works | Fault point, persisted state, retry |
| REWARD-16 | Two devices submit the same code while profile loads or saves | Session lock and serialized profile path produce one reward and consistent UI state | Device/server IDs, lock owner, profile revision |
| REWARD-17 | Send a tradeable owned item as a gift while recipient is offline, then reconnect | Existing trade journal recovers the transfer once; no new receipt or client claim bypasses the trade protocol | TradeId, both profiles, recipient rejoin |
| REWARD-18 | Attempt to start a paid gift flow with only a client-selected recipient and no durable intent association | Flow is unavailable or rejected; receipt cannot be acknowledged as a recipient grant | Server gate and unchanged product/reward state |

Use [[Roblox Playtest and Tuning Run Log Template]] for later execution. All 18 cases remain planned/unrun.

**Back:** [[Game Systems Index]]
