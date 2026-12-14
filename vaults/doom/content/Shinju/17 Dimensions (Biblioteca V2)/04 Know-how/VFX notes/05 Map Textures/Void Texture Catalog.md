---
tags: [textures, map/void]
---
# Void Texture Catalog

Every texture used by the pro blocks in `ReplicatedStorage.void` of the vfx test place, most used first, with how the pros use it (LightEmission, median Brightness, orientation, flipbook layout). **Use this map's textures first** when building a block for the map, then [[Everywhere Texture Catalog]], then [[Texture Index]].

Pro blocks on this map: [[andromeda (void)]] · [[desolate (void)]] · [[expanse (void)]] · [[galactic_rift (void)]] · [[hypergiant (void)]] · [[missing (void)]] · [[moonrock (void)]] · [[nil (void)]] · [[nova (void)]] · [[plasma (void)]] · [[quantumyx (void)]] · [[tesseract (void)]] · [[voidrinyx (void)]]

See also [[Texture Pipeline and Rules]] and [[Map Fit]].

Scripts inside these blocks were lost on save (their sources are empty). The whole look comes from parts + emitters + beams + trails. Script names hint at the original motion: Spin, Float, SpawnStar, rotation.

## Texture catalog (249 assets, most used first)

| id | looks like | roles (count) | LE | median Brightness | orient / flipbook | used by |
|---|---|---|---|---|---|---|
| `15501867037` | on black: sharp 4-point star with long rays | emitter 54 | 1 | 1 | FC  | nova |
| `78348753856683` | small 4-point sparkle star | emitter 48 | 1,-100 | 100 | VPerp Grid4x4 | missing |
| `12364351981` | on black: tribal swirl emblem (like 90) | emitter 48 | 1 | 0.5 | FC  | tesseract |
| `76597795513833` | twisted smoke wisps sheet (flowing tendrils) | beam(3D) 40 | 1 | 3 |   | desolate, expanse |
| `105620597187485` | dark swirling particle vortex | beam(3D) 32 | 1 | 1 |   | expanse |
| `15253421443` | dense grainy mist strip vertical (beam) | beam(3D) 32 | 1 | 0.3 |   | expanse |
| `17561811734` | caustic/electric web tile (wrap beam texture) | beam(face) 24, beam(3D) 8 | 1 | 3 |   | galactic_rift |
| `12781750620` | bright vertical light column strip (beam) | beam(face) 30 | 1 | 3 |   | quantumyx |
| `12781765651` | horizontal flowing wisp band (beam) | beam(face) 30 | 1 | 3 |   | quantumyx |
| `12656840930` | flipbook 4x4 smoke puff swirl (white) | emitter 27 | 1 | 1 | VPar Grid4x4 | nova |
| `84005297314519` | flipbook glitch symbols (dup of 313) | beam(face) 16, emitter 10 | 1,0 | 50 | VPerp,FC Grid4x4 | missing |
| `91924863141962` | anamorphic lens flare (horizontal streak + halo) | emitter 24 | 1 | 35 | VPerp,FC  | expanse |
| `17850331753` | glowing square outline (like 582) | emitter 24 | 1 | 4 | VPerp  | galactic_rift |
| `105193714539415` | vertical dark tear/crack with glow edges (rift beam) | beam(face) 24 | 1 | 3 |   | galactic_rift |
| `12364304096` | on black: horizontal thorny barbed band (beam) | emitter 24 | 1 | 0.5 | FC  | tesseract |
| `446111271` | lightning bolt beam strip (jagged vertical) | beam(face) 21 | 1 | 1 |   | nova |
| `17561586543` | vertical flowing wisp strands (beam) | trail 11, beam(3D) 8 | 1 | 1 |   | galactic_rift |
| `1512913149` | soft-edged white square (glow tile) | beam(3D) 18 | 1 | 10 |   | galactic_rift |
| `112771442149895` | circuit board traces tile | beam(3D) 18 | 1 | 1 |   | galactic_rift |
| `11624551967` | thick lightning bolt strip bright core | beam(3D) 17 | 1 | 1.5 |   | galactic_rift |
| `18460775450` | sparse speckle dust field | beam(3D) 12, emitter 4 | 1 | 10 | FC  | expanse, galactic_rift, missing |
| `91681350254173` | vertical light streak columns (beam) | beam(face) 16 | 1 | 30 |   | missing |
| `6806785166` | spring coil helix (vertical spiral beam) | beam(face) 16 | 1 | 25 |   | missing |
| `74708732229945` | flipbook 4x4 crescent/leaf flicks dark | beam(3D) 16 | 1 | 10 |   | missing |
| `18140248952` | flipbook sparkle ring bursts | beam(3D) 16 | 1 | 20 |   | missing |
| `16520870801` | crescent arc with bright point (slash/moon flare) | beam(3D) 16 | 1 | 50 |   | missing |
| `5830549480` | heartbeat/ECG line vertical | beam(3D) 16 | 1 | 10 |   | plasma |
| `136973575773549` | vertical ornamental symmetric strip (tribal beam) | beam(3D) 16 | 1 | 20 |   | plasma |
| `106609862846788` | crystal/shard shape (faceted low-poly crystal sprite) | beam(3D) 12, emitter 2 | 1 | 30 | FC  | missing, nil |
| `14590086212` | 4-point star flare, long thin rays | emitter 13 | 1 | 10 | FC  | andromeda, tesseract |
| `18450523933` | faint noisy dust cloud | beam(3D) 12, emitter 1 | 0,1 | 10 | FC  | galactic_rift, missing |
| `17634943647` | thin square outline frame | emitter 12 | 1 | 2 | VPerp  | expanse |
| `1195495135` | solid white square | beam(3D) 12 | 1 | 0.1 |   | galactic_rift |
| `9563733154` | bold X cross (white) | emitter 12 | 0,-10 | 10 | VPerp  | missing |
| `139710406632503` | invisible | beam(3D) 12 | 1 | 10 |   | missing |
| `111530704477891` | flipbook 4x4 chevron arrows up | beam(3D) 12 | 1 | 1 |   | plasma |
| `84602675897225` | vertical scratchy streak disk (rain ball) | trail 11 |  |  |   | galactic_rift |
| `13455668887` | flipbook 4x4 big cloud puff bursts dissipating | emitter 9 | 1 | 1.5 | VPerp,FC Grid4x4 | andromeda, moonrock |
| `13710881045` | solid white square | Texture.tex 9 |  |  |   | desolate, voidrinyx |
| `12822942887` | on black: sharp 4-point star | emitter 9 | 1 | 0.5 | VPerp  | quantumyx |
| `18882761570` | mesh/other | mesh 9 |  |  |   | quantumyx |
| `3517446796` | vertical grainy light line (beam) | beam(3D) 8 | 1 | 6 |   | desolate |
| `80514058454844` | nearly invisible/very faint texture | emitter 8 | 1 | 5 | FC,VPar  | expanse, galactic_rift |
| `17561813966` | water caustics pattern (like 585, wavy lines) | beam(3D) 8 | 1 | 2.5 |   | galactic_rift |
| `90926749905177` | radioactive/tech sigil (triangle core + rings) | emitter 8 | 1 | 2 | VPerp  | plasma |
| `14050828219` | grid lines tile with glow (perspective grid) | beam(3D) 8 | 1 | 1 |   | plasma |
| `131410914029395` | invisible/faint | emitter 7 | -100,1 | 1500 | VPerp,FC Grid8x8 | nil, plasma |
| `1075864321` | big soft radial glow (bright center) | emitter 6 | 1 | 10 | FC  | andromeda |
| `73401626133942` | flipbook 8x8 small dim wisps | emitter 6 | 0.7,0.5 | 45 | FC Grid8x8 | desolate, voidrinyx |
| `134095631127258` | chromatic vertical crystal band (prism beam) | beam(3D) 6 | 0 | 1 |   | galactic_rift |
| `13336761812` | flipbook 4x4 fire/flame burst dissipating | emitter 6 | 1 | 1 | VPerp Grid4x4 | moonrock |
| `11846336638` | flipbook 4x4 impact splash/spike burst | emitter 6 | 1 | 5 | VPerp Grid4x4 | moonrock |
| `108307222173538` | flipbook 4x4 square outlines (hollow squares) | emitter 6 | 1 | 0.1 | VPerp Grid4x4 | nil |
| `8214516993` | on black: glittering sparkle sphere/galaxy ball | emitter 6 | 1 | 2 | VPerp  | tesseract |
| `18542385559` | soft fuzzy ring | emitter 6 | -2,-15 | 4 | VPerp,FC  | voidrinyx |
| `14242386178` | swirling thick ring vortex (tornado ring) | emitter 5 | 0.6,0.15 | 1 | VPerp  | andromeda |
| `111929153399942` | very faint tiny speck stars | emitter 5 | 1 | 10 | FC  | galactic_rift |
| `3052949762` | horizontal thin flare line with soft glow (anamorphic) | emitter 5 | 1 | 50 | VPar  | galactic_rift, missing |
| `83784868925844` | flipbook 8x8 faint dark bits | emitter 5 | 1,-5 | 300 | FC,VPerp Grid8x8 | missing |
| `13875585651` | grid of dashed squares (frame tile) | emitter 5 | -99999997952 | 0.3 | VPerp Grid4x4 | nil |
| `111983827344492` | on black: ornate symmetric filigree tile (kaleidoscope) | emitter 5 | 1 | 0.065 | VPerp  | nil |
| `112099679770009` | soft blurry ring | emitter 5 | 1 | 45 | VPerp  | voidrinyx |
| `10034873151` | flipbook 8x8 small blobs | emitter 5 | -3 | 1 | FC Grid8x8 | voidrinyx |
| `116952126710178` | thin arc sliver right side | emitter 5 | 1 | 300 | VPerp  | voidrinyx |
| `16879797476` | tiny dot top | emitter 5 | 1 | 1000 | FC Grid8x8 | voidrinyx |
| `11627077002` | flipbook 8x8 smoke swirls | emitter 5 | -1 | 0.1 | VPar Grid8x8 | voidrinyx |
| `13974146438` | flipbook 8x8 sparkle bits | emitter 5 | 1 | 15 | VPar Grid8x8 | voidrinyx |
| `12830011666` | flipbook 8x8 small wisps/puffs | emitter 5 | 1 | 15 | VPar Grid8x8 | voidrinyx |
| `7216849703` | small 4-point sparkle | emitter 4 | 1 | 10 | FC  | andromeda |
| `15232756680` | broken spiky ring | emitter 4 | -2,0.3 | 15 | VPerp  | desolate |
| `10547195174` | flipbook 8x8 square pixel icons (black squares with blue center) | emitter 4 | 1 | 75 | FC,VPar Grid8x8 | desolate |
| `99351633122950` | mesh/other | SpecialMesh.mesh 4 |  |  |   | desolate |
| `111339308132848` | paper/leaf flake sheet (like 79) | emitter 4 | 1 | 35 | VPar Grid4x4 | expanse |
| `12362727262` | star outline (5-point, hand drawn) | emitter 4 | 1 | 2 | VPerp  | expanse |
| `10695027238` | mesh/other | mesh 4 |  |  |   | galactic_rift |
| `3113323162` | solid white hexagon | emitter 4 | 1 | 175 | VPar,FC Grid8x8 | missing, plasma |
| `92489502550990` | thin 4-point cross flare, very long thin | emitter 4 | 1 | 75 | VPerp  | plasma |
| `131197606107666` | soft dusty cloud faint | emitter 4 | 1 | 12 | FC  | plasma, quantumyx |
| `135598055657139` | flipbook chevron arrows (dup 841) | beam(3D) 4 | 1 | 4 |   | plasma |
| `514528468` | mesh/other | mesh 4 |  |  |   | plasma |
| `7216847514` | crescent arc right (soft swoosh) | emitter 3 | 0 | 1 | VPerp  | andromeda |
| `12878479033` | swirling smoky ring | emitter 3 | 0.3,1 | 1 | VPerp  | andromeda |
| `14124153904` | very soft round glow, low contrast | emitter 3 | 0,-5 | 1 | FC,VPar  | andromeda, expanse |
| `11389369395` | flipbook 4x4 small swirl puffs | emitter 3 | 0,-5 | 1 | FC Grid4x4 | andromeda |
| `18450708444` | faint thin arcs | emitter 3 | -2,-25 | 0.1 | VPerp,FC  | desolate |
| `13580369388` | crescent swoosh arcs (lower-left) | emitter 3 | 1 | 35 | VPerp,FC  | desolate |
| `114514980738104` | dark swirling vortex (black hole spiral, dark alpha) | emitter 3 | 1,0.4 | 0.3 | FC,VPerp  | expanse, galactic_rift |
| `100323521162436` | swirling dust disk faint | emitter 3 | 1 | 25 | VPerp  | expanse |
| `110626865664288` | on black: faint star field | emitter 3 | 1 | 12 | FC  | expanse |
| `1525327413` | cumulus cloud puff, detailed | emitter 3 | -3,0 | 0.1 | VPerp,FC  | expanse, nova |
| `11446801985` | flipbook 8x8 tiny faint specks | emitter 3 | 1,-2 | 2 | VPerp,FC Grid8x8 | hypergiant |
| `137012881677881` | grungy glitch texture tile (torn data) | emitter 3 | -100 | 2 | VPar Grid4x4 | missing |
| `122281421820875` | thin 4-point cross flare | emitter 3 | 1 | 0.2 | VPerp  | nil |
| `88628997465619` | tiny dot | emitter 3 | 1 | 50 | FC  | nil, plasma |
| `16511766235` | flipbook 8x8 tiny dots | emitter 3 | 1 | 12 | FC Grid8x8 | quantumyx |
| `83822956631622` | on black: chromatic fiery ring portal (like 693) | emitter 3 | 1 | 0.3 | VPerp  | quantumyx |
| `8890673700` | small crescent swoosh with soft smoke | emitter 3 | 1 | 2 | FC  | quantumyx |
| `14002440938` | mesh/other | mesh 3 |  |  |   | quantumyx |
| `7216849325` | small 4-point sparkle | emitter 2 | 1 | 10 | FC  | andromeda, tesseract |
| `13695135137` | thin crescent bright arc | emitter 2 | 0 | 15 | VPerp  | desolate |
| `15270167019` | flipbook 4x4 crescent moons | emitter 2 | -1 | 15 | VPerp Grid4x4 | desolate |
| `77775297425294` | smoky crescent ring rubble | emitter 2 | -2 | 3 | VPerp  | desolate |
| `13580336752` | thin swoosh ring arc | emitter 2 | -2,-1 | 45 | FC  | desolate |
| `5726444189` | thick crescent swirl (bright) | emitter 2 | -2 | 0.3 | VPerp  | desolate |
| `127353288690632` | wispy lower crescent ring | emitter 2 | -1 | 15 | VPerp  | desolate |
| `15826927544` | flipbook 4x4 small crackle bits | emitter 2 | 1 | 35 | FC Grid4x4 | desolate, quantumyx |
| `88465303352145` | flipbook star outlines filling (rating stars) | emitter 2 | 1 | 35 | FC Grid4x4 | expanse |
| `7216979420` | horizontal soft streak (comet/wind streak) | emitter 2 | 1 | 12 | VPar  | expanse |
| `18506657740` | faint speck cluster | emitter 2 | 1 | 55 | VPerp  | expanse |
| `15011464541` | very faint | emitter 2 | 1 | 35 | VPar Grid8x8 | expanse |
| `258126401` | detailed wispy nebula/cloud cluster (thin filaments) | emitter 2 | 1 | 0.04 | FC  | expanse |
| `18226771810` | flipbook 4x4 tiny heart/leaf sprites | emitter 2 | 1 | 35 | VPar Grid4x4 | expanse |
| `79476683599471` | tiny bright point flare | emitter 2 | 1 | 35 | VPar  | expanse |
| `110270707713024` | flipbook 4x4 soft sparkle glints | emitter 2 | 1 | 0.006 | FC Grid4x4 | expanse |
| `90520792878218` | flipbook 8x8 very faint wisps | emitter 2 | 1 | 5 | FC Grid4x4 | expanse |
| `109181841056394` | faint swirling ring | emitter 2 | 1 | 1 | FC  | expanse |
| `131179470660323` | mesh/other | mesh 2 |  |  |   | expanse |
| `15414630817` | on black: grid lines tile (two panels) | meshTex 2 |  |  |   | expanse |
| `16511790647` | flipbook 8x8 small puffs | emitter 2 | 1,-0.2 | 4 | VPerp Grid8x8 | hypergiant |
| `111264901914115` | speckle nebula cluster | emitter 2 | 1 | 5 | VPerp  | hypergiant, plasma |
| `12528455353` | flipbook 8x8 faint wisps | emitter 2 | -2,1 | 3 | VPerp Grid8x8 | hypergiant |
| `89353525350224` | grungy noise static tile (dirty) | emitter 2 | -150 | 50 | FC Grid4x4 | missing |
| `97150015500227` | faint scratch arcs | emitter 2 | -10 | 0 | VPerp Grid8x8 | missing |
| `94356991724818` | thin hexagon outline | emitter 2 | 1 | 250 | VPar Grid8x8 | missing |
| `12812752275` | mesh/other | mesh 2 |  |  |   | missing |
| `8315463235` | electric web / crackle burst (spider lightning) | emitter 2 | 1 | 1 | VPerp  | nova, tesseract |
| `135345122142415` | dense fine speckle disc (particle cloud) | emitter 2 | 1,-1 | 0.75 | VPerp,FC  | plasma |
| `75460826773982` | faint dust cloud | emitter 2 | 1 | 3 | FC  | plasma, quantumyx |
| `8315450991` | electric crackle cloud | emitter 2 | 1 | 1 | VPerp  | tesseract |
| `15414495037` | black/white marble swirl noise tile (liquid pattern) | SpecialMesh.tex 2 |  |  |   | tesseract, voidrinyx |
| `14159634300` | bright soft orb | emitter 2 | 1 | 25 | FC  | voidrinyx |
| `134647088339649` | mesh/other | mesh 2 |  |  |   | voidrinyx |
| `93911089812142` | mesh/other | mesh 1, SpecialMesh.mesh 1 |  |  |   | voidrinyx |
| `129673420131914` | mesh/other | SpecialMesh.mesh 2 |  |  |   | voidrinyx |
| `13364900349` | troll face meme (joke texture) | emitter 1 | 0.1 | 1 | FC  | andromeda |
| `7216854591` | tiny point flare | emitter 1 | 1 | 1 | FC  | andromeda |
| `14442131728` | flipbook 4x4 splash/smoke bursts (white, blotchy) | emitter 1 | 1 | 1 | FC Grid4x4 | andromeda |
| `7216854379` | blurry thick ring (donut glow) | emitter 1 | 1 | 1 | VPerp  | andromeda |
| `7216847765` | thick crescent arc glossy | emitter 1 | 1 | 1 | VPerp  | andromeda |
| `12878479106` | faint smoky ring | emitter 1 | 0.6 | 1 | VPerp  | andromeda |
| `12656836563` | curled hook stroke (single curl line) | emitter 1 | 1 | 1 | VPerp  | andromeda |
| `14050146678` | bright spiral galaxy/vortex swirl | emitter 1 | 1 | 1 | VPerp  | andromeda |
| `15694390666` | thin top arc bright | emitter 1 | -0.6 | 3 | FC  | desolate |
| `73947304495769` | flipbook 8x8 dot/ring sprites | emitter 1 | 0 | 0.4 | FC Grid8x8 | desolate |
| `14261754295` | flipbook 8x8 small ring outlines | emitter 1 | -0.5 | 3 | FC Grid8x8 | desolate |
| `117540403634999` | bold 4-point star outline glow | emitter 1 | -2 | 5 | FC  | desolate |
| `15783804541` | flipbook 4x4 star-shaped splats / snow crystals | emitter 1 | -2 | 20 | FC Grid2x2 | desolate |
| `18612948412` | flipbook 8x8 small icons/bits (misc) | emitter 1 | 1 | 1 | FC Grid8x8 | desolate |
| `107279202345971` | thin faint arc | emitter 1 | 1 | 2 | FC  | desolate |
| `13580376896` | thin lower arc | emitter 1 | 0 | 3 | FC  | desolate |
| `80239165383797` | thick glossy ring arc (swooshing ring) | emitter 1 | -1 | 15 | FC  | desolate |
| `18450683871` | thin broken arcs | emitter 1 | -0.6 | 3 | FC  | desolate |
| `122460061985642` | crescent swoosh arc right-bottom | emitter 1 | -1 | 1 | FC  | desolate |
| `87790026409442` | faint horizontal specks | emitter 1 | 0 | 0 | FC Grid8x8 | desolate |
| `124535207786292` | lens flare streak with ghost dots | emitter 1 | 1 | 0.2 | FC  | desolate |
| `387387626` | small reddish point glow | emitter 1 | 1 | 0.3 | FC  | desolate |
| `18569840034` | flipbook 4x4 rock chips/debris (grey) | emitter 1 | 0 | 1 | VPar Grid4x4 | desolate |
| `13580373013` | flipbook 4x4 small elongated sparks | emitter 1 | 1 | 250 | VPar Grid4x4 | desolate |
| `132537238667080` | flipbook 8x8 faint marks | emitter 1 | -3 | 3.01 | FC Grid8x8 | desolate |
| `13013256540` | flipbook 4x4 small smoke splats | emitter 1 | 1 | 1 | FC Grid4x4 | desolate |
| `94513258966357` | flipbook 4x4 small smoke puffs | emitter 1 | 1 | 1 | FC Grid4x4 | desolate |
| `124243121513617` | faint scratchy ring | emitter 1 | 1 | 0.05 | VPerp  | expanse |
| `12363771993` | compass-rose starburst (8 sharp rays) | emitter 1 | 1 | 0.5 | VPerp  | expanse |
| `100173379619646` | radial petal sparkle burst | emitter 1 | 1 | 0.2 | VPerp  | expanse |
| `127747259338164` | concentric thin rings (ripples) | emitter 1 | 1 | 0.02 | VPerp  | expanse |
| `12318427672` | wispy glowing ring (smoke halo) | emitter 1 | 0.3 | 0.2 | VPar  | expanse |
| `18453345631` | thin arc lower half | emitter 1 | 1 | 1 | VPar  | expanse |
| `11891936366` | dust spray/pollen scatter | emitter 1 | 1 | 3 | FC  | expanse |
| `84329830364752` | on black: star field | emitter 1 | 1 | 35 | FC  | expanse |
| `117962134521217` | speckled dust cloud medium | emitter 1 | 1 | 0.1 | FC  | expanse |
| `18469194958` | small 4-point sparkle | emitter 1 | 1 | 100 | VPar  | expanse |
| `11037480609` | fluffy cotton cloud (bubbly) | emitter 1 | -3 | 0.1 | FC  | expanse |
| `15409880010` | faint specks | emitter 1 | 1 | 35 | FC  | expanse |
| `13490279224` | mesh/other | mesh 1 |  |  |   | expanse |
| `15231271662` | maze/labyrinth tile (black white) | meshTex 1 |  |  |   | expanse |
| `96802959298771` | dense speckle nebula cloud | emitter 1 | 1 | 0.6 | FC  | galactic_rift |
| `13916934000` | faint radial burst | emitter 1 | 0 | 1.5 | FC  | galactic_rift |
| `13959942757` | soft radial fuzz burst (dandelion) | emitter 1 | -2 | 1 | FC  | galactic_rift |
| `7216852031` | cloudy noise puff (medium detail) | emitter 1 | -2 | 3 | FC  | galactic_rift |
| `117340288142239` | soft wisp arc (butterfly wings swirl) | emitter 1 | 1 | 0.15 | FC  | galactic_rift |
| `18356309922` | fan of small flame flicks upper arc | emitter 1 | -2 | 4 | FC  | galactic_rift |
| `16039823176` | thin glowing ring | emitter 1 | 1 | 25 | VPerp  | galactic_rift |
| `12363817291` | thin vertical soft streak (needle glow) | emitter 1 | 1 | 30 | VPar  | galactic_rift |
| `1315202524` | vertical needle line bright | emitter 1 | 1 | 12 | VPar  | galactic_rift |
| `7216852545` | diagonal slash streaks (claw marks triple) | emitter 1 | 1 | 0.15 | VPar  | galactic_rift |
| `9841245292` | dark soft smoke curl | emitter 1 | 1 | 0.1 | FC  | galactic_rift |
| `73487634359459` | faint swirling dust | emitter 1 | 1 | 0.04 | FC  | galactic_rift |
| `77608515494657` | soft star burst glow | emitter 1 | 1 | 0.1 | VPar  | hypergiant |
| `75579560954402` | flipbook 4x4 small dark wisps | emitter 1 | 1 | 1.9 | VPerp Grid4x4 | hypergiant |
| `97095404538384` | on black: faint star speck field (additive) | emitter 1 | 1 | 12 | VPerp  | hypergiant |
| `7746757129` | mesh/other | mesh 1 |  |  |   | hypergiant |
| `127726094452201` | dark grainy cloud noise | emitter 1 | -20 | 500 | FC Grid8x8 | missing |
| `129596865128056` | invisible | emitter 1 | -50 | 200 | FC Grid8x8 | missing |
| `130717140488290` | speckle ring (dusty ring of dots) | emitter 1 | -50 | 100 | FC Grid8x8 | missing |
| `12800312727` | scattered squiggles/worms | emitter 1 | 1 | 300 | FC Grid8x8 | missing |
| `105916408146711` | shard/arrow crystal fragment (3D-ish) | emitter 1 | 1 | 500 | VPar Grid8x8 | missing |
| `100791795683661` | dark dense smoke cloud | emitter 1 | -30 | 20 | FC  | missing |
| `79837411291722` | faint dotted swirl | emitter 1 | -50 | 60 | FC Grid8x8 | missing |
| `10695004167` | mesh/other | mesh 1 |  |  |   | missing |
| `14735002879` | single tiny dot off-center (maybe spark) | emitter 1 | 1 | 25 | FC  | moonrock |
| `836060185` | faint swirl eddies | emitter 1 | 1 | 3 | FC  | moonrock |
| `16970250421` | on black: flipbook 8x8 dark bubbles/puffs | emitter 1 | 1 | 2 | FC Grid8x8 | moonrock |
| `16970248646` | on black: flipbook 8x8 small comet/bubble sprites | emitter 1 | 1 | 2 | FC Grid8x8 | moonrock |
| `93389544912370` | dark swirl vortex (black hole with wisps) | emitter 1 | 1 | 0.25 | VPerp  | nil |
| `81263673272731` | faceted crystal gem sprite (octahedron, glossy) | emitter 1 | 1 | 50 | VPar  | nil |
| `14354336687` | faint scattered specks | emitter 1 | 1 | 10 | FC Grid4x4 | nova |
| `71676965703557` | faint wispy ring | emitter 1 | 1 | 1 | FC  | plasma |
| `17644457780` | thin square outline | emitter 1 | 1 | 10 | FC Grid8x8 | plasma |
| `110331394307225` | wispy splat cloud | emitter 1 | -1 | 0.1 | FC  | plasma |
| `11808623574` | faint smoky blob | emitter 1 | 1 | 2 | VPerp  | quantumyx |
| `12386363554` | sparse star specks | emitter 1 | 1 | 35 | VPerp  | quantumyx |
| `89169149094251` | flipbook 8x8 tiny dim bits | emitter 1 | 1 | 35 | VPerp Grid8x8 | quantumyx |
| `9841301023` | bright hot dot with glow halo | emitter 1 | 1 | 0.1 | VPerp  | quantumyx |
| `5076152048` | soft glow orb | emitter 1 | 1 | 3 | FC  | quantumyx |
| `128655661691531` | flipbook 8x8 small flame/ember tongues | emitter 1 | 1 | 3 | FC Grid8x8 | quantumyx |
| `134254043650523` | flipbook 4x4 small puff/sparkle clusters | emitter 1 | 1 | 2 | FC Grid4x4 | quantumyx |
| `16171528032` | bright dot top-left | emitter 1 | 1 | 3 | FC  | quantumyx |
| `11037515626` | bright fluffy burst small | emitter 1 | -3 | 3 | FC  | quantumyx |
| `13366434456` | wispy smoke plume curl | emitter 1 | 1 | 3 | FC  | quantumyx |
| `12250428891` | on black: flipbook 8x8 tiny point stars | emitter 1 | 1 | 35 | FCup Grid8x8 | quantumyx |
| `139220221730133` | flipbook 8x8 small triangle/shard sprites | emitter 1 | 1 | 25 | FC Grid8x8 | quantumyx |
| `94674295974856` | flipbook 4x4 black diamonds with white outline (card diamonds) | emitter 1 | 1 | 35 | FCup Grid4x4 | quantumyx |
| `11037549275` | on black: point flare with horizontal streak | emitter 1 | 1 | 15 | VPar  | quantumyx |
| `8890671325` | faint swirl line | emitter 1 | -1 | 1 | FC  | quantumyx |
| `15265581869` | dark lacy smoke (black filament) | emitter 1 | -1 | 123 | FC  | quantumyx |
| `14973884209` | on black: sharp cross flare | emitter 1 | 1 | 35 | FC  | quantumyx |
| `17605532275` | mesh/other | mesh 1 |  |  |   | quantumyx |
| `10695030336` | mesh/other | mesh 1 |  |  |   | quantumyx |
| `15502000285` | on black: chromatic segmented ring (prism halo) | emitter 1 | 1 | 0.5 | VPerp  | tesseract |
| `127719409149211` | faint dotted cloud | emitter 1 | -1 | 0 | FC  | voidrinyx |
| `11381560992` | flipbook 8x8 small curly wisps | emitter 1 | -5 | 3 | FC Grid8x8 | voidrinyx |
| `102697831417964` | chromatic starburst flare (rainbow rays) | emitter 1 | -1 | 15 | FC  | voidrinyx |
| `128610518728265` | small shard burst spark | emitter 1 | -15 | 15 | FC  | voidrinyx |
| `12656890347` | flipbook 8x8 small ring swirls | emitter 1 | 1 | 25 | FC Grid8x8 | voidrinyx |
| `95981596731268` | detailed spiral galaxy (arms with dust) | emitter 1 | -2 | 15 | FC  | voidrinyx |
| `15222191191` | flipbook 8x8 dim dark smoke | emitter 1 | 1 | 100 | FC Grid8x8 | voidrinyx |
| `17332847873` | flipbook 8x8 colored fire/dust puffs (orange/brown) | emitter 1 | -2 | 45 | FC Grid8x8 | voidrinyx |
| `13934610516` | flipbook 4x4 dark swirl (dark alpha) | emitter 1 | 1 | 4 | FC Grid4x4 | voidrinyx |
| `94414934458202` | mesh/other | mesh 1 |  |  |   | voidrinyx |
| `112499217258299` | mesh/other | mesh 1 |  |  |   | voidrinyx |
| `118908197138528` | mesh/other | mesh 1 |  |  |   | voidrinyx |
| `92859680957067` | mesh/other | mesh 1 |  |  |   | voidrinyx |
| `80666198426083` | mesh/other | mesh 1 |  |  |   | voidrinyx |
| `140383336554833` | mesh/other | SpecialMesh.mesh 1 |  |  |   | voidrinyx |
| `97119168227027` | mesh/other | SpecialMesh.mesh 1 |  |  |   | voidrinyx |
| `79538502406172` | mesh/other | SpecialMesh.mesh 1 |  |  |   | voidrinyx |
| `101302553334797` | mesh/other | SpecialMesh.mesh 1 |  |  |   | voidrinyx |
| `113292918404248` | mesh/other | SpecialMesh.mesh 1 |  |  |   | voidrinyx |
| `75711462286440` | mesh/other | SpecialMesh.mesh 1 |  |  |   | voidrinyx |

Recipe keys: LE = LightEmission, B = Brightness, FC = FacingCamera, VPerp/VPar = velocity orientation, size/tr = NumberSequence time:value(~envelope), life, rate, spd = speed, z = ZOffset, locked = LockedToPart, ts = TimeScale, col = colors.