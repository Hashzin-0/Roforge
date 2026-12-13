# Game designer toolkit (Roblox)

## Contents
1. Theory: MDA, flow, fun
2. Core loops and Roblox genre loops
3. Onboarding / FTUE
4. Progression, quests, feedback
5. Balance maths
6. Feature spec template
7. Design review checklist
8. Sources

## 1. Theory
- **MDA** (Hunicke, LeBlanc, Zubek):
  - **Mechanics** are rules, actions and data. **Dynamics** are the run-time behaviour that comes from mechanics meeting the player. **Aesthetics** are the emotional responses.
  - The designer works M → D → A. The player experiences A first.
  - **The 8 aesthetics:** Sensation, Fantasy, Narrative, Challenge, Fellowship, Discovery, Expression, Submission (Competition is sometimes added).
  - Pick 2–3 target aesthetics per game, and check that every mechanic serves one.
- **Flow** (Csikszentmihalyi) needs three things:
  1. Clear goals and visible progress.
  2. Immediate feedback.
  3. Challenge matched to skill. Too easy causes boredom; too hard causes anxiety.
  - Raise the challenge as skill grows, as a sawtooth: ramp up, give a relief beat, then ramp again.
- **Koster's *A Theory of Fun*:** fun is learning patterns, and boredom follows mastery. Keep introducing new patterns (new enemy, zone, rule).
- **Schell's lenses:** ask the lens questions during reviews. Examples: Essential Experience, Surprise, Fun, Curiosity, Endogenous Value, Problem Solving.

## 2. Core loops (the Roblox three-layer model)
1. **Minute-to-minute interaction** (swing, click, run).
2. **The most repeated set of actions**, which is the defining mechanic. Example: explore → fight → upgrade.
3. **The progression engine.** Without it a game "becomes repetitive, boring, and shallow".

**Genre loops:**
| Genre | Loop |
|---|---|
| Simulator | Click until the item hits its max level → swap for a higher-cap item → rebirth |
| Tycoon | Collect from droppers → build → unlock better droppers → repeat until fully built |
| Steal (Steal a Brainrot) | Buy passive-income units → defend the base (timed shield) → raid others → rebirth |
| Grow (Grow a Garden) | Plant → wait, including offline → harvest and sell → buy rarer seeds. Rotating stock and weekly limited items |
| Collect / merge / trade (Adopt Me!) | Raise pets → merge 4 into a Neon and 4 Neons into a Mega → trade |
| Idle RPG (IdleOn-style) | Fight or skill while away → claim → upgrade → unlock the next zone. Several characters spread the idle time |

- **Short sessions:** one loop should complete in 1–3 minutes, plus reasons to return (offline growth, dailies, timed stock, weekly limited items).

## 3. Onboarding / FTUE (target: fun within 5 minutes)
- **Goals:**
  - Teach the controls plus *what* to do and *why* (the core loop).
  - Reach the fun quickly.
  - Leave players wanting more: short, mid and long-term goals visible, ending on a **moment of joy**.
- **Levers:**
  - Low early XP thresholds, tuned live with Configs.
  - Starter items or currency, A/B tested.
  - Social motivators.
- **Techniques:**
  - **Visual cues:** arrows, particles, trails, in-world signs in the line of sight.
  - **Contextual (just-in-time) tutorials:** teach "combine" when the player first holds two combinable items.
  - **Timed hints:** if most players press the button within 10 s, highlight it at 11 s. Show it only once, and only to players who are stuck.
- **Measure it:**
  - Log every onboarding step (`LogOnboardingFunnelStepEvent`) and fix the biggest drop first.
  - Watch the New User First Session Retention chart.
- **Text:** keep it short and visual, mobile-first. Copy genre UI conventions (inventory along the bottom, E for prompts).

## 4. Progression, quests, feedback
- **Quest** = objective + quantity + reward. Types: chains, achievements (badges), dailies (a "resource drip") and limited-time quests (urgency).
- **Goal horizons:** short = one session, mid = days to weeks, long = months. **All three should be visible at all times.**
- **Juice:** every player action gets feedback: VFX on hit, damage numbers, coins flying to the counter, quest counter ticking, a sound on purchase.
- **Pacing:** check how players are spread across progression levels each week. If players pile up at one level, it's a wall; if they skip levels, it's a skip. Fix both.
- **Difficulty curve:** sawtooth.
  - Each new zone starts slightly easier than the end of the last one, with new verbs.
  - A boss closes each zone.

