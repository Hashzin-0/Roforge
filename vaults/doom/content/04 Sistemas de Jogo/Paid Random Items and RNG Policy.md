---
tags: [roblox, game-systems, rng, policy, monetization]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/reference/engine/classes/PolicyService
---
> [!tip] Updated guide: [[Monetization and Economy Guide (2026)]]
# Paid Random Items and RNG Policy

Roblox's paid-random-item rules apply when a player can spend Robux or currency purchasable with Robux for a random result. Examples include paid egg hatches, paid spin tickets, loot boxes, paid luck boosts, pity modifiers, and other paid probability changes. Free random rewards earned without spending Robux or Robux-purchased currency are treated differently in the current guidance. Recheck the official policy before shipping because requirements can change. [Paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items)

## Before a paid random roll

- Show all possible final outcomes and their numerical odds before purchase.
- Display every possible final outcome and its actual numerical odds as percentages. They should sum to 100%; if long decimals require permitted rounding and the displayed total differs, include Roblox's required rounding disclaimer. [Paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items)
- Make a clearly labeled details control available before purchase if the full outcome list does not fit.
- Update per-player odds when unique outcomes can no longer be obtained, and recalculate odds when a luck/pity modifier changes them.
- Disclose paid random items in the Maturity & Compliance Questionnaire.
- On the server, use `PolicyService:GetPolicyInfoForPlayerAsync(player)` and respect `ArePaidRandomItemsRestricted`. If restricted, use one of Roblox's listed treatments: an unpaid earnable path, disclosed predetermined outcomes, direct guaranteed purchases, remove/hide the paid generator, block the purchase with a clear message, or exclude the player from areas that contain paid random items.
- If users can trade paid items, call PolicyService:GetPolicyInfoForPlayerAsync(player) on the server and read the returned IsPaidItemTradingAllowed field for each affected player. When false, the player must not access trading for the resulting paid-random item or other paid items. This is a field in the returned policy dictionary, not a separate PolicyService method. If the lookup fails, fail closed for the affected paid-item trade. [Paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items)

These are current Creator Hub rules and policy examples, not optional presentation tips. [Paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items) · [Content maturity and compliance](https://create.roblox.com/docs/production/promotion/content-maturity) · [PolicyService](https://create.roblox.com/docs/reference/engine/classes/PolicyService)

## Fair RNG design

For any roll, define outcomes and weights in one server-owned table. Convert weights to probabilities explicitly, test that weights are positive and total probability is 100%, and run outcome-frequency simulations before balancing. Keep pity counters server-owned and version their rules. Use a cryptographically secure source only if the platform exposes and documents one for this purpose; do not claim `math.random()` is cryptographically secure. Fairness requires truthful odds, consistent resolution, and a clear explanation of boosts and pity.

See [[Pets, Eggs, and Collection Indexes]], [[Shops and Purchase Handling]], and [[Content Maturity and Release Eligibility]].

**Back:** [[Game Systems Index]]
