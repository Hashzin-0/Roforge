---
tags: [roblox, blocks, built]
map: void
rarity: 1/1M
place: vfx (122713004485072)
built: 2026-11-07
revamped: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/obscura.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# obscura (void, 1/1M), revamped in the vfx place

Location: **vfx place, `workspace.obscura` at (300, 50, 300)**. The first version (`scientific game: ReplicatedStorage.Blocks.void.obscura`) was rejected: its fog looked terrible because I mixed pro textures with my own settings.

References: [[Rarity Tiers]] · [[Fog and Haze]] · [[Beam Work]]

## Rule learned
**Every texture keeps its own pro settings.** Every emitter, beam and trail here is a full copy of a pro recipe, exported property by property with a serializer. The only changes:
- Hue-shifted to one violet (H 0.72, keeping saturation and value), the same technique as the `_inverted` variants.
- Uniform size/speed scaling to the block's size (factor = new size ÷ source size), with the emitter part scaled by the same factor.

**Haze must fit the block.** Not every block uses soft haze. Obscura is a void cube, so it uses quantumyx's rising dark-violet **nebula** (wispy, with debris), not soft glow fog.

## Recipe sources
| Part of obscura | Pro source | Scale |
|---|---|---|
| Edge beams (12 × 2) | primordial `Corners` beams 1134824633 (Br 5, Speed 1) + 12713360567 (Br 1, Speed -1) | – |
| Corner star streams (8 × 3: Top/Front/Right) | primordial `Corners` emitter 12364323338 | – |
| Face sheens (6 × 2) | primordial `Surface` 1525327413 + `Surface2` 8214516993 | 8/13 |
| Core glow | primordial `Core` Glow / Shine / Aura / DarkMist | 8/13 |
| Inner stars + focal star | nova `Core.Stars` (burst, Drag 20), `Core.Star`, `Base.Stars` | – |
| Nebula haze | quantumyx `Emitter2` bf1 / bf2 / bf3 / f1 / f2 / d1 / d2 on a 42×49×42 part (90×105×90 × 8/17) | 8/17 |
| Moon glow | nova `StarBeams` Star + Flare | ×2.4 |
| Moon tails | galactic_rift trail pair 84602675897225 + 17561586543 | Brightness 0.25 → 1, since they were invisible at 0.25 |

## Structure
- `Base`: invisible 8-stud root.
- `Core`: Neon #110C1C, T 0.5. Spins on a tilted axis at 0.35 rad/s.
- `Nebula`: invisible emitter part. Floats with the block but doesn't spin.
- `Moons`: 3 shards on tilted orbits.
- `Motion`: Script, RunContext Client, with a workspace guard and BulkMoveTo. Float ±0.6.
- Totals: 56 emitters, 24 beams, 6 trails.

## Music
APM "Illusions" **1842297253**: "mysterious ascending and descending synthesizer effects", instrumental.
- Spin speed, edge and core brightness, and nebula TimeScale follow the music.
- Adaptive peak normalisation.
- Moved to (900, 50, 300).

## Open points
- The moons read subtly against the dark nebula. They could use a stronger pro shard recipe.
