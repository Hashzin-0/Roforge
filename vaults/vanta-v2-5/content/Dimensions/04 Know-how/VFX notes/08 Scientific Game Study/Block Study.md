---
tags: [roblox, blocks, vfx, study]
place: scientific game (85434782814349)
studied: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Block Study.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# Block Study — scientific game (hub)

Source: `ReplicatedStorage.Blocks/<map>/<block>`. Each block is a Model whose root part is `Base`. Maps: overworld, shared, dreamland, lava, ocean, void, glitch, cave, arctic, exotic_storm, diamond_storm. (**The baseplate and admin folders are ignored**: they hold joke and test blocks.)

The models carry no rarity attribute, and no script names the blocks. Size and how much a block contains are the tier signal.

## Notes in this set
- [[Block Rules]]: the user's hard rules (read first)
- [[Beam Work]]: beam recipes and settings, the most important part
- [[Block Anatomy]]: deep dives into caverna, lucid, primordial, sacrinare, euphoria and borealis
- [[Motion and Constraints]]: how parts orbit, spin and bob without scripts
- [[Block Catalog]]: every block with core, palette, counts and texture ids
- [[Altered Variants]]: the inverted and chromatic versions
- [[Build Checklist]]: the step-by-step recipe for making a new block

## Tier ladder (rarer = better AND bigger)
| Tier     | Examples                                                                              | Emitters | Beams   | Size  | Extra systems                     |
| -------- | ------------------------------------------------------------------------------------- | -------- | ------- | ----- | --------------------------------- |
| Base     | common, uncommon, rare                                                                | 0        | 0       | 2–3   | Neon part only, muted color       |
| Glow     | epic, legendary, mythical, godly                                                      | 5–8      | 0       | 3     | 1 attachment of emitters          |
| Low      | peace, magma, opal, aqua, moonrock, ice, amethyst, bubbly                             | 10–36    | 0       | 4     | 1 PointLight (br 2, range 8)      |
| Mid      | nil, temporal, blaze, midnight, eruption, andromeda, tesseract, destiny               | 17–85    | 0       | 4–10  | particle-only, layered depth      |
| High     | nova, plasma, whirlpool, frostbite, luminescent, thermos, jellyfish                   | 30–85    | 20–70   | 6–15  | Spin/Float, first orbiters        |
| Showcase | primordial, mercury, gaia, relic, iris, missing, galactic_rift, cyberspace            | 60–160   | 100–260 | 12–30 | orbit rigs, lights, mini scenes   |
| Apex     | lucid (330 beams), cosana (300), euphoria (392), caverna (629), corruptdrive (467 PE) | 140–470  | 250–630 | 9–30  | full environment around the block |

What changes as the tier goes up:
1. **Color depth**: single flat hue → 2–3 hues → multi-stop gradients (caverna's 7-stop rainbow, borealis's 9-stop aurora).
2. **Layer count**: the number of distinct ZOffset layers goes from 1–3 to 10–26 (zenith and euphoria have 26).
3. **Beams** appear at the High tier and dominate at Apex.
4. **Silhouette leaves the cube**: shards, orbiters, rock scenes and hands extend 2–10× beyond the core.
5. **Story/scene**: Apex blocks are little dioramas (caverna has a mine entrance, rocks, crystals and flowers; sacrinare has hands, a fork and a cross).

## Core styles seen
| Style | Examples | Use |
|---|---|---|
| ForceField shell | caverna #9EA5AE, crystalline #D9E2FF, tesseract #111111 T-5, glacier T-12, ice T-10 | crystalline/energy look; negative T = boosted glow |
| Invisible core (T1 Plastic) | euphoria, borealis, sacrinare, relic, quantumyx, corruptdrive | the block IS the VFX; the cube is drawn by beams/edge meshes |
| Dark Neon (T0–0.5) | primordial/destiny #111111 T0.5, nova #0A0B3B, life #0C2A03 | dark glass that lets the beams pop |
| Bright Neon (low tiers only) | common–godly, blaze #FF854C | cheap tiers |
| Edge meshes | euphoria: 12 Neon edge MeshParts (0.4 wide, T0.5) on the cube | a solid outline instead of beams |

