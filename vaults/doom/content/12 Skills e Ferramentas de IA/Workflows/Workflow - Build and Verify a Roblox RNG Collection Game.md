---
tags: [roblox, workflow, rng, collection, paid-random-items, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/reference/engine/classes/PolicyService
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Roblox RNG Collection Game

## Goal

Build one collection loop whose random result, cost, odds, inventory, purchase, and recovery rules are clear and server-authoritative. All pools, costs, pity, and pacing remain untested until a future build. Start with [[RNG and Collecting]], [[RNG Test Matrix]], and [[Paid Random Items and RNG Policy]].

## Tools

- Roblox Studio server/client, multi-client, device-emulator, and controller testing modes
- [[RNG and Collecting]], [[RNG Test Matrix]], [[Paid Random Items and RNG Policy]]
- [[Inventory Data Model and Equip Flow]], [[Pets, Eggs, and Collection Indexes]], [[Shops and Purchase Handling]]
- [[Workflow - Implement a Server-Authoritative Shop]], [[Workflow - Self-Check a Roblox Build]]
- Versioned outcome table, profile schema, policy test profiles, receipt IDs, screenshots, data/event logs, and decision register

## Steps

1. **Choose the collection format and useful activity.** Pick eggs/capsules, earned drops, catalog hunt, seasonal set, co-op, or guaranteed choice; define the activity that remains useful after duplicates. **Done when:** the loop, target player, first reward, and unresolved choices are recorded.
2. **Design the item catalog and profile.** Define stable generator, table revision, definition, instance, request, result, and receipt IDs; set capacity, duplicate, equip, transfer, and recovery rules. **Done when:** every owned item and pending operation can be restored without trusting a client instance.
3. **Build and validate the server probability table.** Define final outcomes and positive weights, calculate actual probabilities, version the table, and model unique items and pity. **Done when:** automated offline checks account for every result and valid final probabilities total 100%.
4. **Check paid-random policy before UI or sale.** Classify every direct/indirect Robux path, paid modifier, and trade; define per-player eligibility and restricted-user alternatives. **Done when:** the odds view, Maturity & Compliance answers, PolicyService branch, and trade gate match the current rules and actual offer.
5. **Specify the roll and commit transaction.** Validate phase, rate, generator, table revision, policy, price/credit, capacity, and request id; select and durably record one result before presenting success. **Done when:** duplicate, stale, interrupted, or retried requests reproduce one accepted result or safely remain pending.
6. **Integrate purchase receipts and profile recovery.** Use one supported server-side receipt handling design, dedupe by PurchaseId, grant only after durable success, and restore pending operations after rejoin. **Done when:** an interrupted, redelivered, out-of-order, or cross-server receipt does not lose or duplicate its benefit.
7. **Build the player screens.** Implement generator, cost, odds details, purchase confirm, reveal/skip, collection, duplicate, equip, error, and results surfaces. **Done when:** players can verify what they may receive, what they received, how duplicates work, and the next action before and after a roll.
8. **Add accessible cross-device navigation.** Bind roll, details, confirm, skip, collection, equip, and back actions for touch, desktop, and gamepad; support text-size, contrast, color non-reliance, sound non-reliance, transparency, and reduced motion. **Done when:** no required odds, item, cost, or result depends only on sound, color, or forced animation.
9. **Run RNG cases and inspect results.** Execute [[RNG Test Matrix]] with profile/table/build revisions, test mode, device, policy profile, receipt IDs, and evidence; use custom analytics only in an eligible published experience. **Done when:** every case has an evidence path and remains planned until actually tested.
10. **Tune the loop and review release.** Compare free/paid path comprehension, first useful reward, duplicate response, equip, return, and quit signals; update disclosure, policy, and next experiment. **Done when:** each change has a measured reason and the final offer and current policy answers are rechecked before release.

## Quality checks

- A single server table revision determines each result, and the client never chooses the outcome.
- Paid odds show all final results and the current actual probabilities before purchase; player-specific changes are reflected.
- PolicyService eligibility gates restricted paid random access and paid-result trading.
- Receipt processing is idempotent and does not rely on purchase-prompt completion events.
- Payment/credit, pity, result, inventory ownership, duplicate resolution, and equip state survive recovery consistently.
- Full inventory, disconnect, failed persistence, and replay have a documented result.
- Text, symbols, color, audio, motion, and input support leave a usable cross-device odds and collection path.
- Custom analytics represent server-confirmed operations and are verified only where the platform permits.
- No test is called passed without build revision and stored evidence.

## Pitfalls

- Showing a rarity label or tier odds while hiding individual possible outcomes when policy requires final outcome odds.
- Using one fixed odds panel after unique items, pity, or purchased luck have changed an individual player's chances.
- Treating Robux-purchased currency as a free roll token after renaming or converting it.
- Granting a purchased roll from a client event or a purchase prompt instead of its server receipt.
- Showing a reveal before the outcome and inventory write are durable, then drawing a new result after reconnect.
- Silently destroying an item or roll credit when inventory is full or a save fails.
- Changing the active pool during an outstanding request without retaining its table revision.
- Testing only an unrestricted desktop account and assuming all policy outcomes, devices, and screen readers behave the same.

## Lessons from tests

**Back:** [[Workflow Index]]
