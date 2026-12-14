---
tags: [roblox, survival, testing, test-matrix, expedition, co-op]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Survival Test Matrix

These SURVIVAL cases are planned and unrun. Loss rules, resources, party policies, threat values, pacing, and persistent rewards are proposals. Do not mark a case passed without a named build and stored evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| SURVIVAL-01 | New player reviews risk, starts, gathers, uses/crafts one item, and extracts | Onboarding teaches one loop; phase, controls, and loss rule are clear before danger | Server & Clients; phase/revision, objective, action timing, screenshot, result ID |
| SURVIVAL-02 | Pick up valid item, exceed capacity, repeat an item ID, use out of range, and submit stale/duplicate requests | Server grants one eligible item and rejects invalid claims; UI count matches accepted inventory | Multi-client/security; item/action IDs, inventory revision, range, rejection |
| SURVIVAL-03 | Craft with valid/invalid ingredients, spam requests, and disconnect during crafting | Ingredients consumed and output granted once; no negative inventory or duplicate product | Server & Clients; recipe, inventory before/after, request ID, commit result |
| SURVIVAL-04 | Test warning and escape from different distances, camera angles, and devices; take valid/invalid damage | Damage follows server rule; warning has a response window and is not color/audio-only | Device & multi-client; warning lead time, hit source, status, health, frame |
| SURVIVAL-05 | Down a player, attempt valid/invalid revive, or allow defeat; compare party extraction decisions | Written revive/team rule applies; clients cannot assert revive, extraction, or reward eligibility | Multi-client/security; roster, eligibility, timer, action ID, outcome |
| SURVIVAL-06 | Extract before/after timer, leave the zone, interrupt, lose a party member, submit twice | Only eligible players bank correct temporary items once; extraction commits or resets clearly | Multi-client; zone/phase, roster, carried/banked items, result and reward IDs |
| SURVIVAL-07 | Die, abandon, leave Results, reconnect to same/different server, retry profile commit | Loss and persistence match disclosure; committed reward is neither lost nor duplicated | Server & Clients/data test version; SessionId, profile revision, logs, item ledger |
| SURVIVAL-08 | Play on touch, desktop, and controller with large text, contrast, reduced motion, and muted audio | Controls and danger/status/results stay legible; preferences do not hide key information | Device Emulator/controller; input, preferences, safe areas, screenshots |
| SURVIVAL-09 | Compare solo/co-op and shorter/longer trip conditions on one route | Players understand push/return choice; completion, down/defeat, party wait, and return data guide pacing | Server & Clients; party size, route, duration, recovery, camp return |
| SURVIVAL-10 | Review cosmetics/progression/offers and published analytics after extraction/defeat | No hidden paid loss advantage; server events match committed outcomes and use bounded fields | Decision review + eligible published analytics; offer text, schema, result ledger, dashboard |

The matrix has no passing results. Follow [[Workflow - Build and Verify a Roblox Survival Expedition]] before a future survival build.

**Back:** [[Genres Index]]

