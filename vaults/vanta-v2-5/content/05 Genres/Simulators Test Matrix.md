---
tags: [roblox, simulator, testing, test-matrix, economy, progression]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/game-design/balance-virtual-economies
  - https://create.roblox.com/docs/production/analytics/economy-events
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Simulators Test Matrix

These SIM cases are planned and unrun. Activity timing, amounts, capacities, prices, zone gates, offline caps, rebirth rules, and offers are proposals. Do not mark a case passed without a named build revision and evidence.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| SIM-01 | Join with a new profile; follow tutorial, finish one activity, collect/process a resource, buy an upgrade, and return to the activity | Each step explains the loop; one server result and one profile change appear per accepted action | Server & Clients; profile/build revision, phase log, action/result IDs, screenshots |
| SIM-02 | Spoof activity, distance, tool, reward amount, cooldown, resource node, and upgrade requests; replay or spam actions | Server validates phase, eligibility, amount, range, rate, and catalog data; invalid requests grant no resources or upgrades | Server/security; request payload, accept/reject reason, source ledger and profile revision |
| SIM-03 | Fill capacity, collect at the limit, sell/craft repeatedly, disconnect during processing, and retry the same transaction ID | Capacity and transaction policy are visible; resource removal and output are consistent with no duplicate currency or material | Multi-client/data profile; transaction ID, inventory before/after, output, capacity result |
| SIM-04 | Race an upgrade purchase with another purchase, change catalog revision, use insufficient funds, and retry after a lost response | Correct current price/prerequisite applies; accepted upgrade commits once and client sees the server result | Multi-client/server; catalog revision, purchase ID, wallet/profile revision, upgrade effect |
| SIM-05 | Rebirth at threshold, below threshold, during save delay, and after duplicate confirmation; restore profile | Required items reset or persist exactly as previewed; benefit is granted once and save recovery is safe | Server/data profile; before/after profile, rebirth ID, preserved/reset fields |
| SIM-06 | Leave and rejoin during activity, sell, reward, offline interval, profile save failure, and session cleanup | Durable rewards restore once; temporary activity state follows its stated reset/resume rule; offline progress respects server cap | Multi-client/data-store test; profile/session revisions, saved timestamp, pending operation |
| SIM-07 | Run tutorial, activity, inventory, sell, upgrade, rebirth, and settings on touch, desktop, and controller; change accessibility preferences | Primary loop and menus remain navigable with readable text, contrast, color-independent state, non-audio cues, and reduced motion | Device Emulator/controller/accessibility settings; input path, settings, screenshots |
| SIM-08 | Unlock multiple zones and activities; compare starter, quest, pet, and friend support routes | Gate conditions and progress remain correct; optional systems do not accidentally become mandatory or block first-session completion | Multi-client/playtest; zone/profile revision, prerequisites, completion funnel |
| SIM-09 | Compare clicker, skill, gathering, exploration, collection, social/co-op, and tycoon-like versions; change one pacing variable | Activity comprehension, first useful upgrade, wallet growth, completion, quit phase, and replay data guide the next choice | Multi-client/playtest; mode, build, durations, feedback, economy/funnel events |
| SIM-10 | Review prices, source/sink schema, monetization descriptions, random paid items if any, and published analytics | Every change/offer matches its measured effect, applicable policy is respected, and analytics represent accepted server operations | Decision review + eligible published analytics; price table, event schema, policy/offer copy |

The matrix has no passing results. Follow [[Workflow - Build and Verify a Roblox Simulator]] before a future simulator build. Economy/custom analytics cannot be verified in Studio alone.

**Back:** [[Genres Index]]
