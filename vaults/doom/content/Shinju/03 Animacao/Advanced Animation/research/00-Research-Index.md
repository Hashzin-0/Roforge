---
title: Research index (soulslike design)
date: 2026-10-15
tags: [research, index]
---

# Research: what makes Elden Ring and Bloodborne feel the way they do, and what our game should take

The user asked for this on 2026-10-15: "study everything needed to make my Roblox game feel polished and immersive", with Elden Ring and Bloodborne as references, at the "very deep" level. Each note gives:

1. **Facts.** Every claim carries a confidence label (see below).
2. **Our game now:** what our scripts and clips actually do, read from the project, not assumed.
3. **What to do:** practical guidance and a checklist.

The [[16-Roadmap|Roadmap]] turns all of it into a prioritized list for the user to approve.

## Confidence labels (used in every note)

| Label | Meaning |
|---|---|
| **[Official]** | Roblox documentation, FromSoftware / Bandai Namco publications |
| **[Wiki]** | Well-tested community wikis (eldenring.wiki.gg, Fextralife, Souls Modding Wiki), cross-checked where possible |
| **[Measured]** | We measured it ourselves: 1080p video frame analysis, Blender, Studio playtests |
| **[Community]** | Forums, DevForum, Steam, guides. Plausible but unverified |
| **[Assumption]** | Our reasoning or a design opinion, not a sourced fact |

## Map

```mermaid
graph TD
  I[Research index] --> T[01 Timing & frame data]
  I --> P[02 Stamina, poise, stagger]
  I --> D[03 Dodge & i-frames]
  I --> H[04 Hit detection & netcode]
  I --> F[05 Hit feedback]
  I --> E[06 Enemy reactions & AI]
  I --> C[07 Camera & lock-on]
  I --> V[08 VFX]
  I --> S[09 SFX & audio]
  I --> M[10 Materials, lighting, reflections]
  I --> A[11 Movement & animation]
  I --> PF[12 Performance & networking]
  I --> W[13 Roblox + Blender pipeline]
  I --> B[14 Bloodborne lessons]
  T & P & D & H & F & E & C & V & S & M & A & PF & W & B --> AU[15 Project audit]
  AU --> R[16 Roadmap]
```

## Notes

- [[01-Combat-Timing-and-Frame-Data|01 Combat timing and frame data]]: startup, active and recovery; the Elden Ring straight-sword moveset measured at 1080p; input buffering; commitment.
- [[02-Stamina-Poise-Stagger|02 Stamina, poise and stagger]]: poise breakpoints, enemy stance regeneration, stagger tiers, hyperarmor.
- [[03-Dodge-and-IFrames|03 Dodge and i-frames]]: roll and quickstep i-frames, equip load, and our quickstep compared.
- [[04-Hit-Detection-and-Netcode|04 Hit detection, hitboxes and netcode]]: Elden Ring's sphere and capsule hitboxes, Roblox spatial queries, lag compensation, our system.
- [[05-Hit-Feedback|05 Hit feedback]]: hitstop, screen shake, flash, sound, the "juice" research and its limits.
- [[06-Enemy-Reactions-and-AI|06 Enemy reactions and AI]]: flinch, stagger, knockdown, telegraphs, delayed attacks, punish windows.
- [[07-Camera-and-Lock-On|07 Camera and lock-on]]: hard lock, target selection, re-centring, switching.
- [[08-VFX|08 VFX]]: the anatomy of a slash, impact design, Roblox particle rules.
- [[09-SFX-and-Audio|09 SFX and audio]]: swing physics, impact layering, Roblox's new audio API.
- [[10-Materials-Lighting-Reflections|10 Materials, lighting and reflections]]: PBR, SurfaceAppearance, Future lighting, environment specular.
- [[11-Movement-and-Animation|11 Movement and animation]]: markers, priorities and blending, IK, root motion on Roblox.
- [[12-Performance-and-Networking|12 Performance and networking]]: unreliable remotes, rate limits, particles, streaming.
- [[13-Roblox-Blender-Pipeline|13 Roblox + Blender pipeline]]: animation ownership and publishing, KeyframeMarkers, PBR textures.
- [[14-Bloodborne-Lessons|14 Bloodborne lessons]]: rally (regain), aggression, visceral attacks, quickstep.
- [[15-Project-Audit|15 Project audit]]: every system in our game checked against the research.
- [[16-Roadmap|16 Roadmap]]: prioritized. **Nothing in it is implemented until the user approves it.**

## Limits of this research (stated honestly)

- FromSoftware publishes almost no technical detail. Internal numbers come from community wikis and modding (datamined params), and are labelled [Wiki].
- The Elden Ring timing tables here are **our own 1080p video measurements**. The videos run at 30 fps and the motion detection is approximate (±1–2 frames), so they're labelled [Measured] with that tolerance.
- No source gave Elden Ring's input-buffer length in frames, its hitstop values, or Bloodborne quickstep i-frames. Those gaps are marked "not found".
- Some search hits were low-quality or AI-written aggregator pages. They were dropped and aren't cited.

Related: [[INDEX|INDEX]], [[Roadmap|Roadmap (game)]], [[Learnings|Learnings]]
