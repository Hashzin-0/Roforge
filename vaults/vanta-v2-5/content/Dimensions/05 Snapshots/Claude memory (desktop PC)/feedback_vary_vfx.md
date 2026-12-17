---
name: feedback-vary-vfx
description: "Don't keep reusing the same sunburst/rays effect on every UI; each design needs its own VFX vocabulary"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-11-06T03:30:47.666Z
---

The user (2026-10-26, run-recap redesign) said: "stop reusing rays over and over again you need to expand and try to use different one".

**Why:** sunburst rays (HUDButtonFX Sunburst, BURST_GOLD) are already on the banners, difficulty picker and HUD buttons, so they read as a crutch.

**Same for kit effects (2026-11-05, Roll-screen runs):** "why does it keep recycling the same vfx, just seen the same circles and line from it", then "it doesnt have to avoid it, but its legit using it in every vfx and its making it look recycled".
- The cause was mostly my briefs. Every one named broken rings, ring pulses and needle sparks, and attached the gunfire frame (rings and needles) as the style reference.
- The kit's BUILDER_REF also mentions rings 87 times.
- Fix: the kit's `taste_shared` now says rings and needles are allowed, but only where they are clearly the best fit, at most one ring-type element per effect, never as filler. The briefs name shapes drawn from each moment (coins, gems, molten droplets, light shafts, bolts).
- **Write briefs that way.** Don't paste the old "clean-anime family: needle sparks, broken rings" clause or the b-mob gunfire frame into new briefs.

**How to apply:** when a UI gets VFX, pick effects that fit its theme and differ between options. Examples: marquee bulbs, chromatic glitch, confetti, bubbles/ripples, coin fountain, starfield, shooting stars, square shockwaves, scanline sweeps. Use rays only when they are the clear best fit. Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_living_fx|feedback-living-fx]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_show_visual_options|dimensions-show-visual-options]].
