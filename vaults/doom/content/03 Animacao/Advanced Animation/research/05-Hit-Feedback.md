---
title: Hit feedback (hitstop, shake, flash, sound)
date: 2026-10-15
tags: [research, combat, game-feel]
---

# Hit feedback

## Facts

- **[Community]** The idea of "juice" and "game feel":
  - *Juice It or Lose It* (Jonasson & Purho, Nordic Game Jam 2012) and *The Art of Screenshake* (Jan Willem Nijman, Vlambeer) set the vocabulary.
  - Steve Swink's book *Game Feel* frames it as the input → perception loop.
  - Sources: [Game Developer: squeezing more juice](https://gamedeveloper.com/design/squeezing-more-juice-out-of-your-game-design-), [GameAnalytics](https://www.gameanalytics.com/blog/squeezing-more-juice-out-of-your-game-design).
- **[Community]** **Hitstop:** freeze only the objects involved, for about **50–100 ms on heavy hits**, with a timer that restores them. Trigger it **once per impact**, never every frame. Use a real-time timer, so the freeze isn't stretched by slow motion. ([Wayline game feel](https://www.wayline.io/learn/game-feel/1))
- **[Community]** **Screen shake:** short and small, scaled to the importance of the hit (the "trauma" model). Big shake causes nausea. Shake the camera only, never the simulation.
- **[Community]** The counterpoint (Folmer Kelly, GDC Europe): juice for its own sake hurts immersion. The **feedback must fit the game.** For Elden Ring, that means grounded and short.
- **[Measured]** Elden Ring hits at 1080p ([[VFX-References|VFX references]]):
  - impact effects last about 0.15 s;
  - no full-screen flash;
  - a small camera response.
  - The orange burst seen in Nightreign is Nightreign's own look.
- **[Wiki]** No source gave Elden Ring's hitstop values (AtkParam has many fields; a hitstop field wasn't confirmed). **Not found.**
- **[Measured]** The TikTok "make hits punchy" breakdown (EgorV) lists flash, sound, particles, knockback, and shake + freeze. The user picked flash and shake for our game.

## Our game now

| Feedback | Ours (2026-10-15) | Recommendation |
|---|---|---|
| Hitstop | attacker only: clip speed 0.05 for 0.07 s, once per hit ✔ | Scale it with the attack: 0.06 s light, 0.09 s finisher/jump, 0.12 s heavy/charged *[Community: 50–100 ms]*. Add a very short **target** freeze of 0.04 s on heavy hits only (the user turned down a full freeze for lights) |
| Shake | the attacker's camera, 0.07 / 0.14 studs, 0.13 s, decaying ✔ | ✔ add a trauma cap, so several hits don't stack into a big shake (partly there: it keeps the strongest) |
| Flash | Highlight on the target, 80 → 100 % transparency over 0.09 s ✔ | ✔ |
| Sound | instant on contact; per-attack; thud layer ✔ | ✔ add a distinct *stagger* sting on a poise break |
| Hit reaction | flinch 0.35 s / stagger 0.8 s; the target turns to the attacker ✔ | Add a small **knock-back** on heavy hits only (Elden Ring pushes the target back a little on strong hits [Assumption, observed]) |
| Damage numbers | combo total ✔ (Elden Ring-like) | ✔ |

## Checklist for every new attack

- [ ] SwingStart / Impact / SwingEnd markers measured from the blade speed
- [ ] a swing sound generated from the attack's own blade curve
- [ ] hitstop length set by weight
- [ ] a trail style (light / strong / heavy)
- [ ] poise damage + damage level
- [ ] shake strength

Related: [[08-VFX|08 VFX]], [[09-SFX-and-Audio|09 SFX]], [[Combat-FX|Combat-FX]]
