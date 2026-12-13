---
tags: [roblox, maps, guide]
place: scientific game (85434782814349)
studied: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Maps/Map Building.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# Map Building: how scientific game builds its maps

Back to [[Block Study]] · Maps: [[Overworld Map]] · [[Void Map]]

## Shared structure
- Each map is a top-level container in `workspace` (`overworld`, `Map` for the Void), placed **far apart** in the same place: the overworld is around (0, 740, 1500) and the Void around (-6870, 76, -1244).
- Each map carries the same lobby kit: `Spawns`, `SpawnArea` (a big flat plate, **the block spawn zone**), `Leaderboards`, `Workers`, `Gears`, `icons`, `ThreeDTextObject`.
- **Lighting per map:** the overworld keeps its preset in `overworld.Lighting` (Sky + Atmosphere + Bloom + ColorCorrection + Blur + DoF). The Void's preset lives in `game.Lighting` itself. Server events (`ReplicatedStorage.Events`) each carry their own Atmosphere preset that swaps the mood.
- No Terrain anywhere. Everything is Parts and MeshParts, anchored, in flat folders.
- All scripts in this place are decompile stubs, so the map-switching logic isn't readable.

## Comparison
| | Overworld | Void |
|---|---|---|
| Mood | Calm forest valley, sunset sky | Floating dark crown in magenta haze |
| Geometry | Blocks: Slate bodies + Grass caps, part-built trees | One rock mesh × about 5100 |
| Palette | Muted greens, browns, greys | Near-black value steps + Neon blue/purple |
| Glow | 16 PointLights, lanterns, campfire | 1240 Neon lotus petals + Bloom 1.25 |
| Particles | 136 leaf emitters (1 per tree), lantern embers | **None** |
| Atmosphere | Density 0.30, neutral grey, Haze 0 | Density 0.38, #d503ff, Haze 6.74, Glare 5.17 |
| Colour grading | Saturation +0.4 | Tint #e9d7ff |
| Scale | ≈ 600 × 400 play pocket inside a 5600-stud backdrop | ≈ 1200-stud island |

## Rules to reuse (for new maps or for blocks that must fit a map)
1. **Backdrop first:** a small playable pocket enclosed by huge silhouettes (mountains or spires) makes the map feel endless for cheap.
2. **One material language per map:** one rock primitive or mesh reused with scale, rotation and tiny value shifts.
3. **Mood comes from Atmosphere + grading**, not particles. Colour, Haze and Glare set the map's identity; events swap only the Atmosphere.
4. **Glow budget:** Neon + Bloom instead of lights or emitters; a few PointLights only where players stand (shops).
5. **Cheap life:** low-rate ambient emitters attached to props (one leaf emitter per tree), never a global system.
6. **Block fit:** blocks for the Void should read against **black rock + magenta haze**, so use bright cores and LE ≥ 0.5 edges. Overworld blocks sit in a muted green valley with saturation +0.4, so they need warm or bright accents to stand out.

## Built from this study
- **Starless Reach** (2026-11-23): a new Void map in the vfx place at `workspace.VoidMap` (0, 300, 6000), using the same rock and lotus meshes. Zones: spawn arrival → hex block plateau → Hanging Heart crater (hero), Needle Forest (W), Lotus Terraces (E), Rift + Voidfalls + stone bridge (N), Shattered Arch shelf, floating isles, backdrop colossi. Builder `ServerStorage.VoidMapKit`.
- Lesson: hexagons made of 3 overlapping boxes z-fight on their shared top face. Build them as a box plus 4 WedgeParts instead.
