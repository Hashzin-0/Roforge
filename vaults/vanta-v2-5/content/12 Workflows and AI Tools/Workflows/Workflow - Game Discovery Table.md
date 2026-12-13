---
tags: [workflow, game-discovery, research, skill]
updated: 2026-11-03
sources:
  - a pro dev's file 01_game_discovery.md, paraphrased; the licensed original is not copied here
---
# Workflow - Game Discovery Table

Skill: `/game-discovery` (`~\.claude\skills\game-discovery\`). Saved from a pro dev's file 01, step one of going through his five files one at a time. **Changed 2026-11-03 (Vanta):** the source is RoTrends, not Roblox Discover, and Claude collects the games itself; Vanta does not paste pages. **Not run yet** as a full scan.

**Goal:** see which Roblox games are working now, so he builds a type of game people already want. A game that is new but already has many players is the signal.

## Input (Claude collects it)
20 to 30 games from RoTrends, read logged out in the built-in browser (no account, no payment, no internal data API): the trending page (`rotrends.com/trending-roblox-games`) and the Analyze table (`rotrends.com/games`, sorted by players now), then each game's own page for created date, players now, total visits and genre. Logged out, only the top 50 by players now load (as of 2026-11-02), so small new games can be missed. Method and limits from the first scan: [[Method]] in `Business/Trend Scans/RoTrends Trend Scan 2026-11-02/`.

## Steps (each ends with a check)
1. Build a table under 30 rows: Game | Genre (one word) | Theme | Created | Players now | Total visits | Core loop (one line) | Why it might be growing. **Done when** every number is either from a RoTrends page (link cited) or `unknown`, and the date and time the pages were read is at the top. Never invent one.
2. Mark "young and live": created in the last ~6 months and in the top half by players now. **Done when** games with unknown players or date are listed as "can't tell".
3. Count how often each genre and theme repeats (the skill's `table_stats.py` computes this from a CSV of the table). **Done when** the counts come from the script output.
4. List the top 5 genre x theme combinations with evidence (which games, which numbers). **Done when** each combination names its games.
5. List what is unsure. **Done when** small sample, pages that didn't load, unknown numbers and that RoTrends is a third-party stats site are named.

## Rules
- Recommend a proven genre with a fresh theme, never a brand-new mechanic.
- R10 still applies: the concept must fit what is trending and not already exist on Roblox, with a unique hook. Report how crowded a combination looks; Vanta picks.
- 20 to 30 games is a small sample: say so.
- Save a dated scan (`Business/Trend Scans/`) only if he asks.
- End with: re-check these numbers on the day you start building.

## Tested
`table_stats.py` on a 5-row made-up test table (not saved): median players, the one young-and-live game, the "can't tell" game and the combination counts all came out as worked by hand. No full scan has been run. 2026-11-03: the RoTrends trending page loaded logged out and showed that day's top 10.

## Next
The 50-ideas step (a pro dev file 02) was removed 2026-11-03 on Vanta's order, in `_Wiped 2026-11-03/old-game-ideas`; a new skill replaces it. This note replaced the old `/new-game` trend-scan skill, which Vanta had moved to `_Wiped 2026-11-02/old-new-game` on 2026-11-02.

Related: Reference Breakdown - a pro dev Starter Files, [[Workflow Index]].

**Back:** [[Workflow Index]]
