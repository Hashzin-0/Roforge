---
tags: [business, trends, scan, rotrends]
id: TRENDS-SCAN-20261102
updated: 2026-11-02
sources: [https://www.rotrends.com/games, https://www.rotrends.com/trending-roblox-games]
---
# RoTrends Trend Scan 2026-11-02 - Analysis

**ID:** TRENDS-SCAN-20261102 (folder name is the source of truth). **Scan time:** 2026-11-02, one session, logged-out, built-in browser. See [[Method]]. Data: `rows.csv`, `screened.csv`.

**Question:** Among Roblox games under about 90 days old with 500+ players, which fantasies and loops reached those players, and which are still holding them?

## Short answer
Partial. Only the top 50 by players-now was readable logged-out, so this is **13 new-ish games out of the top 50**, not a full scan. The newest big movers are egg/animal tycoons, "+1 / Evolution" incremental games, short-session runners and vehicle sims. Most show a large drop from their own peak. A rise is not a hold.

## Facts (opened, 2026-11-02)
| Game | Created | Players now | Peak CCU | Now vs peak | Visits | Avg session (min) | Rating | 7d avg CCU change | Subgenre |
|---|---|---|---|---|---|---|---|---|---|
| Steal An Egg | 07-25 | 968,873 | 14.3M | 7% | 10.25B | 14.2 | 91.5% | -12.2% | Tycoon |
| Break and Steal an Egg | 09-05 | 111,470 | 1.3M | 9% | 323M | 18.0 | 97.2% | -11.9% | Tycoon |
| DONT SPLASH | 10-17 | 105,532 | 167K | 63% | 157M | 8.1 | 87.2% | +1182.6% | Runner |
| Throw Food For Animals | 09-18 | 89,335 | 352.6K | 25% | 39.8M | 19.5 | 94.1% | +1287.5% | Tycoon |
| Anime Dice | 08-15 | 52,685 | 102.6K | 51% | 158M | 27.2 | 99.0% | -9.2% | Incremental |
| The Hollow (Roblox Presents) | 10-13 | 51,419 | 481.1K | 11% | 186M | 7.2 | 85.1% | +1.2% | Showcase |
| Kukirin Life | 09-19 | 41,190 | 161.8K | 25% | 73.8M | 12.9 | 86.2% | -1.4% | Vehicle sim |
| Tap Simulator REBORN | 08-04 | 40,957 | 73.8K | 55% | 35.9M | 29.5 | 94.2% | +3.0% | Incremental |
| Sell Fries! [Anomaly] | 09-21 | 39,385 | 112K | 35% | 94.8M | 15.5 | 84.6% | -28.6% | Survival |
| Bike Universe | 09-27 | 36,947 | 110.8K | 33% | 60.4M | 11.7 | 88.3% | +15.1% | Vehicle sim |
| +1 Venom Evolution | 10-05 | 34,423 | 81.2K | 42% | 33.7M | 14.6 | 96.9% | +158.3% | Incremental |
| +1 Spider Arm | 10-19 | 33,945 | 76.4K | 44% | 19.0M | 9.3 | 97.2% | +87,837% | Incremental |
| Bug Evolution | 10-09 | 32,264 | 45.9K | 70% | 12.4M | 13.9 | 77.8% | +72,680% | Survival |

Labels (working labels from `trend_calc.py --label`, **our choice, not official**: holding >=50%, fading 20-49%, collapsed <20% of peak): collapsed = Steal An Egg, Break and Steal an Egg, The Hollow; fading = Throw Food, Kukirin, Sell Fries, Bike Universe, +1 Venom, +1 Spider Arm; holding = DONT SPLASH, Anime Dice, Tap Simulator, Bug Evolution.

Crowding (RoTrends title substring search, 2026-11-02; rows = games with that word in the title, total = their combined players now): egg 2,561 / 1.32M; pet 2,346 / 1.13M; steal 6,415 / 1.4M; +1 5,358 / 487.55K; evolution 753 / 193.77K; ragdoll 338 / 143.63K; throw 277 / 95.11K; bike 248 / 90.23K; tap 605 / 75.27K; dice 129 / 55.77K. Substring matches also catch unrelated titles.

## Reading (labelled guesses)
- Guess: "+1 / Evolution" incremental games are the cheap, fast-copied wave. Four of 13 are +1/Evolution or Incremental; the theme has 753 titles carrying 194K players.
- Guess: long average session (Anime Dice 27.2, Tap Simulator 29.5, Throw Food 19.5, Break and Steal 18.0) goes with higher retention hopes; **the data here does not show retention**.
- Guess: Steal An Egg and Break and Steal an Egg being "collapsed" vs peak is probably a launch spike, since Steal An Egg still leads the site at 969K. The peak-based label misleads for them.
- Evidence: the "Throw Food" and "DONT SPLASH" 7-day average is up over 1,000%, so they are still ramping or re-rising; labels from peak and from 7-day change disagree.
- Evidence: game-page breakdown shows ranked placements (Break and Steal an Egg: Top Trending #31, Up-and-Coming #15, listed Sep 30 - Oct 22), which is listed placement, not where players came from.

## Meaning for design (guesses)
- Short sessions (DONT SPLASH 8.1, The Hollow 7.2) can still pull players, but Hollow is a Roblox-run showcase, so it is not a repeatable model.
- A game with an obvious one-sentence fantasy and a number that goes up fast (+1, egg, animals) is what new risers share.
- Collecting and stealing themes are very crowded (egg 2,561; steal 6,415 titles).

## Limits
- Top-50-by-players only; page 2+ and the Visits sort did not load logged-out. Low-visit sort from the skill was not possible. This list therefore under-counts early risers below ~32K players and counts survivors only.
- Player charts are images: I read only the numbers on the page (peak, 7d change, placements), not the chart shapes. Staying power labels are rough.
- One moment in time (Monday-ish, Halloween week, school-break effects unknown); the site's numbers are estimates and other trackers differ.
- No game was played or recorded. Gameplay is **unchecked** for all 13.
- Nothing here measures retention, revenue or why a game rose.
