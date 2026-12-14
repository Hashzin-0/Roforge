---
title: Soulslike game notes
date: 2026-10-12
updated: 2026-10-20
tags: [index, soulslike, roblox]
---

# Soulslike game notes

Notes for the Roblox soulslike project (place "soulslike", id 94300832005265). Start here.

## Start here

- Session start: **the only file a session reads up front.** Rules, tools, the pipeline and the current state in one place (it replaced the Handoff and Working agreement notes on 2026-10-20).
- [[Next-Steps|Next steps]]: what is waiting on the user, what to build next, and later ideas.
- [[Roadmap|Roadmap]]: the big-picture build order.

## Systems

**Movement**
- [[Movement-Animations|Movement animations]]: idle, walk, sprint, pivots and crouch.
- [[Jump-and-Landing|Jump and landing]]: jump, running jump, fall and landing clips, the landing skid.
- [[Quickstep-Dodge|Quickstep dodge]]: Ctrl dodge in 8 directions (v3, 65° forward diagonals), stamina, i-frames.
- [[Movement-Sounds|Movement sounds]]: footsteps, landings, dodge and cloth sounds.
- [[Movement-Test-Results|Movement test results]]: measured foot sliding, clipping and snapping.

**Combat**
- [[Combat|Combat]]: the light combo (v2.1 leg-driven footwork), hit detection, server checks, poise, hit reactions, enemy health bars.
- [[VFX-Master-Prompt|VFX master prompt]]: **the user's rules for every effect** (stages, avoid list, test list). Always build with VFX Forge.
- [[VFX Systems|VFX hub]]: **start here for effects.** Style rules, the stage recipe and slash v4 (Blender smear flipbook on the measured swing arcs) and impact v4.
- [[Combat-FX|Combat sound and VFX]]: swing and hit sounds, blade trail, blood, synced to KeyframeMarkers.
- [[Weapons-Longsword|Weapons: longsword]]: the sword model (v2), Elden Ring moveset research, the controls.
- [[Lock-On|Lock-on and training dummies]]: Q target lock, strafing, target switching.

**Other**
- [[Game-Scripts|Other game scripts]]: HUD, stats, camera and where each script lives.

## Guides

- [[Learnings|Learnings]]: animation, physics and scripting lessons. Read before movement or combat work.
- [[Blender-Animation-Pipeline|Blender animation pipeline]]: how clips are made in Blender and brought into Studio.
- [[Publishing-Animations|Publishing the animations]]: uploading clips and the current asset ids.

## Decisions

- [[2026-10-12-ik-generated-gaits|2026-10-12 IK-generated gaits]]: why gaits use leg IK instead of hand keys.

## References

- [[Animation-References|Animation references]]: the user's reference videos and images, and what they want from each.
- [[Elden-Ring-Attack-References|Elden Ring attack references]]: the attack playlist with time codes.
- [[Parry-and-Guard|Parry and guard]]: Elden Ring parry frames, Sekiro deflect window + spam penalty, 3 videos analysed, our RMB design. **Read before parry/guard work.**
- [[Character-Rig|Character rig]]: player avatar = the R15 Man mesh rig (StarterCharacter), proportions vs blocky, rig_man.json for Blender.
- [[Momentum-and-Weight|Momentum and weight]]: physics of heavy swings (momentum, counter-lean, rigid 2H frame), our rig's limits, the clearance checks. Read before any heavy/colossal animation.
- [[Greatsword-Light-Combo|Greatsword light combo]]: batch 2: Elden Ring 2H R1 frame analysis, joint/timing spec, checks, comparison sheet.
- [[Greatsword-Light1-Critique|Greatsword Light 1 critique]]: v10.1 vs ER R1-1 (2026-10-24): timing/pose/path tables, major and minor flaws, the prompt for the animator session.
- [[Greatsword-References|Greatsword]]: the next weapon (ER colossal sword): wiki facts, look, user decisions, `greatsword.py` model and blocking sheet.
- [[Animation-Master-Prompt|Animation master prompt]]: the user's standing brief for every animation task (AAA polish, Inspect → Fix → Test → Improve → Report, biggest problems first, test in gameplay). **Read first.**
- [[Attack-Animation-Study|Attack animation study]]: how other games and animators make attacks (an axe combo, video reference, Ghost of Tsushima, Roblox Skinner and Deepwoken, mocap, Mixamo); the distilled rules. **Read before any attack work.**
- [[Heavy-Attack-References|Heavy attack references]]: Elden Ring heavy and charged frame analysis, the user's sketch and reference sheets, the bug screenshots.
- [[Sword-Animation-Principles|Sword animation principles]]: footwork, timing, edge alignment, and **the heavy-attack rules** (push-off, a natural grip under 60°, the arm on its own side, no freezing).
- [[Sword-Sound-References|Sword sound references]]: 3 sword SFX videos measured (clash, impact, flesh, block, swing, draw, scrape) with recipes for future sounds, and how ours compare.
- [[VFX-References|VFX references]]: slash and hit references and what we took from each.
- [[VFX-Video-Notes|VFX video notes]]: onetupthree's Anatomy of a Slash and Anatomy of a Projectile (crescent taper, impact rules).
- [[VFX-Pack-Study|VFX pack study]]: 7 open-source Roblox VFX packs: how they are built and what fits our style (study only, nothing used).
- Images and comparison sheets live in `references/media/`.

## Research (2026-10-15)

- [[00-Research-Index|Research index]]: Elden Ring and Bloodborne combat, feel, VFX, SFX, netcode and the Roblox/Blender pipeline (16 notes), plus the [[15-Project-Audit|project audit]] and the [[16-Roadmap|research roadmap]] (waiting for approval).

## Code graph (rebuilt 2026-10-17)

- [[_START Animation Map|Animation map]]: **start here when making animations.** "I want to change X" → the function, its line in `soulsanim.py`, its settings, and the check to run before publishing.
- `graph/` holds the Graphify map of `SoulslikeAnim` (291 pages, 15 groups such as Clip Poses, Gait and Quickstep Foot Paths, Attack Builder and Foot-Slide Fix).

