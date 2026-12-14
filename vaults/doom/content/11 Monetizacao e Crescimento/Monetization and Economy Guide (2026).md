---
tags: [guide, business]
updated: 2026-11-07
sources:
  - https://create.roblox.com/docs/production/monetization/passes
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://create.roblox.com/docs/production/monetization/subscriptions
  - https://create.roblox.com/docs/production/monetization/price-optimization
  - https://create.roblox.com/docs/production/monetization/regional-pricing
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/production/monetization/developer-exchange
  - https://create.roblox.com/docs/production/monetization/roblox-plus
  - https://create.roblox.com/docs/creator-rewards
  - https://create.roblox.com/docs/production/promotion/rewarded-video-ads
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/experiments
  - https://devforum.roblox.com/t/introducing-roblox-plus/4567894
  - https://devforum.roblox.com/t/rewarded-video-ads-are-now-available-to-all-ads-eligible-creators/4063278
  - https://devforum.roblox.com/t/new-advertising-policies-standards/4527365
  - https://devforum.roblox.com/t/rdc26-what-we-announced/4865880
  - https://devforum.roblox.com/t/update-on-paid-random-items-restriction-for-uk-users-under-18/3072183
  - https://en.help.roblox.com/hc/cs/articles/48706630819476-Brazil-Digital-ECA-Updates
  - https://askaboutgames.com/news/loot-boxes-and-paid-random-items
  - "[[Passes Developer Products Subscriptions and Creator Rewards]]"
  - "[[Roblox Managed Pricing Price Optimization Playbook]]"
  - "[[Paid Random Items and RNG Policy]]"
  - "[[Shops and Purchase Handling]]"
  - "[[Personalized Robux Shop Product Cards]]"
  - "[[economy]]"
  - "[[economy-monetization]]"
---
# Monetization and Economy Guide (2026)

This guide covers how a Roblox game earns money, and how to keep its economy healthy and its offers fair. It merges the vault's notes on passes, developer products, subscriptions, Managed Pricing, paid random items, shop handling, product cards and economy design. It checks them against Roblox's docs and DevForum posts as of 2026-11-07. It covers product types, payouts and DevEx, Creator Rewards, Roblox Plus, rewarded ads, pricing tools, paid random item rules, safe purchase code, economy maths and a release checklist. It is about game design, not financial advice. Terms change often, so re-check the linked pages before release.

## 1. Pick the product by its promise

| Product | Buys | Price rules | Grant rule |
|---|---|---|---|
| Pass | One time, lasting perk | Any price. To promote on the Buy Robux page: off-sale, or on sale at 50–800 Robux, and no paid random items | Check ownership on join and after a prompt. Apply on the server |
| Developer product | Repeatable: currency, boosts, consumables | 1 to 1,000,000,000 Robux | Grant only from the server receipt handler |
| Subscription | Monthly benefit that auto-renews | Robux: 49+ Robux, any amount. Local currency: $2.99, $4.99, $7.99, $9.99 or $14.99 | Check active status on the server. Never revoke benefits mid-term |
| Private server | Paid server access | Set per game | Plus subscribers' use can earn extra (section 3) |
| Rewarded video ad | A developer product reward for watching an ad | Docs suggest rewards worth about 3–10 Robux | Grant via the receipt, after the ad finishes |

