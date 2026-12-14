---
tags: [reference, pro]
---
# Pro Reference Blocks (the first five + caverna)

Five blocks in the **vfx test** workspace were made by professional VFX artists. User (2026-09-27): "use the textures from them and the settings for beams, particle emitters and so on, those are proven working the best." Where pro settings conflict with older rules, **the pro settings win** (HDR brightness, negative LE, large ZOffsets on big blocks); the any-lighting and ZOffset goals still apply.

| Block | Look | Scale | Contents | Note |
|---|---|---|---|---|
| `sacrinare_chromatic` | red/black demonic energy, grabbing hands, tornado | 81×195×86 | 45 emitters, 70–78 beams, ForceField meshes | [[sacrinare (lava)]] |
| `gaia` | green nature: leaves, grass, roots, vines | 100×114×100 | 81 emitters, 58 beams, 6 trails | [[gaia (overworld)]] |
| `beyond` | white cosmic halo, ultra-subtle giant layers | 266³ | 151 emitters, 24 beams | [[beyond (overworld)]] |
| `prismatic` | green prism, expanding rings, shock discs | 10×165×165 | 66 emitters, 3 trails | [[prismatic (cave)]] |
| `borealis` | aurora curtains, purple/blue/green | 38×35×37 | 158 emitters, 253 beams | [[borealis (workspace)]] |
| `caverna` (6th, 2026-09-28) | pink crystal cave, the user's preferred core | 129×141×105 | 139 emitters, 629 beams | [[caverna (cave)]] |

> [!warning] Provenance: scripts start with "Saved by UniversalSynSaveInstance" (ripped with an exploit tool, empty scripts). 172 of 173 textures are public (only 100300862060592 fails). Reusing public texture ids is fine; shipping the ripped models is a takedown risk. Build new blocks with the textures and settings.

## Techniques that make them look professional
1. **Flipbooks almost everywhere** (Grid8x8/4x4 OneShot for puffs/smoke/sparks/flashes; PingPong/Loop 5–50 fps for ambient; Grid2x2 for variation). Always match the layout.
2. **HDR brightness on dark saturated colours** (25–5000; colour stays dark e.g. 180,28,28 → 0,0,0 → 70,2,2). Tiny flashes 1000–5000; broad glows 1–10.
3. **Negative LightEmission for contrast** (−2/−5/−15): dark smoky cores with hot edges, read on bright and dark maps.
4. **Colour ramps through black** `[0: bright, 0.43: black, 1: mid]` = scriptless flicker.
5. **Size curves with envelopes** (jittery many-keypoint flames; gaia smooth 19-keypoint ease-outs for halos).
6. **Symmetric fade transparency** `[0:1, ~0.5:peak, 1:1]`, peaks 0 → 0.95.
7. **Squash to stretch** (−1 to −5 flares/shards/streaks; 0.2 on VPar streaks).
8. **Orientation by role** (VPerp + speed 0.001–0.03 = static world discs; VPar + Rotation 90 = streaks/grass; FCWorldUp = upright flares; FC = puffs/fog/glows).
9. **Emission shapes**: Disc Inward (aurora, ring spawns), Cylinder Surface Inward + high Speed + Drag 12–36 (converging shock rings), Sphere Volume (bursts), negative Speed −40…−300 (pull inward).
10. **Giant ultra-subtle layers** (beyond: 67–450 studs, B 0.001–0.1, T 0.84–0.96).
11. **Bold ZOffsets**: fog behind −5 to −18; core +1 to +3; focal stars +15 to +16.
12. **LockedToPart** true for core/aura layers, false for trailing sparks/embers.
13. **LightInfluence 0** on everything.

## Trails
Tapered width scale `[0:1.22 0.12:0.71 0.29:0.32 0.49:0.13 1:0]`, Lifetime 1–2, Br 3–10, TextureLength 2.4–4, FaceCamera true. Textures 14191603094, 11829306338 (gaia), 12781804519 (prismatic). Galactic_rift trail pair 84602675897225 + 17561586543 (Br raise 0.25 → 1 if invisible). Euphoria trails: life 8, width 0.74; atonion ultra-short 0.03–0.4 for electric flicker.

