---
title: Project audit against the research
date: 2026-10-15
tags: [research, audit]
---

# Project audit (2026-10-15)

Checked by reading the actual scripts, configs and Lighting in Studio, plus today's playtests. ✔ = fine, ⚠ = recommended change, ✖ = missing.

## Fixed today, during this research

| Issue | How it was found | Status |
|---|---|---|
| The 3rd hit sometimes did no damage (server stamina rule ≠ client rule) | reproduced at 40 SP | ✔ fixed + retested ([[Combat-FX|Combat-FX round 3]]) |
| Hits on moving targets rejected (world-position check) | reproduced on the walking dummy | ✔ fixed (part-relative point) + retested |
| The swing sounded like a whip | user + spectrum analysis | ✔ v3 physics-based swings |
| Stale i-frame value (0.3 s) in the Quickstep-Dodge table; the code is 0.4 s | reading notes vs `StatsService` | ✔ note fixed |
| "Emitters under Attachments ignore EmissionDirection" (community claim) | Studio test | ✔ false; our FX are fine |

## Systems

| System | Status | Finding | Research note |
|---|---|---|---|
| Light chain, timing | ✔ | Elden Ring R1 timing measured at 1080p, markers from the blade speed | [[01-Combat-Timing-and-Frame-Data|01]] |
| Input | ✔ | release-based firing + buffered combo clicks (matches the Elden Ring buffer idea; frames not published) | [[01-Combat-Timing-and-Frame-Data|01]] |
| Heavy attack (hold LMB), guard (RMB) | ✖ | not built; their sounds and FX hooks exist | [[01-Combat-Timing-and-Frame-Data|01]], [[09-SFX-and-Audio|09]] |
| Stamina | ✔ | the rule is now consistent; regen 22/s after 1 s | [[02-Stamina-Poise-Stagger|02]] |
| Enemy poise | ⚠ | full reset 3 s after the last hit; Elden Ring is a gradual 13/s after poise/13 s; there is no stance break / riposte | [[02-Stamina-Poise-Stagger|02]] |
| Player poise, hyper armor | ✖ | none (nothing attacks the player yet) | [[02-Stamina-Poise-Stagger|02]] |
| Dodge i-frames | ⚠ | 0.4 s, started when the server gets the dodge; Elden Ring is 0.47–0.5 s; lag-unfair | [[03-Dodge-and-IFrames|03]] |
| Dodge cooldown | ⚠ | a 0.6 s cooldown; Elden Ring uses recovery frames + the buffer | [[03-Dodge-and-IFrames|03]] |
| Hit detection | ✔ | swept spheres (Elden Ring-like sphere/capsule model); server-validated; lag-safe for PvE | [[04-Hit-Detection-and-Netcode|04]] |
| Hit window slack | ⚠ | a fixed ±0.35 s for everyone; could scale with ping | [[04-Hit-Detection-and-Netcode|04]] |
| Hit feedback | ✔ / ⚠ | hitstop 0.07 s for every attack; could scale with weight | [[05-Hit-Feedback|05]] |
| Hit reactions | ✔ | flinch 0.35 s / stagger 0.8 s ≈ Elden Ring weak/heavy stagger | [[06-Enemy-Reactions-and-AI|06]] |
| Enemy AI | ✖ | dummies only | [[06-Enemy-Reactions-and-AI|06]] |
| Lock-on | ✔ / ⚠ | hard lock, flick switching, re-centre; no auto-switch after a kill, no line-of-sight break | [[07-Camera-and-Lock-On|07]] |
| VFX | ✔ | matches the 4-layer slash recipe; textures made in Blender | [[08-VFX|08]] |
| SFX | ✔ / ⚠ | our own, marker-synced, preloaded; uses classic `Sound` (Roblox now recommends the audio objects) | [[09-SFX-and-Audio|09]] |
| Lighting | ⚠ | env scales 1/1 ✔, but Ambient/OutdoorAmbient 70 grey is high (Roblox: lower it with env lighting); bright midday; **Technology unreadable by script: confirm Future** | [[10-Materials-Lighting-Reflections|10]] |
| Sword materials | ✔ | PBR SurfaceAppearance, OpenGL normals, metalness 0/1, tint | [[10-Materials-Lighting-Reflections|10]] |
| Environment materials | ✖ | Baseplate + plastic | [[10-Materials-Lighting-Reflections|10]] |
| Animations published | ✔ fixed 2026-10-15 (73 clips) | `RegisterAnimationClip` only works in Studio; live players see default animations, and remote trails follow a still sword | [[11-Movement-and-Animation|11]], [[13-Roblox-Blender-Pipeline|13]] |
| Foot IK | ✖ | planned (live IKControl) | [[11-Movement-and-Animation|11]] |
| Cosmetic remotes | ⚠ | `HitFX`/`SwingFX` are reliable; they should be `UnreliableRemoteEvent` | [[12-Performance-and-Networking|12]] |
| Streaming | ✔ | StreamingEnabled is on | [[12-Performance-and-Networking|12]] |
| Notes consistency | ⚠ | `Next-Steps.md` still says "build the map first" while the Roadmap says map later (found at session start) | — |

Related: [[16-Roadmap|Roadmap]]
