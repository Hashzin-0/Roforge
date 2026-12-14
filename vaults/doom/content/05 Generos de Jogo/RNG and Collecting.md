---
tags: [roblox, genre, rng, collecting, pets]
updated: 2026-11-01
sources:
  - https://www.roblox.com/games/15532962292/Sols-RNG
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/audio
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
---
# RNG and Collecting

Collection games turn a reward draw into a useful loop: **play or choose a roll → see its cost and outcomes → receive a server-committed result → add it to a collection → equip/use or exchange a duplicate → pursue a new collection goal**. The collection should point back to varied play, exploration, or mastery. It should not reduce the entire game to a repeated purchase prompt. Treat every paid-random-item policy and disclosure question as a current platform check; see [[Paid Random Items and RNG Policy]].

## Session, roll, and result states

This is a proposed state map for a collection game with a hub and one or more random-item generators:

| Phase | Authoritative state | Player action / next state |
|---|---|---|
| Hub / activity | Player profile revision, current activity, available generator IDs | Play, claim an earned roll, open collection, or shop |
| Generator preview | Current pool/table revision, cost source, eligibility, player-specific odds | Inspect outcomes and odds before confirming |
| Confirm / pending | RequestId, purchase receipt or earned credit, current policy result | Cancel or submit one eligible roll |
| Roll accepted | Server-selected outcome, result ID, table revision, profile transaction status | Client may present a reveal from the accepted result |
| Collection update | Stable item instance/definition IDs, duplicate/capacity outcome, pity state | Verify item, convert duplicate if permitted, or equip |
| Results / return | Committed result and next actionable goal | Return to activity, collection, or hub |
| Rejoin / recovery | Durable profile and unresolved operation/result record | Restore the same committed result; do not draw again for a repeated request |

Give a request, purchase receipt, roll result, item instance, generator, and pool revision different stable IDs. A RequestId or PurchaseId is not an item ID. The client can animate a reveal and request an action, but the server decides eligibility, payment, random outcome, inventory change, pity state, and reward.

**Proposed roll transaction:** validate the player, generator, phase, cooldown, policy, current table, price/credit, and inventory capacity; resolve one result on the server; atomically record the deduction/credit use, outcome, pity change, and idempotency key in the player profile; then return the committed result for presentation. If durable commit fails, do not show a successful award. Record an operation that can be safely retried or restored after rejoin. Keeping related state in one profile operation is simpler than trying to coordinate separate keys; if state is split, use an explicit operation ledger and recovery procedure. This is an architecture recommendation, not a Roblox transaction guarantee. Roblox DataStores are server-accessed persistent storage; a client must never author inventory or purchase state. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Fair collection design

### Random table and outcome integrity

Keep generator pools and active table revisions on the server. Give every final outcome a stable definition ID, a positive weight or explicit probability, eligibility rules, duplicate policy, and a presentation definition. For weighted selection, calculate each result probability from its weight divided by the eligible total; test that every weight is valid and every final possibility is represented. Never let the client send an outcome ID, chosen rarity, probability, or pity counter as a grant request.

Version each table. A run uses one announced revision from odds preview through committed result. If a live update changes the outcome set, stop new requests or move them cleanly to a new revision; do not let an old request draw from a hidden replacement pool. Log the revision with each result so a test can reproduce the rule even though a random result itself will vary.

### Paid random items and eligibility

