---
tags: [business, creator-knowledge, tizzy, research, game-design]
updated: 2026-11-02
sources: [YouTube channel @TizzyRBLX12, auto-captions read 2026-11-02]
---
# Tizzy Video Notes 1 - Design Blocks, Onboarding, Live Ops, Hiring

Study notes written in my own words from the auto-captions of Tizzy RBLX videos (captions were garbled in places; game names may be misspelled). **Every number is Tizzy's own claim and unverified.** His results are self-reported. Index: [[Tizzy RBLX Index]].


## I Made 3 Viral Roblox Games in a Row (Here's What I Wish I Knew Sooner) (_JyiKfNNqls)

### (1) Summary
A post-mortem of his egg-raising sim "Raise an Anomaly" (a Steal-an-Egg-style game). He admits the game peaked and then died within about a month, and that the earlier "$44K/month" headline overshot actual earnings by roughly $10-12K. He walks through five lessons: onboarding details, progression balance, early monetization, player feedback plus pre-launch testing, and owning team/management outcomes. He also says he is leaving simulators because one-month lifespans cannot sustain a studio.

### (2) Method he teaches (numbered)
1. Instrument the onboarding funnel step by step (join, grab egg, reach safe zone, return to plot, equip, place, hatch) and find the biggest drop-off. His biggest drop was the "steal the egg" step because the title promise was misleading and the loop was a cop-out.
2. Remove friction in the first ~90 seconds: auto-equip the egg on delivery instead of making the player find it in the hotbar; pre-load starter food in the inventory so no shop trip is needed yet.
3. Teach with "contextual tutorials": explain a system (where food comes from) only at the moment the player needs it (when starter food runs out), not up front.
4. Make the first core-loop action a "wow" moment (first feed makes the creature far bigger than normal feeds), then release the player to play immediately.
5. Do not context-switch too fast: let the player repeat the core loop before introducing the next system; let them feel one upgrade before teaching another.
6. Fire later tutorials from backend triggers (e.g. cash threshold reached means teach trails; first time plot is full means teach plot upgrade).
7. Balance progression with three sources: (a) play the game yourself on a fresh alt account noting what minute each milestone lands; (b) track progression milestones as analytics funnels (first/second treadmill bought, plot upgrade, etc.); (c) pay 2-3 testers to grind for hours and log timings and stuck points in a document.
8. Feed those data points plus the reference game's progression to an AI to brainstorm rebalancing; fix early game first, then mid/late game, as a continuing process.
9. Launch monetization properly from day one, including scarce "whale" items; add cheap stacking entry tiers (loss-leader style) to cross the first-purchase threshold; use consumables.
10. Put a feedback mailbox in-game, use the creator dashboard AI feedback summary, keep a dedicated test group and a published test place (live Roblox, not just Studio) before launching.
11. Own all outcomes as producer: give a written art style guide with references at the start; hire fast, fire fast on missed deadlines.

Avoid: forcing hotbar actions; dumping every tutorial at once; testing only on a progressed account; launching limiteds weeks late; selling cash packs (he believes they broke his economy); giving contractors "full creative freedom" (got three art styles, wasted $800 on AI-made rigs and $300 on a scrapped map).

### (3) Frameworks, numbers, thresholds (claimed by Tizzy, unverified)
- Onboarding window: first 90 seconds should be frictionless.
- D1 retention at launch about 6-8% (claimed by Tizzy, unverified); after progression overhaul it rose and peaked around 16%.
- Progression funnel at launch: only ~60% bought first treadmill; only ~26% upgraded their plot (claimed by Tizzy, unverified).
- Progression wall around minute 5-10 of first session.
- First-feed growth: ~5x size for the wow moment.
- ARPDAU about 0.9-1.0 before whale sinks, about 2.0 after (and again after mobile shop UX fix) (claimed by Tizzy, unverified). He calls ~2.0 decent for a sim.
- Entry tier example: speed multiplier tier 1 sold ~61,000 times at 5 Robux, next tier 9 Robux, stacking to about tier 12.
- Limited item: ~1,000 Robux, 1,000 stock, became the second best-selling product.
- Tester pay: ~1,000-2,000 Robux each for ~3 hours of grinding plus notes.
- Audience note: ~50% female at peak; a female-targeted limited sold decently.
- Peak about 20K CCU (with admin abuse events), 235 CCU when dead.

### (4) Case studies
- Raise an Anomaly (his game): proves that a misleading title/loop causes funnel drop, and that weak early progression wrecks D1 even if the loop is fine.
- Steal an Egg (reference): source for auto-equip, progression benchmark, dev-product structure. Proves that a reference game's tuning can be studied and adapted.
- Hack a Business and Build a Base and Steal: mentioned as earlier releases, no detail here.

