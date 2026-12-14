---
title: Stamina, poise and stagger
date: 2026-10-15
tags: [research, combat, poise]
---

# Stamina, poise and stagger

## Facts

**Player poise (Elden Ring)**
- **[Wiki]** Each attack reduces the player's poise by its poise damage. At 0 the player staggers, and poise resets to full.
  - Regeneration starts only after **30 s without being hit**, so in practice it barely recovers during a fight.
  - Source: [eldenring.wiki.gg/Poise](https://eldenring.wiki.gg/wiki/Poise), [Stance](https://eldenring.wiki.gg/wiki/Stance).
- **[Wiki]** Most normal-size PvE attacks deal **50** or **100** poise damage, so the breakpoints are:
  - **51:** survives one normal hit;
  - **101:** survives two normal hits, or one strong hit.
  - "The difference between 51 and 90 is essentially nil." (same source)
- **[Wiki]** Fextralife adds that the internal "toughness" equals displayed poise ÷ 10, and that players have no stance break: toughness resets instantly after a stagger. ([Fextralife Poise](https://eldenring.wiki.gg/wiki/Poise))
- **[Wiki]** **Hyper armor:** extra poise during part of certain actions, mostly heavy weapons' attacks. **Super armor** (e.g. Lion's Claw) ignores poise entirely.
- **[Community]** Big attacks that knock you down ignore poise. ([Steam discussion](https://steamcommunity.com/app/1245620/discussions/0/4767711099755117544/))

**Enemy poise / stance (Elden Ring)**
- **[Wiki]** Normal enemies have 15–65 poise; bosses 80–120 (Radahn 200; some take reduced poise damage, so their effective poise is 350–600).
- **[Wiki]** Regeneration is **13 poise per second**, starting after a delay of **base poise ÷ 13 seconds** (65 → 5 s, 120 → 9.2 s).
- **[Wiki]** At 0 the enemy is **stance broken**: stunned "for a significant amount of time". A light attack on the weak spot then does a **critical hit (riposte)**: big damage, knock-back, poise reset, end of the stun.
- **[Wiki]** **Damage Level** is a separate per-attack mechanic: it decides whether a single hit staggers, independent of the poise bar. ([Fextralife poise](https://eldenring.wiki.fextralife.com/Poise))

**Stagger tiers**
- **[Wiki]** (Fextralife):

  | Tier | What happens |
  |---|---|
  | Weak stagger | 1/3 to 1/2 s with no movement or actions |
  | Heavy stagger | about 1 s |
  | Knockdown | off your feet until the get-up finishes |

**Stamina**
- **[Official]** Bandai Namco's combat guide stresses committing to an action: once a heavy attack starts, you can't dodge until it finishes. ([Combat guide](https://www.bandainamcoent.com/news/elden-ring-introduction-part-4-combat-guide))
- **[Community]** You can start an attack with any stamina above 0, and it drains to 0. That is the rule our game adopted on 2026-10-15 (see [[Combat-FX|Combat-FX round 3]]).

## Our game now (read from the scripts 2026-10-15)

| System | Ours | Elden Ring |
|---|---|---|
| Dummy poise | 50, **full reset 3 s** after the last hit | 15–65 for normal enemies. Regen 13/s after poise/13 s (50 → 3.85 s, then about 3.8 s to refill) |
| Poise damage | L1/L2 20, L3 32, Run 26, Jump 30 | Not published per weapon |
| Poise 0 | `HitStagger`, 0.8 s stun | Stance break: a long stun + a riposte opening |
| Flinch | `HitFlinch`, 0.35 s stun | Weak stagger 0.33–0.5 s ✔ matches |
| Heavy | `HitStagger` 0.8 s | Heavy stagger about 1 s ✔ close |
| Player poise | **none** (players can't be hit yet; no enemies attack) | 51 / 101 breakpoints, 30 s regen |
| Hyper armor | none | Heavy weapons, some skills |
| Stamina | `StatsService`: max 100, regen 22/s after a 1.0 s delay; attacks 16/16/20, dodge 18, sprint 35/s | Not published |

## What to do

- [ ] **Enemy stance like Elden Ring**:
  - gradual regen at 13/s after a delay of poise/13 s, instead of our full reset after 3 s;
  - at 0, a **stance break** (a longer stun, about 2–3 s [Assumption]) with a **riposte** prompt (a critical-hit animation).
  - Keep `HitStagger` as the "heavy stagger" for big hits that don't break stance.
- [ ] **Damage Level per attack** (light / heavy / knockdown), separate from poise: a heavy or charged attack can flinch a normal enemy on any hit.
- [ ] **Player poise** when enemies get attacks: 51 / 101-style breakpoints, a 30 s regen, and hyper armor windows on the heavy attack (once it's built).
- [ ] **Keep** the stamina rule (any stamina > 0 starts an attack) on both client and server.

Related: [[01-Combat-Timing-and-Frame-Data|01 Timing]], [[06-Enemy-Reactions-and-AI|06 Enemy reactions]], [[Combat|Combat]]
