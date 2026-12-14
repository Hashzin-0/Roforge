---
tags: [roblox, blocks, built]
map: ocean
rarity: 1/100M
place: vfx (122713004485072)
built: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/thalassyn.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# thalassyn (ocean, 1/100M), the drowned cube

Location: vfx place, `workspace.thalassyn` at (1700, 80, 800). Recipes are in `ServerStorage.ThalassynRecipes`, and the motion script is `ThalassynMotion` (Client).

## Concept
A bioluminescent cube at the bottom of a sunlit water column:
- Caustic light dances over its faces.
- Light shafts fall from a rippling sea surface above.
- Kelp ribbons sway up from the seabed.
- Fish schools and plankton drift in deep-blue haze.

## Structure (172 beams, 43 emitters, 116 FPS)
| Part | Pro source | Scale / hue |
|---|---|---|
| Core | Neon 11.6, #0c3e54 | – |
| Face panels | relic `faceSolid` (no texture) + caustic 10816143374 | 12/7.8, hue 0.52 |
| Edges | relic 10472974536 + 14952985177 (FaceCamera hairlines) | 12/6.68, hue 0.52 |
| Inner aura | relic Effects.3 stack, 9 emitters | 0.45 |
| Water haze | jellyfish `fog` stack, 13 emitters | 0.7, hue 0.57 |
| Fish | jellyfish `fishes` (vertical cylinder) | 0.7 |
| Plankton + seabed glow | luminescent `Part` stack (bubbles, flares, line streaks, dark contrast blob) | 1.25 / 1.5 |
| Sea surface | jellyfish sheet pair 14191603094 (glow and LE0 body); 4 sheets 110 long, tilted axes make them ripple | 1.99, hue 0.54 |
| Light shafts | whirlpool god rays 13509311302 / 13712011229 / 15781442586; 5 shafts × a ring of 6 quads, twisted 40° | len/77, hue 0.55 |
| Kelp | luminescent trio 11829306338 / 15398097961 / 12191903502 + hair 12781806168; 10 blades, **each one single cubic beam** | 0.22 |

## Music
APM "Sea Swell" **1839850094**: "soothing sea rhythms, undulating and building", instrumental electronica, 142 s.
- Energy drives:
  - spin
  - surface ripple
  - ray brightness and flow
  - kelp sway, glow and flow
  - caustic speed
- Beats: an edge/face flash, bubble and flare puffs.
- **Climax (tidal bloom):**
  - a swell (smoothstep, decays over 6 s) that heaves the surface;
  - kelp gathers inward and whips;
  - rays flare and speed up;
  - a spark and flash burst from the core;
  - a bubble storm.
- Test hook: set the model attribute `TestClimax`.

## Lessons / user feedback
- "beams should never look separated, it needs to look smooth like 1 beam."
  - v1 kelp was an 8-segment chain, and the luminescent recipe's end fade left notches at every joint (it looked like bamboo).
  - Fix: one bezier beam per blade.
- Relic caustic strips laid out as radial discs (floor and ceiling) showed hard strip edges, and the caustic pattern read as concentric magic rings, so I removed them.
- Horizontal sheets are nearly invisible edge-on; the surface needs a low camera, or more stacked sheets, to read.