### (5) Finding/validating ideas
Little here. He says the loop fantasy (raising an anomaly/creature) had more potential than the egg-stealing loop he chose, i.e. the title promise must match what the player does in the first minute. Reference-game progression is used as a calibration source, and demographic data (50% female) guided a second limited item.

### (6) Design rules I can apply
- Treat the first 90 seconds as a funnel: log each step and delete any step that needs menu hunting.
- Deliver knowledge at the moment of need (contextual triggers), and give each new system a breathing period of core-loop play.
- Playtest progression on a brand-new account, record milestone times, and pair that with milestone funnels before launch.
- Price the first progression purchases low enough that nearly everyone makes them; check the funnel percentage per purchase.
- Plan monetization before launch: cheap stacking tiers, consumables, scarce limiteds, but avoid items that break the economy (cash packs).
- Write an art style guide with reference images before briefing any modeler.

---

## Roblox Game Design Explained Like You're 5 Yrs Old (CRCcsYEB_6A)

### (1) Summary
A teardown of why top sim/tycoon-style Roblox games are mechanically the same game under the hood. He models a game as a house: foundation = fantasy plus unique mechanic, then core loop, RNG, level design, tension, progression, collection. His recipe: pick a reference game in your genre, change roughly 20% in the parts that matter (mainly fantasy and unique mechanic), and that is enough for a 1-5K (maybe 10K) CCU game.

### (2) Method (numbered)
1. Pick the genre/niche you are entering (his example: sim/tycoon "leave base, get thing").
2. Pick one reference game that works.
3. Break it into building blocks: fantasy (the primary verb), unique mechanic, core loop, RNG placement, level design, tension, progression, long-term collection.
4. Compare several top games in the niche on the same blocks to see what is shared and where each one differentiated.
5. Change about 20% of the blocks, concentrating on fantasy and unique mechanic (these two plus level design are the most differentiating). Tension is the other strong place to innovate.
6. Remember the fantasy also picks the audience (e.g. rescuing animals may skew female).
7. Stack more meaningful changes (he guesses ~40%) if aiming for very large CCU.

### (3) Frameworks and numbers
- Building blocks list: fantasy, unique mechanic, core loop, RNG timing, level design, tension, progression, collection.
- Core loop shorthand: leave base, get thing, return.
- RNG timing: spawn-table before/after acquisition. "Post-acquisition" = roll when the item reaches your base (Ride a Pet, Steal an Egg, Dig and Clean); "pre-acquisition" = player sees the roll before carrying it (Kick a Lucky Block, Escape Tsunami).
- Tension: anticipation moment ("just barely made it"), via chasers, time pressure, or PvP. Pressure-valve design alternates tension and release.
- Change budget: minimum ~20% change gets 1-5K, maybe 10K CCU; ~100K CCU needs multiple stacked innovations (claimed by Tizzy, unverified).
- Progression pattern: "get faster / get stronger" plus long-term "collect pets/treasure".

### (4) Case studies
- Ride a Pet: fantasy in the title; unique mechanic = exploration plus sim progression (borrowed feel from Creatures of Sonaria); innovated level design; tension from egg-crack timer, no chaser. Proves a fresh level-design and exploration layer on a known loop can break out.
- Steal an Egg: fantasy = steal a thing; took Grow a Garden's 5-minute stock refresh from a UI into the world; added PvP to a chase (previous games were PvE). Proves borrowing a mechanic from another genre/UI plus added player conflict works.
- Escape Tsunami for Brain Rods: linear level design, escape-with-valuables fantasy, "pressure valve" (run, shelter, decide to continue). Proves tension-release cycles as the unique mechanic.
- Kick a Lucky Block: added a skill check (tap as bar fills); get stronger; pre-acquisition roll. Proves a small skill layer can differentiate.
- Dig and Clean: fantasy = dig treasure; unique mechanic = cleaning; collect treasure instead of pets; weaker tension. Proves a new mechanic can carry a game.
- Surf and Rescue: same skeleton as Escape Tsunami; fantasy = save animals; added PvE chasers (shark, stingray); he predicts it will blow up and skew female (his prediction, not a fact).
- Raise an Anomaly (his): Steal-an-Egg skeleton with a different fantasy (raise a creature), added feeding, drew female audience.

### (5) Finding/validating ideas
Study what is already working in the niche, map it, and innovate on fantasy/mechanic. Each hit is a derivative of another; originality is rare and not needed. He notes progression speed in the first five minutes, retention mechanics, collection expansion and mutations as further layers not covered here.

