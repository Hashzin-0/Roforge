---
tags: [roblox, blocks, checklist]
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Build Checklist.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# Build Checklist (new block)

Follow [[Block Rules]] first. References: [[Beam Work]] · [[Block Anatomy]] · [[Motion and Constraints]] · [[Block Catalog]]

1. **Concept fits the map** (arctic = ice/aurora, lava = fire/blood, void = cosmic, cave = crystal/rock, glitch = digital, ocean = water/bio-light, overworld = nature, dreamland = surreal).
   - Apex blocks tell a small story (caverna = a mine, sacrinare = a sacrifice).
2. **Size by tier**: 4 (low) → 6–10 (high) → 12–30 (apex). Extended VFX should reach 2–10× the core.
3. **Core**: an invisible `Base` (anchored, the PrimaryPart), plus a visible core that is a ForceField shell, dark Neon glass, or nothing (the cube drawn by beams or edge meshes). Never a textured core.
4. **Palette**: one dominant hue with 2–3 close shades. Add a contrast dark (navy or black) on mid tiers and up. Multi-stop gradients only at apex.
5. **Hierarchy**: named role groups (Core, Corners ×8, Surface ×6, Shards, Ring, Atmosphere, Outer, Spinners). Nest attachments so groups move as units.
6. **Beams first** (High and up): edge outline → face lattice → silhouette element (shards, arcs, curtains) → accents (streaks, arcs, constellations). Reuse texture ids from [[Beam Work]].
7. **Particles**: haze (negative Z) → contrast fog (LE 0) → mid body → sparkles per corner → streaks → a spawn burst (rate 0).
8. **ZOffset**: give each role its own layer, and keep the layers distinct.
9. **Motion**: Cylindrical motor hubs with welded orbiters; mix 2–3 speeds with counter-rotation; Prismatic plus Align for floaty lag.
10. **Light**: 1 PointLight in the core color (br 2 → 9+ as the tier goes up); optionally a Highlight outline.
11. **Variants**: make `_inverted` (red/pink hue shift) and `_chromatic` (copy) in `altered`.
12. **Quality pass**: check it in bright daylight and on a dark map. Look for hard beam ends, blown-out sheets, and flicker from equal ZOffsets.


13. **Hero check:** the cube reads first from normal distance, with its top half clear of structure. Edges sit exactly on the core with tiny ZOffsets (see [[Beam Work]]), and stay steady while it spins.
14. **Fullness check:** atmosphere is in before anyone sees the block. Dark fog isn't a black blob on the floor and doesn't dim the cube (see [[Fog and Haze]]).
