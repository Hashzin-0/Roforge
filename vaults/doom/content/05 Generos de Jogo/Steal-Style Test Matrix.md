---
tags: [roblox, steal-style, testing, test-matrix, multiplayer, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/studio/testing-modes
---
# Steal-Style Test Matrix

These STEAL cases are planned and unrun. Route, carry penalty, reward, defense, recovery, and loss rules are proposals. Do not mark a case passed without a named build revision and evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| STEAL-01 | Join a fresh party; prepare, select a target, enter, take one item, choose a return, deposit, view results, and return to hub | The raid reaches one valid terminal result; the item and reward are secured or lost exactly once under the stated rule | Server & Clients; RaidId/RunId, phase revisions, target/item/result IDs, screen capture |
| STEAL-02 | Join/leave during prep, infiltration, carrying, intercept, deposit, results; disconnect owner and carrier at each phase | Roster, rejoin, target release, carried-item recovery, and committed result match the announced policy without duplicate ownership | Multi-client; roster/ownership revisions, disconnect phase, rejoin state, result ledger |
| STEAL-03 | Have two players race for one target; reset or replace the target during pickup; replay old pickup/deposit requests | Exactly one current owner/carrier and one deposit result exist; stale ownership revisions are rejected safely | Server & Clients/security; target revision, request/result IDs, owner before/after |
| STEAL-04 | Spoof range, proximity prompt, Touched event, item value, movement/carry status, reward, target owner, and deposit signal | Client claims cannot change ownership, bypass route/range/permissions, move critical item state, or create rewards | Multi-client/network simulation; server positions/state, request payload, reject reason |
| STEAL-05 | Carry through each route; test alert, countermeasure, safe zone, death, drop, rescue, retreat, boundary, and timer expiry | Each risk and recovery state follows the readable rule; no hidden trap, inescapable spawn pressure, or ambiguous item destination occurs | Server & Clients; route/map revision, carry/alert state, player outcome, timing |
| STEAL-06 | Deposit while a save is delayed or fails; replay after reconnect/server change; owner reset or restore after a committed loss | Reward/item transfer remains pending or commits once; profile, target, and result agree after recovery | Multi-client/data-store simulation; profile revision, operation/result IDs, save outcome |
| STEAL-07 | Run hub, target select, carried HUD, alarm/intercept, deposit, and results on touch, desktop, and controller; mute audio and enable accessibility preferences | Players can navigate and understand value, threat, route, counterplay, and result without sound or color alone | Device Emulator/controller/accessibility settings; input path, settings, screenshots |
| STEAL-08 | Compare solo/co-op, short/long routes, one/several defenses, cash-out-now/continue, and timed/untimed variants | Comprehension, accepted pickup, carry time, deposit/loss, quit phase, and next-run choice inform pacing; no variant is assumed best | Multi-client/playtest; build/mode, party, route, events, feedback |
| STEAL-09 | Review base/target protection, paid defenses/recovery, cosmetic offers, and visitor/owner permissions | Purchases have truthful effects; owner and visitor roles remain clear; paid advantages do not erase counterplay without an explicit measured decision | Decision review + multiplayer; offer text, permissions, gameplay evidence, result metrics |
| STEAL-10 | Review server event schema and published analytics against raid, pickup, carry, intercept, deposit, loss, disconnect, and replay | Events match committed server actions, use bounded dimensions, and represent no client-only success or unverified result | Eligible published analytics + server review; schema, event traces, dashboard |

The matrix has no passing results. Follow [[Workflow - Build and Verify a Roblox Steal-Style Raid]] before a future build. Custom analytics cannot be verified in Studio alone.

**Back:** [[Genres Index]]