## Parts
- ForceField with negative Transparency (−1.5, −3, −4) = overbright shimmering shell; pair a dark FF shell (25,2,2) with a bright one (255,52,52, T 0.7).
- Hero cube as a black Neon mesh cube inside a ForceField shell (gaia).
- PointLight range 40–60, brightness 1–9, tinted.

## Texture library by role
**Fire / dark energy (sacrinare):** energy puff Grid8x8 OneShot 11458438415 (most-used pro texture; don't put it on every core), Grid4x4 variant 132218055971337 · streak/slash Grid8x8 VPar rot 90 squash 0.2: 11941047152 · upright flare pair FCWorldUp 15222191191 (LE −2) + 11446801985 (LE 1) · smoke body Grid4x4 LE −5: 14919880888 · spark streak Grid4x4 VPar 16056966102 · smoke clouds Grid8x8 17332847873, 17332831347 · dark smoke Grid4x4 13486412595 · sparkle flash Grid8x8 Br 2500–5000 16501229582 · glow bursts Grid4x4 16867444334, 11492870634, 13780092154 · hard flash 11622450564 · aura Grid4x4 126178873329014 · 32-fps swirls 15371082237, 16845044603 · soft blob 8890673700 · dark core Grid2x2 14050533905 · star flare (squash) 16511998441 · ember Grid4x4 16879595559.

**Nature (gaia):** leaves PingPong 10 fps 13366434456, 18765326355, 12656877787 (Grid8x8) · grass Grid8x8 PingPong 50 fps 109845035152958 (reads as stickers on my blocks), big grass 138661653295311 · soft motes/glows 8030760338, 13802408466 (Grid4x4 Loop, great foliage), 9997556038, 17096211053 (Grid8x8 Loop) · fog 13958153112, 13958135782, 9841273835 · dark alpha underlay (LE 0) 13188459800, 12402863039 · rune/ring discs Grid4x4 OneShot 108307222173538, 13875585651; static 18837564141 · core layers 125455348306567 (Grid8x8), 15813093422, 14545490332 (dark LE0), 14057043166, 12506449597, 129749938018855 (Grid4x4), 13380517587, 87689492128742 (huge halo) · ground rings VPerp 3916186365, 15728405620, 87160246794036 · glitter 11037547494 · fast streak burst 15989904878 · trail-head sparkle 3052949762.

**Cosmic / white (beyond):** halo 8315484579 · rings 16878080262, 13244082271, 16618677089, 18403832786, 111366168556605 · giant halos 15501811581, 104604482569407, 17492035906, 9281305957, 114784886726130, 77758523427629, 90699600186298 · rising streak flare squash −1 86675933909444 · drifting motes 125507370794992, 8890667599 · flipbook cores 13934610516 (Grid4x4), 132111438034229 (Grid8x8) · beam 14029063178.

**Prism / rings (prismatic):** huge halos VPerp 80–100 studs 11390649234, 18951936601, 123208871794688, 75944551840788 · streak flares squash −1.5 125486691846127, 97361573928005 · centre glow 80442316249038 · expanding rings 0→207 studs 93245648535243, 104123573384505 · corner sparks 107753644422271 · shock disc Cylinder Inward Drag 36 102108673611194 · converging motes 15419160032 · burst flipbooks 11534281007 (Grid4x4), 72590504084030 (Grid8x8; its swirl wisps read as prismatic's signature).

**Aurora (borealis):** see [[borealis (workspace)]].

**Caverna picks (verified visually):** concentric ripples 75944551840788, rune ring 16618677089, spiked ring 13244082271, chromatic ring 104604482569407, wing halo 87689492128742, star flares 105068602933805 / 101560992861645, star clusters 105427977618886 (Grid4x4), crack veins 13712010899, crackle 12713360851, drip fringe 74952297548752, flame strip 76993250470091, swirl ribbon 97072380963737. Big VPerp arcs 116952126710178 (size 105~45, Br 0.1) and 117149902699043 (size 120~51); core fog 104092687735075; shards 15841621175 / 128655661691531 Grid8x8 OneShot.

## How to reuse
Start every emitter from the closest pro example: copy the whole setting block, then retint and resize. Read exact settings straight from the model (`workspace.borealis:GetDescendants()`); don't edit or move the originals.
