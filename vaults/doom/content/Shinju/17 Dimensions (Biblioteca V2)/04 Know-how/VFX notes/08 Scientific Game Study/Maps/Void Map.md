---
tags: [roblox, maps, void]
place: scientific game (85434782814349)
studied: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Maps/Void Map.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# Void map

Back to [[Map Building]] · [[Overworld Map]]

**Location:** `workspace.Map.Void` (the Folder; there is also a `Void` Sound next to it). The island is centred around **(-6870, 76, -1244)**, about 1200 × 630 × 1300 studs. The SpawnLocation is at (-6818, 91, -1149).
**Size:** about 7800 instances: 6762 MeshParts, 154 Parts, 120 Unions. **No particle emitters at all.**

## Folder layout (`workspace.Map`)
| Child | What it is |
|---|---|
| `Void` (Folder) | All island geometry |
| `Void` (Sound) | Ambient loop **123575863947422**, volume 0.5, Looped |
| `SpawnArea` | `Range` part at (-6791, 114, -752). A 175 × 175 Slate plate on a 204 × 144 × 227 plinth is the **block spawn plateau**. |
| `Spawns`, `Leaderboards` (+ weekly boards, Rewards), `Workers`, `Gears`, `icons`, `ThreeDTextObject` ×2 | Lobby furniture, the same set as the overworld |
| `LoadingScreenAngle` | Part used as the camera angle for the loading screen |

## How it's built: one rock mesh, thousands of times
- **A single rock MeshPart, `106524561575918`, is used about 5100 times.** Everything (cliffs, spires, floor slabs, arches) is that mesh scaled and rotated. A second rock mesh, `123391034059757`, is used 328 times (40 tall cliff models of 8).
- **Colour:** almost-black Slate **#1b1b1b** (4551). The rest are near-black value steps for subtle break-up: #2a2a2a, #313131, #383838, #3b3b3b, #464646 (6–250 each). No hue, only value.
- **Groupings (Models named `Model`):**
  - 93 **spires**, 21 × 99 × 20 (15 stacked rocks plus a Union). These are the black needles in the skyline.
  - 78 **boulder clusters**, 90 × 77 × 86 (18 rocks).
  - 40 **tall cliffs**, 31 × 98 × 87 (mesh 123391034059757).
  - 4 + 2 **giant masses**, 239 × 155 × 322 (164 rocks) and 168 × 125 × 291 (56 rocks). These form the island body.
  - 3 thin **needles** 5 × 205 × 6 and 11 flat **hex stepping-stone slabs** (#313131).
  - `island`: a separate floating rock, 78 × 284 × 106, with 6 small structures.
- **Glow, from Neon only (no lights, no emitters):**
  - 49 **lotus flowers**, 32 × 9 × 32 each. Every flower has 24 petal MeshParts (mesh **84097896584481**): 8 each in **#4242ff**, **#430fab** and **#6c60f1**, with a #8c8a91 Neon centre. They're scattered on the island and the cliffs as the purple/blue light points.
  - A lone flower of 8 #430fab petals; a 4-piece Neon sign (meshes 3255153334 / 571 / 651 / 4181) in #4f1eaa with a #111111 shadow copy.
  - The only PointLights are 4 × B1.5, R8, #aaaaff, at the shop stalls.
- **Lobby bits:** wood shop stalls (Wood / WoodPlanks / Carpet), Glass lanterns (#f8d96d).
- **Kill floor:** a 1200 × 1 plate at y -237 under the whole island.

## Lighting: this is the default `game.Lighting`
- **Atmosphere (active):** Density **0.38**, Offset 1, Color **#d503ff**, Decay **#16132c**, Glare **5.17**, Haze **6.74**. This heavy magenta haze is the whole mood.
  - A second, neutral Atmosphere (#c8c8c8, Density 0.1) also sits in Lighting; only one renders.
- **Bloom:** Intensity 1, Size 22, Threshold 1.25, so the Neon petals bloom.
- **ColorCorrection:** Tint **#e9d7ff** (lilac), +0.01 brightness.
- **DepthOfField:** Far 0.75, Focus 102, InFocus 10. This blurs the far spires into a silhouette.
- SunRays 0.11; Blur 15 is disabled (BlurGUI is used by menus).
- **Global:** Brightness 2, OutdoorAmbient #d4d4d4, Ambient black, ClockTime 12, EnvDiffuse 0.34.
- `ReplicatedStorage.Events.*` has an **Atmosphere preset per server event**, each Density 0.25, Glare 5, Haze 2:
  - DiamondRain #a3d6f4
  - FragmentFrenzy, ExoticStorm and Chromadance #9e6cdc
  - LuckyHourglass #acfba8
  - AscensionSurge #e696bf
  - WorkersRevolt #e26b5c
  - TheInverting #000000 at Density 0.6

## Takeaways
- **Contrast by value, not detail:** black rock plus saturated Neon lotuses, under a magenta atmosphere with high Haze and Glare. The atmosphere does what fog particles would otherwise do.
- **One mesh, reused:** about 5000 copies of one rock mesh, varied only by scale, rotation and tiny grey steps, still read as an organic alien island.
- **Silhouette language:** needle spires plus floating chunks plus a jagged underside. Seen from far away it's a floating dark crown.
- Glow is "free": Neon plus Bloom, with no dynamic lights or particles. That's very cheap for performance.

## Re-study 2026-11-23 (for building a new Void map in the vfx place)
- The meshes load in other places with `AssetService:CreateMeshPartAsync(Content.fromAssetId(id))`:
  - rock **106524561575918**: base size 1.26 × 1.46 × 1.46 (scale freely, e.g. 12 × 53 × 14 for a spire chunk)
  - tall cliff rock **123391034059757**: base size 1.39 × 1.46 × 1.32
  - lotus petal **84097896584481**: base 12.8 × 1.19 × 2.48 (used at 16.3 × 1.5 × 5.7)
- **Lotus recipe:** 8 petals per ring around a centre, each petal ~9.6 studs out, rotated 45° apart with alternating 15° / 30° / 60° / 75° tilts, so the ring opens like a cup. 3 rings (#4242ff, #430fab, #6c60f1) plus a #8c8a91 Neon centre = one flower.
- Non-mesh parts are only lobby furniture: Wood / WoodPlanks / Carpet stalls, 56 Neon parts, 93 Slate unions (spire caps).
- In an Edit-mode screen capture the magenta Atmosphere doesn't show (sky stays blue) because two Atmospheres sit in Lighting; the look in the game is magenta.
