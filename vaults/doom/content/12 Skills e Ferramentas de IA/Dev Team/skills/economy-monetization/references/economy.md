> [!tip] Updated guide: [[Monetization and Economy Guide (2026)]]
# Roblox economy and monetization design reference (read 2026-10-19)

> For implementation (an idempotent ProcessReceipt, shop code, passes), use the `roblox-monetization` skill. This file covers the design, the maths and the policy.

## Contents
1. Products and APIs
2. Managed Pricing
3. Subscriptions
4. Paid random items policy
5. Sources, sinks, EV
6. Gacha, idle and simulator maths
7. Merchandising
8. Trading
9. Checklist
10. Sources

## 1. Products and APIs
- **Developer Products** are repeatable and cost 1 Robux to 1 billion Robux.
  - Grant them only in `ProcessReceipt`, and return `PurchaseGranted` only after you have saved.
  - `receiptInfo` holds the price actually paid, which matters while a price test is running.
  - Listed products can be sold outside the game (Home, Search, the post-Robux page). Roblox audits your `ProcessReceipt`.
  - From **2026-05-30**, cross-game product and pass sales are disabled. Use Robux transfers instead.
- **Passes** are one-time purchases.
  - APIs: `UserOwnsGamePassAsync`, `PromptGamePassPurchase`, `PromptGamePassPurchaseFinished`.
  - "Promote a pass" on the Buy Robux page gives the pass free to Robux buyers. The pass must cost 50–800 Robux and must not grant paid random items.
- **Personalised stores:**
  - `MarketplaceService:RankProductsAsync(ids)` has a strict rate limit, so call it once at join.
  - `RecommendTopProductsAsync({Enum.InfoType.GamePass, Enum.InfoType.Product})` returns up to 50 items. A product needs at least 1 sale in the last 28 days.
- **Dynamic prices are mandatory.**
  - Read prices with `GetProductInfo(id, InfoType)` → `.PriceInRobux` on the client.
  - **Hard-coded prices break price optimisation and regional pricing.** Studio's "Dynamic Price Check" tool finds them.

## 2. Managed Pricing (Monetization → Managed Pricing; opt in once)
- **Price optimisation** (products and passes):
  - Needs **at least 60,000 transactions in 30 days**.
  - Runs about a 3-week test across price groups.
  - Applies new prices only if revenue rises, then holds out 2% of players on the old prices.
  - Re-runs at least every 90 days.
  - You can't edit a price while it is under test.
- **Regional pricing:**
  - Prices are 30–100% of the default. They are never discounted more than 70%.
  - On by default for passes. Products need dynamic prices.
  - **Anti-arbitrage:** `GetUsersPriceLevelsAsync({ids})` returns a PriceLevel from 1 to 1000, where 1000 is full price.
    - Call it at join and don't cache it.
    - Allow gifts only when the sender's level ≥ the receiver's.
    - Allow trades only between equal levels.

## 3. Subscriptions
| | Robux | Local currency ($2.99 / 4.99 / 7.99 / 9.99 / 14.99) |
|---|---|---|
| Payout | 70% every month | 70% in month 1, then 100% |
| Regional pricing | Forced | No |

- **Limits:**
  - 50 subscriptions per game.
  - The Robux price can change once per 60 days, and increases need 30 days' notice.
  - Each subscription has one type: Durable, Consumable or Currency.
- **APIs:**
  - `GetUserSubscriptionStatusAsync(player, "EXP-…")` → `.IsSubscribed` (server only).
  - `PromptSubscriptionPurchase`.
  - `Players.UserSubscriptionStatusChanged`.
- **Rules:**
  - Benefits must be the same on every platform.
  - Never revoke benefits mid-term.
  - No off-platform upsell.
  - Check PolicyService's `IsEligibleToPurchaseSubscription` first.
- **Pricing a currency pack:** treat 1 USD ≈ 100 Robux. Then fix a soft-currency : Robux rate and compare the pack against your one-off packs.

## 4. Paid random items policy (eggs, crates, wheels, rerolls, fusion, luck boosts, pity)
- **What counts:** anything bought **directly or indirectly** with Robux: paid currency, keys, tickets, reroll tokens.
  - **Pity systems and luck boosts count as paid random items too.**
- **Disclosure rules:**
  - Show every outcome with its % odds. The odds must sum to exactly 100% (a rounding note is allowed).
  - Show them before purchase, behind a labelled **"Info" / "Details"** button. A bare (i) icon is not enough.
  - Update the odds live when outcomes are one-time.
  - Show the modified odds while a boost is active.
- **Free random rewards** (no paid currency anywhere in the chain) need no disclosure.
- **`PolicyService:GetPolicyInfoForPlayerAsync(player)`** returns:
  - `ArePaidRandomItemsRestricted`
  - `IsPaidItemTradingAllowed`
  - `IsEligibleToPurchaseSubscription`
  - `IsEligibleToPurchaseCommerceProduct`
  - `AreAdsAllowed`
  - `IsSubjectToChinaPolicies`
  - and others
- **If paid random items are restricted**, choose one alternative:
  - a free earnable path
  - a fixed, disclosed order
  - **direct purchase at EV price**: `price_direct = price_pull ÷ p` (a 10 Robux box at 5% → 200 Robux)
  - hide the item, block it, or teleport the player out
