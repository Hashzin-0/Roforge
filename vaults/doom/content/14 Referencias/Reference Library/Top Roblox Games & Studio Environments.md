---
tags: [research, roblox, market, environments, world-building]
updated: 2026-10-25
---
# Top Roblox games & studio environments

Back to [[Reference Library]] · [[game-director]] · [[growth-analyst]] · [[world-builder]]

## Top games by live players
Data from RoWatcher. The snapshot is about 136 days old, except where marked Oct 2026.

| # | Game | Players | Genre and why it matters to Vanta |
|---|---|---|---|
| — | **Steal An Egg** (Oct 14 2026) | ~926k–986k now; **14.2M peak** (Sep 19, after a crossover with Steal a Brainrot's creator) | **Same fantasy as Pogo to Eggs.** Loop: steal eggs, hatch pets, earn, train speed on a treadmill, steal from other players. Rare eggs spawn every 5 min, so the server races for them. Admin Abuse every Saturday plus a content drop. Robux buys speed. It was briefly pulled over a video-feed feature, so stay policy-safe |
| 1 | Brookhaven RP | ~497k (83.4B visits) | Roleplay, the platform's anchor |
| 2 | Adopt Me! | ~324k | Pet trading |
| 3 | +1 Speed Keyboard Escape | ~307k | Fast-cycle obby ("keyboard speed" format) |
| 4 | 99 Nights in the Forest | ~285k | 2026 survival breakout |
| 5 | RIVALS | ~222k | Competitive shooter, a top earner |
| 6 | Blox Fruits | ~218k (62B) | Anime grind RPG, the TIDEBREAK reference genre |
| 7 | Murder Mystery 2 | ~199k | Social deduction |
| 8 | **Jujutsu Shenanigans** | ~178k (121k on Oct 14; 338k peak after the Disaster Plants update) | **Anime battlegrounds, the Starshard Battlegrounds genre leader** |
| 9 | Steal a Brainrot | ~151k (69.8B, #2 all time) | Steal genre phenomenon |
| 10 | Fish It! | ~143k | Fishing sim |
| 11 | Sell Lemons | ~135k | Idle/tycoon (IdleOff genre) |
| 12 | Kick a Lucky Block | ~107k | RNG clicker |
| 13 | Dress To Impress | ~79k | Fashion competition ([[Hair Pack]] barber UI is a cousin) |
| 14 | Pet Simulator 99 | ~78k | Simulator |
| — | **The Strongest Battlegrounds** | 18B lifetime visits | The original battlegrounds template |

**What the chart says:** two waves. The classics (Brookhaven, Adopt Me, Blox Fruits, MM2) took a decade. The 2026 viral wave (Steal a Brainrot, Steal An Egg, 99 Nights, Fish It, Sell Lemons) took months, with **fast loops, instant feedback and friend co-play**. Steal and idle/RNG formats lead discovery right now.

### 99 Nights in the Forest (2026 breakout)
- **14.2M peak** concurrent players (⚠️ the same figure is reported for Steal An Egg, so one of the two sources may be wrong; check RoWatcher), about 26B visits, and 2025 Roblox Innovation Awards for Best Adventure and Best Horror. A film deal and a Fortnite crossover followed.
- **Loop:** rescue 4 trapped kids before night 99. Wolves and bears guard them, and **unkillable monsters hunt anyone who leaves the campfire's light at night** (a safe-zone tension engine). Cultist raids test the base. Late goals: tame a mammoth, rare fishing.
- **Social:** camps built with friends, and players invite friends to beat their records. Seasonal events (Easter classes, limited cosmetics).
- **Lesson:** a light/dark safe-zone rule creates fear without combat skill. Usable in Nullwave nights or a Vain night-raid mode.

### Steal a Brainrot
69.8B visits (#2 of all time). Good design analysis of it is scarce: every search result was templated SEO copy, so study the game directly (play it, watch update videos). The steal genre it started is what Steal An Egg and Pogo to Eggs build on.

### The battlegrounds field (competitors to study)
| Game | Note |
|---|---|
| **Jujutsu Shenanigans** | The genre leader. 338k peak two days after the March 2026 update, then settled around 145k–186k at peak hours |
| **The Strongest Battlegrounds** | Praised for "real PvP" over button-spam. 18B visits |
| **Fruit Battlegrounds** | Anime power fantasy, chaotic PvP with big skills |
| **Untitled Boxing Game** | Grounded boxing fighter (Rubblefist and Grizzlehold reference) |
| Heroes Battlegrounds · Superhero Universe Battlegrounds | Hero-themed rivals to Starshard. Little written coverage, so play them |
| Saitama Battlegrounds / Animator Battlegrounds | TikTok moveset showcases exist (see [[Showcase Library]]) |

### Battlegrounds lessons (for Starshard and Samurai Game)
- **TSB moveset shape:** **8 moves per character**: 4 base moves from the start, plus 4 **awakening** moves that unlock when an awakening gauge fills in combat. Awakening transforms the character (new VFX, a power spike that can swing the fight). Loop: fight → awaken → master characters. Starshard's Surge fills the same slot. Consider a full awakening kit swap for top heroes. (Source: an unverified guide, so check in game.)
- **TSB:** 4-hit M1 where hit 4 launches. Ragdoll cancel once every 30 s, which makes ragdoll a tense exchange rather than a lock. Knockback direction set per move. A **wall combo triggers a character-specific cinematic**. It's purely skill-based, with no stats.
- **JJS:** 21 characters. Every ability is one of 5 types (melee, bullet, explosion, swarm, domain), and counters beat specific types. Big updates (Disaster Plants: +2 characters) push it from about 120k to 338k players. **Character drops are the live-ops engine.**
- **JJS domain clash** (Apr 2026 update): when two players cast domains at once, the domains **merge into one arena**. Only basic attacks work, dashes are limited, and there's no ragdoll. A progress bar fills per landed hit, and when the timer ends the winner's domain fires on everyone. Timing beats mashing. **For Starshard:** a "Surge clash" when two ultimates collide (Lensflare beam vs Stormanvil lightning), using the two-rig clash animation already proven in [[Clash Anim]]. JJS also has **beam clashes** (named in [this update showcase](https://www.youtube.com/watch?v=xnrcLtp6MBA)), but no written rules were found, so watch the video for how they play.
- **Destructible arenas:** TSB hits break the ground, which reads as anime. Fake it with VFX debris on a timer, not physics (the Marvel Rivals method).

## Professional studio environments (techniques)
From 80.lv breakdowns, Rookie Awards projects, Polycount and a 2026 university brief, plus Marvel Rivals:
- **One trim sheet for all the architecture** (and some props). It keeps style consistent and is fast. One project had to texture a whole building from a single 4K trim sheet. On Roblox, that's one SurfaceAppearance trim per kit.
- **Plan the texel density** before modelling (about 512 px per metre in one gothic gate scene). Plan how many textures share one map.
- **Tileables plus RGB masks** for variation without new textures.
- **Composition leads the player:** a focal "weenie" (the gate), with stairs pointing at it. Use hue, saturation and brightness of the lighting to mark areas of interest. This matches the [[world-builder]] wayfinding rules.
- **Study real light:** one artist watched dawn light outdoors to learn how nearby surfaces tint bounce light. In Roblox, fake bounce with low-brightness coloured PointLights ([[interior-design]] skill).
- **Marvel Rivals:** automated building-cutting tools, separate cross-sections per material (concrete vs wood), fragments sized for gameplay cover, and character light kept separate from scene light so heroes always read.

### Competitive arena art: Valorant (Riot dev post by Lydia Zanotti)
- **The greybox is law.** Artists model *over* the level designer's exported greybox so walls and edges line up exactly with what players fight over (Fracture was built with near-zero deviation from the blockout). Block out Starshard arenas first, then art-pass on top.
- **Never too dark:** interior colours are kept bright enough that **characters stay visible**. This matters even more on Roblox phones.
- **A "map clarity" pass:** keep material values similar, limit contrast in busy areas, and use light to brighten dark spots and **spotlight key areas** (plant sites → capture points, spawn ramps, wall-combo walls).
- **Iconic identity first:** concept art sets the map's look from the story, then the call-out details come.
- Clarity comes **second to gameplay**, but ahead of decoration.

### Stylised worlds: Fortnite (Epic, GDC 2018, Peter Ellis)
- The look moved from drab, monotone environments to **bright, characterful set pieces**, with bold contours, then dynamic shadows in later chapters.
- Palette and silhouettes are tuned so players can **spot threats and loot instantly** in a 100-player match.
- Epic's TMNT City starter (UEFN): reference board → layout, with **cel-shading, a rooftop-with-moon mood and fixed colour schemes**, and post-processing that switches cartoon and comic looks. Roblox's version is a LightingStyle plus ColorCorrection preset per arena.
- Craft note: study the style's **edge wear, grunge and shape use**, not just its colours.

Related vault work: [[Environment Test 2026-10-24]] · [[Sandy Dune City 2026-10-24]] · [[Frozen Ruins Build 2026-10-24]] · the environment video study in the world-builder skill.

## Sources
[RoWatcher live ranking](https://rowatcher.com/news/the-most-popular-roblox-games-right-now-ranked-by-live-players) · [RoWatcher: Steal An Egg](https://rowatcher.com/games/10563114921/steal-an-egg) · [Steal an Egg 14.2M peak](https://otakukart.com/robloxs-steal-an-egg-reaches-6-billion-visits-and-14-2-million-peak-concurrent-players/) · [Steal An Egg vs the biggest games](https://www.player.one/robloxs-steal-egg-beating-some-platforms-biggest-games-164086) · [Steal an Egg pulled](https://egamers.io/robloxs-no-1-game-steal-an-egg-was-pulled-hours-after-reaching-the-top/) · [TechSpot on Roblox crackdown](https://www.techspot.com/news/113630-roblox-cracking-down-games-reward-kids-doomscrolling.html) · [Best Roblox fighting games 2026 (iGeeks)](https://www.igeeksblog.com/best-roblox-fighting-games/) · [Best fighting games (TheSpike)](https://www.thespike.gg/roblox/best-roblox-games/best-fighting-games) · [10 best anime games 2026 (PlayNews)](https://www.playnews.gg/en/guides/roblox-the-10-best-anime-games-in-2026) · [Battlegrounds tier list (ItemLevel)](https://itemlevel.net/roblox-best-battlegrounds-games-tier-list-best-to-worst/) · [JJS domain clashing guide (roonby)](https://roonby.com/2026/04/02/domain-clashing-ryu-guide-everything-latest-jujutsu-shenanigans-update/) · [JJS moves wiki (bloxodes)](https://bloxodes.com/wiki/jujutsu-shenanigans/moves) · [99 Nights review (GosuGamers)](https://www.gosugamers.net/entertainment/news/77777-99-nights-in-the-forest-how-this-endless-roblox-game-had-me-addicted-in-2025) · [99 Nights (Wikipedia list)](https://en.wikipedia.org/wiki/List_of_Roblox_games) · [99 Nights film](https://www.darkhorizons.com/roblox-game-99-nights-becomes-a-film/) · [RoWatcher: 99 Nights](https://rowatcher.com/games/7326934954/99-nights-in-the-forest) · [JJS peak](https://rowatcher.com/news/jujutsu-shenanigans-surges-past-338k-peak-players-after-disaster-plants-update) · [Cubix top games (TSB visits)](https://www.cubix.co/blog/top-10-most-popular-roblox-games/) · [TSB movesets guide](https://www.narcosis-the-game.com/?p=9485) · [RIVALS vs TSB](https://earnaldo.com/blog/rivals-vs-the-strongest-battlegrounds) · [TSB guide (Sportskeeda)](https://sportskeeda.com/roblox-news/the-strongest-battlegrounds-a-beginner-s-guide) · [The Art of VALORANT Map Environments](https://playvalorant.com/en-us/news/dev/the-art-of-valorant-map-environments) · [Valorant Fracture environment art](https://perilinear.artstation.com/projects/XgJYEY) · [Design behind Ascent](https://thespike.gg/valorant/news/the-design-behind-ascent-explained/317) · [Fortnite stylized art (GDC 2018)](https://gamedeveloper.com/art/video-developing-the-stylized-art-of-i-fortnite-i-) · [UEFN TMNT City visual styles](https://dev.epicgames.com/documentation/fortnite/tmnt-city-starter-visual-styles-in-unreal-editor-for-fortnite) · [Fortnite's art style (PSU)](https://www.psu.com/news/the-secret-genius-of-fortnites-art-style/) · [80.lv Haussmann trim sheet](https://80.lv/articles/how-to-model-texture-a-moody-environment-featuring-architecture-of-haussmann-belle-epoque-styles/) · [80.lv stylized assets lighting](https://80.lv/articles/creating-stylized-assets-for-a-game) · [Rookie Awards gate](https://www.therookies.co/entries/48832) · [Flix brief (one 4K trim)](https://gradex.staffs.ac.uk/wp-content/uploads/2026/05/5792_Flix-Interactive-Stylised-Environment-Brief-Development-Log.pdf)
