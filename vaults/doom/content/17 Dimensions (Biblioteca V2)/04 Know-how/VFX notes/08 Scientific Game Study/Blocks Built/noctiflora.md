---
tags: [roblox, blocks, built]
map: void
rarity: 1/15M
place: block rate 99 (PiotrHaka's Place 11072026_2)
built: 2026-11-08
status: built, waiting on user verdict
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/noctiflora.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# noctiflora (void, 1/15M), the night lotus

Location: `ReplicatedStorage.Assets.Blocks.noctiflora`. BlockConfig: `odds = 15000000`, `cash = 7500000000`, `spawnHeight = 20`, `maps = { "Void" }`. Recipes: `ServerStorage.NoctifloraRecipes`, merged into the `OverworldRecipes` kit with `R.add`. Model attributes: `IndexRadius = 42`, `AccentColor = #6c60f1`, test hook `TestClimax`.

**Brief from the user:** "build a 1/15M block for void DO NOT USE RINGS", use the vault for everything.

**Concept:** the Void map's own neon lotus ([[Void Map]]: 24 petals, 8 each in #4242ff, #430fab, #6c60f1) turned into a flower cut from the night sky, with the cube as its heart. Picked so it looks nothing like singulith (grid), obscura (violet nebula cube), eclipsar (black sun), plasmaveil (curtains) or orrerion (moons).

**No rings at all:** no corona, halo, shock ring or expanding disc. A scan against the known ring textures found 0. Only 2 of 137 emitters use VelocityPerpendicular (the cube face stacks).

## Structure
Totals: 698 beams (218 FaceCamera), 137 emitters, 1777 descendants. 139 FPS in Studio.

| Piece | Build |
|---|---|
| `Base` | Invisible 10-stud root, the only queryable part |
| `Heart.Core` | Opaque Neon #2a1dff, 9.8 studs, no shell |
| `Heart.Edges` | 12 edges × primordial flow pair + lucid hairline, attachments exactly on the core corners |
| Centre star | nova star at scale 6.2, ZOffset 9 so it draws in front of the solid core |
| `Petals` | 3 tiers × 8 petals, each on its own invisible hinge part |
| `Stamens` | 14 filaments with star tips, kept low so they never cross the cube's upper half |
| `Atmosphere` | Hosts NebulaA, NebulaB, Disc, Near, Suction, Emit2 |
| `Base.Music` | Chopin "Nocturne In C Sharp Minor", APM **1842159654** (description says solo piano), 238 s |

| Tier | Hinge radius | Length | Half width | Idle | Bud | Bloom | Hue |
|---|---|---|---|---|---|---|---|
| Inner | 7.5 | 19 | 5.4 | 44° | 12° | 60° | 250 |
| Mid | 7 | 25 | 7.2 | 61° | 19° | 86° | 240 |
| Outer | 6.5 | 30 | 8.6 | 76° | 27° | 108° | 262 |

Hub sits at y = -14 from the cube centre. Mid tier is offset 22.5° so the petals alternate.

## Petal rig (original geometry)
Every petal is rigid: all its attachments and beams live on one hinge part, and the script only moves the hinge with `BulkMoveTo`. No per-frame attachment maths.
- **Outline:** one cubic bézier per side. Attachment Axis and CurveSize are set from exact control points: `P1 = A0 + Axis × c0`, `P2 = A1 − Axis × c1`, so `c0 = |P1 − P0|`, `c1 = |P3 − P2|`.
- **Pointed tip and base:** control points sit inside the petal along its length, not out to the side. Controls straight out sideways give a blunt, round tip.
- **Membrane:** 3 side-by-side strips, each 2 beams joined at a shared mid attachment whose Axis is the tangent. Width goes small → wide → small, so the strips fill the lens shape. A single beam can't bulge, because Width is linear.
- **Cup:** control points push out on Z at the belly and curl in at the tip, so petals are spoons, not flat cards.

## Recipe sources
| Part | Pro source |
|---|---|
| Petal outline | quantumyx `main1` 12781750620 + `notmain1` 12781765651 |
| Membrane glow | euphoria 125488210374229 |
| Membrane body | galactic_rift glow tile 1512913149 (colour #250526, Br 10) |
| Petal shade (alpha body) | missing 18450523933 (LE 0) |
| Petal stars | missing 18460775450 |
| Rib / veins | iris 121803756043246 / 18454568370 |
| Cube edges | primordial 1134824633 + 12713360567, lucid 446111271 |
| Colour nebula | quantumyx `Emitter2` f1, f2, d3, d2 |
| Far nebula, stars, flakes | expanse 258126401, 90520792878218, 1525327413, 11037480609, 110626865664288, 15409880010, 18226771810, 79476683599471, 18469194958, 84329830364752 |
| Dark suction | voidrinyx `bg` 17332847873 |
| Tip glints | lucid 8030760338, nova 15501867037 |

Beam widths and curves are my own to fit the petal. Texture, brightness, speed and tuning stay from the recipe, except fades added where beams join.

## Motion
Client `Motion` script, `Shared.BlockMotion`, `MusicMeter` with `fallback = 20`, `firstClimaxDelay = 12`, `climaxCooldown = 18` (blocks only live 30 s, so the first bloom comes at about 8 s).
- Music drives vein light (a beat runs outward: inner, then mid +0.08 s, then outer +0.16 s) and rotation speed. Nothing grows or shrinks with the music.
- **Nightbloom event (11.6 s):** close to a bud 0–1.6 s (light drops, suction ×10) → hold and tremble → open outer 2.65, mid 2.9, inner 3.15 with easeOutBack, each tier firing pollen from its tips → hold to 8.6 with the cube risen 3.2 studs → settle over 3 s.

## User feedback during the build
1. **"its missing smth it feels too empty"** – I had shown the flower before the atmosphere existed. Fixed with nebula, stars, flakes, stamens and fuller petal bodies. Build the atmosphere early, and don't judge a block without it.
2. **"the center doesnt pop up its barely visible"** – the cube was dark glass buried under lines. Fixed by lifting the flower (hub -9.5 → -14) so the cube's top half is clear, a bright electric Neon body, thicker edges and a bigger centre star.
3. **"the outlines dont sit at the cube and they like clip so it gliches"** – my bug, from fix 2. See the edge lesson in [[Beam Work]].

## Also found
- The first wireframe-only version read as thin lines. Texture sheets at the recipe's low strength barely showed; the glow tile is what finally gave petals a body.
- Dark fog (`DarkCloud`, `DarkDisc`) at my first rates made a black blob sitting on the floor. Cut to 6 and 12 and raised the hosts.
- Test position (600,120,600) was inside the Overworld cliffs, which showed as a hard vertical black cut. Test above the Void platform at (24000, 240, 60).
- `magnetar` (1/15M Void, 1600 descendants) was listed in Assets and BlockConfig at the start of the session, then both were gone minutes later. I did not remove it and don't know who did.

## Not verified yet
- The last capture, at the real spawn height (Base y 227), came out with the whole screen dimmed, HUD included, so it was a screen fade and shows nothing about the block.
- Moving `Suction` behind the cube (ZOffset -9) was not re-captured.
- The beat wave up the veins was not checked on camera. Idle at normal distance after the edge fix was also not captured; bud and bloom were.
- The user has not given a final verdict.
- Spawn overlap only uses Base's half width, so other blocks can spawn inside the petals.
