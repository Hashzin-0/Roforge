---
tags: [reference, tiers, images]
---
# Tier Style Guide (the user's reference images)

The user (2026-09-29) gave one reference image per rarity tier: "every block should have really high quality and feel completed instead of empty." Each image is the **target look** for its tier; next to it is the pro block that achieves it and its technique stack.

How to use: find the tier → open the image and the pro screenshot → build with **that map's textures** → copy the technique stack (retint, don't copy the model) → check the result looks as **full** as the reference.

Related: [[Rarity Tiers and Size]] · [[Pro Block Index]] · [[Pro Techniques]]

## Tier 1
**1/5K–1/99K** · pro block [[scorched (lava)]] (12×8×12, 73 emitters, 4 beams, 100 rock MeshParts) · simpler siblings [[magma (lava)]], [[vulcan (lava)]]

![[tier1_5k-99k.webp]]
![[lava_scorched.jpg]]

**Look:** a molten lava cube. Glowing orange fire faces studded with dark embedded rocks, bigger rocks on the top corners, fire licking at the base corners, radial light streaks off the ground, dark smoke + embers all around.
- **Cube faces:** 6 stacked VPerp disc emitters LockedToPart on each face, same size/transparency/lifetime curves (life 4–5, rate 3, spd 0.01, rotSpd ±4), mixed textures and blend modes: `14050038331` wisp cluster LE −0.5 · `80514058454844` LE −2 (darkening) · `90005892805641` dust LE 1 B 20 · `75012882715286` fire-smoke LE 0 B 3 · `7216852031` noise puff · `125115541693480` dusty arc B 50 rotSpd ±20. Tiny ZOffsets (0, 0.001, 0.01, 0.02). Alpha + negative + additive on the same disc = molten, not flat.
- **Rocks:** ~100 small Granite MeshParts (`16329846815`, #5b2e19) half-embedded, big ones on the top corners.
- **Smoke and embers:** rising smoke `9841245292` (FC, acc 0,0.5,0), dark blotchy smoke `126860210777207` (LE 0), embers `15419162005` (B 250, TimeScale 0.5), dark specks `14734980747` (LE −10), 4-point glints `8890667599`.
- **Ground:** VPerp rings: radial burst `13916934000`, tornado ring `17222880434`, crescent arc `15683692190` (rotSpd 50–60).
- **Beams:** 4 3D beams, caustic web `17561811734`. **Light:** one orange PointLight (B2, R9).

## Tier 2
**1/100K–1/700K** · pro block [[relic (ocean)]] (39³, 20 emitters, 156 beams)

![[tier2_100k-700k.png]]
![[ocean_relic.jpg]]

**Look:** a dark-blue cube with glowing blue-flame edges and a rune glyph on its face. Three glowing pillars float around it. Blue fog, light streaks falling and rising, triangle shard motes, a glow pool on the ground.
- **Edges drawn with beams:** every cube and pillar edge is 2–3 stacked FaceCamera beams: `10472974536` plasma strip (w ≈0.2–0.33, tspd 1) + `14952985177` wispy flame strip (w ≈0.65–1.3, tspd 0.25 or 1); LE 1, B 2, Stretch, TextureLength 0.25–0.5, colour #2252ff.
- **Parts:** Concrete cube and pillar bodies (#6f7dbc) with ForceField shells (#55aaff, t0.9). SpotLights pointing down (B4).
- **Runes:** `81629302579760`, `73851212528388`, `76058712839844`, `102857635437534` (burst); `7216848832` X starburst. (Runes on faces = textured core look; the user later banned textured cores.)
- **Fog:** big 2×2 flipbook cloud `14050526759` (VPar, size 27→55), 4×4 dark smoke `16172858603` (LE 0.8), wisps `14006773822`, leaves `13486412308`.
- **Shards:** triangle debris `13463784319` + triangle outlines `13973317169` (both 4×4 flipbooks), sparkles `12482525722`.

## Tier 3
**1/800K–1/9M** · pro block [[crystalline (cave)]] (40×44×40, 39 emitters, 76 beams)

![[tier3_800k-9m.webp]]
![[cave_crystalline.jpg]]

**Look:** a white glass cube with a 4-point star inside, a long thin white ribbon looping around it, three hanging wireframe crystal spires (beam outlines) each with a small halo, falling light streaks, starry grey-blue nebula.
- **Cube:** one ForceField part (#d9e2ff). Star sparkles `115470063682950` (VPerp, rate 50, squash), outline stars `18454329983`.
- **Spires:** wireframes of FaceCamera beams `14545014898` (seg 50, widths tapering 0→1 / 1→0); ice-fern streaks `119237127898216`.
- **Ribbon:** 3D beams of `14545014898` with CurveSize ±0.87 and −10.
- **Nebula, three layers:** darkening puffs `17332831347` (8×8, **LE −3**, z −10) · iridescent blob `126300425138523` (LE 1, **B 0.05**, z −10) · cloud balls `123745944369120` (B 0.001–0.1, sphere volume). Very low Brightness on huge additive fog keeps it soft.
- **Detail:** speckle field `18543716576`, dot glows `16512006463` (B 10), falling streaks `16879800718` (VPar, squash 6, rot 90).

## Tier 4
**1/10M–1/30M** · pro blocks [[whirlpool (ocean)]] (small core, 63 emitters, 40 beams, particles out to ~60 studs) and [[unbinilium (ocean)]] (blue cosmic star-cube sphere)

![[tier4_10m-30m.webp]]
![[ocean_whirlpool.jpg]]
![[ocean_unbinilium.jpg]]

**Look:** a dark crystal cube in a blue cosmic nebula. Diagonal light streaks, bright star flares, a swirl of bokeh motes, cyan/violet haze.
- **Swirl rings:** VPerp rings spinning hard (rotSpd 600–800), growing 0→22–36: bubble `7185003058`, crescent `10558425570`, glints `13542725208`, `13712006632`, speckle `12302665387`, stars `12386363554`.
- **Radial bursts:** comet sparks `12683695494` (8×8, speed 48–97, drag 5), orbs `12222002958`.
- **Flares:** needle glints `15224581305`, line flares `3052949762`; radial wisp rings `13712007548`, `13712001324` grow to 54–57.
- **Tornado:** 5×8 3D beams, CurveSize ±14.5, seg 40, TextureSpeed −2/−3: foam `14878903031`, `14878903342`, water lines `15781442586`, rays `13712011229`, god rays `13509311302`.
- For the reference image add diagonal VPar streaks and a deeper blue/violet nebula (ocean + void catalogs).

## Tier 5
**1/30M–1/99M** · pro block [[caverna (cave)]] (129×141×105, 139 emitters, **629 beams**)

![[tier5_30m-99m.webp]]
![[cave_caverna.jpg]]

**Look:** floating dark rocks with colourful glowing crystals (pink/green/yellow/blue) and beam flower sigils on top; a glowing prism wire cube with rainbow flares; rainbow orbit ribbons, rainbow confetti, faint ground orbit rings, soft multicolour fog.
- **Rocks:** 49 Slate MeshParts (`16711902163`); one PointLight per crystal colour (B2, R7).
- **Glitter strands:** crossed pairs of FaceCamera beams `117603286277337` (B 4, tapered widths, transparency split at 0.49/0.59), one pair per colour.
- **Star flares:** `75542841051997` (B 12, rotSpd −239); soft point glows `138340322744613` per crystal colour.
- **Fog discs:** VPerp, size 0→55: speck grid `124284659328694`, dark curly smoke `106880439890999` (an LE 1 and an LE 0 copy), chromatic prism fan `130349753568504`, anamorphic flare `86675933909444` (squash).
- **Ribbons and sigils:** rainbow ColorSequences on orbit ribbons; flower petals are curved beams.
- **Core (the user's preferred core):** beam-outlined ForceField cube — see [[Core Style]].

## Tier 6
**1/100M–1/300M** · pro block [[iris (overworld)]] (220³, 159 emitters, 256 beams, 6 trails)

![[tier6_100m-300m.webp]]
![[overworld_iris.jpg]]

**Look:** an emerald crystal cube with two huge butterfly/crystal wings: beam outlines, radial vein beams inside, glittering dust filling them; god-ray spikes above, a long flowing stem below, green nebula, sparse stars.
- **Wings:** veins = dotted sparkle chains `18454669652` + grainy lines `18454568370` (FaceCamera, TextureLength 0.1, tspd 0.02–0.2); outlines = glitter strips `121803756043246`, `117603286277337`.
- **Rays:** soft bar gradient `15022676703` (B 0.05). **Stem:** twisted chroma ribbon `88460091981595`, width up to 458.
- **Dust:** iridescent shell fragments `129718016511843`, RGB glitch noise `93487822444578`, sparkle dust `78487061408389`. Low rates (0.5–1.4) + long lifetimes (7–15 s) → the dust accumulates; size curves carry big envelopes.
- **Detail:** sparkles `80244106364223` (4×4 loop, B 10), star flares `75542841051997` (B 15), 8×8 swirl puffs `15308015146` LE −1, field lines `135326978114122`, ember tongues `128655661691531`.
- **Colour:** three-stop #bbfcff > #78ffc6 > #c7ffef on everything. One big PointLight (B15, R60).

## Tier 7
**1/500M+** · pro block [[euphoria (Everywhere)]] (234×219×206, 180 emitters, 392 beams, 16 trails)

![[tier7_500m-plus.webp]]
![[Everywhere_euphoria.jpg]]

**Look:** a small magenta wireframe cube inside a bigger tilted wire cube, a long diagonal light spine through both, stacked ring halos along the spine, flowing ribbons, petal confetti, dense magenta/violet nebula.
- **Wire cubes:** Neon MeshParts (#d285ff, t0.5 and t0.9) + ForceField MeshParts (`87818535868275`, `90262156470167`) as glow shells.
- **Ribbon rigs:** 3D beam sets of 24, ends CurveSize ±4.85, seg 50, B 10: ornament `130168789772049`, glitter strip `125488210374229`, smoke plume `13280050232`; each set has a FaceCamera twin at B 1.17 for glow.
- **Corner stars** (groups of 24 at z 4): spark `132397344502727` (VPerp), cross star `72422620405641` (FC), glitter cloud `140324718477845`, faint 8×8 `95941917493751`.
- **Shell sphere volume:** splats `14004145197`, flame wisps `13762623803`, flame tongues `124619276075298`, marks `123782296718441`, squares `15419160032`.
- **Sound:** one event sound `100129643700291` (later used by Event Horizon).

## Tier 8
**1/1B+** · pro block [[controller (Everywhere)]] (425³, 56 emitters, 36 beams) — and go beyond it

![[tier8_1b-plus.webp]]
![[Everywhere_controller.jpg]]

**Look:** a green geodesic energy sphere: nested shells woven from triangulated wire and shard particles, torn shards flying off the rim, a glowing core with green motes.
- **Shells:** nested ForceField MeshParts (`89165101624851`, `6220384067`; #56edc0, t −2 / 0 / 0.5). Negative transparency = extra glow.
- **Rings:** smoky rings `129732204988744`, VPerp, size 41–66, **rotSpd ±1600**, life 0.2, rate 120 → a flickering web.
- **Shell wisps:** all at rate 255 with short lives (0.125–0.6 s) on a sphere volume: wisps `114617146949361`, dust `130665832047450`, `76049055618028`, fast 8×8 flips `130383728635819` (B 25).
- **Curls:** curl-stroke flipbooks `15922928385`, `15923930072`, `15923888277`, `15924029758`, `15923960174`, `15923272267` (Grid8x8 OneShot 30 fps, B 10).
- **Core:** dark smoke `14919880888` (LE −1, z −4) for depth; radial glow `6673021984`.
- **Beams:** hot FaceCamera glitter strips `121317112500387` (B 40, tspd 4–8), each with an LE 0.4 shadow twin.
- 1B+ must go beyond this: combine the controller shell approach with euphoria's and iris's multi-system density.

## What "completed, not empty" means (every tier)
- **≥3 depth layers:** effects on the cube (LockedToPart face emitters), a mid structure (beams, rocks, pillars, wings), far atmosphere (large low-Brightness fog discs and nebula, ZOffset −4…−10).
- **Every layer mixes blend modes:** additive glow + alpha body (LE 0) + dark contrast layer (LE −0.5…−10).
- **Small detail everywhere:** sparkles, specks, shard motes, embers at B 10–250 with short lives.
- **One colour family per block** (monochrome with light/dark variation), except rainbow themes like caverna.
- **Nothing sits empty around the cube:** fog and motes out to ~2–3× the cube's size.
