# Game director playbook (Roblox)

## Contents
1. Vision one-pager template
2. Pillars and non-goals
3. Gates: concept → live, with kill signals
4. Prioritisation: MoSCoW, RICE, triage
5. Reading the platform: discovery signals
6. Live ops cadence
7. Case studies: top Roblox games
8. Cross-discipline review
9. Sources

## 1. Vision one-pager (fill it in before any production work)
```
TITLE / WORKING NAME:
HIGH CONCEPT (one sentence):
PLAYGROUND METAPHOR (house, Lego, cops & robbers, lemonade stand...):
TARGET PLAYER: age band (<13 / 13+) · tourist vs local · solo vs friend group · device = mobile-first
TARGET AESTHETICS (MDA, pick 2–3): Sensation, Fantasy, Narrative, Challenge, Fellowship, Discovery, Expression, Submission, Competition
PILLARS (3–4, each "We do X, even at the cost of Y"):
CORE LOOP (minute-to-minute → repeated action → progression engine):
SESSION SHAPE: target session length; return hooks (offline growth, dailies, rotating stock, weekly limiteds)
META GOALS: short (session) / mid (days–weeks) / long (months)
SOCIAL HOOKS: co-play, trading, showing off, private servers
MONETIZATION STANCE: what we sell (time, convenience, expression), what we never sell (power over others)
LIVE OPS SHAPE: cadence content every 2–4 weeks; big systems every 2–3 months
STREAMABILITY: the 10-second clip moment
NON-GOALS ("we will not..."):
KPI TARGETS FOR NEXT GATE: D1, first-play bounce, playtime/user, co-play days
TOP 3 RISKS + cheapest test for each:
```

## 2. Pillars and taste
- **What a pillar is:** a pillar is a **filter**. A feature that serves no pillar is cut, or moved to "won't (this time)".
- **Roblox audience:**
  - *Tourists* hop between games; *locals* stay. Most locals start as tourists, so the first 5 minutes decide everything.
  - There are now more players aged 13+ than under 13.
  - Mobile is the majority.
  - Sessions involve hopping, so **follow genre conventions, then add your own spin**. Clones are deprioritised by discovery.
- **Ask players *why*, not only *what*:** the underlying gap can often be filled more cheaply than the feature they requested.
- **Integration rule:** every live-ops feature connects to the core loop.

## 3. Gates
| Gate | Pass when | Kill / pivot signal |
|---|---|---|
| **Concept** | One-pager approved. Pillars named. Genre convention identified. Streamability argument made | No core loop expressible in 3 steps. Pure clone |
| **Prototype** (days; paper or greybox) | Team and friend playtests: the core action is fun with placeholder art | Fun only on paper. Nobody repeats the loop unprompted |
| **Vertical slice** | One full loop (action → reward → upgrade → social touchpoint) on mobile, at target quality. FTUE ≤ 5 min | Testers can't say *what to do and why* after 5 min. Fails on a low-end phone |
| **Soft launch** (small ads buy / limited audience) | Funnels instrumented. D1, first-play bounce and playtime/user compared against the Creator Analytics benchmark band | Bounce stays high after 2–3 FTUE iterations. D1 well under the band |
| **Launch** | 2–4 weeks of cadence content already built. Economy has sinks. Events calendar ready | — |
| **Live** | Cadence holds. Each update measured week-before vs week-after | D2–7 / D8–28 play days collapse (progression or endgame missing) |

- **Vertical slice:** proves *every layer* (code, art, UI, audio, data, analytics) on one feature, not one layer across many features.
- **Prototype rules:**
  - Paper prototypes give **false positives**. Confirm on a phone.
  - Prototype scope ≠ feature scope: throw prototype code away.

## 4. Prioritisation
- **MoSCoW** for a timebox:
  - **Must:** missing any of these means failure. This is the Minimum Usable SubseT.
  - **Should**, **Could**, **Won't this time**.
  - Cut Could, then Should, when the date slips.
- **RICE score** = (Reach × Impact × Confidence) ÷ Effort.
  - **Impact:** 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal.
  - **Confidence:** 100%, 80% or 50%.
  - **Effort:** in person-months, minimum 0.5.
  - The score is a conversation starter, not a verdict. Dependencies and table stakes can override it.
- **Cadence content** must cost **under about 3 weeks of effort** and reuse existing systems. If it needs a new system, it's an expansion: schedule it as one.
- **Bug triage:** severity × players affected, weighed against effort.

