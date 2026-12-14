---
tags: [business, builtbybit, market-study, asset-store, reference]
updated: 2026-11-07
sources:
  - builtbybit.com, every paid Roblox resource with 100+ purchases, scraped 2026-11-07 (scripts/bbb_scrape.py)
  - every cover looked at by eye (assets/covers_01-15.jpg); gallery and description images looked at for #1, 2, 4, 7, 8, 11, 14, 15, 19, 20
---
# BuiltByBit Roblox Best Sellers - 100+ Sales Study (2026-11-07)

**What this is:** every paid Roblox item on BuiltByBit with 100 or more purchases on 2026-11-07. That is **177 items** (173 strictly over 100; 4 sit at exactly 100). For each one I read the title, tagline, description, price, tags, stats and update history, and looked at the cover. For the top 20 I also looked at the gallery.
- Every item in one table: [[BuiltByBit Best Sellers - Per-Item Table (2026-11-07)]]
- How to re-run this: [[BuiltByBit Market Study - Automation How-To]]
- Raw data: `data/items.json` (everything, including full descriptions), `data/items.csv`, `data/visual_notes.tsv` (my cover notes), `data/stats.txt` (every number below)
- Cover contact sheets: `assets/covers_01.jpg` to `covers_15.jpg`, 12 covers each in rank order. These are other sellers' art, kept only for study; never reuse them.

## The 10 numbers that matter
| Fact | Value |
|---|---|
| Items with 100+ sales | 177 |
| Their total sales | 36,589 |
| Estimated gross (price x sales) | about $405,500 (ignores discounts, bundles and fees) |
| Median price | $7.99 |
| Median sales | 156 |
| Median time on sale | 18.9 months |
| Median sales per month | 11 |
| Median view-to-sale rate | 2.3% (range 0.61% to 6.66%) |
| Items with a video | 85 of 177 (13 of the top 20) |
| Median description length | 99 words |

## What sells (by category)
| Category | Items | Median sales | Median price | Median sales/month | Est. gross |
|---|---|---|---|---|---|
| Scripts | 49 | 148 | $5.00 | 6.2 | $75,921 |
| Maps | 32 | 150 | $7.00 | 6.1 | $50,543 |
| Animations & VFX | 30 | **215** | $9.90 | **30.9** | **$104,269** |
| Game setups | 29 | 151 | **$20.00** | 10.7 | $91,377 |
| Models | 18 | 135.5 | $9.50 | 15.6 | $32,808 |
| Graphics & UI | 12 | 150 | $2.00 | 11.9 | $25,192 |
| Weapons | 7 | 115 | $15.00 | 8.8 | $25,403 |

- **Animations & VFX is the strongest lane:** the most sales per item, the fastest sales per month and the most money. The #1 item (SoulShroud VFX, 1,272 sales) is in it.
- **Scripts are the most crowded and the cheapest.** They sell in volume at $4 to $5.
- **Game setups earn by price, not volume.** They cost about $20 to $40 and convert worst (see "view-to-sale" below).
- **Graphics & UI has only 12 items, but its stud UI packs are the fastest sellers on the whole site right now** (see "Fastest sellers").

## Price
| Price band | Items | Median sales | Total sales | Est. gross |
|---|---|---|---|---|
| under $2 | 12 | 150 | 2,211 | $4,401 |
| $2 to $5 | 38 | 149 | 7,088 | $31,778 |
| $5 to $10 | 64 | 152 | 13,333 | $103,700 |
| $10 to $15 | 18 | 149 | 3,768 | $52,200 |
| **$15 to $20** | 24 | **187.5** | 6,509 | **$113,623** |
| $20 to $30 | 16 | 180.5 | 2,986 | $71,851 |
| $30 and up | 5 | 149 | 694 | $27,960 |

- **Cheap does not sell more.** Items under $5 have the same median sales (about 150) as items at $10 to $15.
- **$15 to $20 is the sweet spot.** It has the highest median sales and the most total money. The $14.99 / $15.00 / $19.99 price points show up again and again.
- Almost nobody discounts: only 2 of 177 had a crossed-out price on the day. Sellers use bundles instead (81 of 177 offer one).

