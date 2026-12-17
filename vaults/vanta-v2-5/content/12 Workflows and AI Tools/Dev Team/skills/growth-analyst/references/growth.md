> [!tip] Updated guide: [[Growth and Discovery Guide (2026)]]
# Roblox growth reference (Creator Docs + staff DevForum, read 2026-10-19)

## Contents
1. Dashboards and metric definitions
2. AnalyticsService API and limits
3. Discovery: Recommended For You (RFY)
4. Thumbnails, video, icons
5. Experiments and Configs
6. Ads Manager
7. Creator Rewards
8. Notifications, invites, referrals
9. Cadence
10. Benchmarks we actually have
11. Sources

## 1. Dashboards and definitions
- **Access:** the full dashboard unlocks after **>10 DAU and 10 play-hours for 7 days in a row**.
- **Pages:** Overview, Retention, Engagement, Acquisition (Home Recommendations tab), Monetization, Economy, Funnels, Explore (custom events), Performance.
- **Definitions:**
  - **D1** = % of new users who return the next day. **D7** = return on day 8. **D30** = return on day 31.
  - **Session time** = playtime ÷ sessions.
  - **CVR** = % of DAU who paid.
  - **ARPPU** = revenue ÷ payers.
  - **ARPDAU** = revenue ÷ DAU = **CVR × ARPPU**.
- **Cohorts:** daily (first 10 days) and weekly (10 weeks). Each has 7D playtime/user, 7D payer CVR, 7D and 30D revenue/user.
- **"New User First Session Retention":** the % of new users still playing after X minutes. **This is your FTUE chart.**
- **Filters:** age, platform, OS, memory group, source, and payer status:
  - Top 15%, Intermediate 35%, Casual 50%, Lapsed, Never.
  - Engagement: 0, 1, 2–3 or 4–7 days played in the last 7.
- **Revenue concentration:** the top 15% of payers bring in about **50% of revenue**.
- **Explore:**
  - Calculated metrics, e.g. `CurrencySources - CurrencySinks`.
  - Overlays: benchmark, period-over-period and 7-day moving average.
  - CSV export.
- **Benchmarks:** need 100+ DAU. They show a 50th–90th percentile band of similar games, e.g. an illustrative D1 band of 12–19%. They do **not** affect RFY.
- **Runtime segments:** `AnalyticsService:GetPlayerSegmentsAsync(player)` (server only). It returns `ActivePayerStatus`, `WhenUserFirstPlayed`, `EngagementLevel`, `UserAcquisitionSource` and others. Use it to tailor offers or onboarding.

## 2. AnalyticsService (server only; live games only — no Studio data)
Log **after** an operation succeeds, not when it is attempted.
```lua
local AS = game:GetService("AnalyticsService")
AS:LogOnboardingFunnelStepEvent(player, 1, "Joined")            -- step 1 on PlayerAdded
AS:LogOnboardingFunnelStepEvent(player, 2, "FirstEnemyKilled")
AS:LogFunnelStepEvent(player, "Shop", sessionGuid, 1, "Opened")  -- recurring funnels; GUID per visit
AS:LogEconomyEvent(player, Enum.AnalyticsEconomyFlowType.Source, "Coins", 50, newBalance,
    Enum.AnalyticsEconomyTransactionType.Gameplay.Name, "SlimeDrop",
    {[Enum.AnalyticsCustomFieldKeys.CustomField01.Name] = "Zone - Meadow"})
AS:LogCustomEvent(player, "BossKilled", 1, {[Enum.AnalyticsCustomFieldKeys.CustomField01.Name] = "Boss - Puffcap"})
AS:LogProgressionCompleteEvent(player, "MainQuest", 3, "Q3")   -- not charted yet
AS:LogJourneyEvent(player, "PostDeath", "Respawned", journeyId) -- Sankey
```
- **Economy transaction types:**
  - Sources: IAP, TimedReward, Onboarding.
  - Sinks: ContextualPurchase.
  - Either: Shop, Gameplay.
- **Economy rules:** `amount` is always positive and `endingBalance` ≥ 0. Track **5 currencies or fewer** (pages conflict 5 vs 10; 5 is the safe limit).
- **Custom fields:** at most **3**, using the keys `CustomField01/02/03`, with string values. Beyond 8,000 combinations, values are grouped as "Other".
- **Limits:**
  - Rate: **120 + 20 × CCU** requests/min.
  - 10 funnels × 100 steps.
  - 100 custom event names. Prefer one event name plus a custom field over many names.
  - 20 transaction types and 100 item SKUs before "Other".
