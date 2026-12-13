---
tags: [dev-team, role, level-design]
skill: world-builder
updated: 2026-10-24
---
# world-builder

Back to [[Dev Team]] · works with [[game-designer]] · [[performance-engineer]] · [[vfx-audio-artist]]

**Owns spaces that guide, pace and delight, and that stream well on phones.**

Skill files: [[world-builder Skill|SKILL]] · [[level-design]] · [[environment-video-study]]

Builds with `roblox-building` and `roblox-blocky-builds` (Nullwave style, KFKit). See Nullwave Work Method.

## What was studied
- **The Level Design Book:** blockout, metrics, wayfinding, composition, playtesting.
- **Roblox docs on environment:** lighting, atmosphere, post-processing, terrain, materials, SurfaceAppearance, texture specs, streaming and streaming techniques.
- **Roblox case studies:** "Assemble modular environments", *Beyond the Dark* architecture, *Duvall Drive* soundscapes.
- **Talk list:**
  - Shaver & Yang, "Invisible Intuition"
  - Bellard, "Spatial Cinematography"
  - "Modular Level Design of Fallout 4"
  - Scott Rogers, "Disneyland"
- **37 environment build videos (2026-10-24):** NecromancerGS's Deepwoken series, Kingkade 3D, DatBoiEle, Ice Guy, BONES, cafune7, RoBuilder and others. Per-video notes are in [[environment-video-study]].

## Key lessons
1. **Block out with a scale figure.** Walls 150–200% of the figure's height, halls at least 2× its width. Playtest in-engine with gravity: "99% of the time, your blockout will not survive a playtest."
2. **Build a metrics zoo** (jump gaps, step heights, door sizes) from the game's real WalkSpeed and JumpPower.
3. **Wayfinding, from subtle to direct.** Lighting and colour work on about 40% of players, breadcrumbs or "weenies" on about 80%, barriers and HUD markers on about 95%. Start subtle and add aids where playtests show players getting lost.
4. **Spawn should face a landmark.** Players don't look up unless something draws the eye.
5. **Modular kits:**
   - Use a stud grid (7.5 or 16) with consistent pivots.
   - Make every piece a **Package**.
   - Trim sheets covered about 90% of *Beyond the Dark*.
6. **Lighting is moving to `LightingStyle`** (Realistic or Soft) and `PrioritizeLightingQuality`. Raise EnvironmentDiffuse and Specular scale and lower Ambient.
7. **Streaming:**
   - TargetRadius above MinRadius.
   - Make scripted models Atomic and set static models to SLIM.
   - Call `RequestStreamAroundAsync` before teleports.
   - Sounds and prompts stop when their parts stream out.
8. **"The grass is always greener":** a more interesting sound in the distance pulls exploration.
9. **From the 2026-10-24 videos** (🟡 until Vanta approves):
   - Plan big maps as a drawn map, then an asset list, then height slabs, then pink placeholders.
   - Use colour-coded blockouts and name parts by texture group.
   - Build modular segments and bake them when final.
   - Don't lock terrain to the X/Y/Z planes, but keep fight floors flat.
   - Add ins and outs and something bigger than the player. Background terrain gets B-minus effort.
   - Do the lighting after the first chunk is built, and revisit it.

## Applies to Vanta's projects
- Nullwave already has district and route planning (Forest Districts & Routes).
- Add metrics-zoo numbers and wayfinding aids to each zone note.
- IdleOff Sproutfall Town follows the hub recipe (spawn → shops → portals).