## Fastest sellers (sales per month since publish)
| # | Item | Sales/month | Sales | Published | Price |
|---|---|---|---|---|---|
| 2 | Studs UI Pack 2 (CloudMesh) | 248.1 | 781 | Aug 4, 2026 | $14.99 |
| 3 | 100+ Combat VFX Asset Pack (skaterstudios) | 184.6 | 751 | Jul 7, 2026 | $5.99 |
| 141 | Studs UI Pack 3 (CloudMesh) | 178.2 | 116 | Oct 19, 2026 | $14.99 |
| 38 | Steal An Egg (RCF Studio) | 122.6 | 245 | Sep 8, 2026 | $24.99 |
| 174 | RPG Combat Animation Pack | 117.9 | 100 | Oct 13, 2026 | $19.95 |
| 50 | Massive R15 RPG Animation Pack | 110.4 | 206 | Sep 12, 2026 | $23.99 |
| 157 | Stud Nature Pack, 100+ Assets | 94.4 | 108 | Oct 4, 2026 | $9.99 |
| 72 | Steal An Egg (nusse) | 94.3 | 176 | Sep 12, 2026 | $19.99 |

**The hot lane right now (Aug to Nov 2026) is stud-style simulator assets:** stud UI packs, stud nature and egg packs, and full copies of trending games (Steal an Egg, Escape Tsunami for Brainrots, Fish Deep). A seller copies a Roblox game that is trending, sells the template within weeks, and charges $20 to $40.

## View-to-sale rate (how many viewers buy)
- **Median 2.3%.** Best: 100+ Combat VFX Asset Pack at 6.66% ($5.99, 11,271 views). Worst: Escape The Tsunami For Brainrots - Ready at 0.61% ($39.99, 29,760 views).
- **Cheap, clearly counted packs convert best:** 9 of the 10 best converters cost $3.99 to $5.99, and the titles say exactly what you get ("Paycheck System v3", "30+ Fire VFX Asset Pack").
- **Full games and gun systems convert worst.** The bottom 10 are all under 1%: 4 gun systems, 5 full games and 1 realistic map. The full games still earn well because each sale is $10 to $60.

## Who wins: the top creators
| Creator | Items | Sales | Est. gross | Lane | Bundles |
|---|---|---|---|---|---|
| Bz1 Studios | 14 | 5,843 | $77,943 | VFX, animation, models | 11 of 14 |
| UXPLIMA | 13 | 3,490 | $23,283 | scripts | 7 of 13 |
| skaterstudios | 12 | 3,450 | $25,810 | animations & VFX | 0 |
| Destiny Tech | 16 | 2,786 | $21,182 | maps, scripts | 0 |
| Grab And Go | 13 | 2,393 | $13,787 | UI, game setups | 10 of 13 |
| Galactic Store | 7 | 1,693 | $11,743 | maps | 7 of 7 |
| RCF Studio | 9 | 1,662 | $39,580 | game setups | 9 of 9 |
| Asahi Tech | 8 | 1,474 | $12,298 | maps, scripts | 2 of 8 |
| CloudMesh | 3 | 1,132 | $15,559 | stud UI | 3 of 3 |

**The biggest lesson: every top creator uses ONE cover template on every product.** A buyer can spot their items in the list without reading the name. A catalogue of 8 to 16 items in one look, with bundles linking them, is what makes a store.

