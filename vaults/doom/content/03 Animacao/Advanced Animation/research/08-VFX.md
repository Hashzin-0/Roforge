---
title: VFX
date: 2026-10-15
tags: [research, vfx]
---

# VFX

## Facts

- **[Community]** *Anatomy of a Slash* (onetupthree) builds a slash in four layers:
  - **base:** the overall arc shape;
  - **highlight:** smaller, brighter, the most noticeable part. Its taper says what the weapon is: a dagger thin and "ripping", a longsword an aggressive taper and "slicing";
  - **support:** low-opacity wind and specks, which mustn't outshine the highlight;
  - **impact:** matches the slash elements, has a **long thin element**, and moves along the **slash tangent**.
  - Source: [Anatomy of a Slash](https://www.youtube.com/watch?v=QyI8ZS-G9nw), notes in [[VFX-References|VFX references]].
- **[Measured]** Elden Ring at 1080p: an unbuffed straight sword shows almost no trail; hit effects last about 0.15 s; blood is dark and short.
- **[Official]** Roblox particles ([Particle emitters](https://create.roblox.com/docs/en-us/effects/particle-emitters)):
  - keep the emission rate as low as possible;
  - test at the lowest and highest graphics quality;
  - use transparent PNGs;
  - `LightEmission` 1 hides the dark parts of greyscale textures.
- **[Community]** `:Emit()` bypasses Roblox's automatic graphics-level particle reduction, so burst counts must stay small by design. ([DevForum performance](https://devforum.roblox.com/t/performance-considerations-improvements-and-optimizations-when-making-a-game/817499))
- **[Community]** "An emitter under an Attachment ignores EmissionDirection" was claimed by a third-party page. The **official reference doesn't say so** (it lists EmissionDirection by type only). Unverified; see the check below.

## Our game now

[[Combat-FX|Combat sound and VFX]]:
- **Trails:** two Trails, base (streaky smear) and highlight (thin edge line); light, strong and heavy profiles; on only between SwingStart and SwingEnd.
- **Support:** tip specks, and a wind wisp on strong attacks.
- **Impact:**
  - a thin Beam streak along the tangent;
  - a blood flipbook spurt + drops + mist;
  - dull sparks only on metal and stone;
  - a Highlight flash;
  - lunge dust.
- All textures were rendered in Blender (`vfx.py`). This matches the four-layer recipe.

## What to do

- [x] **Emission direction under an Attachment, verified 2026-10-15 [Measured]:** a part was rotated so its Front pointed screen-right. One particle came from an emitter under its Attachment (red) and one from an emitter on the part itself (green), both with `EmissionDirection = Front`. **Both flew right.** The claim that Attachments ignore EmissionDirection is **false** (at least for an attachment in a rotated part), so our hit emitters spray where intended.
- [ ] Pool the effect parts (reuse holders instead of making new Parts per hit) once enemies make hits frequent. *[Assumption: only needed at scale]*
- [ ] Enemy weapons: a darker trail palette, so you can read whose blade it is.
- [ ] A stance break / riposte: one stronger, still grounded effect (a dark-red burst + dust), used rarely.

- [x] 2026-10-20 slash v2: a cut line that reads from every angle, ground reaction, a glint, an impact flash ([[VFX Systems|VFX hub]]). The packs studied are in [[VFX-Pack-Study|VFX pack study]].

Related: [[05-Hit-Feedback|05]], [[12-Performance-and-Networking|12]]
