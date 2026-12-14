---
tags: [case-study, scientific-game]
---
# Case Studies – Scientific Game Era (Nov 7–10)

The user had me study the **scientific game** place (85434782814349) and set new rules: **no generated textures (reuse pro ids), no magic rings, quality**, every texture keeps its own pro settings, one instrumental track, the music drives light/flow/rotation not size. Blocks were built in the **vfx** place (122713004485072) and later in **block rate 99** (119661134291186) with `Shared.BlockMotion`. Full build logs (copied from the user's vault): `08 Scientific Game Study/Blocks Built/`.

| Block | Map / rarity | Log | One-line lesson |
|---|---|---|---|
| obscura | Void 1/1M | [[obscura]] | v1 "absolutely terrible" fog: pro textures + my settings. Rebuilt only from exported pro recipes (hue-shift + uniform scale). Void haze = quantumyx nebula, not soft fog. |
| hoarfrost | Arctic 1/1M | [[hoarfrost]] | Ice fog stack (light frost mist) fits ice; ForceField T −10 blew out at 8 studs → −1. Snowstorm Debris gust at its original tilt. |
| kernel | Matrix 1/10M | [[kernel]] | Luminance-preserving retint (blue→green at same S/V = 1.8× brighter). Big recipe exports → compressed ModuleScript. |
| seraphel | Heaven 1/50M | [[seraphel]] | Glacier cloud sea + god rays + euphoria-streak wings; plates bloom with the music. |
| lithoryn | Cave 1/500M | [[lithoryn]] | v1/v3 "no real structure, big mess", crystals shrinking, too many → v4 clean nested polyhedra (octahedron, icosahedron, tilted cube cage) + vertical axis, original rigs. |
| singulith | Void 1/15M | [[singulith]] | Chunky polyline beams → smooth bezier chains; 30 Hz motion → every frame; wound streams read as rings; too similar to obscura → icy palette + andromeda fog. |
| pyroclast | Lava 1/50K | [[pyroclast]] | Scorched #bf5e3e core blew out → dark Neon #4a1608 so face stacks read. |
| thalassyn | Ocean 1/100M | [[thalassyn]] | "beams should never look separated… smooth like 1 beam" → single bezier kelp; relic caustic strips as discs = hard edges + magic-ring look. |
| mossbloom | Overworld 1/5K | [[mossbloom]] | Leaf-outline-only petals "barely visible" → bright crossed-pair edges; fade beams where they connect; fewer additive petals. |
| elderglade | Overworld 1/100K | [[elderglade]] | Dark Slate turns lime under a green PointLight → near-black #161c18. |
| seasonheart | Overworld 1/25K | [[seasonheart]] | Bright greens shifted to orange land near white → few additive face layers. |
| lastlight / plasmaveil / eclipsar | Void 1/5K / 30K / 150K | [[void trio (lastlight, plasmaveil, eclipsar)]] | Translucent core when the heart matters; sparse sheet textures need a flowing body layer; corona rate ×1.5+ blows out. |
| noctiflora | Void 1/15M | [[noctiflora]] | "DO NOT USE RINGS" = none at all; build atmosphere early ("too empty"); cube top half clear ("barely visible"); edges sit on the cube (no big ZOffset); exact bezier petals, 3-strip membranes, hinge parts. |
| chrysalith | Overworld 1/10M | [[chrysalith]] | Solid opaque wings look like paper → translucent membranes; "looks empty" twice → visible nebula; black fog blob → mid-value emerald alpha; "a lil too bright". Pure loop. |
| aphelion | Void 1/150M | [[aphelion]] | Beaded body (end-fading tile) → uniform texture; solid black silhouette + gold rims; creature heads from blobs "ewww"; dynamic loop, no event; test under the map's real lighting. |

## The rules from this era that still stand
- Every texture keeps its own pro settings; only uniform scale + luminance-preserving retint.
- Black-bg textures need LE 1 (or negative LE for darkness).
- Haze must fit the block.
- One instrumental music track, unique, the block built around it; nothing shrinks/grows with the music.
- Clear structure over clutter; original beam geometry; smooth beams and motion; each new block on a map clearly different.
- Not every block needs an event (→ loop-only from Nov 15).
- Fade beams where they connect; edges exactly on the core; build order hero → structure → atmosphere → motion.
- Original hard rules: [[Block Rules]]; the user's tier list: [[Rarity Tiers]]; the builder guide: [[AI Block Builder Guide]].

## Recipes worth stealing (from the logs)
- **Edges:** primordial flow pair 1134824633 (Br 5, spd 1) + 12713360567 (Br 1, spd −1) + lucid hairline 446111271 (w 0.5, Br 4, FC); kernel/cyberspace 6-layer edges (15811402156, 14050898403, 17635258784, 123310848, 17280363388, 129213416522992).
- **Faces:** ice surface1/2/3 (13336761812, 11846336638, 13455668887); primordial Surface 1525327413 + Surface2 8214516993; scorched em1top.
- **Haze:** quantumyx `Emitter2` (violet nebula), ice fog stack, cyberspace `box` Disc stack (Matrix data fog), glacier floor-disc stack (cloud sea/mist floor), caverna `Outer` (cavern haze), jellyfish `fog` (water), andromeda galaxy fog disc.
- **Light:** glacier god rays 112026818256420 (FC, W 100→25, C0 −55) + 103154446443770; whirlpool god rays 13509311302 / 13712011229 / 15781442586 as rings of 6 quads twisted 40°.
- **Wings/streaks:** euphoria 13280050232 + 125488210374229 (FC off, quads in the wing plane).
- **Petals:** quantumyx `main1` 12781750620 + `notmain1` 12781765651 outlines, euphoria 125488210374229 membrane glow, galactic_rift glow tile 1512913149 (#250526, Br 10) body, missing 18450523933 LE 0 shade.