## 5. Reading the platform (discovery)
- **Ranking signals:** RFY ranking uses only organic RFY users. The most important signals are:
  - **qPTR**
  - **first-play bounce** (<60 s and 61–180 s)
  - **play days per user** (D1, D2–7, D8–28)
  - **playtime per user** (capped at 60 min per day)
  - Next in importance: co-play days, qualified sessions, spend days and Robux per user.
- **How a game typically grows:** build → pass moderation → grow an initial audience (a small ads buy is fine) → get assessed → **iterate** → get rewarded.
  - LifeTogether took off after its 11th update.
- **Update spikes:** updates trigger explore spikes, so **ship on a fixed weekday**. Traffic peaks on Saturday, so most games ship Friday or Saturday.
- **Exposure killers:** giveaway-led metadata, metadata that doesn't match the game, clones, no custom thumbnail.
- Full numbers are in the `growth-analyst` skill.

## 6. Live ops cadence
- **Small updates** to existing mechanics every 2–4 weeks. **Big updates** with new features every 2–3 months.
- **Event loop:**
  1. Plan.
  2. Communicate (thumbnail, notification, in-game banner).
  3. Monitor hourly on the day (catch over-granting).
  4. Compare the week before vs the week after.
- **Content types:**
  - Limited-time events, seasonal content, collections, UGC.
  - Competitive modes and live events (admin-abuse style moments, concerts, collabs).
  - Quality-of-life fixes and bug fixes.

## 7. Case studies (Wikipedia, 2026 revisions)
- **Grow a Garden** (Mar 2025):
  - The first version was reportedly built in about 3 days.
  - Seeds rotate in stock. Crops grow offline. **Weekly limited items require being online.**
  - Each named update set a new concurrent-user record: 5M → 11.7M → 16M → 21.3M.
  - Two dedicated event teams were created after players complained events felt rushed.
  - A cross-game "admin war" with Steal a Brainrot reached 22.3M.
  - **Peaks fade fast** (7.6M within an hour). The baseline is what matters.
- **Steal a Brainrot** (May 2025):
  - Loop: buy passive-income units → defend your base (timed shield) → raid others → rebirth.
  - Admin-abuse events with exclusive characters. 25.4M concurrent peak. A concert drew 12.8M.
  - Criticised for pay-to-win and exploits.
  - Won Best Creative Direction at the 2025 Roblox Innovation Awards.
- **Adopt Me!** (2017):
  - The 2019 pivot to pets made it huge. Neon and Mega-Neon merges plus trading.
  - Player counts roughly triple on major updates.
  - Trade licences (2020) were anti-scam design.
  - Brand collaborations.
- **Dress to Impress** (2023):
  - Round-based UGC voting.
  - Seasonal story quests and celebrity collaborations.
  - Advent calendar for daily play.
  - A 3-hour code crashed the game: **load-test your hype moments.**
- **Director takeaways:**
  - Ship a minimal core loop fast, then iterate in public on a fixed rhythm.
  - Make limited items "be online to get".
  - Staff events properly.
  - Budget for anti-cheat and anti-scam.
  - Plan for spikes (server load, codes).

## 8. Cross-discipline review (run for every feature before build)
Each role signs off, or names a blocker:
- **Design:** loop fit, pillar fit.
- **Engineering (luau-engineer):** architecture, server authority.
- **Security-QA:** abuse cases, test plan.
- **Performance-engineer:** budget.
- **Economy-monetization:** sources and sinks, policy.
- **UI-UX:** flow, tap count, mobile.
- **World-builder:** where it lives in the world.
- **VFX-audio:** feedback.
- **Animator:** moves and timing.
- **Growth-analyst:** telemetry, experiment, success metric.

## 9. Sources
- create.roblox.com/docs/production/game-design (hub, B), /design-for-roblox (B), /core-loops (B), /prototyping (B), /liveops-essentials (I), /liveops-planning (I), /content-updates (I), …/production/roblox-user-base (B), …/discovery (A)
- devforum.roblox.com/t/discovery-on-roblox-past-present-and-future-vision/2859111 (A)
- Intercom, RICE: intercom.com/blog/rice-simple-prioritization-for-product-managers/ (B)
- Wikipedia: MoSCoW method, Vertical slice, Video game development, Grow a Garden, Steal a Brainrot, Adopt Me!, Dress to Impress (B/I)
- GDC: "Effective LiveOps Strategies" gdcvault.com/play/1021947 (I)
- RDC23 "Grow Q&A" youtube.com/watch?v=yUDvI8mGnn8 (I)
- Not fetched (search for them): Stone Librande "One-Page Designs" (GDC 2010), Jesse Schell *The Art of Game Design: A Book of Lenses*, RDC sessions by Uplift Games, BIG Games and Gamefam