### (6) Design rules I can apply
- Write every reference game as a block table (fantasy, mechanic, loop, RNG timing, level layout, tension, progression, collection) before designing.
- Spend innovation budget on fantasy and unique mechanic first; copy the rest.
- Make sure the game has a clear tension moment, and ideally a tension/release rhythm.
- Choose where the random roll happens (before or after carrying) deliberately, as it changes feel.
- Pick a fantasy that signals both mechanic and target audience.
- Borrow mechanics from adjacent games or UI (like the restock timer) and apply them in the world.

---

## I made ANOTHER $44,052/mo roblox game (3rd one in a row) (E_tVm3bc5Xo)

### (1) Summary
Almost entirely a mindset talk, not a design tutorial. He shows the third hit in a row (revenue screenshot, team credits) and argues most developers fail due to victim mentality ("addiction to copium"), lack of discipline, poor integrity and not applying freely available advice. Very little game-design method; note value is the team/leadership and attitude rules.

### (2) Method (numbered, as taught)
1. Do what you say you will do; discipline over motivation.
2. Respect people: pay on time and keep your word to hired team members.
3. Focus on your own goals instead of watching other devs' games or complaining.
4. Reframe blame: replace "it's slop, the algorithm, my dev's fault" with "what can I learn / what am I doing as a leader that causes this".
5. Offer value before asking top developers for help.
6. Take ownership of both failure and success; credit the team publicly (in-game credits).

### (3) Numbers (claimed by Tizzy, unverified)
- ~1.2M Robux in the last 72 hours (conservative); ~500K on one Sunday.
- ~25% US 18+ rate; ~30% US audience.
- Game has ~80 unique characters each with its own lore.
- Third consecutive success; one with a solo-dev partner, one he designed, project-managed and staffed, this one built from scratch with a hired team.

### (4) Case studies
- Raise an Anomaly: used as proof that a from-scratch, team-built, polished game can hit; he calls it the most polished sim he has seen in a while (his opinion). Team roles named: lead programmer, level designer/builder.

### (5) Finding/validating ideas
Nothing specific. He says all tactical ingredients (research, hooks, retention) are already in his other videos.

### (6) Design rules I can apply
- Polish and content depth (many characters with lore) are worth the budget even in a "slop" genre.
- Run team projects with clear ownership and credit; reliability of payment affects delivery.
- When a metric or result disappoints, look for what the studio controls before blaming platform factors.
- Do not spend time dissecting others' hits unless it produces a lesson to apply.

(Captions are clean; there is almost no design content, so there is nothing to extract beyond the above.)

---

## How I Keep My $131,230/mo Roblox Game Alive (Live Ops Tutorial) (TVdqb9O0RMw)

### (1) Summary
A live-ops guide drawn from running Build a Base and Steal (co-owned with a partner developer). He splits live ops into frequent patches and weekly intentional updates, drives update choice from three data sources (qualitative, quantitative, competitor), and describes a Saturday-to-Saturday production cadence, the role of a core tester group, and dos/don'ts.

### (2) Method (numbered)
1. Treat the player as usually right (customer-first), but filter requests with judgement; many players are not designers.
2. Separate two tracks: patches (bugs, exploits, nerfs/buffs, small monetization fixes; ship any day, even same day for exploit fixes) and updates (weekly, later bi-weekly, aimed at specific metrics).
3. Gather qualitative data: Discord bug-report channel, group community forum (tends to be younger and negative), in-game feedback, and the creator dashboard feedback tab with its AI summary report.
4. Gather quantitative data: analytics (acquisition / retention / engagement views, last 7 days) and choose one or two key metrics to move per update (play days per user, bounce rate, playtime per user).
5. Do competitor research: play the games Roblox lists as similar; ask what they have that yours lacks; look at the server tags that your top Discord members display and ask them what games they used to play; study those.
6. Combine all three, using your own discernment, to select the update.
7. Keep a core group of ~8-10 heavy players in a dedicated forum; plan updates with them, have them playtest before release, use polls in Discord.
8. Weekly cadence: Saturday release/event, same day plan next update; Sunday assign contractors; Monday-Wednesday build and review; Thursday ready; Friday internal then core playtest; Saturday launch.
9. Watch real gameplay videos (small kids recording on an iPad, not big YouTubers) to see where players get stuck.
10. Prefer updates that extend content and engagement.

