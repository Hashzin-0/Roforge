---
tags: [roblox, business, advertising, ads, measurement]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/promotion/ads-manager
  - https://create.roblox.com/docs/discovery
  - https://create.roblox.com/docs/production/analytics
---
> [!tip] Updated guide: [[Growth and Discovery Guide (2026)]]
# Sponsored Ads and Campaign Measurement

**Checked against Creator Hub on 2026-11-01.** Use sponsored campaigns to answer one clear acquisition question. Roblox says ads can help a game be considered for organic RFY distribution, but ads are separate from RFY ranking and do not directly boost or penalize ranking. Users first acquired through ads do not contribute RFY ranking behavior even if they later return through Home. Paid visits can still serve campaign goals, so keep ad-acquired and organically RFY-acquired cohorts separate in reports. [Ads Manager](https://create.roblox.com/docs/production/promotion/ads-manager) · [Discovery](https://create.roblox.com/docs/discovery) · [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)

## Preflight the experience

Before spending, verify that:

- The first session explains its goal and reaches the core loop quickly.
- The game can handle the expected device and player mix.
- The icon, thumbnail, and description accurately represent the live build.
- Analytics can distinguish starts, first meaningful action, and return behavior.
- A team member can pause the campaign and handle moderation or player feedback.

## Structure the experiment

Each campaign has one goal, which changes the audience and measurement. Current Ads Manager goals are:

| Goal | What it optimizes for | Practical note |
|---|---|---|
| Plays | Players most likely to start a session | Broad reach or initial traffic; not proof of retention or fit |
| Earnings (Limited) | Players most likely to spend Robux | Availability is limited; use only when the economy and measurement are ready |
| Engagement | Age-checked, highly engaged players whose sessions count toward the Roblox Kids and Select highly engaged player threshold | Optional; many games reach the threshold organically |

Engagement campaigns typically have a higher cost per play because the eligible audience is smaller. Set a dedicated budget, track the threshold yourself, and pause the campaign manually when the goal is reached; campaigns do not auto-pause at the threshold. Roblox says most campaigns need several days for meaningful results and recommends reviewing onboarding/first-time experience if progress remains weak after 3–5 days. [Ads Manager](https://create.roblox.com/docs/production/promotion/ads-manager)

1. Pick one campaign goal that matches the decision and set a fixed budget and end date.
2. Give the campaign a name that records the game version, audience hypothesis, creative, goal, and date.
3. Use a small set of intentionally different, accurate thumbnails; avoid changing unrelated product variables during the comparison.
4. Confirm all billing and credit choices in Creator Hub before launch.
5. Measure the path from impressions and clicks to plays, cost per play, playtime, and downstream retention or earnings.
6. Compare creative-level results and the selected user reporting view before deciding to continue, replace the creative, or stop.

Ads Manager reports impressions and clicks in real time, but plays and earnings can take up to 48 hours to appear and can include attributed events up to 30 days after an ad is served. Keep a dated copy of the campaign setup and review current attribution definitions in the [reporting documentation](https://create.roblox.com/docs/production/promotion/ads-manager).

Use the report view that matches the question. Attribution windows differ by user group:

| Reporting view | Current attribution summary |
|---|---|
| All Users | Combined view of the other user groups |
| New Users | Plays and earnings can attribute for up to 30 days after a first join through the ad |
| Recent Users | Only sessions that start with an ad click are attributed |
| Resurrected Users (7D) | Plays and earnings attribute for 7 days after a player returns through the ad |
| Resurrected Users (30D) | Plays and earnings attribute for 30 days after a player returns through the ad |

These are Ads Manager's current reporting definitions, not the RFY ranking cohort. Do not compare a different reporting view or attribution window as if it were the same experiment. [Ads Manager](https://create.roblox.com/docs/production/promotion/ads-manager) · [[Current Roblox Discovery and Chart Signals]]

## Read results carefully

A low click rate can point to a creative that is unclear or mismatched. Clicks without plays can indicate page friction or a mismatch between the thumbnail promise and actual experience. Plays without meaningful playtime or return behavior suggest the first session needs work. These are diagnostic hypotheses, not proof of cause; compare them with your own cohorts and analytics.

Do not infer that a higher spend guarantees recommendation ranking, retention, or revenue. Roblox's report definitions and objectives may change; verify the current Ads Manager UI before making a budget decision.

See [[Thumbnails Icons Titles and Store-Page Basics]], [[Analytics Events and Decision Loops]], [[Retention and Ethical Progression Design]], and [[Current Roblox Discovery and Chart Signals]].

**Back:** [[Business Index]]
