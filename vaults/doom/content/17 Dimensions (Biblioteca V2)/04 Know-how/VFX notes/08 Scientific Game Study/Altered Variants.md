---
tags: [roblox, blocks, variants]
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Altered Variants.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# Altered Variants

Back to [[Block Study]]

Every map folder has an `altered` subfolder:
| Map | Count |
|---|---|
| overworld | 20 |
| shared | 7 |
| dreamland | 16 |
| lava | 18 |
| ocean | 18 |
| void | 24 |
| glitch | 14 |
| cave | 16 |
| arctic | 16 |

Each block has `<name>_inverted` and `<name>_chromatic`.

## _inverted
- The structure is identical (same descendant counts); only the colors are re-hued, and the brightness relationships are kept.
- Blues become salmon/red: lucid 69A5FF → FF7F81, primordial 4274FF → C65C5E, frostbite 7C99FF → FF7C7E. The core tint shifts too (lucid 0D1615 → 221010).
- So the inverted variant is a hue rotation toward red/pink, keeping value and saturation.

## _chromatic
- Identical to the original in color data. The chromatic look is applied at runtime (most likely a hue-cycling script or the game's spawn system).

## When making a new block
- Build the original first. Inverted = recolor every ColorSequence and core color with the same hue shift.
- Chromatic = an exact copy (the runtime handles the color).
