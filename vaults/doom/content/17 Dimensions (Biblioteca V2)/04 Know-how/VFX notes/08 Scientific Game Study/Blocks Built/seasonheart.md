---
tags: [roblox, blocks, built]
map: overworld
rarity: 1/25K
place: block rate 99 (PiotrHaka's Place 11072026_2)
built: 2026-11-08
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/seasonheart.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# seasonheart (overworld only, 1/25K)

**Concept:** a whole year passes inside the block. A beam-built sapling (smooth crossed-pair trunk and branches made from life streak and light, plus evergreen leaf beams) sits on a 7-stud dark core.
- A 48 s server-synced year: spring, summer, autumn, winter.
- Every emitter and beam is **hue-shifted with luminance preserved** per season (deltas 0 / +25 / −95 / +78).
- Leaves grow in spring, fall in autumn and are gone in winter. The leaf-fall rate rises in autumn; flakes and seeds rise in winter.
- The climax is a gust: leaves, seeds and flakes burst out.

| Part | Pro source | Scale |
|---|---|---|
| Faces (×6) | life surface3 puff, Leaf orb, Sparkle2 star. Life `surface1` flame and the B5 sparkle were removed because they blew out. | 1.44 |
| Ground fog | evergreen curls, cloud, seeds, leaf fall (host 25×1×25) | 0.42 |
| Contrast and flares | viridian d1/d3/f1/fb1/d4/d3 flakes | 1.75 |
| Mist cylinder | viridian f1/sh1/fb1/d1 (host 12) | 0.95 |
| Corner droplets | evergreen droplet ×8 | 1.6 |

- Music: APM "A Winter's Story" **1842371526** (small orchestra, instrumental).
- **Lesson:** luminance-preserving shifts of bright greens into orange land near white, so keep the number of additive face layers low.
- Test hook: the `SeasonOffset` attribute (seconds).