Sources: [Passes](https://create.roblox.com/docs/production/monetization/passes), [Developer products](https://create.roblox.com/docs/production/monetization/developer-products), [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions), [Rewarded video ads](https://create.roblox.com/docs/production/promotion/rewarded-video-ads).

**Design rule.** Use developer products for things that solve a repeating pain: speed, protection, offline earnings. Keep passes for permanent perks. One pain mapped to one product beats many products that overlap (creator practice from [[Tizzy - Packaging Ads Algorithm and Monetization]]).

**Selling outside the game.** Products and passes marked **Listed** can appear on Home, in search, and on the page after someone buys Robux. A developer product only qualifies if its ProcessReceipt is correct. Roblox audits it all the time and drops broken products from outside surfaces ([Developer products](https://create.roblox.com/docs/production/monetization/developer-products)).

**Cross-game sales ended 30 May 2026.** No other game can sell your passes or products. Use Robux transfers (`MarketplaceService:PromptRobuxTransferAsync`) where you need money to move between games or players ([Passes](https://create.roblox.com/docs/production/monetization/passes), [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)).

## 2. Payouts and DevEx

| Item | Current value | Source |
|---|---|---|
| Creator share of a pass or product sale | 70% (the Plus example: 100 Robux item, creator gets 70) | [Roblox Plus](https://create.roblox.com/docs/production/monetization/roblox-plus) |
| DevEx standard rate | **$0.0038 per Earned Robux** (30,000 Robux = $114) | [DevEx](https://create.roblox.com/docs/production/monetization/developer-exchange) |
| DevEx legacy rate | $0.0035, for Robux earned before 5 Sep 2025, 10am PT. These must be cashed out first | same |
| DevEx US 18+ rate | **$0.0054** for some Earned Robux from products, passes, subscriptions and private servers bought by US players verified 18+. In effect since 8 Jun 2026, per the help center | same |
| DevEx minimum | 30,000 Earned Robux. Age 13+, verified email, DevEx portal account, W-9 or W-8 on file | same |
| DevEx frequency | One request per calendar month. About 10 business days the first time, about 5 after | same |
| Coming | Roblox Wallet with daily USD payouts (late 2026). Roblox Card (2027) | [RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880) |

A forum reply claims DevEx moves to the Wallet in the US in mid-2027. That is unverified.

## 3. Platform programs that pay creators

**Creator Rewards** (since 24 Jul 2025, replacing engagement payouts and affiliates) ([Creator Rewards](https://create.roblox.com/docs/creator-rewards)):

| Program | Pays | Conditions |
|---|---|---|
| Daily Engagement | **5 Robux** per Active Spender per day | The user plays 10+ minutes that day, and your game is one of the first 3 they launch that day. An Active Spender has $9.99+ of qualifying purchases in the last 60 days and is not a new or returning user |
| Audience Expansion | **35%** of a new or returning user's first $100 of purchases anywhere on Roblox, over 60 days | They arrive via a share link, direct link or exact-name search, and play 10+ minutes. The game averages 100+ DAU for the 60 days. Creator ID-verified and in good standing |

Payouts are Earned Robux, held for 60 days. Design so payers enjoy more than 10 minutes a day. Never fake playtime or referrals.

**Roblox Plus** (launched 30 Apr 2026, replaces Premium for new sign-ups) ([Plus post](https://devforum.roblox.com/t/introducing-roblox-plus/4567894), [Roblox Plus docs](https://create.roblox.com/docs/production/monetization/roblox-plus)):

- Subscribers get 10% off in-game items, rising to 20% from month 3. **Roblox pays the discount.** Your 70% share does not change.
- In-game sign-up bonus: 250 Robux a month for a subscriber's first 3 paid months, up to 750. Only counts through `PromptRobloxSubscriptionPurchase` in your game.
- Paid private servers: a server qualifies when a subscriber spends 60+ minutes in it over 30 days. Each subscriber's top 5 servers count. Payout is capped at 100 Robux per subscriber per server.
- Robux transfers started by a Plus subscriber in your game: the recipient gets 90% and your game gets 10%, per the vault note [[Roblox Plus Monetization and Player Offers]].
- Since 30 May 2026, Premium's 10% Robux bonus is gone.

**Rewarded video ads** ([docs](https://create.roblox.com/docs/production/promotion/rewarded-video-ads), [launch post](https://devforum.roblox.com/t/rewarded-video-ads-are-now-available-to-all-ads-eligible-creators/4063278), [ad policy](https://devforum.roblox.com/t/new-advertising-policies-standards/4527365)):

- Open to all ads-eligible creators since 11 Nov 2025.
- Game: public, unrestricted, no free-form user creation, questionnaire approved, **2,000+ average unique visitors a month**.
- Creator: 13+ (was 18+ until Feb 2026), 2-Step Verification and ID verification on.
- Ads run 6–30 s. The reward must be a developer product the game also sells for Robux. Never Robux. Never a random item. Grant it once the ad completes.
- The player must choose to watch. Never force an ad to progress, and never cover the avatar.
- Under-13 users and unsupported markets do not see ads.
- Earnings = EPM (Robux per 1,000 impressions) × impressions. Roblox publishes no fixed rate.
- API: `AdService:GetAdAvailabilityNowAsync(Enum.AdFormat.RewardedVideo)` → `CreateAdRewardFromDevProductId` → `ShowRewardedVideoAdAsync`.
- Since 4 May 2026, your own or third-party rewarded ads are banned. Only Roblox's native format is allowed.
- Pre-roll video ads, played while a game loads with revenue shared by Roblox, were announced at RDC26. No date yet.

## 4. Pricing tools (Managed Pricing)

| Tool | What it does | Key numbers |
|---|---|---|
| Regional pricing | Prices by the player's economic location | 30–100% of your default, never more than 70% off. **On by default for passes.** Off by default for developer products. Always on for Robux subscriptions. Not available for local-currency subscriptions |
| Price optimization | Tests price points across user groups, then recommends prices | Passes and products only, no subscriptions. Usually needs **60,000+ transactions in the last 30 days**. Test runs about 3 weeks. Applied only if total revenue goes up. Then a 4-week review where 98% see new prices and 2% keep the old ones. Re-tests at least every 90 days |
| Dynamic Price Check | Finds hard-coded prices before a test | Creator Hub tool. Pin a fake price or location for up to 5 test accounts |
| Plus discount | Platform discount for subscribers | 10% → 20%. Read it from the product info's discount details |

Sources: [Regional pricing](https://create.roblox.com/docs/production/monetization/regional-pricing), [Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization).

**Rules:**

- **Never hard-code a price in the UI.** Players get charged the right price but see the wrong one. Read prices with `GetProductInfoAsync` (one item) or `GetDeveloperProductsAsync` (catalog), on the client, for that player.
- Do not edit a product's price while it is in a test. Stopping a test puts the original prices back.
- Below 60,000 transactions, test prices with Experiments instead. Tune live prices or flash sales with Configs.
- **Stop gift and trade arbitrage.** Call `GetUsersPriceLevelsAsync` at join. It returns a PriceLevel from 1 to 1000, where 1000 is full price. Allow a gift only if the sender's level is at least the receiver's. Allow a trade only between equal levels. Never cache levels past the session, never show them, and fail closed if the lookup fails.
- The receipt records the exact Robux paid, even during a test.

## 5. Paid random items (eggs, crates, spins, luck, pity)

**What counts** ([Paid random items](https://create.roblox.com/docs/production/monetization/paid-random-items)): any random result bought directly or indirectly with Robux. That includes paid currency, keys, tickets and re-roll tokens. It covers capsules (eggs, chests, wheels), enhancements (potions, upgrades), combining (fusing eggs) and odds changers (luck boosts, pity, rate-up). Free random rewards with no paid currency anywhere in the chain need no disclosure.

**Disclosure checklist:**

- [ ] Every final outcome is listed with its real odds, as a percentage, **before** purchase.
- [ ] Odds add up to exactly 100%. If you round, round to at least 4 places past the first non-zero digit, and show Roblox's rounding disclaimer.
- [ ] If the list does not fit, use a pop-up behind a button with a word on it ("Info" or "Details"). A lone (i) icon is **not enough**.
- [ ] Items with the same odds can share one line, like "Odds for each item listed below: X%".
- [ ] When an outcome can only be won once, update that player's odds.
- [ ] Boosts and pity explain their effect in numbers before purchase, and show the changed odds while active.
- [ ] Paid random items are declared in the Maturity & Compliance Questionnaire.

**Per-player policy.** On the server, call `PolicyService:GetPolicyInfoForPlayerAsync(player)`:

- If `ArePaidRandomItemsRestricted` is true, use one of these: a free earnable path; a fixed order disclosed up front; a direct purchase priced at expected value; hide or remove the item; block it with a clear message; or move the player out of areas with paid random items.
- If `IsPaidItemTradingAllowed` is false, block trading of paid random outcomes and other paid items. If the lookup fails, fail closed.

**Direct-purchase price at EV:** price_direct = price_per_pull ÷ p. Example: a 10 Robux pull at 5% gives 200 Robux direct.

**Age and region rules:**

- **UK and Brazil:** under-18s cannot use paid random items. A game that declares them but does not use the PolicyService check becomes unplayable for those users ([UK post](https://devforum.roblox.com/t/update-on-paid-random-items-restriction-for-uk-users-under-18/3072183), [Brazil help](https://en.help.roblox.com/hc/cs/articles/48706630819476-Brazil-Digital-ECA-Updates)).
- Other countries: Roblox says requirements vary by location and publishes no full list. Always branch on PolicyService, never on a hard-coded country list.
- Outside Roblox: PEGI rates games with paid random items PEGI 16, and re-rates existing games from 1 Oct 2026 ([Ask About Games](https://askaboutgames.com/news/loot-boxes-and-paid-random-items)). It is not clear yet how this affects Roblox games (unverified).
- Promoted passes and rewarded-ad rewards can never be random items.

**Fair RNG build rules.** Keep one server-owned table of outcomes and weights. Test that the weights total 100%. Simulate 10,000+ rolls before balancing. Keep pity counters on the server and version them. Do not call `math.random()` cryptographically secure.

## 6. Safe purchase handling

1. Keep a server catalog: offer ID, product ID, type, exact reward, availability, and where the item came from.
2. The client shows the reward and the live price for that player, then opens Roblox's prompt. The client never sends a price, reward or ownership claim the server trusts.
3. **Developer products:** pick one receipt pattern.
   - `MarketplaceService.ProcessReceipt`, set once in one server script. It returns `Enum.ProductPurchaseDecision.PurchaseGranted` or `NotProcessedYet`.
   - Or `MarketplaceService:BindReceiptHandler(Enum.ReceiptType.DeveloperProduct, handler, filter?)`, where the handler returns `Enum.ReceiptDecision.Processed` or `NotProcessedYet`.
   - Never mix them or register two grant paths for one product.
4. Make grants idempotent by `PurchaseId`. Save the reward and the PurchaseId marker in **the same session-locked profile write**. Only then acknowledge the receipt.
5. **Never grant from `PromptProductPurchaseFinished`.** A prompt closing proves nothing.
6. Receipts can arrive out of order, reach two servers at once, or be delivered again. Unresolved receipts are not refunded automatically.
7. **Passes:** check `UserOwnsGamePassAsync` on join and after a prompt. Apply the perk on the server.
8. **Subscriptions:** check `GetUserSubscriptionStatusAsync` on the server. Listen to `Players.UserSubscriptionStatusChanged`. Open Cloud webhooks cover purchased, renewed, cancelled and refunded.
9. Test retries, duplicates, a player leaving mid-purchase, failed saves and rejoining.

Sources: [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService), [Developer products](https://create.roblox.com/docs/production/monetization/developer-products), [Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions), [[Shops and Purchase Handling]].

**Product card states:** LoadingPrice → PriceReady → (PriceUnavailable, with a retry and the buy button disabled) → PromptOpen → ReceiptPending → Granted. Show "Purchase processing" until the server confirms. Mark discounts only when the API returns discount details. Make buttons big enough to touch and give them a controller focus state. Never use colour alone to show sale, owned or processing. See [[Personalized Robux Shop Product Cards]].

## 7. Subscription rules

([Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions))

| Rule | Value |
|---|---|
| Payout, Robux-priced | 70% every month. Hold about 5 days |
| Payout, local currency | 70% in month 1, then 100%. Hold 30 days. Web, App Store and Google Play only. Not offered in 12 countries |
| Limit | 50 subscriptions per game, active and inactive |
| Robux price change | Once every 60 days. Increases need 30 days' notice |
| Local-currency price change | Not allowed. Delete and recreate, which means refunding all subscribers |
| Types | Durable, Consumable or Currency |
| Must | Same benefits on every platform. Benefits last the full paid term |
| Must not | Point players to buy elsewhere, gate benefits behind extra tasks (battle passes excepted), sell exclusive Bronze/Silver/Gold tiers |
| Not eligible | Price optimization, cross-selling by other games, affiliate fees |

## 8. Economy design

**Sources, sinks and expected value** (from [[economy]]):

- EV = Σ value × probability. Daily inflow = EV × attempts per day.
- Put event bonuses into the EV sheet too.
- Give events their own currency and shop, so they do not flood the main economy and stall sales.
- Health check: total sources minus sinks should sit near 0. If average wallets keep rising, especially for payers, add sinks.
- Track 5 currencies or fewer. Log every source and sink with a transaction type and SKU.

**Standard maths:**

| Use | Formula |
|---|---|
| Chance of at least one hit in n pulls | 1 − (1 − p)^n |
| Expected pulls, no pity / hard pity at N | 1/p ; (1 − (1 − p)^N) / p |
| Idle cost curve | base × r^n, with r about 1.07–1.15 |
| Total cost of first n levels | base × (r^n − 1)/(r − 1) |
| XP curve | a × L^b, with b about 1.5–2.2. Levels 1–5 inside the first session |
| Rebirth | Cost grows faster than the multiplier, so time to rebirth stays flat or rises slowly |

Check with a Monte Carlo run of 10,000 simulated players. Compare median and 90th-percentile time to each milestone against targets.

**Merchandising:**

- Raise conversion: a cheap starter offer in the first few minutes, but not on the first loading screen.
- Raise spend per payer: a price ladder above the best seller, bundles, rotating stock, and three tiers (starter, pro, big).
- Placement: offer at the moment of need and on the main walking path. A persistent "+" next to currency. Never stack pop-ups. Cap automatic shop pop-ups per session.
- Read it: ARPDAU = CVR × ARPPU. High ARPPU with low ARPDAU means a few payers carry the game, so widen the cheap offers.
- After any monetization change, check retention, playtime and 7-day spend days. Not just Robux.
- Season pass: about 1 month long, a week's rest between seasons, about 10 tiers to start. Free and paid tracks. Missions never require hard currency.
- **Vanta house rule: no pay-to-win.** Sell time, convenience and self-expression, not power over other players.

**Fair-offer rules:** state exactly what changes and whether it is permanent. Keep the core loop fun without paying. No fake scarcity or fake countdowns. Every offer has a clear close button.

## 9. Release checklist

- [ ] Every price label reads live product info. Dynamic Price Check passes.
- [ ] One receipt handler. Grants are idempotent by PurchaseId. Saves before acknowledging.
- [ ] Listed products have a correct ProcessReceipt.
- [ ] Pass ownership checked on join. Subscription status checked on the server.
- [ ] Paid random items: odds UI done, PolicyService branches done, questionnaire declared.
- [ ] Trades and gifts checked against `IsPaidItemTradingAllowed` and price levels.
- [ ] Rewarded ads, if used: opt-in, developer-product reward, avatar protected, availability checked first.
- [ ] Plus prompt, if used: optional, calm moment, server confirms status before any reward.
- [ ] EV sheet for every random source. Event currency kept separate.
- [ ] Economy, funnel and purchase events logged after server success.
- [ ] Price optimization planned once you pass 60,000 transactions in 30 days. Experiments before that.

## What changed / what's new in 2025–2026

| Date | Change | Source |
|---|---|---|
| 2025-07-24 | Creator Rewards launch (5 Robux Daily Engagement, 35% Audience Expansion) | [Creator Rewards](https://create.roblox.com/docs/creator-rewards) |
| 2025-09-05 | DevEx rate rises from $0.0035 to $0.0038 | [DevEx](https://create.roblox.com/docs/production/monetization/developer-exchange) |
| 2025-11-11 | Rewarded video ads open to all ads-eligible creators | [Post](https://devforum.roblox.com/t/rewarded-video-ads-are-now-available-to-all-ads-eligible-creators/4063278) |
| 2026-02-18 | Rewarded ads creator age lowered from 18+ to 13+. AI-interaction games allowed | same |
| 2026-04-30 | Roblox Plus launches. Discount paid by Roblox. Sign-up bonus up to 750 Robux. Private-server payouts | [Plus post](https://devforum.roblox.com/t/introducing-roblox-plus/4567894) |
| 2026-05-04 | Only Roblox's native rewarded ads allowed. Ad integrations must be registered | [Ad policy](https://devforum.roblox.com/t/new-advertising-policies-standards/4527365) |
| 2026-05-30 | Cross-game pass and product sales end. Premium's 10% Robux bonus ends | [Passes](https://create.roblox.com/docs/production/monetization/passes), [Plus post](https://devforum.roblox.com/t/introducing-roblox-plus/4567894) |
| 2026-06-08 | DevEx $0.0054 rate for US 18+ verified buyers | [DevEx](https://create.roblox.com/docs/production/monetization/developer-exchange) |
| 2026 | Experiments gain a Rewarded Video Earnings metric set | [Experiments](https://create.roblox.com/docs/production/experiments) |
| 2026-09-11 | RDC26: Roblox Wallet (late 2026), pre-roll ads (coming), Roblox Card (2027) | [RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880) |
| 2027-01 | Paid in-game brand deals start paying Roblox per 1,000 qualified visits (for example US $1.50) | [Ad policy](https://devforum.roblox.com/t/new-advertising-policies-standards/4527365) |

## Where the older notes disagreed

- **`GetProductInfo` vs `GetProductInfoAsync`.** [[economy]] and the passes and products doc pages still show `GetProductInfo`. The MarketplaceService reference marks it deprecated. Use `GetProductInfoAsync`, as [[Shops and Purchase Handling]] says.
- **Where Dynamic Price Check lives.** [[economy]] says Studio. The price-optimization doc says it is a Creator Hub tool. The doc is right.
- **Cross-game sales.** [[Passes Developer Products Subscriptions and Creator Rewards]] calls the end date an inference, because the docs still use the future tense. The date has passed. Treat cross-game sales as off.
- **Subscription eligibility.** [[economy]] says check `IsEligibleToPurchaseSubscription` first. The subscriptions page does not mention it. It is still a safe check (unverified on the current PolicyService page).
- **Audience Expansion DAU.** [[growth]] says "100+ DAU". The docs say an average of 100+ DAU over the 60 days after the user joins. The docs are more exact.
- **Promoted pass range.** "50–800 Robux" in [[economy]] matches the docs' "more than 49, less than 801".
- **Questionnaire disclosure.** [[Paid Random Items and RNG Policy]] requires declaring paid random items in the questionnaire. The paid random items page does not say so, but the UK and Brazil rules depend on it. Keep it.

## Unverified in this pass

The Robux-to-ad-credit rate, rewarded ad EPM, the mid-2027 DevEx move to Wallet, how PEGI 16 applies to Roblox games, the economy maths from [[economy]] (standard maths, not Roblox rules), and the Plus transfer split (from the vault note, not re-fetched).

## Go deeper

[[Passes Developer Products Subscriptions and Creator Rewards]] · [[Roblox Managed Pricing Price Optimization Playbook]] · [[Paid Random Items and RNG Policy]] · [[Shops and Purchase Handling]] · [[Personalized Robux Shop Product Cards]] · [[economy]] · [[economy-monetization]] · [[Roblox Plus Monetization and Player Offers]] · [[Growth and Discovery Guide (2026)]]

**Back:** [[Business Index]]
