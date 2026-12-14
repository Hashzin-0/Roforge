---
tags: [roblox, workflow, simulator, progression, economy, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/analytics/retention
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
# Workflow - Build and Verify a Roblox Simulator

## Goal

Build one simulator loop that teaches an activity, grants and spends resources safely, and gives upgrades a visible effect. Activity, economy, zone, offline, and reset values remain untested hypotheses. Start with [[Simulators]] and [[Simulators Test Matrix]].

## Tools

- Roblox Studio server/client, multi-client, device-emulator, and controller testing modes
- [[Simulators]], [[Simulators Test Matrix]], [[Currency and Virtual Economy]]
- [[Player Data Persistence Basics]], [[Secure Client-Server Actions]], [[Inventory Data Model and Equip Flow]]
- [[Workflow - Self-Check a Roblox Build]], economy/source-sink worksheet, profile schema, screenshots, and decision register

## Steps

1. **Choose one activity identity.** Pick clicker, skill action, gathering, production, exploration, collection, social, or a tycoon-like activity. **Done when:** a new player can state the main action, first reward, and next goal in one sentence.
2. **Map the first repeatable loop.** Define activity start, valid action, resource grant, capacity, sell/store/craft, first upgrade, and return. **Done when:** each phase has an entry rule, accepted outcome, next screen, and player feedback.
3. **Create the resource ledger.** List every currency/material source, sink, amount, frequency, cap, and spender; identify the first resource-inflation risk. **Done when:** every source and sink has an owner, category, catalog key, and testable hypothesis.
4. **Define catalog and profile state.** Set stable activity, resource, item, upgrade, zone, transaction, and profile revision IDs; separate saved records from runtime instances. **Done when:** capacity, sale/craft, unlock, equip, and reset state can be restored without client-authored data.
5. **Secure activity, collection, and purchase requests.** Validate phase, distance, action speed, eligibility, ownership, current catalog, price, currency, capacity, and request deduplication on the server. **Done when:** spoofed or repeated requests cannot mint resources, bypass a gate, or duplicate an accepted result.
6. **Specify upgrade and rebirth effects.** Show current/new values, prerequisites, exact reset/preserve list, and durable benefit. **Done when:** a player can decide before purchase or reset and the server can commit each result once.
7. **Define persistence and offline behavior.** Handle save/load, session release, retry, rejoin, transaction replay, data failure, and any offline cap from saved server timestamps. **Done when:** disconnects cannot duplicate or erase a confirmed resource, upgrade, or rebirth result.
8. **Build accessible screens and cross-device input.** Implement tutorial, activity HUD, inventory, process/sell, upgrade, zone, quest/collection, rebirth, settings, and results. **Done when:** the first loop works on touch, desktop, and controller with text, contrast, color, sound, transparency, and motion preferences addressed.
9. **Run SIM cases and review event data.** Execute [[Simulators Test Matrix]] with build/profile revisions, player mode, device, and evidence; inspect economy/custom events in an eligible published experience. **Done when:** every case records expected/actual result and evidence or remains planned/unrun.
10. **Tune one decision and iterate.** Compare loop completion, source/sink balance, upgrade impact, unlock pacing, exits, and return behavior. **Done when:** the next change answers a named question and does not rely on a universal simulator price or time formula.

## Quality checks

- The first session teaches one useful activity and provides a full resource-to-upgrade loop.
- Resource grant, capacity, sale/craft, upgrade, unlock, and reset are server-authoritative.
- Catalog prices and effects are shown before commitment and match the current server revision.
- Sources/sinks account for resource creation and removal; wallet balances and excess currency are measured.
- Purchase and reset outcomes are idempotent and recover after profile save or rejoin.
- Offline progress, if used, is capped and calculated from server-saved time.
- Touch, desktop, and controller can perform the main action and operate all required screens.
- Paid random items use the current policy and odds requirements through [[Paid Random Items and RNG Policy]].
- Every claim of a successful test has build revision and evidence; analytics are checked only where supported.

## Pitfalls

- Adding more resources, zones, or pets before the first activity feels worthwhile.
- Multiplying rewards and prices until numbers rise but player actions do not change.
- Granting a reward from local animation, client timer, or client-supplied amount.
- Showing a purchase effect as “better” without saying which action, rate, or limit it changes.
- Resetting collection or inventory on rebirth without a visible preserve/reset contract.
- Trusting the client clock for offline progress or crediting a pending result twice after rejoin.
- Relying on repeated sound, color, or small text to explain capacity or completion.
- Treating the public description of another experience as proof of its private systems or balance.

## Lessons from tests

**Back:** [[Workflow Index]]
