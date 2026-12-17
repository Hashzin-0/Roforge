---
tags: [roblox, blocks, built]
map: arctic
rarity: 1/1M
place: vfx (122713004485072)
built: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/hoarfrost.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# hoarfrost (arctic, 1/1M)

Location: vfx place, `workspace.hoarfrost` at (900, 50, 400). obscura has moved to (900, 50, 300), clear of saythrt's Mega Pack (which spans X -708..780).

**Concept:** a glowing ice cube caught in a permanent blizzard gust. Snow streaks blow diagonally across it, its faces shimmer with frost, cold vapour sinks off it, and its edges and corners glint.

**Haze fit:** light frost mist (ice's fog stack), not dark fog, because that's what suits ice.

## Recipe sources
All are exact copies of the pro recipes. The arctic colours are native, so nothing was retinted.

| Part of hoarfrost | Pro source | Scale |
|---|---|---|
| Core shell | ice `Base`: ForceField #78B3FF. Transparency changed -10 → -1 because -10 blew out into a flat white slab at 8 studs. | – |
| Face frost (6 faces × 3) | ice `Base` surface1/2/3 (13336761812, 11846336638, 13455668887) | 8/3 |
| Core glow | ice `Attachment` 258126401 + 80457496938728 | 8/3 |
| Frost mist (sinks, Accel -0.2) | ice `Part` 6×6×6 fog stack (14735002879, 258126401 ×2, 11355872735 ×2, 80457496938728) on a 16-stud part | 8/3 |
| Blizzard gust | snowstorm `Debris` 8 emitters on a part kept at its original offset and tilt (0, 45, 120) | 8/5.3 |
| Sinking mist | snowstorm `default` aura | 8/5.3 |
| Edges | lucid edge beam 446111271 (w 0.5, Br 4, FaceCamera) | – |
| Corners | lucid glint 8030760338 + sparkle 12713360362 | – |

## Music
"Nordic Mood (c)", APM **1842198852**: solo windbells, instrumental.
- The gust TimeScale, edge brightness, light and spin follow the music's loudness.
- Adaptive peak normalisation, so quiet tracks still drive the full pulse.
