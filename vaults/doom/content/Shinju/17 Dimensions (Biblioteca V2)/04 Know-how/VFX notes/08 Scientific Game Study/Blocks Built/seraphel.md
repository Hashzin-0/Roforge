---
tags: [roblox, blocks, built]
map: heaven
rarity: 1/50M
place: vfx (122713004485072)
built: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/seraphel.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# seraphel (heaven, 1/50M)

Location: vfx place, `workspace.seraphel` at (900, 60, 1100), far enough from kernel that its green fog doesn't bleed in.

**Concept (imagined, since there's no heaven map):** a radiant gold reliquary cube floating above a sea of clouds.
- God-ray pillars and light curtains pour down from above.
- Two wings made of light-streak beams beat at its sides.
- **Signature:** the six gold face plates part outward with the music's swell (plus an extra kick on beats), exposing the blazing inner heart, then close again. The cube itself transforms (blooms) with the music.
- No halo or magic ring; the wings and light pillars carry the angelic read.

## Recipe sources
All are exact pro recipes, retinted gold (H 0.12, saturation ×0.8), keeping the originals' perceived brightness.

| Part of seraphel | Pro source | Scale |
|---|---|---|
| Inner heart radiance | shared/zenith `shine` 91924863141962 (already warm gold, kept as is) | 0.45 |
| Corner glints | arctic/lucid glint 8030760338 | – |
| Plate frames (6 plates × 4 edges × 2) | arctic/primordial edge pair 1134824633 + 12713360567 | 10/13 |
| Cloud sea (110-stud disc 12 studs below) | arctic/glacier floor-disc stack (115523134792801, 98352485002229, 7216852031, 71698341707535, 78229312553614, 136337532354692, 82789247954467, 13414392494, 88080089224646) | 0.5 |
| Heavenly aura (120 sphere) | glacier `outer aura` (14919880888, 14727016281, 92902605757460, 16867492882) | 0.5 |
| God rays (4 shafts from y+62) | glacier beam 112026818256420 (FaceCamera, W 100→25, C0 -55) | 0.5 |
| Light curtains | glacier 112026818256420 flat ×2 + 103154446443770 wide | 0.5 |
| Wings (2 × 9 feathers × 2 beams) | shared/euphoria streaks 13280050232 + 125488210374229 (FaceCamera off, quads in the wing plane) | 1.7–2.4 |

Totals: 22 emitters, 91 beams. Extents about 120 studs (aura and clouds); the core is 10.

## Music
APM "Eden (60)" **9042076906**: delicately plucked, glowing harp chords. Instrumental, no choir.
- The bloom is driven by smoothed pulse^1.4; beats (> 0.8, rising, 0.45 s cooldown) add an extra plate kick.
- Wing spread, flap speed, beam brightness, the heart light and the spin all follow the music.

## Open points
- The cloud sea reads slightly grey-beige against the vfx place's dark grey sky. Check it on a bright sky.
- The wings read as radiant fans; they could take more feather-like shaping.
