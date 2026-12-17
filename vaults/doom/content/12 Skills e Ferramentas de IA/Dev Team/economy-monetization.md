---
tags: [dev-team, role, economy, monetization]
skill: economy-monetization
updated: 2026-10-19
---
> [!tip] Updated guide: [[Monetization and Economy Guide (2026)]]
# economy-monetization

Back to [[Dev Team]] · works with [[game-designer]] · [[growth-analyst]] · [[security-qa]]

**Keeps the economy healthy and monetization fair, legal and profitable.**

Skill files: [[economy-monetization Skill|SKILL]] · [[economy]]

Builds with `roblox-monetization` (see Skills).

## What was studied
- Roblox docs on design:
  - monetization foundations
  - balancing virtual economies
  - contextual purchases
  - season pass design
  - subscription design
- Roblox docs on products and pricing:
  - developer products and passes
  - subscriptions
  - Managed Pricing, price optimization and regional pricing
  - **paid random items**
  - PolicyService
- Pecorella, GDC 2015 talk on idle games.

## Key lessons
1. **EV sheet for every random source.** The docs' fishing example has a typo; the correct expected value is 14G per cast.
2. **Keep event currency separate,** so events don't flood the main economy and hurt sales.
3. **Paid random items include pity systems and luck boosts.**
   - Odds must be shown behind a labelled **Details** button, sum to 100%, and update live.
   - Branch on `PolicyService.ArePaidRandomItemsRestricted`.
   - Where random items are restricted, sell the item directly at its EV price (pull price ÷ p).
4. **Prices:**
   - Use dynamic prices only. Hard-coded prices break price optimization and regional pricing.
   - Regional pricing is 30–100% of the base price.
   - Use `GetUsersPriceLevelsAsync` to stop gift and trade arbitrage.
5. **Price optimization** needs 60k transactions in 30 days. Below that, use Experiments.
6. **Subscriptions** pay out 70%. Local-currency subscriptions pay 100% from month 2 on.
7. **Creator Rewards:** 5 Robux per active spender per day, if they play 10 minutes or more. Long sessions for payers pay off directly.
8. **Vanta's projects: no pay-to-win.** Sell time, convenience and expression.

## Applies to Vanta's projects
- IdleOff Slice 09 — Shop and the bible's no-pay-to-win stance: add a currency map and EV sheet to BALANCE_SCHEMA.
