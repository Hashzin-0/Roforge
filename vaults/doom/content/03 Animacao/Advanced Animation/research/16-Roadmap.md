---
title: Research roadmap (prioritized)
date: 2026-10-15
tags: [research, roadmap, todo]
---

# Roadmap from the research

**Nothing here is implemented until the user approves it** (user instruction: "implement approved changes"). Effort: S = under 1 hour of work, M = a session, L = several sessions. Each item links to its research.

## P0: makes the existing game correct for real players

| # | Item | Effort | Why | Research |
|---|---|---|---|---|
| 1 | ✔ **DONE 2026-10-15:** all 73 clips published, scripts switched ([[Publishing-Animations|Publishing]]) | M | Live players see default animations. Remote players' trails follow a still sword | [[11-Movement-and-Animation|11]], [[13-Roblox-Blender-Pipeline|13]] |
| 2 | Make `HitFX`/`SwingFX` **unreliable** remotes | S | cosmetic, so lower latency and less traffic (official guidance) | [[12-Performance-and-Networking|12]] |
| 3 | Confirm `Lighting.Technology = Future` | S | metal reflections need it | [[10-Materials-Lighting-Reflections|10]] |

## P1: combat depth (the core loop)

| # | Item | Effort | Why | Research |
|---|---|---|---|---|
| 4 | **Heavy attack** (hold LMB, 2 hits) + **charged** version, with hyper armor during the swing | L | the moveset's missing half; its sounds and FX are ready | [[01-Combat-Timing-and-Frame-Data|01]], [[02-Stamina-Poise-Stagger|02]] |
| 5 | **Guard** (RMB): guard counter later; HitBlock is ready | M | defence option, Elden Ring-style | [[01-Combat-Timing-and-Frame-Data|01]] |
| 6 | **Enemy stance** like Elden Ring: regen 13/s after poise/13 s, **stance break** stun + **riposte** | M | gives poise damage a payoff | [[02-Stamina-Poise-Stagger|02]], [[14-Bloodborne-Lessons|14]] |
| 7 | **First real enemy**: wind-up → release cue → active → punish window; server hitboxes on markers; 3 attacks | L | game roadmap step 2 | [[06-Enemy-Reactions-and-AI|06]], [[04-Hit-Detection-and-Netcode|04]] |
| 8 | **Player poise** (51/101-style breakpoints, 30 s regen) + i-frames judged lag-fair | M | needed once enemies hit back | [[02-Stamina-Poise-Stagger|02]], [[03-Dodge-and-IFrames|03]] |

## P2: feel and polish

| # | Item | Effort | Why | Research |
|---|---|---|---|---|
| 9 | Dodge: i-frames 0.4 → 0.45–0.5 s; replace the cooldown with recovery + buffer | S | matches Elden Ring and the user's "no input cooldowns" preference | [[03-Dodge-and-IFrames|03]] |
| 10 | Hitstop scaled by weight (0.06 / 0.09 / 0.12 s) + a 0.04 s target freeze on heavy hits only | S | the community's 50–100 ms guidance for heavy hits | [[05-Hit-Feedback|05]] |
| 11 | **Dark-fantasy lighting presets** (lower ambient, haze, late sun), shown to the user side by side | S | the official advice to lower ambient with env lighting; mood | [[10-Materials-Lighting-Reflections|10]] |
| 12 | Lock-on: auto-switch after a kill, line-of-sight break | S | Souls conventions | [[07-Camera-and-Lock-On|07]] |
| 13 | Live foot IK (IKControl, behind a quality setting) | M | feet on slopes and stairs | [[11-Movement-and-Animation|11]] |
| 14 | Migrate combat audio to AudioPlayer/AudioEmitter (occlusion, reverb, mix buses) | M | Roblox's recommended audio path; settings volume sliders | [[09-SFX-and-Audio|09]] |

## P3: later / when needed

| # | Item | Effort | Research |
|---|---|---|---|
| 15 | Ping-scaled hit window slack; rewind buffer if PvP | M | [[04-Hit-Detection-and-Netcode|04]] |
| 16 | Pool FX parts; profile 4–8 players | S | [[12-Performance-and-Networking|12]] |
| 17 | Equip weight → light / medium / heavy dodge | M | [[03-Dodge-and-IFrames|03]] |
| 18 | Rally (Bloodborne regain): **a design question for the user** | M | [[14-Bloodborne-Lessons|14]] |
| 19 | PBR environment materials with the test map | L | [[10-Materials-Lighting-Reflections|10]] |
| 20 | Rojo + Git for the scripts | M | [[13-Roblox-Blender-Pipeline|13]] |

## Suggested order

```mermaid
graph LR
  A[P0: publish clips, unreliable FX remotes, Future check] --> B[Heavy + charged attack]
  B --> C[Guard]
  C --> D[Enemy stance + riposte]
  D --> E[First enemy AI]
  E --> F[Player poise + lag-fair i-frames]
  F --> G[P2 polish: dodge, hitstop, lighting, lock-on, IK, audio API]
```

Related: [[15-Project-Audit|15 Audit]], [[Roadmap|Game roadmap]], [[Next-Steps|Next steps]]
