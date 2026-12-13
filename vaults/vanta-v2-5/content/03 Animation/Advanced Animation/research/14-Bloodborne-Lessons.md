---
title: Bloodborne lessons
date: 2026-10-15
tags: [research, bloodborne, design]
---

# Bloodborne lessons

## Facts

- **[Wiki]** **Rally (Regain):**
  - after taking damage, the lost HP shows as an **orange segment** that slowly drains;
  - hitting an enemy in that window gives some of it back. Each weapon's R1 regains a set amount (the wiki says 30–75);
  - the window resets with every new hit taken;
  - a **visceral attack** inside the window regains the full amount.
  - Fextralife revisions disagree on whether enemy armor lowers the rally.
  - Sources: [Rally](https://bloodborne.wiki.fextralife.com/Rally), [Regain](https://bloodborne.wiki.fextralife.com/Regain).
- **[Community]** Miyazaki framed rally as the player's will to fight back after landing a hit.
- **[Wiki]** **Visceral attacks:** stagger the enemy (a gun parry or a charged attack from behind), then do a big critical up close. Elden Ring's equivalent is the stance break → riposte (see [[02-Stamina-Poise-Stagger|02]]).
- **[Community]** **Quickstep:** locking on turns the dodge into a short lateral quickstep. **No frame data was found** for Bloodborne's quickstep.
- **[Official/industry]** FromSoftware moved from shields to dodging as the main defence across its games ([Automaton](https://automaton-media.com/en/column/how-fromsoftware-soulsborne-games-shifted-from-shield-blocking-to-dodge-rolling/)). Bloodborne is the aggressive end: no shields, and rally rewards counter-attacking.

## What fits our game

| Bloodborne idea | Fit | Why |
|---|---|---|
| Quickstep dodge | ✔ **we already have it** (the user picked quickstep, Bloodborne style) | [[Quickstep-Dodge|Quickstep dodge]] |
| Rally | **optional**, the user decides | It would make our combat more aggressive than Elden Ring. Our health bar already has the delayed yellow "chunk" bar (enemy bars), so the UI pattern exists |
| Visceral / riposte | ✔ recommended | It gives poise breaks a payoff (Elden Ring has the same idea) |
| Blood on the player | possible later | Bloodborne covers the hunter in blood; we have a blood flipbook already *[Assumption: decals would be needed]* |

## What to do

- [ ] Ask the user: should rally be in the design? (It's a big design decision; not assumed.)
- [ ] Riposte / visceral after a stance break: one animation pair (attacker + victim) + strong FX/SFX.

Related: [[02-Stamina-Poise-Stagger|02]], [[03-Dodge-and-IFrames|03]]