No textured cores and no SurfaceGui face art on high tiers.

## Particle layering pattern
1. **Huge soft haze** behind the block: size 25–200, T 0.85–0.97, Brightness 0.1–0.5, negative ZOffset (-0.5 to -63), LockedToPart.
2. **Contrast/dark fog** (LightEmission 0, dark colors): "ContrastFog" parts in euphoria and borealis give depth against bright skies.
3. **Mid body** shapes: VelocityPerpendicular flat flares, size 5–40, Brightness 1–2.
4. **Sparkles/stars**: size 0.1–1, rate 20–80, often 24 copies (one per edge/corner attachment).
5. **Speed streaks**: VelocityParallel, Speed 50–500, short life.
6. **Spawn burst** (rate 0, emitted on spawn): e.g. lucid `core.Explode` and primordial `Core.Spawn/SpawnStar`.

- LightInfluence 0 everywhere, LightEmission 1 (0 on dark layers).
- Sacrinare's dark red trick: LightEmission -2 / -5 with Brightness 500–5000.
- Transparency always fades 1 → x → 1. Size curves often have 10–20 keypoints for an organic pulse.
- Big "Outer" invisible parts (100+ studs) carry the far-field haze and stars (caverna `Outer`, sacrinare `Rising Outer Aura`).

## Visual notes (fully loaded captures)
How to capture: clone the block into workspace and preload it, then set the camera. **Wait at least 5 s (15 s is used here) before the screenshot.** Captures taken right away come out blank: no particles and no symbols. Daylight sky.

- **primordial**: dark-glass cube with a cosmic star-field inside and a large Ω symbol (a Symbol particle) on the face. Edges glow blue. A star of beam shards radiates out to about 3× the core, with a 4-point star glint at each shard tip. Debris specks drift around it, and a pulsar jet runs up and down.
- **lucid**: an icy translucent cube with ornate filigree swirls on every face (the beam lattice), a bright core flare in the center, and crystal frost spikes along the top and bottom edges. Two long lens-streak flares cross through it diagonally, inside a soft pale-blue haze sphere scattered with sparkles. Elegant, mostly one hue.
- **caverna**: a floating cave diorama. Slate rock islands, a wooden mine entrance, and a crystal flower at the center with a pink starburst. A pink halo ring encircles the scene. Rainbow arcs and wisps curl upward, with multicolor sparkle dust (pink, green, purple), an amethyst crystal cluster and a green glow pocket.
- **sacrinare**: no cube is visible at all. Two black clawed arms reach in from the sides with glowing red fire on the knuckles. A vertical red lightning/blood column with a fork runs through the center, and black ink-slash ribbons swirl around it as a cage. Red smoke, black debris shards, a dark aura. Pure narrative silhouette.
- **borealis**: a small dark crystal core in a deep-navy cosmic cloud, about 8× the core size, with a soft dark edge. Blue/white streaking light rays and a dense star sparkle field, with fine aurora streaks crossing it. Contrast fog makes it read even on a bright sky.
- **nova**: a translucent violet cube with purple nebula fog inside. Constellation lines connect glowing star nodes around it (the beam star shape). Two big 4-point star glints sit above and below on a vertical light pillar, plus a soft lavender bloom.

### Lessons from the loaded shots
- The particle layer is where most of the wow comes from. Beams give structure (edges, shards, constellations) and particles give life (fog, sparkle, flares, symbols).
- Every apex block has **one focal point**: lucid's core flare, primordial's Ω, caverna's crystal flower, sacrinare's lightning column.
- Dark contrast fog is used on purpose so blocks read against the bright day sky (borealis, nova, sacrinare).
- Big silhouettes break the cube outline: sacrinare's arms, primordial's shards, caverna's rocks.


## See also
- GUI Study: kept in the original vault (`Desktop/claude vault/claude/Roblox/Scientific Game/GUI Study.md`), not about blocks
