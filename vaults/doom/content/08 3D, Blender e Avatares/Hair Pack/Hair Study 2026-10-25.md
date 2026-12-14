---
tags: [hair, study, fades, animation, physics]
updated: 2026-10-25
---
# Hair study — fades and how hair moves

Back to [[Hair Pack]]

Vanta (2026-10-25): "re-do all the hairs, look at haircut videos, and watch videos to study how hair actually moves. those hairs with the fades don't look accurate, and the fades are bad it covers half the head."

Videos were pulled with yt-dlp (needs `--js-runtimes node --remote-components ejs:github` on this PC now) and read as contact sheets; audio skipped.

| Video | What it taught |
|---|---|
| [Skin Fade step by step](https://www.youtube.com/watch?v=T9iOlD5fojs) | bald line first, then guidelines ~½ inch apart, blended up to the top; crisp line-up |
| [Perfect Skin Fade in 6 min](https://www.youtube.com/watch?v=JJBK1l-S6Ws) | zero line all round at ear-top height, #1 band, blend into #2 about 2–2½ in up |
| [How to cut a HighTop fade](https://www.youtube.com/watch?v=T3NK8V1D9iQ) | fade runs right up under a flat, slightly rounded block; sharp front line-up |
| [2 strand twist + low taper](https://www.youtube.com/watch?v=Ccd6suyVxGA) | finished twists hang and fall forward/sideways, springy clumps |
| [Hair secondary animation reference](https://www.youtube.com/watch?v=mW28_1Grs8Q) | bob flares out on a fast head turn, tips lag, 2–3 overshoots, settles |
| [Running with long hair braid](https://www.youtube.com/watch?v=0fGhw96hI0U) | braid pendulums side to side and bounces with each stride |
| [Slow-mo ponytail walk](https://www.youtube.com/watch?v=Lh0ZmxP9Dvk) | ponytail swings across the back on every step, S-curve down the tail |
| [Running, wind in hair](https://www.youtube.com/watch?v=K9knR3lsE-I) | running hair streams back and lifts, keeps fluttering |
| [Animate hair & fur in wind](https://www.youtube.com/watch?v=FdrnsmDNOwY) | wave principle: root leads, tip follows; direction changes travel root → tip |
| Roblox SmartBone clips ([1](https://www.youtube.com/watch?v=pFdIK40DRCo), [2](https://www.youtube.com/watch?v=g_5U3399P5k)) | in-game target: clumps bounce on landing and run, short hair barely moves |

![[fade_skin_lineup.webp]]
![[fade_hightop.webp]]
![[motion_ponytail_walk.webp]]
![[motion_wave_principle.webp]]

## Fades — what was wrong and the fix
- **Wrong:** the fade was an opaque dark sheet from eye level to the crown. Roblox ignores the alpha of an imported MeshPart `TextureID`, so the gradient never showed.
- **Fix in Roblox:** fade parts get a `SurfaceAppearance` (ColorMap = the imported texture, `AlphaMode = Transparency`). `HairImportTool` does this automatically.
- **Fix in shape** (`fade_line(kind)` in `src/styles.py`):
  - bald line at ear-top height (low −6°, mid +4°, high +14° elevation on the R6 head);
  - drops behind the ear to the nape for low/drop fades;
  - sideburns down to −12°;
  - a crisp front edge at the temples, which works as the line-up.
- **Gradient band:** 34° (≈ the 2–2½ in a barber blends over). The lower 70% of the band is the alpha ramp (`ramp^2.2`, fine stubble grain); above it is #1-guard short hair at ~85% alpha so a little scalp still shows.
- **Top hair** on fade styles now starts at the parietal ridge (sides 38–44°) instead of covering the temples.

## Motion — what changed in `HairPhysics`
- **Footstep pendulum:** while moving, a side-to-side + bounce force at step rate (≈1.1 Hz + speed × 0.045), scaled by speed.
- **Turn flare:** radial outward force ∝ yaw-spin² × radius, so bobs, manes and curls fan out on fast turns.
- **Wave down the lock:** each bone's target subtracts 45% of its parent's bend, giving the S-curve and root→tip delay.
- **Drag trimmed** (gain 0.075 → 0.055): long hair trails ≈45° when running instead of streaming flat.
- **Smaller clumps:** back/side groups split into 60° sectors and one chain per side lock, so clumps move independently.
- **Bug fixed:** the character's own Animator was resetting every hair bone each frame. The sim now runs on `RunService.PreSimulation` (after animation). NaN guard added for a still head.
- **Measured in Studio:** idle 2–4° per bone; running 16–44° with a visible step rhythm (High Ponytail).