Roblox currently treats random items purchased with Robux or currency purchasable with Robux as paid random items. That includes indirect purchases such as buying gems for a roll, and paid luck or pity modifiers. Before a paid random purchase, show every possible final outcome and its actual numerical percentage odds. Odds should total 100%; current policy permits specific rounding for long decimals with a disclaimer when displayed values do not sum to exactly 100%. If a full list does not fit, provide a clearly labeled, accessible Details/Info control before purchase. When an outcome is unique or a modifier changes the pool, update the odds to the individual player's true current probabilities. Roblox's paid-random-item rules also name paid egg hatches, spin tickets, luck boosts, and pity systems as examples. [Paid random items](https://create.roblox.com/docs/production/monetization/paid-random-items)

Use PolicyService:GetPolicyInfoForPlayerAsync() for the current player and gate the paid generator when ArePaidRandomItemsRestricted is true. The policy guidance lists alternatives such as a free earnable path, disclosed predetermined outcomes, direct guaranteed purchases, hiding/removing the generator, blocking the action with a clear message, or excluding that player from areas containing the paid random item. If trading paid results, also respect IsPaidItemTradingAllowed. Disclose applicable paid random items and paid-item trading in the current Maturity & Compliance Questionnaire. Recheck policy and API behavior before release. [PolicyService](https://create.roblox.com/docs/reference/engine/classes/PolicyService) · [Content maturity and compliance](https://create.roblox.com/docs/production/promotion/content-maturity)

An earned random reward that does not involve Robux or Robux-purchased currency is treated differently by the current paid-random-items rules; odds disclosure is not required for that case. Still consider showing odds as a trust and planning choice. Keep the user-facing free and paid paths easy to tell apart, and do not label paid currency as free because it was converted or renamed.

### Inventory, duplicates, pity, and trade

Separate catalog definitions from owned instances. Each item needs a stable definition ID; items with separate upgrades, variants, or trade histories also need a unique instance ID. Define inventory capacity before a roll. If space is insufficient, block the roll, allow a clearly described overflow mailbox, or reserve a documented recovery path. Never silently discard a paid or earned result because the inventory filled during a reveal.

Choose a deterministic duplicate rule before launch: keep a second instance, convert it into a visible currency/material amount, or advance a clear collection goal. Show the conversion and its rate before the roll. If an item can only be owned once, remove it from that player's eligible outcome pool and update the displayed remaining odds. If pity/guarantee changes probability, track the counter on the server, define which events increment/reset it, and reflect the current paid-roll probability. Treat all bought probability modifiers as part of the actual odds disclosure.

Trading, gifting, and combining items add their own ownership, policy, and race-condition rules. A safe first version can make collection items non-tradable. If trading paid outcomes is added, check the per-player paid-trading policy on the server and verify both players, item ownership, duplicate request, and final transfer before committing.

Roblox's core-loop guide describes progression as the system that propels players through repeated play. A collection catalog can make that progression visible, but it should lead back to a useful activity rather than repeated rolls alone. [Core loops](https://create.roblox.com/docs/production/game-design/core-loops)

## Presentation and onboarding

Use a guaranteed or clearly free first reward to teach the roll and collection UI. Keep item name, rarity, icon, duplicate policy, and equipped state distinct. A reveal animation can add anticipation, but it is not the result record: keep the final result visible after the reveal and make longer animation skippable.

| Screen | Must answer |
|---|---|
| Hub / activity | What can the player do next, and what free rewards are ready? |
| Generator/shop | What does a roll cost, which currency is used, and is it paid or earned? |
| Odds details | What are every possible final outcome and this player's actual current odds? |
| Purchase confirmation | What purchase is being prompted, what does it provide, and what does it not guarantee? |
| Reveal | Which server result is being shown; can the player skip the animation? |
| Collection/index | Which entries are owned, missing, unique, equipped, or duplicate? |
| Duplicate resolution | What exact amount/material or instance will be kept, consumed, or exchanged? |
| Equip/loadout | Is this item owned, valid for the slot, and accepted by the server? |
| Error/recovery/results | Was the request accepted, rejected, or pending; what is the next safe action? |

Use mouse, keyboard, touch, and gamepad actions with device-matched prompts. Keep odds and item identity readable with large text, contrast, labels/symbols instead of color alone, and a text route for any audio cue. Let players reduce motion or skip the reveal without changing the random result. Roblox recommends sound non-reliance, color non-reliance, contrast, preferred text size, preferred transparency, and reduced-motion support. [Input](https://create.roblox.com/docs/input) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

Read [[Paid Random Items and RNG Policy]], [[Pets, Eggs, and Collection Indexes]], [[Inventory Data Model and Equip Flow]], [[Number Pop-Ups and Reward Reveals]], and [[Shop, Pet Index, and Settings Screens]].

## Formats, pacing, and progression hypotheses

- **Pet eggs/capsules:** connect a roll to pet following or collection completion. Pet power remains server-owned and visibly separate from cosmetic rarity.
- **Earned collection drops:** activity or quests award rolls, fragments, or known choices. The activity should remain useful if a player receives a duplicate.
- **Catalog hunt:** hidden or environment-specific entries reward exploration; rare content needs readable clues and an accessible alternative to sound-only discovery.
- **Seasonal set:** a time-bounded collection offers a clear end date and return path. Avoid false urgency; state whether progress or currency carries forward.
- **Co-op collection:** teammates share a goal, but each player's owned results and purchase receipts stay private and individually committed.
- **Guaranteed choice shop:** players spend earned or paid currency for a known item or a known selection. Keep price, item identity, and eligibility clear.

Test roll frequency, reveal length, duplicate value, first useful equip, and free-to-paid mix as hypotheses. Compare a short free onboarding path with a longer collection path; record time to understand odds, first owned item, first equip, collection return, duplicate outcome, quit phase, and repeat session. Do not prescribe a universal number of rarities, rolls, pity threshold, or retention target.

## Server analytics and verification boundaries

Potential bounded, server-confirmed events include generator opened, odds viewed, roll accepted/rejected, reward committed, duplicate resolved, item equipped, collection milestone, purchase receipt processed, and session return. Attach the table revision, generator type, outcome tier, source (earned/paid), and result status as low-cardinality fields. Avoid logging raw chat or unnecessary user details. Custom events can only be sent from servers in published experiences; Studio cannot send them, and dashboard aggregation is delayed. Verify a future analytics schema in an eligible published test. [Custom events](https://create.roblox.com/docs/production/analytics/custom-events)

All roll values, table revisions, inventory writes, policy decisions, receipt/reward links, pacing, formats, and matrix cases remain proposals until the future build is implemented and tested. Roblox's onboarding guidance focuses on teaching a game and its interface in the first few minutes; teach the free/paid distinction, odds screen, and result verification before adding a large pool. [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding)

Use [[RNG Test Matrix]] and [[Workflow - Build and Verify a Roblox RNG Collection Game]] for the future build plan.

## Public game-page example

The [Sol's RNG Roblox page](https://www.roblox.com/games/15532962292/Sols-RNG), checked 2026-11-01, describes rolling for more than 400 auras, crafting gear with collected auras, using potions to increase luck, and competing with friends for rare finds. These are creator-authored page claims rather than independently verified drop tables or live rules. **Design inference:** the page presents a repeating roll-and-reveal loop alongside collection use, luck modifiers, and social comparison. If a design introduces paid random items, use Roblox's current odds and policy requirements in [[Paid Random Items and RNG Policy]]; a public example does not prove that its undisclosed systems are fair or transferable.

**Back:** [[Genres Index]]