- **If paid-item trading is not allowed**, block trades of paid and paid-random outcomes.
- **Season pass:** missions must never require spending hard currency. Item descriptions must be truthful.

## 5. Sources, sinks, expected value (balance-virtual-economies)
- **EV = Σ value_i × p_i.** Example: catfish 10G at 70% + trout 20G at 20% + salmon 30G at 10% = **14G per cast**. (The docs print "30%" for salmon by mistake.)
  - Daily inflow = EV × attempts per day.
- **Event modifiers:** add them to the EV sheet, e.g. a Golden Salmon worth 1000G at 0.1% adds +1G per cast.
- **Failure mode:** an event floods soft currency, players stop buying, and revenue dips after the event.
  - **Fix:** a **separate event currency** spent only in an event shop, plus limited cosmetic sinks.
- **Health checks** (Economy dashboard plus `LogEconomyEvent`):
  - Total sources − sinks ≈ 0.
  - If average wallet balance keeps rising (especially for payers), add sinks.
  - If IAP sourcing is low, revisit prices or options.
- **Tag every source and sink** with a transaction type and a SKU.

## 6. Gacha, idle and simulator maths (standard maths — verify by simulation)
- **Chance of at least one hit in n pulls:** `1 − (1 − p)^n`.
- **Expected pulls:**
  - No pity: `1/p`.
  - Hard pity at N: `(1 − (1 − p)^N) / p`.
- **Exponential cost curve:** `cost(n) = base × r^n`, with r ≈ 1.07–1.15 for idle games.
  - Sum of the first n levels: `base × (r^n − 1)/(r − 1)`.
  - Levels affordable with C: `floor(log_r(C(r − 1)/base + 1))`.
- **Production** is usually linear per unit, with milestone multipliers (×2 at 25, 50, 100 owned). Costs eventually outrun production by design. That wall is your **rebirth point**.
- **Rebirth / prestige:**
  - Multiplier `1 + a·k` or `b^k`.
  - Rebirth cost should grow faster than the multiplier (`r > b`), so time-to-rebirth stays flat or rises slowly.
  - Prestige currency often grows as `√(lifetime earnings)`.
- **Time to next purchase** = cost ÷ income. Keep it in the 10 s – few min range early on, and let it grow slowly.
- **Offline gains:** cap them at X hours.
- **XP curve:** `a × L^b` with b ≈ 1.5–2.2. The first 3–5 levels should fall inside the first session.
- **Monte-Carlo check:** simulate 10,000 players with a script, then compare median and p90 time-to-milestone against your targets.

## 7. Merchandising
- **Price points:** offer a mix of consumables and durables at several prices.
- **Raising CVR:** a welcome or first-purchase offer (a starter pack within the first few minutes, **not** on the very first loading screen).
- **Raising ARPPU:** seasonal items, rotating stock, bundles, complementary passes.
- **Placement:**
  - Shop contexts: in-play (leave time for the Robux flow), pre-play (e.g. Doors' pre-run shop), lobby, complementary, UI/loading.
  - **Don't stack modals.**
- **Shop principles:** integrated, contextual, inviting. Make the best-value bundle visually bigger.
- **Reading the numbers:** high ARPPU with low ARPDAU means a small group of payers carries the revenue. Broaden the cheap offers.
- **Season pass:**
  - About 1 month long, with at least 1 week's rest between seasons and about 10 tiers to start.
  - Double XP in the last week.
  - Free and premium tracks. Premium rewards are granted retroactively.
- **Pay-to-win:** Roblox has no explicit rule. Vanta's project bibles say **no pay-to-win**: sell time, convenience and expression, not power over other players.

## 8. Trading
- Gate trading on `IsPaidItemTradingAllowed` and on price levels.
- Add anti-scam UX: two-step confirmation, trade value warnings and trade history. Adopt Me added trade licences in 2020.
- Trading supports D30 retention as a social system.

## 9. Checklist
1. Currencies: 5 or fewer tracked. Every source and sink is tagged.
2. EV sheet for every random source, including event modifiers. Event currency kept separate.
3. Dynamic prices everywhere, then opt in to Managed Pricing.
4. Odds UI (Details label, sums to 100%, live updates) plus PolicyService branches.
5. Idempotent ProcessReceipt backed by a DataStore.
6. Trade and gift protection with price levels.
7. Experiments for price points; Configs for flash sales.
8. Payers average more than 10 minutes of playtime (Creator Rewards).

## 10. Sources
- create.roblox.com/docs/en-us/production/game-design/monetization-foundations (B), /balance-virtual-economies (I), /contextual-purchases (I), /season-pass-design (I), /subscription-design (I)
- …/production/monetization/developer-products (I), /passes (B), /subscriptions (I), /managed-pricing (I), /price-optimization (A), /regional-pricing (A), /paid-random-items (I)
- reference PolicyService (I), MarketplaceService (I)
- GDC: Pecorella, "Idle Games: The Mechanics and Monetization of Self-Playing Games" (2015) gdcvault.com/play/1022065 (A); "Meaningful Pay: Monetizing F2P Without 'The Pinch'" gdcvault.com/play/1022151 (A)
