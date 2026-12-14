---
tags: [roblox, rng, collection, testing, test-matrix, monetization]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/reference/engine/classes/PolicyService
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# RNG Test Matrix

These RNG cases are planned and unrun. Pools, weights, costs, pity, inventory capacity, and duplicate conversion are proposals. Do not mark a case passed without a named build revision and evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| RNG-01 | Join a new profile; open an earned generator, inspect its outcomes, roll, reveal, verify collection, equip, and return to play | Every phase is readable; the final server result matches one durable collection entry and one accepted equip | Server & Clients; profile revision, generator/table revision, request/result/instance IDs, capture |
| RNG-02 | Open a paid-random purchase on eligible and restricted policy profiles; inspect all outcomes, details, unique-item changes, paid gems, luck boost, and pity state | Correct current per-player percentages are visible before purchase; restricted users receive the configured allowed alternative; paid item trading follows policy | Multi-client/policy review; policy fields, displayed outcome probabilities, pool revision, screenshots |
| RNG-03 | Spoof outcome ID, rarity, odds, price, currency, pity counter, item count, table revision, and generator ID; replay or race requests | Server uses its current table and eligibility, rejects invalid/stale/duplicate actions, and grants no client-selected outcome | Server/security; request payload, accept/reject reason, resource/profile revisions |
| RNG-04 | Complete and replay a developer-product receipt; interrupt persistence; rejoin or deliver the same PurchaseId across two servers | Each durable receipt benefit is credited once; unresolved grants retry safely; a client purchase-prompt signal alone grants nothing | Multi-client/server; PurchaseId, handler result, profile revision, retry and dedupe ledger |
| RNG-05 | Fill inventory, roll at capacity, leave during a pending result, reconnect, and equip after profile restore | The accepted result is neither lost nor duplicated; capacity/overflow and saved ownership/equip rules match the contract | Server & Clients/data-store test; profile revision, operation ledger, item IDs, reconnect state |
| RNG-06 | Compare an available duplicate, a unique owned outcome, pity threshold, paid luck modifier, and changed table revision | Duplicate resolution is transparent; unique items are removed from that player's pool; current paid odds and pity reset follow the active revision | Server + decision review; table version, eligible set, odds, pity state, result distribution |
| RNG-07 | Attempt to trade or gift free, earned-only, and Robux-purchased random outcomes under both policy results | Only valid owners and policy-eligible players can transfer; each accepted transfer is committed once | Multi-client/security; user policy values, item ownership, transfer request/result IDs |
| RNG-08 | Use touch, desktop, and controller; mute audio, enlarge text, adjust contrast/color reliance, enable reduced motion, and skip reveal | Cost, odds, result, duplicate action, and navigation remain understandable and usable without color or sound or forced motion | Device Emulator/controller/accessibility settings; input path, screenshots, user-setting values |
| RNG-09 | Compare capsule, pet egg, earned drop, seasonal collection, co-op reward, and guaranteed-choice formats; vary reveal length | Comprehension, first useful reward/equip, duplicate response, completion, quit, and replay evidence distinguishes variants; no pacing value is assumed | Multi-client/playtest; mode, source, timings, feedback, funnel results |
| RNG-10 | Review offer copy, paid-random disclosures, Maturity & Compliance answers, receipt schema, and published analytics | Prices/odds are truthful, required current disclosures and policy gates are present, and server events match committed outcomes | Decision review + eligible published analytics; offer/odds capture, policy answers, event schema and dashboard |

The matrix has no passing results. Follow [[Workflow - Build and Verify a Roblox RNG Collection Game]] before a future collection build. Published custom-event behavior cannot be verified from Studio alone.

**Back:** [[Genres Index]]
