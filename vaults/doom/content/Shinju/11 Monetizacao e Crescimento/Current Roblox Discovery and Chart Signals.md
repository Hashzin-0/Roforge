---
tags: [roblox, business, discovery, recommendations, charts]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/discovery
  - https://create.roblox.com/docs/discovery-faq
  - https://create.roblox.com/docs/production/analytics
  - https://create.roblox.com/docs/production/publishing/thumbnails
---
> [!tip] Updated guide: [[Growth and Discovery Guide (2026)]]
# Current Roblox Discovery and Chart Signals

**Checked against Creator Hub on 2026-11-01.** Roblox's discovery systems change, and no public page promises a stable chart formula. Use the live [Discovery documentation](https://create.roblox.com/docs/discovery) and Creator Dashboard for current definitions.

## Recommended For You is personalized

Roblox currently describes a two-stage Recommended For You (RFY) process. Retrieval selects a subset using engagement, retention, and monetization signals; ranking then orders that subset for each user. Creator Hub groups play-through rate, first-play bounce, play days per user, and playtime per user as the most important signals. Intentional co-play days, qualified play sessions, spend days, and Robux spent per user are also important. Roblox does not publish fixed weights for creators to apply, and says signals and their influence can change. [Discovery](https://create.roblox.com/docs/discovery) · [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)

RFY signals measure behavior from users organically acquired through Home recommendations. Users first acquired from ads, search, friends, social links, or other sources do not contribute to RFY ranking signals. The FAQ specifically says a player first acquired through an ad remains outside the RFY cohort even if they later return through Home recommendations. Separately, Discovery says ads, search, charts, friends, notifications, and other sources can help a game be considered for organic RFY distribution; that is not a guaranteed ranking boost. Sponsored ads do not penalize or downrank a game. Segment acquisition source before interpreting a change in total plays, retention, or revenue. [Discovery](https://create.roblox.com/docs/discovery) · [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)

## New games and changing impressions

New games do not need to wait 28 days before Home can recommend them. Signals accumulate in stages: play-through and bounce in the first session, then Day 1, Day 2–7, and Day 8–28 behavior. Early signals are available immediately; later cohorts add evidence over time. Do not treat one early rate as a settled long-term result. [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)

Four current factors affect Home recommendation impressions: creator changes such as updates, Roblox's own algorithm changes, seasonality and the number of Home users, and stronger engagement from competing games. A drop in impressions alone does not prove a penalty or a product regression. In Creator Analytics, compare acquisition sources, then inspect **Acquisition > Home Recommendations**; the dashboard also displays a daily banner when a game has a visibility or content-quality issue. [Discovery](https://create.roblox.com/docs/discovery) · [Discovery FAQ](https://create.roblox.com/docs/discovery-faq) · [Analytics](https://create.roblox.com/docs/production/analytics)

## Practical actions within creator control

- Make the first session match the title, icon, and thumbnail promise.
- Teach the objective quickly and remove confusing friction before adding more content.
- Give players a satisfying reason to return and meaningful ways to play with friends.
- Publish distinct, accurate metadata and original imagery; avoid keyword stuffing, fake giveaways, and mismatched content.
- Keep an eligible custom thumbnail active; Roblox currently says a default-only thumbnail makes the experience ineligible for homepage recommendations.
- Check Creator Dashboard for visibility or content-quality notices and use analytics to identify where players leave.

These are quality practices, not ranking guarantees. Roblox says inaccurate metadata and content that closely resembles existing experiences can reduce discovery exposure. [Discovery](https://create.roblox.com/docs/discovery)

## Charts and trend surfaces

Roblox describes Discover's top and trending sorts as dynamic surfaces showcasing changing high-quality content. The public Creator Hub pages reviewed do not publish a universal top-chart scoring formula that creators can optimize to a fixed recipe; this is a limit of the public guidance, not proof that no internal ranking logic exists. Treat chart positions as observations with platform-wide seasonality and competition, not as a reproducible target. Track your own source, session, retention, and update data over time. [Discovery](https://create.roblox.com/docs/discovery)

When the dashboard or policy language changes, update this note rather than relying on remembered signal weights. See [[Analytics Events and Decision Loops]], [[Retention and Ethical Progression Design]], [[Thumbnails Icons Titles and Store-Page Basics]], and [[Sponsored Ads and Campaign Measurement]].

**Back:** [[Business Index]]