### The templates, creator by creator
- **Bz1 Studios (VFX, animation, models):** a huge yellow chunky cartoon font with a dark outline, top-left. Behind it, *everything in the pack laid out in rows on a dark-blue grid stage*. The description starts "4K Quality Available / Please adjust video accordingly" (12 of 14 items) and has a YouTube video (13 of 14). Then "Description:" and "Key Features:" lists, 49 to 621 words. It ends with an "EXPLORE THE FULL COLLECTION" banner linking the store, and a bundle offer ("VFX Mastery Bundle 35% off").
- **UXPLIMA (scripts):** the title "UXR <NAME> SYSTEM" in plain white sans, top-left. Under it, the system working on a grey baseplate with simple avatars, and the UXPLIMA logo bottom-right. **All 13 descriptions are images only, laid out like an Apple product page:** a hero headline ("Name tags with ranks, icons and health, above every head."), a row of stats (24 features / 20 ...), a feature grid with icons, then a gallery. Every item costs $3.99, $4.99 or $9.99.
- **skaterstudios (animations, VFX):** a "SKATERSTUDIOS.COM" badge top-left and the Roblox logo bottom-left. A split image with a diagonal white bar, blue dummies mid-move, and a white/blue 3D title. The tagline over the title always reads **"N+ ANIMATIONS | CHEAP | HIGH-QUALITY"**. Short descriptions are mostly a "Features" list. No bundles. Cheap: $1.99 to $7.99 for most items.
- **Game-setup card (RCF Studio, nusse, Alien Store):** a dark card with a neon green (or pink/purple) border. A big glossy 3D gradient logo of the game name in the middle, a red "NEW!" or "v2.0 UPDATE!" tag top-right, and **3 feature pills along the bottom** ("Easy Setup / Includes tutorials / High monetization", "150+ Pets / Unique Setup / 25 Areas"). Priced $9.99 to $39.99.
- **Uqel (models):** "<THING> PACK" in white across the top, every model on a round podium under a rainbow sky, and **a huge cyan "N+ MODELS"** along the bottom (50+, 70+, 110+, 200+, 250+, 400+).
- **Asahi Tech (realistic maps):** a dark caption strip "ASAHI | MAP NAME" in condensed caps over a realistic screenshot, logo bottom-right. Every gallery shot uses the same strip (11 of 11 for #19).
- **Destiny Tech (maps):** a realistic screenshot with only a "D" or "Destiny tech" logo in the corner.
- **Urban Studios (scripts):** a white frame, a thin condensed title plus "v3", and the subline "Notification system included".
- **HydrazDev (animations):** red dummies on a dark stage, a condensed red/white title, and a tagline line "CHEAP | 190 ANIMATIONS | HIGH QUALITY | SMOOTH".

## Covers (all 177 looked at)
| Cover type (my label) | Items | Median sales | Median view-to-sale |
|---|---|---|---|
| Screenshot only, no text | 29 | 140 | 2.1% |
| The product shown in use (UI open, system working) | 28 | 172 | 2.3% |
| Scene + big title | 21 | 181 | 2.8% |
| Everything in the pack laid out in a grid + title | 15 | 196 | 2.6% |
| Game-logo card with feature pills | 15 | 156 | 1.5% |
| Split image + title | 13 | 196 | 2.9% |
| Looks like a Roblox game thumbnail | 13 | 130 | 1.8% |
| Product in use + title | 13 | 115 | 2.2% |

- **Show the whole pack, then name it big.** "Grid + title" and "split + title" covers have the best median sales (196). A screenshot with no text has the worst (140).
- **Put the count on the cover.** 26 covers show a number like "100+", "110+ MODELS" or "500+ ABILITY & 1300+ VFX", often as big as the title.
- **42 of 177 covers have no title text at all:** 19 maps (the screenshot is the selling point), 13 scripts (the UI on screen is the text), and 10 others.
- **Covers are 16:9 and bright, and almost never empty.** Dark covers with one small object (#53 Weapon Animation Pack, #120 SCP Facility) still sold, but they sit near the bottom.
- **Prices sometimes appear on the cover** ("4,99$", "$2.96", "USD 2.99 / R$ 399", "999 R$"). That's mostly cheap items and map sellers who also sell in Robux.
- **Brands on covers:** every creator with a template stamps a small logo or site name in the same corner every time (UXPLIMA bottom-right, skaterstudios top-left, Asahi and Destiny Tech bottom-right). I didn't count logos one by one.
- **Messy still sells:** #86 XControl Admin Panel shows "processed with the free version of Watermarkly" on its cover and still has 157 sales. Content and price can beat polish in scripts.

## Titles
- **Median 23 characters, 4 words.** Short and literal.
- **The two words are "System" (42 titles) and "Pack" (41).** Then "Map" 16, "Advanced" 15, "VFX" 13, "Animations" 12, "UI" 10, "Combat" 10, "Ultimate" 6.
- **50 of 177 titles contain a number, and 14 use "N+"** ("100+ Combat VFX Asset Pack", "R6 30+ Weapon Models & Animations").
- **19 have a version (V2, V3).** Sellers re-launch an improved version as a NEW item instead of only updating the old one, so each version ranks again ("Studs UI Pack 2" then "Pack 3"; "Overhead UI V2" then "V3"; "Leaderboard UI V2").
- **Formula:** `[Advanced/Ultimate] + <exact thing> + <System/Pack> + [N+ count] + [V2]`. A game-setup title is just the trending game's name ("Steal An Egg", "Fish Deep").

## Taglines (the line under the title in the list)
- **Median 65 characters.** The best ones give a count and the contents:
  - "A full admin panel: 341 commands, ranks, bans, votes, staff chat, live stats and a command bar." (#4, 683 sales)
  - "VFX pack with 100+ effects for hits, parries, blocks, dashes, skills, movement, and more." (#3)
  - "Include 8+ editable frames and animated effects" (#2)
- Weak, vague ones also sell ("Dynamic Visuals, High Quality Assets, Versatile Usage", #1), so the cover and video are doing more of the work.

## Descriptions
- **Short:** median 99 words. Buyers look, they don't read.
- **Structure used again and again:** one sentence of what it is, a "Features" / "Key Features" / "This pack includes:" list, a line about setup ("everything can be easily edited in studio"), a support Discord link, then "Explore more" or a bundle.
- **Words they lean on:** "features" (86 of 177), "customiz-" (63), "easy" (46), "includes" (45), "support" (33), "optimi-" (33), "setup" (31), "showcase" (20). Only 11 mention mobile and 10 tutorials.
- **19 descriptions are images only.** All 13 UXPLIMA items, built like a landing page.
- **Video:** 85 of 177 embed a video (13 of the top 20). Bz1 opens with "4K Quality Available". 20 items have no gallery at all, just the video.
- **Gallery:** median 4 images. The best galleries show *one feature per shot, on the same background*. Studs UI Pack 2 shows 6 shots, each with one frame open over the same HUD. Lighting Presets shows 15 shots, each labelled in the cover font. Asahi shows 11 shots, each with the same caption strip.
- **Discord:** 55 link a Discord for support. **Cross-selling:** 51 link their other products and 81 offer a bundle.
- Almost no emoji (2 items). Tone is plain and confident.
- Game setups add a "TEST HERE" link to a live Roblox place (#104 Fish Deep) and a "how to play" list.

## Store page facts
- **Reviews are rare:** median rating 5.0, but the median item has only 3 ratings. About 1.8 reviews per 100 buyers. A 5-star page with 3 reviews is normal, not weak.
- **Updates are optional:** median 1 update, and 68 of 177 have never been updated. Selling does not need constant updates. The V2/V3 re-launch does that job.
- **Every item uses the Standard EULA** (one exception).
- **Age:** published 2023: 16, 2024: 46, 2025: 50, 2026: 50 (15 show no date). Old items keep selling.
- **AI disclosure field:** of the items that fill it in, none say they used AI in marketing or in the product. Most older items don't have the field.

## What to copy for Vanta's first product (stud-style UI pack, Christmas theme)
The closest comparables, all stud UI:
| # | Item | Creator | Price | Sales | Sales/month | Video | Gallery |
|---|---|---|---|---|---|---|---|
| 2 | Studs UI Pack 2 | CloudMesh | $14.99 | 781 | 248.1 | 2 | 6 |
| 34 | Essential STUD UI Pack | Itz_FloppyFish | $19.99 | 267 | 59.4 | 1 | 0 |
| 141 | Studs UI Pack 3 | CloudMesh | $14.99 | 116 | 178.2 | 2 | 6 |
| 159 | Huge Clean Stud GUI Pack, 20+ Frames | Artinex2 | $19.99 | 107 | 20.8 | 0 | 16 |
| 175 | Steal an Egg UI Template | H hhyofaw | $14.99 | 100 | 57.6 | 1 | 8 |

1. **Price $14.99.** It's the price of the two fastest stud UI packs, inside the $15 to $20 sweet spot.
2. **Title:** "<Theme> Stud UI Pack | 20+ Frames". Put the count in the title. Plan a "Pack 2" re-launch, the way CloudMesh did.
3. **Tagline:** count + contents, e.g. "20+ editable Christmas stud frames, HUD and animated open/close effects".
4. **Cover:** the product in use, CloudMesh-style. The full HUD on all four sides plus one big frame open in the middle, over a bright studded world, plus a 3-pill row ("20+ Frames / Full HUD / Scripted"). No empty space.
5. **Gallery:** 6 to 8 shots on the SAME scene, each with one frame open (shop, daily rewards, index, rebirth, pass, settings...).
6. **Video:** 2 videos, one showing open/close with sound. 13 of the top 20 have video.
7. **Description, about 70 to 150 words:** "This pack includes:" list (HUD sides, every frame by name, scripts), "Open and close scripted with sound and effects", "Scaled for every device", a Discord support link.
8. **Build a store, not one item:** one cover template for every future product, then a bundle once there are 3 items.

## Caveats
- Purchases, views and dates are the site's own numbers on 2026-11-07. Estimated gross ignores bundle discounts, sales and fees, so it is an upper bound.
- "Sales per month" assumes sales were spread evenly since publish. It can't see sales that came in bursts.
- Cover types are my own labels from looking at each cover. Two people could label a few differently.
- I looked at galleries for 10 of the top 20 (#1, 2, 4, 7, 8, 11, 14, 15, 19, 20). Item #3 has no gallery, only a video. **I did not watch any videos.** The video counts are embeds found in the page.
- Reviews' text was not read; only counts and ratings.
- Text-bullet counts miss HTML lists, so "bullets" isn't used as a finding.