## 5. Balance maths
- **Expected value:** `EV = Σ value_i × p_i`. Daily inflow = EV × attempts/day. Keep an EV sheet for every random source.
- **Costs:**
  - Exponential: `base × r^n`, with r 1.07–1.15 for idle and simulator games.
  - Polynomial: `base × n^k`, for gentler late game.
- **Bulk buy of k items:** `base × r^n × (r^k − 1)/(r − 1)`.
- **XP to next level:** `a × L^b`, with b 1.5–2.2. The first 3–5 levels should come in the first session.
- **Time to next purchase** = cost ÷ income rate. Track it at each milestone; it should rise slowly, with relief after unlocks.
- **Walls** are deliberate rebirth or prestige points. Prestige currency is often proportional to `(lifetime earnings)^0.5`.
- **Combat:**
  - TTK (time to kill) = HP ÷ DPS. Choose a target TTK per enemy tier (trash about 1–3 s, elite about 10 s, boss 60–120 s), then derive HP.
  - Hits to kill should stay in the same range when the player and the zone are at matched levels.
- **Tooling:**
  - Keep all numbers in one data module (the registry pattern).
  - Simulate with a script (Monte Carlo over 10,000 players) and check median and p90 milestone times.

## 6. Feature spec template
```
FEATURE: name | owner | status (designed/implemented/Studio-tested/multi-client-tested/release-ready) | milestone | MoSCoW | RICE
PLAYER PROBLEM / GOAL: why players want it; which KPI moves (D1/D7/D30, bounce, playtime, co-play, spend days)
MDA: target aesthetic(s) → intended dynamics → mechanics
LOOP FIT: which layer (minute / repeated action / progression); links to economy
USER FLOW: entry point → steps (mobile tap count) → exit; FTUE treatment (contextual tutorial? timed hint after N s?)
RULES & NUMBERS: tunables table (name, default, min, max, Config key); formulas; EV; sources & sinks
SOCIAL HOOK: co-play, trading, visibility
MONETIZATION TOUCHPOINT: item type (durable/consumable, enhancement/expression); price test plan; policy (odds? PolicyService?)
UI/UX: paper wireframe → Figma; text budget; localization; KBM/gamepad/touch bindings
CONTENT NEEDS: art / anim / VFX / audio list; reusable for cadence content?
TELEMETRY: events (funnel steps, wins/losses, currency by source)
EXPERIMENT: variants, metric, MDE, duration
ABUSE CASES: exploits, auto-clickers, trade scams; server-authority notes
ACCEPTANCE CRITERIA:
OPEN QUESTIONS / RISKS:
```

## 7. Design review checklist
- [ ] A new mobile player reaches the fun in 5 minutes or less, and first-play bounce (<60 s) is tracked.
- [ ] Players understand *what* to do and *why* without reading paragraphs.
- [ ] Every action has feedback (VFX, sound, numbers).
- [ ] Short, mid and long-term goals are all visible.
- [ ] Challenge matches skill (flow), and the progression distribution has been checked.
- [ ] There is a social hook, with no paywall on playing with friends.
- [ ] Every currency source is paired with a sink, EV/hour is computed, and event currency is kept separate.
- [ ] The feature reuses systems, so cadence content stays under 3 weeks.
- [ ] Tunables live in Configs, and an experiment is defined.
- [ ] Instrumented with funnel and economy events.
- [ ] Runs on a low-end phone and avoids the core UI zones.
- [ ] Has a clippable or streamable moment.
- [ ] Abuse and scam vectors are reviewed.
- [ ] Original IP: the systems are inspired by a reference game, but its art and names are not copied (Vanta's rule).

## 8. Sources
- create.roblox.com/docs/production/game-design/core-loops (B), /onboarding (B), /onboarding-techniques (I), …/introduction-to-quest-design (I), /balance-virtual-economies (I), /design-for-roblox (B), …/production/analytics/retention (I)
- Wikipedia "MDA framework" (B); MDA paper cs.northwestern.edu/~hunicke/pubs/MDA.pdf (I); Wikipedia "Flow (psychology)" (B); Wikipedia "Incremental game" (I)
- Pecorella GDC 2015 "Idle Games" gdcvault.com/play/1022065 (A)
- Raph Koster theoryoffun.com (B)
- Not fetched (search for them): Schell's lens deck; Librande's one-page designs; Kongregate "Math of Idle Games" I–III; Game Maker's Toolkit episodes on tutorials, difficulty and game feel
