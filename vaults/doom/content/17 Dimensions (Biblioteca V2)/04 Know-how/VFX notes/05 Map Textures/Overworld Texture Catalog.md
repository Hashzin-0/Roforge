---
tags: [textures, map/overworld]
---
# Overworld Texture Catalog

Every texture used by the pro blocks in `ReplicatedStorage.overworld` of the vfx test place, most used first, with how the pros use it (LightEmission, median Brightness, orientation, flipbook layout). **Use this map's textures first** when building a block for the map, then [[Everywhere Texture Catalog]], then [[Texture Index]].

Pro blocks on this map: [[arboric (overworld)]] · [[beyond (overworld)]] · [[entropy (overworld)]] · [[evergreen (overworld)]] · [[expanse (overworld)]] · [[gaia (overworld)]] · [[iris (overworld)]] · [[life (overworld)]] · [[peace (overworld)]] · [[sovereign (overworld)]] · [[viridian (overworld)]]

See also [[Texture Pipeline and Rules]] and [[Map Fit]].

Scripts inside these blocks were lost on save (their sources are empty). The whole look comes from parts + emitters + beams + trails. Script names hint at the original motion: Spin, Float, SpawnStar, rotation.

## Texture catalog (246 assets, most used first)

| id | looks like | roles (count) | LE | median Brightness | orient / flipbook | used by |
|---|---|---|---|---|---|---|
| `18454669652` | vertical dotted sparkle chain (beam) | beam(face) 72, trail 6 | 1 | 1 |   | iris |
| `18454568370` | thin grainy vertical line (beam) | beam(face) 54 | 1 | 1 |   | iris |
| `117603286277337` | on black: glitter strands vertical (beam, like 95) | beam(face) 40 | 1 | 2 |   | iris |
| `78348753856683` | small 4-point sparkle star | emitter 37 | 1 | 4 | VPerp,FC  | sovereign |
| `14191603094` | vertical soft streaks (waterfall/light beam strip) | beam(face) 25, trail 7, beam(3D) 4 | 1 | 1 |   | evergreen, gaia |
| `86675933909444` | on black: chromatic anamorphic flare (blue/orange streak) | emitter 35 | 1 | 0.01 | VPar,VPerp  | beyond |
| `12788868051` | flowing wispy sheets (heat haze, like 509) | beam(3D) 32 | 1 | 10 |   | entropy |
| `446111271` | lightning bolt beam strip (jagged vertical) | beam(3D) 32 | 1 | 10 |   | entropy |
| `76597795513833` | twisted smoke wisps sheet (flowing tendrils) | beam(3D) 32 | 1 | 0.5 |   | expanse |
| `105620597187485` | dark swirling particle vortex | beam(3D) 32 | 1 | 1 |   | expanse |
| `15253421443` | dense grainy mist strip vertical (beam) | beam(3D) 32 | 1 | 0.3 |   | expanse |
| `15022676703` | horizontal soft bar gradient (beam cross-profile) | beam(face) 26 | 1 | 0.1 |   | iris |
| `11829306338` | thin smooth curved line (S wave beam) | beam(face) 12, trail 7, beam(3D) 6 | 1 | 1 |   | evergreen, gaia, life |
| `14029063178` | faint wispy flame strand vertical | beam(face) 20, beam(3D) 4 | 1 | 5 |   | beyond |
| `12364141355` | stacked triangles (triforce stack, solid white) | emitter 24 | 1 | 1 | FC  | entropy |
| `91924863141962` | anamorphic lens flare (horizontal streak + halo) | emitter 24 | 1 | 35 | VPerp,FC  | expanse |
| `121803756043246` | on black: glittering vertical sparkle strip (beam) | beam(face) 24 | 1 | 3 |   | iris |
| `16618677089` | ornate runic ring (magic circle with glyphs) | emitter 20 | 1,0.65 | 0.03 | VPerp  | beyond |
| `8030760338` | tiny hard dot glow | emitter 20 | 1 | 2 | FC  | evergreen, gaia |
| `88460091981595` | on black: vertical twisted ribbon with chromatic edges (beam) | beam(face) 18, beam(3D) 2 | 1 | 0.2 |   | iris |
| `15781441958` | on black: wavy flame/wisp tile (beam) | beam(face) 16, trail 4 | 1 | 5 |   | viridian |
| `8315484579` | soft figure wisp arc | emitter 18 | 0,-1 | 0.04 | VPerp  | beyond |
| `13712010449` | flame/energy streak beam strip, multiple flickers | beam(face) 16, beam(3D) 2 | 1 | 5 |   | life, sovereign |
| `99449054021582` | sparse specks | emitter 16 | 1 | 12 | FC  | arboric |
| `16995731379` | soft white blob (droplet highlight) | emitter 16 | 1 | 1 | FC  | evergreen |
| `17671381935` | leaf outline (leaf with veins) | beam(3D) 16 | 1 | 1 |   | evergreen, gaia |
| `119784156810130` | very sparse specks | beam(face) 16 | 1 | 4 |   | iris |
| `17561584283` | vertical smoke column (beam) | beam(face) 16 | 1 | 5 |   | sovereign |
| `12781806168` | lightning bolt with soft outer glow, winding | beam(face) 13 | 1 | 2 |   | evergreen |
| `15318023961` | soft wispy flame strip (beam) | beam(3D) 13 | 1 | 0.025 |   | viridian |
| `15268901293` | black jagged crack sliver (dark alpha) | beam(face) 12 | 1 | 2 |   | arboric |
| `13244082271` | bright ring with inner spikes (sun corona ring) | emitter 12 | 1,0.85 | 0.03 | VPerp  | beyond |
| `17634943647` | thin square outline frame | emitter 12 | 1 | 2 | VPerp  | expanse |
| `14054627502` | tiny vertical spike | emitter 12 | 1 | 0.3 | VPerp  | sovereign |
| `127008529900163` | ring with side wings (eclipse ring) | emitter 12 | 1 | 0.3 | VPerp  | sovereign |
| `94356991724818` | thin hexagon outline | emitter 12 | 1 | 0.01 | VPerp  | sovereign |
| `104604482569407` | on black: chromatic cracked ring portal (fiery ring) | emitter 11 | 1 | 0.2 | VPerp,FC  | beyond |
| `135326978114122` | faint electric field lines (magnetic) | emitter 11 | 1 | 1 | VPar,FC  | iris |
| `128655661691531` | flipbook 8x8 small flame/ember tongues | emitter 11 | 1 | 6 | FC Grid8x8 | iris |
| `3052949762` | horizontal thin flare line with soft glow (anamorphic) | emitter 10 | 1 | 2 | VPar,FC  | beyond, evergreen, gaia |
| `17671394210` | soft vertical ellipse wisp (spirit) | emitter 6, beam(3D) 4 | 1 | 1 | VPerp  | gaia, peace |
| `129718016511843` | iridescent bubble/shell fragments | emitter 10 | 1 | 0.6 | FC  | iris |
| `93487822444578` | RGB glitch noise ball | emitter 10 | 1 | 0.05 | VPar  | iris |
| `78487061408389` | sparkle dust cloud | emitter 10 | 1 | 0.1 | VPar  | iris |
| `80244106364223` | flipbook 4x4 tiny sparkles | emitter 10 | 1 | 10 | FC Grid4x4 | iris |
| `131197606107666` | soft dusty cloud faint | emitter 10 | 1 | 2 | VPar  | iris |
| `15308015146` | flipbook 8x8 small blue swirl puffs | emitter 10 | -1 | 1 | VPar Grid8x8 | iris |
| `84079558714526` | faint wispy cloud | emitter 10 | 1 | 2 | VPar  | iris |
| `75542841051997` | 4-point star flare thin | emitter 10 | 1 | 15 | FC  | iris |
| `75460826773982` | faint dust cloud | emitter 10 | 1 | 2 | FC  | iris |
| `71254194809253` | two tiny specks | emitter 9 | 1,-1 | 12 | FC  | arboric |
| `619393574` | realistic cumulus cloud (side view) | emitter 9 | 1 | 4 | FC  | arboric |
| `96193744320513` | triangle shard sheet (like 60) | emitter 8 | 1 | 4 | FC Grid4x4 | arboric |
| `11163763158` | flipbook 4x4 blob splash dissolve | emitter 8 | -0.2 | 0.2 | FC Grid4x4 | arboric |
| `11841348746` | flipbook 4x4 splash bursts | emitter 8 | -0.2 | 0.2 | FC Grid4x4 | arboric |
| `125507370794992` | faint wisp | emitter 8 | 1 | 0.1 | VPar  | beyond |
| `16878080262` | thin irregular ring | emitter 8 | 1 | 0.03 | VPerp  | beyond |
| `7216851225` | fluffy snow/cloud puff | emitter 7 | 1 | 1 | VPerp,FC  | entropy |
| `12656840930` | flipbook 4x4 smoke puff swirl (white) | emitter 7 | 1 | 10 | VPerp,FC Grid4x4 | entropy |
| `87160246794036` | scattered star specks field | emitter 7 | 1 | 1 | VPerp  | gaia, peace |
| `99067175402474` | flipbook 8x8 tiny dots | emitter 7 | 1 | 25 | FC Grid8x8 | iris |
| `16511790647` | flipbook 8x8 small puffs | emitter 7 | 1,-0.5 | 4 | VPerp,FC Grid8x8 | iris |
| `13455668887` | flipbook 4x4 big cloud puff bursts dissipating | emitter 7 | 1 | 1 | VPerp,FC Grid4x4 | life, sovereign |
| `13934610516` | flipbook 4x4 dark swirl (dark alpha) | emitter 6 | 1 | 3 | VPerp Grid4x4 | beyond |
| `132111438034229` | flipbook 8x8 faint marks | emitter 6 | 1 | 4 | VPerp Grid8x8 | beyond |
| `1512913149` | soft-edged white square (glow tile) | emitter 6 | 1 | 1 | VPerp  | entropy |
| `82028783487343` | ornate symmetric kaleidoscope star (mandala) | emitter 6 | 1 | 0.5 | VPerp  | evergreen |
| `7367444684` | dark rocky/lava-crust tile (dark noise) | emitter 6 | 1 | 2 | VPerp  | evergreen |
| `13366434456` | wispy smoke plume curl | emitter 6 | 1 | 1 | FC  | gaia, life |
| `108307222173538` | flipbook 4x4 square outlines (hollow squares) | emitter 6 | 1 | 6 | VPerp Grid4x4 | gaia |
| `13875585651` | grid of dashed squares (frame tile) | emitter 6 | 1 | 2 | VPerp Grid4x4 | gaia |
| `18837564141` | iridescent flowing liquid tile (oil/aurora) | emitter 6 | 1 | 5 | VPerp  | gaia |
| `105226333032359` | flipbook 8x8 on black: bright smoke/explosion puffs (additive) | emitter 6 | 1 | 0.2 | VPerp Grid8x8 | iris |
| `97095404538384` | on black: faint star speck field (additive) | emitter 6 | 1 | 5 | VPerp  | iris |
| `134254043650523` | flipbook 4x4 small puff/sparkle clusters | emitter 6 | 1 | 2 | VPerp Grid4x4 | iris |
| `13336761812` | flipbook 4x4 fire/flame burst dissipating | emitter 6 | 1 | 1 | VPerp Grid4x4 | life |
| `13927584223` | flipbook 4x4 dark swirl (like 56) | emitter 6 | 1 | 1 | VPerp Grid4x4 | peace |
| `13958121160` | twisted smoke tendrils (wispy knot) | emitter 6 | 0 | 1 | VPerp  | peace |
| `102251252675953` | very faint | beam(3D) 4, emitter 1 | 1 | 12 | VPerp  | arboric |
| `13712010899` | flowing wispy tendrils (heat/ghost) | beam(3D) 5 | 1 | 5 |   | arboric, gaia |
| `8890667599` | faint 4-point dark star glow | emitter 5 | 1 | 0.3 | FC,VPerp  | beyond, entropy, sovereign |
| `16563767062` | mesh/other | mesh 5 |  |  |   | evergreen, gaia, life, peace |
| `18765326355` | smoke ring / vortex ring (circular wispy ring) | emitter 5 | 1 | 1 | VPerp  | gaia |
| `12656877787` | flipbook 8x8 small bubble rings | emitter 5 | 1 | 1 | VPerp Grid8x8 | gaia |
| `13802408466` | flipbook 4x4 petal/leaf flakes | emitter 5 | 1 | 1 | FC,VPar Grid4x4 | gaia, peace, viridian |
| `12386386944` | soft 4-point star glow (bright) | emitter 5 | 1 | 5 | VPerp,FC  | life |
| `12302665387` | noisy speckle cloud (dense dust/sparkle cluster) | emitter 5 | 0,0.3 | 0.02 | FC  | sovereign, viridian |
| `110170832236629` | soft glow orb | emitter 5 | 1 | 5 | FC  | viridian |
| `15989904878` | chromatic sliver (thin rainbow-edged lens streak) | emitter 4 | 1,-1 | 5 | VPar  | arboric, gaia |
| `94076359420491` | vertical dark smoky/noise strip (beam) | beam(3D) 4 | 1 | 12 |   | arboric |
| `111366168556605` | broken glowing ring arcs (dashed halo) | emitter 4 | 1 | 0.5 | VPerp  | beyond |
| `18403832786` | thin swoosh ring arc | emitter 4 | 1 | 9 | VPerp  | beyond |
| `111339308132848` | paper/leaf flake sheet (like 79) | emitter 4 | 1 | 35 | VPar Grid4x4 | expanse |
| `12362727262` | star outline (5-point, hand drawn) | emitter 4 | 1 | 2 | VPerp  | expanse |
| `109845035152958` | flipbook 8x8 tiny leaf/grass bits | emitter 4 | 1 | 1 | VPar Grid8x8 | gaia, peace |
| `13958135782` | soft smoky swirl cloud | emitter 4 | 1 | 1 | FC,VPerp  | gaia, life, peace |
| `17671379919` | leaf outline detailed (feather leaf veins) | beam(3D) 4 | 1 | 1 |   | gaia |
| `75202463` | bright soft orb glow | emitter 4 | 1 | 5 | VPerp  | life |
| `84427792951578` | horizontal soft flare | emitter 4 | 1,0 | 0.2 | VPerp  | viridian |
| `15013979783` | flipbook 4x4 small smoke curls | emitter 4 | 1 | 0.2 | FC,VPerp Grid4x4 | viridian |
| `15501811581` | on black: soft radial gradient orb (big falloff) | emitter 3 | 1 | 0.01 | VPerp  | beyond |
| `12506449597` | thin arc (top crescent ring) | emitter 3 | 1 | 0.05 | VPerp  | beyond, gaia |
| `14735002879` | single tiny dot off-center (maybe spark) | emitter 3 | 1,0 | 5 | FC  | entropy, life |
| `100323521162436` | swirling dust disk faint | emitter 3 | 1 | 25 | VPerp  | expanse |
| `110626865664288` | on black: faint star field | emitter 3 | 1 | 12 | FC  | expanse |
| `11037547494` | on black: small star cluster points | emitter 3 | 1 | 0.5 | FC,VPerp  | gaia, life |
| `11414312820` | wispy smoke curl (single) | beam(3D) 2, emitter 1 | 1 | 1 | VPerp  | gaia, peace |
| `12800350652` | flipbook 2x2 butterfly/petal shapes (moth wings) | emitter 3 | 1 | 5 | FC Grid2x2 | life |
| `13368682130` | 4-point star flare | emitter 3 | 1 | 1 | VPerp  | life |
| `13365068138` | flipbook 8x8 tiny dim dots | emitter 2 | 1,-1 | 12 | FC Grid8x8 | arboric |
| `17332847873` | flipbook 8x8 colored fire/dust puffs (orange/brown) | emitter 2 | 1,-1 | 3 | FC Grid8x8 | arboric |
| `17332831347` | flipbook 8x8 tiny faint puffs | emitter 2 | 1,-1 | 1 | FC Grid8x8 | arboric |
| `139171798623457` | faint scattered stars | emitter 2 | 1 | 12 | FC,VPerp  | arboric |
| `16794475090` | mesh/other | mesh 2 |  |  |   | arboric |
| `17492035906` | twisted vine ring (wreath of wisps) | emitter 2 | 1 | 0.05 | VPerp  | beyond |
| `9281305957` | smoky swirl ring glowing | emitter 2 | 1 | 0.05 | VPerp  | beyond |
| `114784886726130` | on black: thin double ring glow | emitter 2 | 1 | 0.02 | FC  | beyond |
| `77758523427629` | on black: X starburst sharp rays | emitter 2 | 1 | 4 | VPerp  | beyond |
| `90699600186298` | faint specks | emitter 2 | 1 | 0.5 | VPerp,FC  | beyond, viridian |
| `867619398` | big soft white orb | emitter 2 | 1 | 1 | FC  | entropy |
| `12111991408` | on black: vertical wispy light strands (soft beam column) | trail 2 |  |  |   | entropy |
| `13744848433` | on black: scattered petal/leaf sprites (seed flakes) | emitter 2 | 1 | 3 | FC Grid4x4 | evergreen, peace |
| `88465303352145` | flipbook star outlines filling (rating stars) | emitter 2 | 1 | 35 | FC Grid4x4 | expanse |
| `7216979420` | horizontal soft streak (comet/wind streak) | emitter 2 | 1 | 12 | VPar  | expanse |
| `18506657740` | faint speck cluster | emitter 2 | 1 | 55 | VPerp  | expanse |
| `15011464541` | very faint | emitter 2 | 1 | 35 | VPar Grid8x8 | expanse |
| `258126401` | detailed wispy nebula/cloud cluster (thin filaments) | emitter 2 | 1 | 0.04 | FC  | expanse |
| `18226771810` | flipbook 4x4 tiny heart/leaf sprites | emitter 2 | 1 | 35 | VPar Grid4x4 | expanse |
| `79476683599471` | tiny bright point flare | emitter 2 | 1 | 35 | VPar  | expanse |
| `110270707713024` | flipbook 4x4 soft sparkle glints | emitter 2 | 1 | 0.006 | FC Grid4x4 | expanse |
| `90520792878218` | flipbook 8x8 very faint wisps | emitter 2 | 1 | 5 | FC Grid4x4 | expanse |
| `14124153904` | very soft round glow, low contrast | emitter 2 | 1 | 355 | VPar,FC  | expanse, sovereign |
| `80514058454844` | nearly invisible/very faint texture | emitter 2 | 1 | 5 | FC  | expanse |
| `109181841056394` | faint swirling ring | emitter 2 | 1 | 1 | FC  | expanse |
| `131179470660323` | mesh/other | mesh 2 |  |  |   | expanse |
| `15414630817` | on black: grid lines tile (two panels) | meshTex 2 |  |  |   | expanse |
| `15813093422` | ring of wispy flame flicks | emitter 2 | 1 | 0.5 | VPerp  | gaia |
| `115544666170781` | on black: vertical smoke wisp strip (beam) | beam(3D) 2 | 1 | 1 |   | gaia |
| `8091475665` | vertical falling leaves/flowers strip (beam) | beam(3D) 2 | 1 | 0.5 |   | gaia |
| `13546935092` | vertical flame blades (grass/fire spikes) | beam(3D) 2 | 1 | 1 |   | gaia |
| `112699966570961` | faint | emitter 2 | 1 | 10 | VPerp  | iris |
| `128248482515306` | faint sparkle specks | emitter 2 | 1 | 10 | VPerp  | iris |
| `17635113715` | faint diagonal line | emitter 2 | 1 | 12 | FC  | iris |
| `132319674217267` | point glow small | emitter 2 | 1 | 0.5 | FC  | iris |
| `77367506524715` | faint vertical ornamental | beam(3D) 2 | 1 | 12 |   | iris |
| `14545014898` | wispy energy beam strip (soft flame streak vertical) | beam(face) 2 | 1 | 5 |   | iris |
| `15811402156` | soft vertical light streak (beam) | beam(3D) 2 | 1 | 1 |   | life |
| `18155595035` | tiny dot center | emitter 2 | 1 | 3 | VPar  | peace |
| `13992190852` | flipbook 4x4 faint dark ring puffs | emitter 2 | 1 | 15 | FC Grid4x4 | viridian |
| `14050256259` | lacy swirl cloud (flower pollen) | emitter 2 | 1 | 0.5 | FC  | viridian |
| `73993317962863` | chromatic faint ring bubble | emitter 1 | 1 | 0.1 | VPerp  | arboric |
| `17842430380` | four soft pointed flicks (petals) | emitter 1 | -1 | 12 | FC Grid2x2 | arboric |
| `87940508622603` | soft dot top-right | emitter 1 | 1 | 4 | FC  | arboric |
| `90210897416552` | soft haze orb | emitter 1 | 1 | 1 | FC  | arboric |
| `105090487190961` | faint cloud | emitter 1 | 1 | 12 | FC  | arboric |
| `14050526759` | flipbook 2x2 big fluffy smoke clouds | emitter 1 | 0 | 0.05 | FC Grid2x2 | arboric |
| `73670516702947` | chromatic rainbow ring with dark center (iris ring) | emitter 1 | 1 | 12 | FC  | arboric |
| `100866258681427` | faint dusty swirl | emitter 1 | 1 | 12 | FC  | arboric |
| `71552278026006` | tiny horizontal flare | emitter 1 | 1 | 12 | FC  | arboric |
| `81057297797535` | flipbook 4x4 colorful rough rings (iridescent) | emitter 1 | 1 | 0.2 | VPar Grid4x4 | arboric |
| `116052418354613` | thin arc left | emitter 1 | 1 | 2 | VPar  | arboric |
| `96971271279726` | flipbook 4x4 small smears | emitter 1 | 1 | 1 | VPerp Grid4x4 | arboric |
| `124988722463420` | faint scattered sparkle ring | emitter 1 | 1 | 12 | VPar  | arboric |
| `112316731634952` | faint wisp curl | emitter 1 | 1 | 12 | VPerp  | arboric |
| `14590086212` | 4-point star flare, long thin rays | emitter 1 | 1 | 1 | FC  | entropy |
| `12807576645` | flipbook 4x4 dripping blob splats | emitter 1 | 0 | 0 | FC Grid4x4 | entropy |
| `12364058067` | triangle outline with bar (alchemy/air symbol) | emitter 1 | 1 | 3 | FC Grid4x4 | entropy |
| `11726473936` | rune alphabet flipbook 8x8 (glyphs) | emitter 1 | 1 | 10 | FC Grid8x8 | entropy |
| `15018582991` | dark disc with glowing rim (eclipse ring) | emitter 1 | 1 | 0.5 | VPerp  | evergreen |
| `16860461660` | flipbook 4x4 small smoke curls | emitter 1 | 1 | 0.3 | FC Grid4x4 | evergreen |
| `11355872735` | flipbook 8x8 smoke puffs (grey) | emitter 1 | 1 | 0.3 | FC Grid8x8 | evergreen |
| `10747986900` | bright dot bottom center | emitter 1 | 1 | 2 | FC  | evergreen |
| `12402865750` | radial wispy flower burst | emitter 1 | 1 | 1 | VPerp  | evergreen |
| `1084975295` | on black: radial light rays burst (sun rays) | emitter 1 | 1 | 1 | VPerp  | evergreen |
| `124243121513617` | faint scratchy ring | emitter 1 | 1 | 0.05 | VPerp  | expanse |
| `114514980738104` | dark swirling vortex (black hole spiral, dark alpha) | emitter 1 | 1 | 0.02 | VPerp  | expanse |
| `12363771993` | compass-rose starburst (8 sharp rays) | emitter 1 | 1 | 0.5 | VPerp  | expanse |
| `100173379619646` | radial petal sparkle burst | emitter 1 | 1 | 0.2 | VPerp  | expanse |
| `127747259338164` | concentric thin rings (ripples) | emitter 1 | 1 | 0.02 | VPerp  | expanse |
| `12318427672` | wispy glowing ring (smoke halo) | emitter 1 | 0.3 | 0.2 | VPar  | expanse |
| `18453345631` | thin arc lower half | emitter 1 | 1 | 1 | VPar  | expanse |
| `11891936366` | dust spray/pollen scatter | emitter 1 | 1 | 3 | FC  | expanse |
| `84329830364752` | on black: star field | emitter 1 | 1 | 35 | FC  | expanse |
| `117962134521217` | speckled dust cloud medium | emitter 1 | 1 | 0.1 | FC  | expanse |
| `18469194958` | small 4-point sparkle | emitter 1 | 1 | 100 | VPar  | expanse |
| `18460775450` | sparse speckle dust field | emitter 1 | 1 | 1 | FC  | expanse |
| `11037480609` | fluffy cotton cloud (bubbly) | emitter 1 | -3 | 0.1 | FC  | expanse |
| `15409880010` | faint specks | emitter 1 | 1 | 35 | FC  | expanse |
| `1525327413` | cumulus cloud puff, detailed | emitter 1 | -3 | 0.1 | FC  | expanse |
| `13490279224` | mesh/other | mesh 1 |  |  |   | expanse |
| `15231271662` | maze/labyrinth tile (black white) | meshTex 1 |  |  |   | expanse |
| `138661653295311` | thin vertical faint needle | emitter 1 | 1 | 5 | VPar  | gaia |
| `9997556038` | soft dot top-left | emitter 1 | 1 | 10 | FC  | gaia |
| `13958153112` | blurred tangled lines cloud | emitter 1 | 1 | 0.5 | FC  | gaia |
| `9841273835` | bright wispy smoke burst | emitter 1 | 1 | 0.2 | FC  | gaia |
| `13188459800` | soft blotchy cloud (flat) | emitter 1 | 0 | 1 | FC  | gaia |
| `125455348306567` | flipbook 8x8 dot/eye sprites | emitter 1 | 1 | 1 | VPar Grid8x8 | gaia |
| `14545490332` | flipbook 4x4 swirling ring puffs | emitter 1 | 0 | 0 | VPerp Grid4x4 | gaia |
| `14057043166` | flipbook 4x4 dark dotted rings | emitter 1 | 1 | 1 | VPerp Grid4x4 | gaia |
| `129749938018855` | flipbook 4x4 small spirals | emitter 1 | 1 | 1 | VPerp Grid4x4 | gaia |
| `13380517587` | fluffy smoke/cloud puff bright | emitter 1 | 1 | 1 | VPerp  | gaia |
| `87689492128742` | butterfly-shaped wispy burst (wings of light) | emitter 1 | 1 | 0.1 | VPerp  | gaia |
| `3916186365` | spiral swoosh (vortex arcs bright) | emitter 1 | 1 | 0.2 | VPerp  | gaia |
| `15728405620` | lower crescent ring glow | emitter 1 | 1 | 0.2 | VPerp  | gaia |
| `12402863039` | swoosh arcs (slash crescent swirls) | emitter 1 | 0 | 1 | VPerp  | gaia |
| `17096211053` | flipbook 8x8 white shard/triangle debris spinning | emitter 1 | 1 | 2 | FC Grid8x8 | gaia |
| `128120435243451` | torn wispy ribbon smoke (flowing tendril) | beam(3D) 1 | 1 | 1 |   | gaia |
| `129189228074808` | iridescent plasma wisp (chromatic swirl) | emitter 1 | 1 | 1 | FC Grid8x8 | iris |
| `79150315519336` | iridescent plasma wisp (dup) | emitter 1 | 1 | 0.005 | FC  | iris |
| `137838382941861` | faint dark smoke | emitter 1 | 1 | 1 | FC  | iris |
| `102105924928801` | faint web dust | emitter 1 | 1 | 0.3 | FC  | iris |
| `124284659328694` | faint tiny specks grid | emitter 1 | 1 | 25 | VPerp Grid4x4 | iris |
| `88490117806564` | radial fibrous burst (thin threads explosion) | emitter 1 | 1 | 25 | VPerp  | iris |
| `77206230291256` | chromatic soft flare orb (rainbow bokeh) | emitter 1 | 1 | 0.5 | VPerp  | iris |
| `15753665886` | blurry torn wisp shapes | emitter 1 | 1 | 2 | VPerp  | life |
| `16878183760` | bright hot orb with halo | emitter 1 | 1 | 5 | FC  | life |
| `8315483629` | comet swirl streak (curved glowing tail) | emitter 1 | 1 | 1 | FC  | life |
| `11037514440` | soft fire glow blob | emitter 1 | 1 | 1 | FC  | life |
| `13958110279` | soft wisp curls (flame swirl) | emitter 1 | 1 | 1 | FC  | peace |
| `16878181512` | small bright dot glow | emitter 1 | 1 | 5 | FC  | peace |
| `119329066636427` | flipbook 4x4 glossy heart sprites | emitter 1 | 1 | 5 | FC Grid4x4 | peace |
| `122591036555829` | faint speck field | emitter 1 | 1 | 2 | FC  | sovereign |
| `258128463` | bright fluffy cloud puff | emitter 1 | 1 | 0.03 | FC  | sovereign |
| `11381560992` | flipbook 8x8 small curly wisps | emitter 1 | 1 | 0.2 | VPerp Grid8x8 | sovereign |
| `15419162005` | tiny dot bottom-left | emitter 1 | 1 | 10 | FC  | sovereign |
| `14754205778` | flipbook faint dark marks | emitter 1 | 0.4 | 0.3 | VPerp Grid4x4 | sovereign |
| `13844830230` | flipbook 4x4 tiny curved slashes | emitter 1 | 1 | 2 | FC Grid4x4 | sovereign |
| `669133414` | sharp small 4-point sparkle | emitter 1 | 1 | 3 | FC  | sovereign |
| `13370267318` | flipbook 4x4 sparkle stars fading | emitter 1 | 1 | 0.03 | VPerp Grid4x4 | sovereign |
| `12713359009` | on black: small star cluster | emitter 1 | 1 | 0.1 | FC  | sovereign |
| `10151994092` | feathery wisp streaks (wind feathers) | emitter 1 | 1 | 1 | FC  | sovereign |
| `14198026924` | horizontal thin line streak | emitter 1 | 0.5 | 3 | VPar  | sovereign |
| `9632169630` | torn leaf/paper fragments sheet (debris) | emitter 1 | 0.3 | 0.3 | VPerp  | sovereign |
| `7216852545` | diagonal slash streaks (claw marks triple) | emitter 1 | 1 | 0.3 | VPerp  | sovereign |
| `11137599166` | flipbook-like sheet of white paper/leaf flakes (confetti squares) | emitter 1 | 1 | 5 | FC Grid4x4 | sovereign |
| `15419188636` | tiny dot | emitter 1 | 1 | 1 | FC  | sovereign |
| `16503766653` | flipbook 8x8 soft blobby dots | emitter 1 | 1 | 0.002 | FC Grid8x8 | sovereign |
| `13189665112` | flipbook 4x4 faint rings | emitter 1 | 1 | 0.2 | FC Grid4x4 | sovereign |
| `14050611407` | flipbook 4x4 dotted rings (sparkle ring) | emitter 1 | 1 | 0.03 | VPerp Grid4x4 | sovereign |
| `137397821170763` | speckle scatter faint | emitter 1 | 1 | 1 | FC  | sovereign |
| `11794599322` | flipbook 4x4 splatter flicks | emitter 1 | 1 | 0.1 | FC Grid4x4 | sovereign |
| `15634469903` | wispy vortex swirl (wind twister top view) | emitter 1 | 1 | 0.4 | VPerp  | sovereign |
| `117340288142239` | soft wisp arc (butterfly wings swirl) | emitter 1 | 1 | 0.1 | FC  | viridian |
| `14162753420` | small white square (pixel) | emitter 1 | 1 | 3 | FC  | viridian |
| `18356309922` | fan of small flame flicks upper arc | emitter 1 | 1 | 0.5 | FC  | viridian |
| `130270071822221` | faint cloud | emitter 1 | 0 | 0.1 | FC  | viridian |

Recipe keys: LE = LightEmission, B = Brightness, FC = FacingCamera, VPerp/VPar = velocity orientation, size/tr = NumberSequence time:value(~envelope), life, rate, spd = speed, z = ZOffset, locked = LockedToPart, ts = TimeScale, col = colors.