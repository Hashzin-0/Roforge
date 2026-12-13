---
tags: [roblox, blocks, built]
map: void
rarity: 1/15M
place: vfx (122713004485072)
built: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/singulith.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# singulith (void, 1/15M), the gravity well

Location: vfx place, `workspace.singulith` at (1300, 70, 700).

**Concept:** a black event-horizon cube floats above a **warped spacetime grid**, an 11×11 lattice of light-lines bent down into a deep well beneath it. Three accretion streams sweep into the throat. The music moves the fabric of space itself:
- Every beat sends a gravitational-wave ripple outward across the grid (a displacement wave, not a ring object).
- The music's energy deepens the well and speeds up the inflow and the light flow.
- Nothing shrinks.

## Original beam rigs
- Grid and streams are **smooth bézier chains**. Each node's attachment Axis follows the chain tangent (recomputed every frame) and each segment's CurveSize is length ÷ 3, so there are no kinks.
- Cube edges are crossed world-space quad pairs (primordial flow textures) plus a hairline core (lucid 446111271).

## Feedback applied during the build
1. **Chunky beams:** were straight polyline segments and too thick → smooth bézier chains, thinner widths, Segments 20.
2. **Not smooth / weird motion:** the fabric updated at 30 Hz and ripples had hard fronts → updates every frame, raised-cosine ripple shape, 0.35 s fade-in, squared decay. Measured max node step: 0.003 studs per frame.
3. **Ring look:** the streams wound five times and looked like concentric rings → 1.25-turn open arms with a uniform swirl (no radial wind-up).
4. **Too similar to obscura:** obscura's violet, its quantumyx nebula and its black-cube feel → icy blue-white starlight palette plus **void/andromeda's galaxy fog disc** (blue fog 14124153904, black LE -5 fog 14124153904 / 11389369395, golden core 11389369395, star dust 14590086212; exact settings, scale 1).

## Music
APM "Back to the Coast (a 60)" **9038565303**: chilling guitar textures over a hollow, airy drone, instrumental.

About 620 beams, roughly 70 FPS in Studio.
