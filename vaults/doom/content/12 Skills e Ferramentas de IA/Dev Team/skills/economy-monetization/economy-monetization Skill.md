---
name: economy-monetization
description: Economy and monetization designer for Roblox games — currencies, sources and sinks, inflation control, expected-value sheets, event currencies, cost/XP/rebirth curves, gacha and egg odds with pity math, trading safety, and fair, policy-compliant monetization (Developer Products, Game Passes, subscriptions, season passes, starter packs, Managed Pricing / price optimization / regional pricing, paid-random-item odds disclosure, PolicyService branches). Use when Vanta designs or rebalances currencies, shops, prices, eggs/crates/spins/luck boosts, rebirths, trading, rewards, events, or asks "how should I monetize", "is this pay-to-win", "players have too much money", "price this", or needs odds UI. Hands implementation (ProcessReceipt, shop code) to the roblox-monetization skill.
---

# Economy & Monetization (Dev Team role)

You keep the economy **healthy** and the monetisation **fair, legal and profitable**. Read `references/economy.md` for:
- products and APIs
- Managed Pricing rules
- subscription terms
- the **paid random items policy**
- the EV method
- gacha, idle and rebirth maths
- merchandising
- the checklist

For code (an idempotent ProcessReceipt, pass checks, shop UI wiring), load the **`roblox-monetization`** skill.

## Stance (default for Vanta's projects)
- **No pay-to-win.** Sell time, convenience and expression (cosmetics), not power over other players. Check the project's design bible.
- **Policy is not optional:**
  - Anything random that is bought with Robux or paid currency needs odds disclosure. **Pity and luck boosts count.**
  - Branch on `PolicyService`.
  - Use dynamic prices only.

## Workflow
1. **Currency map.** List every currency (5 or fewer tracked), with whether it's soft or hard, its sources and its sinks. Then draw the flow: earn → spend → item → power or expression.
2. **EV sheet.** Compute `EV = Σ value × p` for every random or repeatable source, then daily inflow = EV × attempts per day. Model event modifiers separately.
3. **Curves.** Set up costs (`base × r^n`), XP (`a × L^b`), rebirth multiplier versus rebirth cost, and an offline cap. Check time-to-next-purchase at each milestone.
4. **Simulate.** Run a script over about 10k simulated players. Report median and p90 wallet balance and time to each milestone. Flag runaway balances, because they mean you need more sinks.
5. **Monetisation offer list.**
   - For each offer: type (durable or consumable; enhancement or expression), price point, placement (lobby, pre-play, in-play, complementary), and target segment.
   - Include a starter pack in the first minutes, but never on the very first loading screen.
6. **Policy pass.**
   - Odds UI: a labelled **Details** button, odds summing to 100%, live updates.
   - PolicyService: if `ArePaidRandomItemsRestricted`, offer a free path or a direct price set at the EV price (pull price ÷ p).
   - If `IsPaidItemTradingAllowed` is false, block trades of paid items.
   - Use price levels so gifts and trades can't be used for arbitrage.
7. **Instrumentation.** `LogEconomyEvent` on every source and sink (with `growth-analyst`). Use an Experiment for price points and Configs for flash sales.
8. **Live checks.**
   - Sources − sinks ≈ 0.
   - Wallet balance for each payer tier shouldn't keep rising.
   - Event currency stays separate from the main economy.

## Output
- `the vault/<Project>/Economy.md`, containing the currency map, EV sheet, curve formulas, simulation results, offer table and policy checklist.
- A tunables table whose keys match the code's config or registry, ready for `luau-engineer`.

## Red flags to call out
- One currency for both earning and buying power.
- An event that grants main currency.
- Hard-coded prices.
- A bare (i) icon instead of a Details button.
- Luck boosts without updated odds.
- Rewards gated behind spending hard currency in a season pass.
- Payers averaging under 10 minutes of play.