### (3) Numbers and frameworks (claimed by Tizzy, unverified)
- Example scale: ~21K CCU, ~$131K/month, ~13K ... per 3 days figure was garbled in captions (a Robux amount per 72 hours is shown but the spoken figure is unclear).
- Three data sources: qualitative, quantitative, competitor research.
- Key metrics named: play days per user, bounce rate (tie to onboarding; confirm the title promise within the first 30 seconds, avoid cutscenes), playtime per user (levers: random events, collection index tied to events, AFK-friendly design in his genre).
- Retention lever: sunk-cost investment (e.g. a base build mode so players who cannot afford private servers can build in peace, raising emotional investment).
- Cadence: weekly updates, eventually bi-weekly; patches daily if needed.
- He notes Roblox now measures D28 (mentioned briefly, so keep content updates flowing).

### (4) Case studies
- Build a Base and Steal: proves build-mode, collection index plus events, and an active core Discord improve retention and playtime; shows hiring an in-house live-ops team over a large studio.
- Base Raiders (2018 game): found by asking core players about favorite old games; used as inspiration source.
- Build a Base's competitors (Bedwars, Grow a Garden, Steal a Brainrot players show up via server tags): used to learn what the core audience plays.

### (5) Finding/validating ideas
Ask the core audience what they played before and what they liked about it, read server tags, and play flagged similar games. These feed update ideas rather than new-game ideas.

### (6) Design rules I can apply
- Maintain two release lanes: instant patches for breakage, scheduled updates tied to a named metric.
- Always pick the metric first, then design the update to move it.
- Build a small paid-or-friendly tester circle and make them playtest every update before release.
- Add systems that deepen sunk-cost investment (bases, collections, indexes) to lift retention.
- Do not fatten monetization at gameplay's expense; do not give players rare items that wreck the economy even if requested.
- Skip cosmetic-only updates that add no engagement or content.

---

## How to pump out high quality Roblox games FAST (7tYPvXYlif8)

### (1) Summary
A producer's workflow for shipping games quickly: hire reliable, T-shaped talent (mostly via Twitter and YouTube), scope with a game design document and statement of work, track tasks in Trello, build art/UI before scripting, prototype with AI, test, and launch an MVP quickly. He says execution and talent are the bottleneck, not ideas or research.

### (2) Method (numbered)
1. Build a public reputation (Twitter/YouTube/hit game); trusted developers want mutual connections.
2. Hire T-shaped people (a programmer who also does UI, a builder who also models/animates); keep a small team (2-4 people).
3. Post a hiring offer with a fair market rate; require a contract; prefer pay on completion or 50% up front, never full payment up front.
4. Choose collaborators in the same time zone so work hands off within hours.
5. Do market research to find the game idea (covered in other videos).
6. Write a game design document (what players do, leveling, economy, progression); use AI to extract what the programmer specifically must build; this also becomes the statement of work.
7. Define the MVP: core loop plus some progression only.
8. Break the document into tasks in Trello with columns per role; give explicit detail per system, references to games, pictures and Loom videos or a call.
9. Phase one: builder, modeler and UI finish the core-loop world before the programmer starts (motivating, and the programmer gets a real scene).
10. Phase two: programmer brings the core loop to life.
11. Playtest hard; decide if it's good to launch. If yes, launch, buy ads, gather data (beta mode optional). If not, copy the project as a backup and iterate with AI in a sandbox copy to get "feel" right, then hand the validated changes to the programmer in a controlled scope.
12. Before any hiring, a prototype can be done with AI using basic parts and free models to test the idea.

### (3) Numbers and frameworks (claimed by Tizzy, unverified)
- Top dev hires only people with 30+ mutual Discord connections.
- Team size: lean 2-4 people; the Farmer D team was two people; a top dev now runs a four-person team.
- Payment: avoid full prepayment; 50% up front or on completion.
- First game he funded cost about $4,000 and never launched.
- Farmer D: ~3.5M visits (reputation signal).
- A hiring tweet drew a same-day hire (~2.8K impressions).

### (4) Case studies
- Farmer D (his earlier game): shows a 2-person T-shaped team and modest game can serve as a reputation signal.
- His first $4K game: proves throwing money at devs without scope or reputation fails.

### (5) Finding/validating ideas
Says ideas are cheap and research is not the bottleneck; validate by building an AI-assisted prototype in hours, then playtesting core loop with players before committing a dev budget.

### (6) Design rules I can apply
- Scope to a core-loop MVP and playtest it before adding systems.
- Prototype feel changes in a backup copy with AI, then bring only proven changes to the production codebase.
- Put visuals in place before scripting to give scripters a real scene to animate.
- Write scope once (game design document turned task list) and avoid adding items mid-build.
- Reference games and recorded walkthroughs beat text descriptions for any hired builder or scripter.

**Back:** [[Tizzy RBLX Index]]
