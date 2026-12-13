---
tags: [reference, fog, presets]
---
# Fog Presets Fog1–Fog5 (vfx place)

The user left five haze presets in the **vfx place** (122713004485072) workspace (2026-11-23) for me to study and reuse. They said "Fork 1, Fork 2…" but the folders are named **Fog1–Fog5**. **Clone them; never edit the originals.** Scale part sizes, emitter Size/Speed, attachment positions and beam widths together.

Related: [[Fog Haze and Atmosphere]] · [[Readable Composition]] · [[Case Studies - Void Top Tier#Event Horizon 1-500M]]

| Preset | Original name | Host | What it is | Good for |
|---|---|---|---|---|
| **Fog1** | `Rising Outer Aura` | Part 122×62×62, RightVector = down | red rising fog column: a Disc Surface on the Right face fires particles up at 40–300 speed, with an LE −5 black flipbook, LE −5 dark fog and debris | jets and updrafts. Orient RightVector = −direction. For a downward copy negate Acceleration. |
| **Fog2** | `VFX` | 4 ForceField MeshParts 133–205 | huge magenta nebula sphere with a dark contrast vignette (Light4 LE −15), ~54 emitters at ZOffset −56…−64, 12 axial ray beams | a ready-made 500M atmosphere |
| **Fog3** | `Big FF Cube` | 37 cube | burning cube faces: Box Surface per face, LE −2.5 dark flames + LE 1 flame/sparks | a core face stack: clone the part slightly larger than the core and tint |
| **Fog4** | `SpinnerFog` Em1 | 90 sphere | blue speckle dust cloud (VPerp d5/d3, FC fog f1–f3, VPar streaks) | flatten the part (e.g. 290×16×290) → a disc (accretion disc) |
| **Fog5** | `2.Particle.Em3` | 30 sphere | orange outward-blasting ember dust sphere (speed 30–50) | a corona |

## How Event Horizon used them
- **Fog3** plasma faces on the black singularity cube; **Fog5** as the corona.
- **Fog4** dust flattened to 290 (violet) + 150 (hot rose) for the tilted accretion disc (13°/−7°).
- **Fog1** haze in the polar jets (with 8-beam twisted columns + spine glow + Fog2 LineEffect streaks).
- **Fog2** nebula ×1.35 as atmosphere (slow spin).
- Declutter lessons: keep each preset's **soft bodies**, drop its **debris and streak emitters** (Fog2 VFX2/VFX3/VFX4 extras); **Fog2 ContrastFog/Contrast1** at 425 studs shows a hard stepped rim → disable or shrink it.