- **Funnels:**
  - A repeated step counts once.
  - Skipping a step auto-completes the earlier ones.
  - Only the 10 most recent session IDs are kept per user.
  - Validate client-reported step numbers on the server.
- **Timing:** "View Events" is a near real-time feed. Charts take about 24 h.

## 3. Discovery: Recommended For You (RFY)
Home brings in **over 90% of traffic**. Discover brings in under 5%.

RFY works in two stages:
1. **Retrieval:** needs only a very low number of plays from any source.
2. **Ranking:** uses **only users who arrived organically from RFY**. Users from ads, friends, search or social are excluded.

**Signals (docs "Key signals")** are averages per user, so big games are not favoured.

| Priority | Signal |
|---|---|
| Most important | **Play-through rate (qPTR)** = engaging plays ÷ RFY impressions (session-level since 2025) |
| Most important | **First-play bounce** (negative), measured at <60 s and 61–180 s |
| Most important | **Play days per user**: D1, D2–7, D8–28 |
| Most important | **Playtime per user**, capped at 60 min per user per game per day |
| Important | Intentional **co-play days** (join, invite, private or reserved server) |
| Important | Qualified play sessions (7-day version) |
| Important | Spend days and Robux spent per user |
| Added 2026-03 | **Deep play-through rate**: conversion to sustained interest |

How it behaves:
- Signals update within about 24 h, and impressions follow a few days later.
- RFY runs in "explore and expand" phases, so **updates often trigger an explore spike**.
- Weighting is moving to dynamic and personalised. "Not interested" clicks are a signal, and more time-window signals are being tested (2026-04).
- Weekly traffic peaks on **Saturday**.

**What limits exposure:**
- Giveaway or Robux-led metadata.
- Metadata that doesn't match the game.
- Clone place files.
- No custom thumbnail (a custom thumbnail is required to be eligible).

**Ads and RFY:** ads don't downrank you. But a user won through an ad counts as already acquired, so RFY impressions can dip after a campaign. Since 2026, ads are blended into the RFY sort.

