---
tags: [roblox, blocks, built]
map: matrix
rarity: 1/10M
place: vfx (122713004485072)
built: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/kernel.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# kernel (matrix, 1/10M)

Location: vfx place, `workspace.kernel` at (900, 60, 600). Recipe data lives in `ServerStorage.KernelRecipes`.

The scientific game has no "matrix" map folder, so I used **glitch**, the digital map, as the reference.

**Concept:** a green Matrix code cube with miniature copies of itself orbiting it. On each music beat the minis **glitch-jump** to new orbit positions, the core jitters, and datamosh frames burst from the core. The signature mechanic is duplication plus glitch, driven by the music.

**Tier fit (10M = "where it kicks in"):**
- 12-stud core; the data fog is about 90 studs wide and the lightning sphere about 117.
- 134 emitters, 216 beams, 6+ systems.

## Recipe sources
All are exact pro recipes, retinted to green (H 0.36) and scaled ×0.807 (12 ÷ 14.87).

| Part of kernel | Pro source |
|---|---|
| Core, shells, code | glitch/cyberspace `Base`, `MeshPart` shells (circuit 17096211053, 15414274468, pulses 10198439352, digits 84675755286036), `core`, `core.fog` |
| Edges (12 × 6) | cyberspace beamA 15811402156, beamB 14050898403, black 17635258784, grid 123310848, signal 17280363388, signal2 129213416522992 |
| Corners and faces | cyberspace ba (8315471743, 14590086212, 11414312820) and to (1178029070) |
| Data fog | cyberspace `box` Disc stack (104123573384505, 12656840930, 13927257008, 15011474319, 12363817944, 14050526759) |
| Lightning sphere | cyberspace big Ball (14050078974, 87160246794036, 12800313158 …) |
| Radial streams | cyberspace big Cylinder (15989904878, 14199216697, 133233752236379) |
| Datamosh frames | glitch/noise broken framebuffer set (white, Enabled=false, `Emit` on each beat) |
| Mini kernels | 4 × 2.4-stud cubes with cyberspace grid/signal2/black edges, ba2 corners and digits |

## Music
APM "Robot Army (a 60)" **9042163002**: driven electronica, hard beats, analogue synths, instrumental.
- Beat detection: smoothed loudness divided by an adaptive peak; a beat fires above 0.82 when rising, with a 0.32 s cooldown.
- Each beat triggers the glitch-jump, the datamosh burst and the core jitter.
- Edges and light pulse with the music; spin speeds up on loud passages.

## Lessons
- **Retinting must preserve luminance.** Blue→green at the same saturation and value came out about 1.8× brighter and washed the whole screen green. Scale the RGB by lum(original) ÷ lum(new).
- Big pro exports (60 KB) were too large to pass through; I compressed them by de-duplicating per-face copies (`dirs`) and stripping default values, then stored them as a ModuleScript via multi_edit. HttpService to localhost is blocked.
