---
tags: [roblox, tycoon, testing, test-matrix, economy, plot-ownership]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/production/game-design/balance-virtual-economies
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Tycoon Test Matrix

These TYCOON cases are planned and unrun. Plot policy, production rate, costs, storage cap, offline earnings, rebirth, co-owner rules, and offers are proposals. Do not mark a case passed without a named build and stored evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| TYCOON-01 | New player claims a plot, activates a producer, collects, buys the first build, and reads the result | One clear loop; progress, cash, cost, and visible build agree with server state | Server & Clients; capture PlotId/generation, phase, currency revisions, screenshots, timing |
| TYCOON-02 | Two players claim one plot at once; duplicate/stale claims arrive after release/reassign | One eligible owner per generation; old claim/build requests cannot alter the new owner | Multi-client/security; record UserIds, PlotId, generation, request IDs, accept/reject |
| TYCOON-03 | Buy valid, locked, unaffordable, wrong-price, wrong-owner, and duplicate build requests | Server reads price/prerequisite, deducts once, builds once, and returns clear rejection reasons | Multi-client/security; capture catalog entry, balance, build ID, and result revision |
| TYCOON-04 | Run production under normal, paused, capped, and overflow conditions; collect twice | Server output matches formula and capacity/overflow rule; duplicate collection cannot create currency | Server; record rates, elapsed time, storage, before/after balances, action IDs |
| TYCOON-05 | Leave during production/save, reconnect to same/different server, and simulate load failure in test version | Durable progression loads once; plot release/reclaim and failed-load fallback do not duplicate or erase committed state | Server & Clients/data test version; profile revision, lock, save/retry log, plot generation |
| TYCOON-06 | Visit another plot, use public interaction, attempt owner purchase, and exercise co-owner permissions | Visitor actions are limited to declared rights; owner data/currency/builds remain protected | Multi-client/security; record role, action, authorization, and state revision |
| TYCOON-07 | Confirm rebirth with valid/invalid/stale request; interrupt or resend after commit | Exact reset/preserve list applies once; duplicate requests do not grant extra reset reward | Server; capture pre/post profile, reset generation, request and reward IDs |
| TYCOON-08 | Claim/build/collect/open catalog on touch, desktop, and controller with large text, contrast, and reduced motion | Actions remain reachable, understandable, and readable; visitor/owner status is not color-only | Device Emulator/controller; record input, focus, preferences, screenshots |
| TYCOON-09 | Compare first-session price/rate variants and idle/active periods; track source/sink and return | Selected balance fits measured earnings/costs; progression and return are explained by recorded data, not assumed rate | Server & Clients; record cohort, currency sources/sinks, time-to-first-build, capacity wait, return |
| TYCOON-10 | Review paid decoration, pass/boost, developer product receipt, rebirth, and analytics in eligible published test | Offer accurately describes effect; server receipt/state grants once; events match accepted economy actions | Decision review + published analytics; offer text, receipt/result ID, schema, dashboard window |

The matrix contains no passing results. Follow [[Workflow - Build and Verify a Roblox Tycoon]] before a future tycoon build.

**Back:** [[Genres Index]]

