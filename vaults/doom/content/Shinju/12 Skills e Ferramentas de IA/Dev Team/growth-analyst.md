---
tags: [dev-team, role, analytics, growth]
skill: growth-analyst
updated: 2026-10-19
---
> [!tip] Updated guide: [[Growth and Discovery Guide (2026)]]
# growth-analyst

Back to [[Dev Team]] · reports to [[game-director]] · instruments with [[luau-engineer]]

**Makes the game measurable and turns data into the next decision.**

Skill files: [[growth-analyst Skill|SKILL]] · [[growth]]

## What was studied
- **Roblox analytics docs:** overview, getting started, dashboard, retention, engagement, monetization, acquisition, event types, economy, funnel and custom events, custom fields, the AnalyticsService API, Experiments.
- **Discovery and promotion docs:** discovery and its FAQ, thumbnails, Ads Manager, notifications, invites, referrals, Creator Rewards.
- **DevForum staff posts (2024–2026):** the Discovery vision, the improved Recommended-For-You algorithm (RFY), "Improving Home", testing more RFY signals, thumbnail personalization.
- **Videos:**
  - "How the 'Recommended for You' algorithm works"
  - "How Home Recommendations & Ads Actually Work"
  - RDC23 Discovery talk

## Key lessons
1. **Home brings in more than 90% of traffic.** RFY ranks games using only players who arrived from RFY itself.
2. **The most important RFY signals:**
   - **qPTR** (qualified play-through rate)
   - **first-play bounce** (players who leave in under 60 s, or 61–180 s)
   - **play days** (D1, D2–7, D8–28)
   - **playtime** (capped at 60 minutes a day)
   - Next tier: co-play days and spend.
3. **There are no official retention or conversion "norms".** Compare against your own game's benchmark band (50th–90th percentile of similar games). The docs' D1 example band is 12–19%.
4. **Instrument from day one:**
   - `LogOnboardingFunnelStepEvent`, with step 1 logged on join.
   - `LogEconomyEvent` for every source and sink (5 currencies at most).
   - One custom event name plus custom fields (3 at most).
   - Rate limit: 120 + 20 × CCU events per minute.
5. **Thumbnail personalization** adds about 8.5% qPTR on average. Gameplay video in RFY adds up to +39% playtime (2026).
6. **Experiments** need roughly 1k DAU or more. Write the hypothesis and minimum detectable effect first, and run for the full duration.
7. **After an ads campaign**, RFY impressions can dip. Users you bought count as already acquired.
8. **Co-play is a ranking signal.** Invites, joining friends and private servers help discovery directly.

## Applies to Vanta's projects
- None of the projects has an analytics plan yet. Add `Analytics Plan.md` per project, starting with the IdleOff FTUE funnel (Slices 01–05).
