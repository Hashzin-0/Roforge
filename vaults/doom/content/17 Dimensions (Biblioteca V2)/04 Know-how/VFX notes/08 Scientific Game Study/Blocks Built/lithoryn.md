---
tags: [roblox, blocks, built]
map: cave
rarity: 1/500M
place: vfx (122713004485072)
built: 2026-11-07
version: 4
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/lithoryn.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# lithoryn (cave, 1/500M), the resonant lattice (v4)

Location: vfx place, `workspace.lithoryn` at (1300, 70, 300).

## Why v4
The user rejected v1 (a wireframe geode starburst) and v3 (a crystal cathedral):
> no real structure, it looks like a big mess … i dont like the crystals shrinking … overdid it with the crystals … try making different stuff with beam work not just copy from other blocks

**Rules taken away:** a clear readable structure; few, strong elements; **original beam rigs** (reuse pro *textures* with their settings, never other blocks' geometry); the music drives light, flow and rotation, **not size**.

## Structure
All geometry is my own rigs:
- **Heart:** a prismatic 14-stud cube (caverna-style ForceField with glow edges, core fog).
- **Octahedron** (r 19, lavender): every edge is a crossed pair of world-space quads (FaceCamera off, widths along two normals perpendicular to the radial direction) using primordial's flow pair 1134824633 / 12713360567, plus a white hairline core (lucid 446111271).
- **Icosahedron** (r 31, cyan, 30 edges): hairline cores plus a crossed soft glow (caverna 14878902953).
- **Cube cage** (r 30, pink, tilted 35.26°/45° so it stands on a corner): crossed soft-glow pairs plus hairlines.
- **Vertical axis:** a hexagonal-bipyramid stalactite above and stalagmite below, both pointing at the heart (crossed flow pairs plus hairlines).
- Vertex glints (lucid 8030760338) on every shell vertex and crystal tip.
- Atmosphere is kept minimal: one caverna cavern haze layer, the violet mist floor (glacier stack, retinted) and the heart fog.
- About 400 beams, holding 126 FPS.

## Music
Mussorgsky "Night on Bald Mountain" (APM **94378917930160**).
- The shells counter-rotate on different axes, speeding up with the music's energy.
- `TextureSpeed` (light flowing along the edges) and brightness follow the music; beats flash.
- **Climax (alignment):** sustained peak → the shells and heart ease (cubic in-out, 1.4 s) to the nearest 90° snap, flare, hold 2.5 s, then release over 2.5 s. 16 s cooldown.
- Test hook: set the model attribute `Align`.
- Nothing shrinks.

## Recipe textures used (settings kept)
- 1134824633 / 12713360567: primordial flow pair
- 446111271: lucid hairline
- 14878902953: caverna glow edge pair
- 8030760338: lucid glint
- caverna `Outer` haze; glacier floor stack (mist)
