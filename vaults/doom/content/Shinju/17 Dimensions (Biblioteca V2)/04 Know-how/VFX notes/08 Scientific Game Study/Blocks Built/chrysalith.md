---
tags: [roblox, blocks, built]
map: overworld
rarity: 1/10M
place: block rate 99 (PiotrHaka's Place 11072026_2)
built: 2026-11-08
status: built, waiting on user verdict
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/chrysalith.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# chrysalith (overworld, 1/10M), the monarch

Location: `ReplicatedStorage.Assets.Blocks.chrysalith`. BlockConfig: `odds = 10000000`, `cash = 5000000000`, `spawnHeight = 23`, `maps = { "Overworld" }`. Recipes: `ServerStorage.ChrysalithRecipes`, plus `NoctifloraRecipes`, `VoidRecipes` and `OverworldRecipes`. Attributes: `IndexRadius = 42`, `AccentColor = #ffb545`.

**Concept:** a jade cube with gold edges (a real monarch chrysalis is jade with gold) wearing huge amber monarch wings, inside an emerald nebula, with small butterflies orbiting it.

**No event.** Pure loop, as the user asked: it floats, spins, flaps, and the butterflies orbit. See [[Block Rules]].

## Structure
314 beams, 114 emitters, 870 descendants. 216 FPS in Studio.

| Piece | Build |
|---|---|
| `Heart.Core` | Solid Neon #0f6a49, 8.8 studs, gold edges exactly on the corners |
| Antennae | Single bézier each with a glint tip |
| `Wings` | 4 hinge parts (Upper/Lower × L/R). Upper 8 cells, lower 7 |
| `Orbiters` | 6 small butterflies: body part + 2 wing hinges, tilted orbits r 30–41 |
| `Atmosphere` | Contrast, Emit2, Fog, NebulaA, Air, Canopy |
| Music | APM "Nature's Metamorphosis Alternate 1" **9038269645** (symphony orchestra) |

## Wing recipe (what finally worked)
- **Membrane, never solid:** per cell, a sheetDust shade (LE 0), glow tile, euphoria sheen and star sheet. All translucent. Cells are one tapered beam each, since a wedge is exactly what linear Width gives.
- **One smooth bézier** for the whole outer rim and the inset dark band + pale dots. Per-cell chord segments made a saw-tooth edge.
- Gold line veins on every spoke.
- Scale dust: lifeSparkle + glint at 0.72 of each cell.

## Motion
Hinges and orbiters by `BulkMoveTo`. Music drives spin, flap speed, orbit speed and light pulses only.

## User feedback during the build
1. Flat opaque orange cells: "i dont like the solid wings". Translucent layered membranes fixed it.
2. "it also looks empty", twice. Needs a visible nebula, not low-brightness haze.
3. Black fog blob came back. Removed the negative-LE cloud entirely and used mid-value emerald (#1f8a55) alpha instead.
4. "the nebula could use some more work": it leaned up in a plume. Moved the rising host down 12 studs and added non-rising sphere layers.
5. "a lil too bright": dimmed glow, sparkles and nebula by about 40%.
6. Orbiters started as giant pinwheels. Keep orbiters small (size about 0.5).

## Verified
Play test at real spawn height: lowest wing point y 7.4 over platform top y 2, spinning, music playing, no script errors.

## Not verified
Seen from one camera angle only, and the user hasn't given a final verdict.
