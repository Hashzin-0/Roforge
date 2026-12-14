---
title: Combat timing and frame data
date: 2026-10-15
tags: [research, combat, timing, frame-data]
---

# Combat timing and frame data

## Terms

- **Startup:** from the press to the first active frame. **Active:** the frames when the hitbox exists. **Recovery:** from there until you can act again.
- 1 frame is 0.033 s at 30 fps and 0.0167 s at 60 fps. Elden Ring wikis count at 30 fps. ([critpoints: frame data patterns](https://critpoints.net/2023/02/20/frame-data-patterns-that-game-designers-should-know/), [eldenring.wiki.gg I-frames](https://eldenring.wiki.gg/wiki/I-frame))

## Facts

- **[Official]** Inputs are **buffered**: "for a short time, it will queue and be performed at the next available chance". You also **commit** to an attack: you can't dodge until a started heavy attack ends. ([Bandai Namco combat guide](https://www.bandainamcoent.com/news/elden-ring-introduction-part-4-combat-guide))
- **[Community]** Commands fire on button **release** (so a hold can become a charge). That is a Steam claim; our game already fires on release for the same reason.
- **[Wiki]** **Not found:** published Elden Ring startup/active/recovery frames for weapon attacks. Only parry frame data exists publicly. A Steam guide from patch 1.17.1 at 60 fps lists, for example, medium shields 8 startup + 12 active ([Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3360984277)). So **we measured the moves ourselves.**

## [Measured] Elden Ring straight sword (one-handed), 1080p

How: the "Straight Sword Attacks" reference video ([link](https://www.youtube.com/watch?v=1WO0ynl4EpI)) was forced to 1080p. A motion detector ran over every frame of the character region, and every move was then checked with frame grids at 0.2 s, plus 1/15 s for the heavy. **Tolerance ±0.07 s**; the video is 30 fps. "Impact" = the blade at full extension or mid-cut on the hit side.

| Move | Wind-up (press → impact) | Active (blade fast) | Recovery (impact → idle/actionable) | Shape | Ours |
|---|---|---|---|---|---|
| R1 (1st) | **≈ 0.36–0.42 s** (wind-up 0.2, hold 0.15, cut 0.1) | ≈ 0.1 s | ≈ 1.2 s to idle (cancellable earlier) | diagonal / horizontal cuts | L1 SwingStart 0.25, Impact 0.333, ✔ close |
| Running R1 | ≈ 0.25–0.3 s after leaving the sprint (cut 170.32–170.47) | ≈ 0.15 s | ≈ 1.0 s | rising sweep | RunAttack Impact 0.367 ✔ |
| **R2 heavy (1st)** | **≈ 0.8 s** (102.0 → 102.8) | thrust ≈ 0.15–0.2 s | **≈ 1.4 s** (to 104.2) | **thrust** with a step | not built |
| **Charged R2** | **≈ 1.35 s** at full charge (131.4 → 132.8), crouched draw-back held ≈ 0.8 s | thrust ≈ 0.2 s | ≈ 1.4 s | charged thrust | not built |
| Running R2 | ≈ 0.7 s from leaving the sprint (leap with an overhead raise → slam ≈ 203.0) | ≈ 0.15 s | ≈ 1.0 s crouched | leaping slam | not built |
| Backstep R1 | ≈ 0.6 s after the backstep (backstep ≈ 0.4 s) | ≈ 0.15 s | ≈ 1.0 s | rising diagonal | not built |
| Rolling R1 | ≈ 0.5 s after the roll ends | ≈ 0.15 s | ≈ 0.9 s | **thrust** | not built (Elden Ring: rolling attack = thrust) |
| Jump R1 | ≈ 0.6 s after takeoff, **just before touchdown** | ≈ 0.15 s | ≈ 1.2 s (crouched landing) | horizontal cut | JumpAttack: released ~3 studs above the ground, cut at touchdown ✔ |
| Jump R2 | ≈ 1.0 s after takeoff, **on touchdown** | ≈ 0.15 s | ≈ 1.2 s (long crouch) | overhead slam | not built |

Key patterns:
- **Heavy ≈ 2× the light's wind-up.** A charged attack adds about 0.5–0.6 s of visible hold.
- **Thrusts for the heavy and rolling attacks.** The straight sword alternates cuts (R1) and thrusts (R2, rolling).
- **Recovery ≫ startup** on heavies and air attacks: that is the punish window.
- **Air attacks resolve at touchdown.** The light one lands just before, the heavy exactly on it.

## Our game now (`CombatConfig` + markers, 2026-10-15)

| Attack | SwingStart | Impact | SwingEnd | Hit window | Length | Cancel | Combo window |
|---|---|---|---|---|---|---|---|
| Light1 | 0.25 | 0.333 | 0.433 | 0.31–0.46 | 1.3 | 0.80 | 0.50–1.05 |
| Light2 | 0.20 | 0.283 | 0.383 | 0.25–0.40 | 1.2 | 0.72 | 0.44–0.95 |
| Light3 | 0.30 | 0.383 | 0.433 | 0.36–0.52 | 1.45 | 0.98 | – |
| RunAttack | 0.30 | 0.367 | 0.45 | 0.34–0.50 | 1.4 | 0.95 | – |
| JumpAttack | 0.233 (after the hold) | 0.267 | 0.317 | 0.22–0.44 + air time | 1.2 | 0.8 | – |

## What to do

- [ ] **Heavy (R2)**, built to the measured data:
  - a 2-hit thrust chain, wind-up ≈ 0.75–0.8 s, recovery ≈ 1.4 s (cancellable from about 1.0 s);
  - hyper armor from the wind-up to the thrust (see [[02-Stamina-Poise-Stagger|02]]);
  - SwingHeavy is already made.
- [ ] **Charged R2:** hold past about 0.4 s → crouched draw-back hold (up to about 0.8 s) → thrust at about 1.35 s from the press; SwingCharged is ready.
- [ ] **Rolling attack = thrust**, about 0.5 s after the dodge; **backstep attack**, a rising cut about 0.6 s after.
- [ ] **Jump heavy:** an overhead slam on touchdown.
- [ ] Keep the release-based input and the buffer. Write down our buffer rule: a click during a swing chains when the combo window opens.

Related: [[02-Stamina-Poise-Stagger|02 Poise]], [[11-Movement-and-Animation|11 Animation]], [[Elden-Ring-Attack-References|Elden Ring attack references]], [[Combat|Combat]]