**Standout Games** (formerly Today's Picks) is editor-curated and aimed at novel games. Nominate through the survey linked in the DevForum post. It is mostly video-led now.

## 4. Thumbnails, video, icons
- **Thumbnail personalization:**
  - Upload 2–5 thumbnails (16:9, 1920×1080, under 3 MB).
  - A multi-armed bandit reallocates them hourly per user group to maximise qPTR.
  - Results: **+8.5% qPTR on average**, up to +50%.
  - Games under 1,000 DAU may see no signal.
  - Refresh the set with every major update.
  - Keep essential text off the bottom of the image.
- **Gameplay video:**
  - Autoplays in RFY since 2026-07-29, with **up to +39% RFY playtime**.
  - In Standout Games: +47% quality plays.
  - Limit: 3 uploads per month.
  - Not allowed: voice-over, lyrics, promo text, real-life footage.
- **Icon:** 512×512, one per locale, shown at 150×150. There's no A/B tool; test icon variants as ad creatives instead.

## 5. Experiments and Configs (A/B tests)
- **Setup:** 14–60 days; up to 2 variants plus a control; rollout % and targeting.
- **Code:** use `ConfigService:GetConfigForPlayerAsync(player)` then `:GetValue(key)`.
  - The player enrols on the first `GetValue`.
  - `GetConfigAsync()` ignores experiments.
- **Metrics:** D1, D7, playtime, ARPU, ARPPU, payer CVR and session time.
- **Built-in checks:**
  - Early-harm check (once 10k+ players are enrolled): playtime −10%, ARPU −20%, CVR −20%.
  - Sample ratio mismatch (SRM) check.
- **Practice:**
  - Write a hypothesis and the **minimum detectable effect (MDE) first**. Games under about 1,000 DAU rarely reach significance.
  - Run the full duration (novelty fades).
  - Don't change the game during the test.
- **Configs:** live-tune prices, XP thresholds and flash sales without a server restart.

## 6. Ads Manager
- **Goals:** Plays, Earnings and Engagement. Bidding is automatic only.
- **Creatives:** up to 10, including AI-generated ones.
- **Audiences:**
  - All or New (never played, or away 180+ days).
  - Recent: played in the last 30 days; needs 10k+ recent players.
  - Lapsed: 30–180 days; needs 20k+ lapsed players.
- **Metrics:** CPP = spend ÷ plays. ROAS = USD earnings ÷ spend. The first 24 h is the "Learning" phase.
- **Attribution windows:** new users 30 days; recent users the same session only; away 7–29 days 7 days; away 30+ days 30 days.
- **Launch data:** read it with `player:GetJoinData().LaunchData`.
- **Seeding:** a small Plays campaign can seed RFY. LifeTogether did this; growth came after later updates.

## 7. Creator Rewards (since 2025-07-24)
- **Daily Engagement:** **5 Robux per Active Spender per day**, if your game is one of the first 3 they launch that day and they play 10+ minutes (cumulative).
  - An Active Spender has spent $9.99+ in the last 60 days.
  - **Keep payers' average playtime above 10 minutes.**
- **Audience Expansion:** 35% of a new or reactivated user's first $100 of spend over 60 days.
  - The user must arrive through a share link, direct link or name search.
  - The game needs 100+ DAU, and the creator must be ID-verified.
- **Payout:** Earned Robux, held for 60 days.

## 8. Notifications, invites, referrals
- **Notifications:**
  - Opt-in: `ExperienceNotificationService:CanPromptOptInAsync()` → `:PromptOptIn()`. The prompt won't reappear within 30 days of being shown.
  - Recipients must be 13+ and opted in, and the game needs 100+ visits.
  - Limit: **1 notification per user per game per day**.
  - Strings are set up in Creator Hub: 99 characters, with `{experienceName}` and `{params}`. Send through Open Cloud `createUserNotification` with a `MOMENT` payload. `launchData` is capped at 200 bytes.
  - **No dark patterns**, and don't gate gameplay on opting in.
  - Stats: impressions, clicks, CTR, turn-offs.
- **Invites:**
  - `SocialService:CanSendGameInviteAsync` → `SocialService:PromptGameInvite(player, ExperienceInviteOptions)`.
  - Options: `PromptMessage`, `InviteUser`, `InviteMessageId`, `LaunchData`.
- **Referrals:**
  - `player:GetJoinData().ReferredByPlayerId`. Retry, because join data can arrive a few seconds late.
  - Set up the Referral Rewards banner under Engagement.
  - Anti-abuse: a one-time reward flag in a DataStore.
- **Co-play is a ranking signal**, so invites, joins and private servers help discovery directly.

## 9. Cadence
- **Update rhythm:** small updates to existing systems every **2–4 weeks**; bigger features every **2–3 months**.
- **Onboarding:** get new players to the fun in **5 minutes or less**.
- **After every update, re-check:**
  - D1 and D7
  - session time
  - CVR, ARPPU and revenue
  - new users and qPTR
  - the Home Recommendations tab
- **A big influx of new users temporarily lowers cohort retention.** That is normal.

## 10. Benchmarks we actually have (everything else: use your own 50–90th percentile band)
| Figure | Value |
|---|---|
| D1 similar-game band | 12.11–18.73% (illustrative only) |
| Top 15% of payers | ≈ 50% of revenue |
| Thumbnail personalization | +8.5% qPTR on average |
| Video in RFY | up to +39% RFY playtime |
| Experiments threshold | about 1,000 DAU |
| Price optimization threshold | 60,000 transactions per 30 days |

No official typical D7, D30, CVR, ARPPU, ARPDAU or CPP values were found. **Don't quote numbers from memory.**

## 11. Sources
- create.roblox.com/docs/en-us/production/analytics (+ /get-started, /analytics-dashboard, /retention, /engagement, /monetization, /acquisition, /event-types, /economy-events, /funnel-events, /custom-events, /custom-fields)
- reference AnalyticsService; …/production/experiments; …/discovery; …/discovery-faq; …/production/publishing/thumbnails; …/production/promotion/ads-manager, /experience-notifications, /invite-prompts, /referral-system; …/creator-rewards
- DevForum: Discovery vision (2024-02-28) …/2859111; Improved RFY (2025-03-31) …/3587441; Improving Home (2026-03-09) …/4502571; Testing more RFY signals (2026-04-10) …/4568033; Thumbnail personalization (2024-11-13) …/3257233
- Video: "How the 'Recommended for You' algorithm works on Roblox" youtube.com/watch?v=K7jsk3bzmvE (B); "How Home Recommendations & Ads Actually Work" youtube.com/watch?v=tUz_OekIIiU (I); RDC23 Discovery youtube.com/watch?v=V1uFFUUCLpo (I)
