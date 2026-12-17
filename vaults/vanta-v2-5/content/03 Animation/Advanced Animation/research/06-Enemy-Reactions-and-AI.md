---
title: Enemy reactions and AI
date: 2026-10-15
tags: [research, enemies, ai]
---

# Enemy reactions and AI

## Facts

- **[Wiki]** Reaction tiers:
  - weak stagger (1/3–1/2 s);
  - heavy stagger (about 1 s);
  - knockdown (until get-up);
  - stance break (long stun → riposte).
  - Sources: see [[02-Stamina-Poise-Stagger|02 Poise]].
- **[Wiki]** Enemy poise regenerates 13/s after poise/13 s, so a steady stream of pressure breaks stance, and backing off lets it recover.
- **[Community]** **Delayed attacks** are a FromSoftware signature, used far more in Elden Ring than in earlier games, and they became a meme (Margit). ([Automaton](https://automaton-media.com/en/news/20220316-10577/))
- **[Community]** Players separate a **charge-up** (visible early, but no exact timing) from a **telegraph** (a release cue that says "it's happening now"). A long delay is fair when it ends with a readable release cue, and unfair when the release can't be seen. The camera framing has to show the enemy's wind-up. ([Steam discussion](https://steamcommunity.com/app/1245620/discussions/0/3729575504108842499/?l=danish))
- **[Community]** Elden Ring is tuned for fighting **more than one enemy** at once more than Dark Souls was. Defenders give that as the reason for its aggression.
- **[Official]** The combat guide stresses **commitment**: a started heavy attack can't be cancelled into a dodge. That is what makes enemy punish windows meaningful. ([Bandai Namco combat guide](https://www.bandainamcoent.com/news/elden-ring-introduction-part-4-combat-guide))

## Design rules for our first enemy (derived; [Assumption] where noted)

1. **Every attack = wind-up → release cue → active frames → recovery (the punish window).**
   - The release cue is a pose snap plus a sound: a grunt or a blade swish, with SwingStart markers like the player's.
   - The punish window is long enough for one light attack (our L1 hits at about 0.31 s).
2. **Delays:** at most one delayed attack per enemy type, and always with a late, clear release cue.
3. **Reactions:** flinch on weak hits, but enemies with poise don't flinch from every light hit (hyper armor on their big swings). Stance break → riposte.
4. **Aggression:** chain 2–3 attacks, then a guaranteed recovery window. Strafe at mid range (Elden Ring enemies circle when locked on [observed]).
5. **Readability:** enemy attacks get the same marker-driven swing sound system and a **darker or warmer trail** than the player's, so you can tell whose blade is whose. *[Assumption]*
6. **Server-run enemy hitboxes** (see [[04-Hit-Detection-and-Netcode|04]]).

## Our game now

- Dummies:
  - Dummy1 and Dummy2 stand still; Dummy3 walks a circle;
  - 500 HP, poise 50;
  - `HitFlinch` / `HitStagger` / `Death`;
  - they turn to face the attacker;
  - respawn after 3 s.
- **No enemy AI or enemy attacks yet.** The game's roadmap step 2 is "one basic melee enemy" ([[Roadmap|Roadmap]]).

## Checklist for the first enemy

- [ ] States: idle, patrol, alert, chase, strafe, attack (chain), recover, stagger, stance-broken, dead
- [ ] 3 attacks: quick jab (short wind-up), overhead (long wind-up + release cue), delayed sweep
- [ ] markers on enemy clips; a server hitbox sweep on the markers
- [ ] poise, stance break and a riposte
- [ ] lock-on, health bar, and hit FX reused
- [ ] stays at grace / respawns; aggro range and leash

Related: [[02-Stamina-Poise-Stagger|02]], [[07-Camera-and-Lock-On|07 Camera]]
