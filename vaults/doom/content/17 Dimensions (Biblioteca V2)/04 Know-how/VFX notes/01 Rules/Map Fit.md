---
tags: [rules, maps]
---
# Map Fit

"dont make blocks that could fit other maps only overworld stuff so plants and green themed yk" (2026-11-15). Before building, ask: **could this block sit on another map?** If yes, change the concept or the palette.

Related: [[Core Rules]] · [[Concept and Originality]] · map texture catalogs ([[Overworld Texture Catalog]], [[Lava Texture Catalog]], [[Void Texture Catalog]], [[Arctic Texture Catalog]], [[Ocean Texture Catalog]], [[Cave Texture Catalog]], [[Glitch Texture Catalog]], [[Everywhere Texture Catalog]])

## What each map must read as
| Map | Subject | Palette | Haze that fits | Pro blocks to study |
|---|---|---|---|---|
| **Overworld** | plants, leaves, moss, flowers, vines, seeds, trees | green hues, roughly H 0.22–0.42 | mid-value coloured nebula + mossy mist (Overworld is mid-brightness, low-Brightness additive fog disappears) | [[gaia (overworld)]], [[iris (overworld)]], [[arboric (overworld)]], [[sovereign (overworld)]], [[viridian (overworld)]], [[life (overworld)]], [[evergreen (overworld)]], [[entropy (overworld)]], [[beyond (overworld)]] |
| **Lava** | fire, molten rock, basalt, obsidian, ash, embers, eruption | orange/red, dark basalt | layered ash/smoke clusters (vulcan Atmosphere stack, `ServerStorage.LavaHaze`) | [[scorched (lava)]], [[magma (lava)]], [[vulcan (lava)]], [[ignityx (lava)]], [[mercury (lava)]], [[thermos (lava)]], [[sacrinare (lava)]], [[eruption (lava)]], [[blaze (lava)]], [[temporal (lava)]] |
| **Void** | darkness, space, gravity, singularities, stars, nebula | violet/indigo/teal/rose, near-black | nebula / dark suction (quantumyx `Emitter2`, expanse, Fog2), not soft fog | [[quantumyx (void)]], [[nova (void)]], [[desolate (void)]], [[galactic_rift (void)]], [[expanse (void)]], [[voidrinyx (void)]], [[missing (void)]], [[hypergiant (void)]], [[andromeda (void)]] |
| **Arctic** | ice, frost, snow, aurora | icy blues, white | light frost mist (ice fog stack), aurora curtains | [[glacier (arctic)]], [[lucid (arctic)]], [[primordial (arctic)]], [[ice (arctic)]], [[snowstorm (arctic)]], [[borealis (workspace)]] |
| **Ocean** | water, depth, bioluminescence, caustics, kelp, creatures | blues/teals | deep-blue water haze (jellyfish fog stack) | [[relic (ocean)]], [[whirlpool (ocean)]], [[unbinilium (ocean)]], [[jellyfish (ocean)]], [[luminescent (ocean)]] |
| **Cave** | crystal, stone, geode, minerals | multi-gem or single crystal hue | cavern haze (caverna `Outer`) + mist floor | [[caverna (cave)]], [[crystalline (cave)]], [[geode (cave)]], [[exagonios (cave)]], [[prismatic (cave)]] |
| **Glitch / Matrix** | digital, code, corruption, data | blue/green digital | data fog (cyberspace `box` stack) | [[cyberspace (glitch)]], [[corruptdrive (glitch)]], [[noise (glitch)]], [[atonion (glitch)]] |
| **Heaven** (imagined) | gold, light, clouds, wings | gold/white | cloud sea (glacier floor stack) + god rays | [[zenith (Everywhere)]] shine, [[glacier (arctic)]] |
| **Everywhere** | anything majestic, spawns on all maps | free | — | [[euphoria (Everywhere)]], [[controller (Everywhere)]], [[zenith (Everywhere)]] |

Other live/past maps: CandyLand, Hologram, Ruines, Matrix, Autumn ("Harvest Hollow", golden hour), Halloween, Celebration, Underworld (planned), Cave ("Crystal Cavern"), Ocean (reef trench), Lava ("Cinder Caldera"), Void ("Starless Reach").

## Rejected for map fit
- **Fireflit** (Overworld 1/25K): amber fireflies at dusk read as **Autumn**.
- **Petrichor** (Overworld 1/500K): a blue rain cloud reads as **Ocean**.
- Both moved to `ServerStorage.BlockBackups` as "(old)" and replaced by Mossling and Ivyheart.
- **Permafrost** old asset read as a black hole / "cosmic" on Arctic → rebuilt as frozen earth + ice shell.
- An Arctic block should read frozen/icy, not cosmic (original design rule 9).

## Same map, different blocks
Each new block on a map must look clearly different from the earlier ones (palette, haze, silhouette). Singulith was "too similar to obscura" (violet, quantumyx nebula, black cube) → icy blue-white palette + andromeda galaxy fog disc. Noctiflora was chosen to differ from singulith (grid), obscura (nebula cube), eclipsar (black sun), plasmaveil (curtains) and orrerion (moons).

Palette bookkeeping for siblings so far: cyan (Whiteout), violet (Vinculum), gold (Solace), electric blue (Pulsar), indigo (Armilla), steel/cold blue (Penumbra), rose (Geodessa), teal (Nihilhenge — no other void block uses teal), magenta/rose (Event Horizon).

## Test under the map's real lighting
Default Play lighting is Overworld; Void looks completely different. Copy `workspace.Maps.<Map>.Lighting` children and attributes into `Lighting` on the server in Play to judge (aphelion lesson). Lava at ClockTime 13 is already dark. Night maps must stay readable and "alive" with many coloured lights.
