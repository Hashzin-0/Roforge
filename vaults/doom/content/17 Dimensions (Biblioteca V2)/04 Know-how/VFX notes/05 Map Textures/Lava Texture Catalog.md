---
tags: [textures, map/lava]
---
# Lava Texture Catalog

Every texture used by the pro blocks in `ReplicatedStorage.lava` of the vfx test place, most used first, with how the pros use it (LightEmission, median Brightness, orientation, flipbook layout). **Use this map's textures first** when building a block for the map, then [[Everywhere Texture Catalog]], then [[Texture Index]].

Pro blocks on this map: [[blaze (lava)]] · [[eruption (lava)]] · [[ignityx (lava)]] · [[magma (lava)]] · [[mercury (lava)]] · [[sacrinare (lava)]] · [[scorched (lava)]] · [[temporal (lava)]] · [[thermos (lava)]] · [[vulcan (lava)]]

See also [[Texture Pipeline and Rules]] and [[Map Fit]].

Scripts inside these blocks were lost on save (their sources are empty). The whole look comes from parts + emitters + beams + trails. Script names hint at the original motion: Spin, Float, SpawnStar, rotation.

## Texture catalog (192 assets, most used first)

| id | looks like | roles (count) | LE | median Brightness | orient / flipbook | used by |
|---|---|---|---|---|---|---|
| `16329846815` | mesh/other | mesh 100 |  |  |   | scorched |
| `12713360851` | on black: vertical lightning bolt zigzag (beam) | beam(face) 58 | 1 | 15.01 |   | sacrinare |
| `17561811734` | caustic/electric web tile (wrap beam texture) | beam(face) 36, beam(3D) 4 | 1 | 20 |   | mercury, scorched |
| `13712010449` | flame/energy streak beam strip, multiple flickers | beam(face) 39 | 1 | 5 |   | mercury, sacrinare |
| `78994688675001` | flipbook vertical small streak dashes | emitter 31 | 1 | 100 | VPerp,VPar Grid4x4 | mercury |
| `15418442509` | vertical thin streaks sparse | emitter 25 | 1 | 200 | VPerp,VPar Grid4x4 | ignityx, mercury |
| `867619398` | big soft white orb | emitter 24 | 1 | 1 | FC  | eruption |
| `16511623380` | dark-outlined 4-point star (inverted sparkle) | emitter 24 | 1 | 1.6 | VPerp  | mercury |
| `14006773822` | flipbook 4x4 small smoke wisps | emitter 18 | 0.7,0.5 | 1 | VPerp,FC Grid4x4 | thermos |
| `14545014898` | wispy energy beam strip (soft flame streak vertical) | beam(face) 15 | 1 | 250 |   | ignityx |
| `126169459444169` | mesh/other | SpecialMesh.mesh 14, mesh 1 |  |  |   | ignityx |
| `79020163922107` | faint radial sun ring spikes | emitter 13 | 1 | 35 | VPerp,FC  | mercury |
| `11458438415` | flipbook 8x8 faint marks | emitter 12 | -3,0 | 1000 | FC Grid8x8 | ignityx, sacrinare |
| `79859337113979` | thick zigzag lightning bolt (bold) | beam(face) 12 | 1 | 15 |   | ignityx |
| `13710881045` | solid white square | Texture.tex 12 |  |  |   | ignityx |
| `14442131728` | flipbook 4x4 splash/smoke bursts (white, blotchy) | emitter 12 | 0,1 | 30 | VPerp Grid4x4 | magma |
| `16520870801` | crescent arc with bright point (slash/moon flare) | beam(face) 12 | 1 | 50 |   | mercury |
| `7151842823` | thin wiggly lightning strand vertical | beam(face) 12 | 1 | 100 |   | sacrinare |
| `11597664950` | flipbook 4x4 sparkle/ember clusters fading | emitter 12 | 1,0.3 | 12 | VPerp Grid4x4 | vulcan |
| `8890667599` | faint 4-point dark star glow | emitter 9 | 1,0 | 1 | FC,VPerp  | eruption, scorched, temporal |
| `17332847873` | flipbook 8x8 colored fire/dust puffs (orange/brown) | emitter 9 | -2.5,-2 | 18 | FC Grid8x8 | ignityx, sacrinare |
| `12800351571` | flipbook 2x2 twisted smoke puffs (pinwheel wisps) | emitter 8 | 1 | 0.535 | VPerp,FC Grid2x2 | eruption |
| `73401626133942` | flipbook 8x8 small dim wisps | emitter 8 | -15,1 | 34 | VPar,FC Grid8x8 | ignityx |
| `14050038331` | dense tangled wisp cluster | emitter 8 | -0.5,1 | 2 | VPerp,FC  | magma, scorched |
| `12713360200` | on black: soft plasma swirl blob | emitter 7 | 2,1 | 1 | VPar,FC  | blaze, eruption |
| `7216852031` | cloudy noise puff (medium detail) | emitter 7 | 1,-4 | 6 | VPerp,VPar  | mercury, scorched |
| `74836328997968` | small radial spark burst (thin rays) | emitter 7 | 1 | 35 | VPerp  | mercury |
| `11941047152` | flipbook 8x8 faint wisps | emitter 7 | -2,-0.5 | 500 | VPar,FC Grid8x8 | sacrinare, scorched |
| `80514058454844` | nearly invisible/very faint texture | emitter 7 | -2,1 | 5 | VPerp,FC  | scorched |
| `108671638834303` | faint specks | emitter 7 | 1 | 250 | VPerp,FC  | vulcan |
| `12713358795` | on black: X-shaped 4-point starburst | emitter 6 | 1 | 0.4 | VPar,FC  | eruption, temporal |
| `8030760338` | tiny hard dot glow | emitter 6 | 1 | 0.49 | FC  | eruption |
| `114122485080069` | on black: flowing fire lines tile (heat wave beam) | emitter 6 | 1 | 1 | VPerp  | ignityx |
| `11137657583` | billowing cloud/smoke wall texture (lava smoke tile) | emitter 6 | 0 | 0.3 | VPerp Grid4x4 | ignityx |
| `11163755167` | flipbook 4x4 swirl fire flicks (flame curls) | emitter 6 | 0 | 0.3 | VPerp Grid4x4 | magma |
| `13336761812` | flipbook 4x4 fire/flame burst dissipating | emitter 6 | 1 | 6 | VPerp Grid4x4 | magma |
| `100791795683661` | dark dense smoke cloud | emitter 6 | -3 | 0 | FC  | mercury |
| `106136255464464` | tangled glowing tendril (smoke vein) | emitter 6 | 1 | 25 | FC  | mercury |
| `91166737800498` | radial ray burst (spiky starburst) | emitter 6 | 1 | 2 | FC  | mercury |
| `16056965573` | flipbook 4x4 tiny dots | emitter 6 | 1 | 100 | VPar Grid4x4 | mercury |
| `18765326355` | smoke ring / vortex ring (circular wispy ring) | emitter 6 | -2 | 2 | FC  | mercury |
| `121792502448939` | bright spiky ring burst (explosion ring with rays) | emitter 6 | 1 | 2 | VPerp  | mercury |
| `17019604370` | ornate engraved frame/border (decorative corners) | emitter 6 | 1 | 0.06 | VPerp  | mercury |
| `90005892805641` | faint dust cloud | emitter 6 | 1 | 20 | VPerp  | scorched |
| `75012882715286` | bright fluffy fire-smoke burst | emitter 6 | 0 | 3 | VPerp  | scorched |
| `125115541693480` | faint dusty arc | emitter 6 | 1 | 50 | VPerp  | scorched |
| `1075864321` | big soft radial glow (bright center) | emitter 6 | 1 | 1 | VPerp  | temporal |
| `105226333032359` | flipbook 8x8 on black: bright smoke/explosion puffs (additive) | emitter 6 | 1 | 0.85 | VPerp Grid8x8 | vulcan |
| `16771440490` | flipbook 4x4 dark smoke/rock puffs | emitter 6 | -1.2 | 15 | VPerp Grid4x4 | vulcan |
| `12830011666` | flipbook 8x8 small wisps/puffs | emitter 6 | 0.33 | 0 | VPerp Grid8x8 | vulcan |
| `16512020778` | flipbook 8x8 small ember bits | emitter 5 | -0.3 | 5 | VPar Grid8x8 | ignityx |
| `12807576476` | on black: flipbook fire flick blobs (flame sprites) | emitter 4 | 1 | 3.835 | VPar,FC Grid4x4 | blaze, eruption |
| `11446801985` | flipbook 8x8 tiny faint specks | emitter 4 | 1 | 55 | FC,FCup Grid8x8 | ignityx, sacrinare, vulcan |
| `16616702945` | thin crackly lightning strand vertical | beam(face) 4 | 1 | 45 |   | ignityx |
| `446111271` | lightning bolt beam strip (jagged vertical) | beam(face) 4 | 0 | 45 |   | ignityx |
| `76704514713344` | mesh/other | SpecialMesh.mesh 4 |  |  |   | ignityx |
| `126182137015490` | mesh/other | SpecialMesh.mesh 4 |  |  |   | ignityx |
| `16501229582` | flipbook 8x8 faint dots | emitter 4 | -2,-5 | 5000 | FC Grid8x8 | sacrinare |
| `16879595559` | flipbook 4x4 flame tongues (vertical flames) | emitter 4 | 1,-5 | 1 | FC,VPar Grid4x4 | sacrinare, thermos |
| `9841245292` | dark soft smoke curl | emitter 4 | 1 | 10 | FC  | scorched |
| `126860210777207` | bright blotchy fire/smoke chunk | emitter 4 | 0 | 0.3 | FC  | scorched |
| `15419162005` | tiny dot bottom-left | emitter 4 | 1 | 250 | FC  | scorched |
| `14734980747` | tiny dot | emitter 4 | -10 | 0 | FC  | scorched |
| `12656840930` | flipbook 4x4 smoke puff swirl (white) | emitter 3 | 1 | 6.955 | FC Grid4x4 | blaze, eruption |
| `11355872735` | flipbook 8x8 smoke puffs (grey) | emitter 3 | 2,1 | 1 | VPar,FC Grid4x4 | blaze, eruption, ignityx |
| `12224333321` | on black: four sparkle stars (4-point) sheet | emitter 3 | 1 | 10 | FC Grid2x2 | eruption |
| `14919880888` | flipbook 4x4 dark smoke puffs | emitter 3 | -5 | 250 | FC Grid4x4 | sacrinare |
| `12251459424` | flowing ghostly flame sheets (heat haze wisps) | beam(face) 3 | 1 | 100 |   | sacrinare |
| `10365554384` | on black: jagged fire/aurora curtain strip (beam) | meshTex 3 |  |  |   | sacrinare |
| `13047163430` | tiny dot | emitter 3 | 1 | 1 | FC,VPar  | thermos |
| `12222002958` | soft dot glow off-center top-left (small orb) | emitter 2 | 1 | 10 | FC  | blaze |
| `7216854921` | faint smoke swirl | emitter 2 | 2,1 | 2.175 | VPar  | blaze, eruption |
| `1084969997` | on black: spiral streak swirl (vortex lines) | emitter 2 | 1 | 0.5 | VPerp  | eruption |
| `1269254614` | small vertical ellipse glow | emitter 2 | 1 | 0.41 | VPar  | eruption |
| `564847326` | clock/wheel dial sigil (concentric rings + spokes) | emitter 2 | 1 | 0.5 | VPerp  | eruption |
| `12221912380` | flipbook 4x4 rings shrinking/fading (ring pulse) | emitter 2 | 1 | 0.49 | FC Grid4x4 | eruption |
| `2545904564` | tiny dot | emitter 2 | 1 | 5 | FC,VPerp  | eruption, temporal |
| `11448304274` | bright dot glow top-left | emitter 2 | 1 | 15 | FC  | ignityx |
| `12306745644` | flipbook 8x8 small ember sprites (colored) | emitter 2 | -2.5 | 3 | FC Grid8x8 | ignityx |
| `116419724615918` | mesh/other | SpecialMesh.mesh 2 |  |  |   | ignityx |
| `14735002879` | single tiny dot off-center (maybe spark) | emitter 2 | 1 | 25 | FC  | magma |
| `111929153399942` | very faint tiny speck stars | emitter 2 | 1 | 100 | VPerp,FC  | mercury, scorched |
| `111264901914115` | speckle nebula cluster | emitter 2 | 1,0 | 3.5 | FC  | mercury, vulcan |
| `132218055971337` | flipbook 4x4 flame/smoke curls | emitter 2 | 0 | 150 | FC Grid4x4 | sacrinare |
| `16056966102` | flipbook small droplet/flame tongues (few) | emitter 2 | -2 | 600 | VPar Grid4x4 | sacrinare |
| `16867444334` | flipbook 4x4 faint smoke curls | emitter 2 | 1 | 25 | FC Grid4x4 | sacrinare |
| `11492870634` | scattered squiggle embers (curly sparks) | emitter 2 | 1 | 75 | FC Grid4x4 | sacrinare |
| `108221071233741` | mesh/other | mesh 2 |  |  |   | sacrinare |
| `5188651386` | mesh/other | mesh 2 |  |  |   | sacrinare |
| `8599882518` | vertical sharp needle glow | emitter 2 | 1 | 1 | VPar  | temporal |
| `1778625824` | Roman numeral clock face (time sigil) | emitter 2 | 1 | 1 | VPerp  | temporal |
| `99419609940083` | crescent flaming arc | emitter 2 | 1 | 1 | VPerp  | thermos |
| `12329058133` | thin glossy ring (soap bubble ring) | emitter 2 | 1 | 1 | VPerp  | thermos |
| `15394198783` | tiny dot | emitter 2 | 1 | 1 | FC  | thermos |
| `14952985177` | bright wispy flame strip (beam) | beam(face) 2 | 1 | 1 |   | thermos |
| `71358984643933` | dusty speckle ring cloud | emitter 2 | 1,0 | 6 | FC  | vulcan |
| `6893847210` | white tapered spike/fang (cone blade) | emitter 1 | 1 | 10 | VPar  | blaze |
| `12363818754` | vertical tapered flame needle | emitter 1 | 1 | 0.4 | VPerp  | eruption |
| `8315453693` | electric crack cloud (lightning veins in smoke) | emitter 1 | 1 | 0.2 | VPerp  | eruption |
| `2058077944` | on black: spiral swirl arcs (vortex, thick) | emitter 1 | 1 | 1 | VPerp  | eruption |
| `8890664804` | faint dark splat | emitter 1 | 1 | 1 | FC  | eruption |
| `448862775` | soft round haze | emitter 1 | 0.9 | 1 | FC  | eruption |
| `17510992903` | flipbook 8x8 small sparks/embers | emitter 1 | 0 | 100 | FC Grid8x8 | ignityx |
| `100300862060592` | invisible | emitter 1 | -2 | 40 | VPerp Grid4x4 | ignityx |
| `12131483712` | flipbook 4x4 flame bursts (like 18) | emitter 1 | -3 | 10 | FC Grid4x4 | ignityx |
| `134254043650523` | flipbook 4x4 small puff/sparkle clusters | emitter 1 | 0 | 1 | FC Grid4x4 | ignityx |
| `90758860623521` | on black: flipbook 8x8 tiny dim particles | emitter 1 | 1 | 4 | FC Grid8x8 | ignityx |
| `13762623803` | flipbook 4x4 small flame wisps | emitter 1 | 1 | 15 | FC Grid4x4 | ignityx |
| `105956214912023` | mesh/other | mesh 1 |  |  |   | ignityx |
| `112300117299005` | mesh/other | mesh 1 |  |  |   | ignityx |
| `131853466576435` | mesh/other | mesh 1 |  |  |   | ignityx |
| `93108486537049` | mesh/other | mesh 1 |  |  |   | ignityx |
| `122150693795426` | mesh/other | mesh 1 |  |  |   | ignityx |
| `132753487231599` | mesh/other | mesh 1 |  |  |   | ignityx |
| `134830163839374` | mesh/other | mesh 1 |  |  |   | ignityx |
| `528256032` | dense grainy smoke ball | emitter 1 | 1 | 0.5 | VPerp  | magma |
| `12302665387` | noisy speckle cloud (dense dust/sparkle cluster) | emitter 1 | 0 | 1 | VPerp  | magma |
| `16563767062` | mesh/other | mesh 1 |  |  |   | magma |
| `130717140488290` | speckle ring (dusty ring of dots) | emitter 1 | 1 | 15 | VPerp  | mercury |
| `100041923523366` | flower-like radial wisp burst (petal smoke ring) | emitter 1 | -10 | 0.5 | VPerp  | mercury |
| `96689535437673` | faint star specks | emitter 1 | 1 | 25 | VPar  | mercury |
| `127726094452201` | dark grainy cloud noise | emitter 1 | 0 | 2 | VPar  | mercury |
| `18460775450` | sparse speckle dust field | emitter 1 | 1 | 5 | FC  | mercury |
| `123944171771230` | faint dark ring swirl | emitter 1 | 1 | 4 | FC  | mercury |
| `128655661691531` | flipbook 8x8 small flame/ember tongues | emitter 1 | 1 | 500 | FC Grid8x8 | mercury |
| `99433959462824` | small meteors/streak sparks diagonal | emitter 1 | 1 | 500 | VPar Grid4x4 | mercury |
| `12812752271` | mesh/other | mesh 1 |  |  |   | mercury |
| `10695004167` | mesh/other | mesh 1 |  |  |   | mercury |
| `15222191191` | flipbook 8x8 dim dark smoke | emitter 1 | -2 | 200 | FCup Grid8x8 | sacrinare |
| `13780092154` | flipbook 4x4 swirly spark curls | emitter 1 | 1 | 25 | FC Grid4x4 | sacrinare |
| `11622450564` | flipbook 4x4 dark rock chips | emitter 1 | 1 | 1000 | FCup Grid4x4 | sacrinare |
| `16511998441` | small bright point flare | emitter 1 | 1 | 15 | FC  | sacrinare |
| `11037549275` | on black: point flare with horizontal streak | emitter 1 | 1 | 0.01 | FC  | sacrinare |
| `14050533905` | flipbook 2x2 fluffy clouds | emitter 1 | -2 | 35 | VPar Grid2x2 | sacrinare |
| `126178873329014` | flipbook 4x4 faint round puffs | emitter 1 | 1 | 4 | FC Grid4x4 | sacrinare |
| `17332831347` | flipbook 8x8 tiny faint puffs | emitter 1 | -5 | 50 | FC Grid8x8 | sacrinare |
| `15371082237` | flipbook 4x4 black ink splats (dark alpha) | emitter 1 | 0 | 450 | FC Grid4x4 | sacrinare |
| `8890673700` | small crescent swoosh with soft smoke | emitter 1 | 1 | 45 | FC Grid4x4 | sacrinare |
| `16845044603` | flipbook 4x4 black/white smoke splats (on transparent) | emitter 1 | 0 | 450 | FC Grid4x4 | sacrinare |
| `13486412595` | flipbook 4x4 splash droplets | emitter 1 | -5 | 2 | FC Grid4x4 | sacrinare |
| `15253860988` | tall smoke column wisps (realistic smoke strip, beam) | beam(face) 1 | 0 | 0.2 |   | sacrinare |
| `16616704876` | thin wiggly lightning strand | beam(face) 1 | 1 | 200 |   | sacrinare |
| `100121450818622` | mesh/other | mesh 1 |  |  |   | sacrinare |
| `5705014362` | mesh/other | mesh 1 |  |  |   | sacrinare |
| `78449766190951` | mesh/other | mesh 1 |  |  |   | sacrinare |
| `105142103233817` | mesh/other | mesh 1 |  |  |   | sacrinare |
| `12352572126` | on black: wispy smoke lines tile (beam) | SpecialMesh.tex 1 |  |  |   | sacrinare |
| `13916934000` | faint radial burst | emitter 1 | 0.9 | 1 | VPerp  | scorched |
| `17222880434` | wispy spiral ring (tornado ring) | emitter 1 | -0.5 | 0 | VPerp  | scorched |
| `15683692190` | thin crescent arc | emitter 1 | 1 | 12 | VPerp  | scorched |
| `7216851605` | cloud puff cluster (bubbly foam) | emitter 1 | 1 | 0.01 | VPerp  | scorched |
| `18450523933` | faint noisy dust cloud | emitter 1 | 1 | 10 | VPerp  | scorched |
| `17492168489` | dark crater/burnt ring cloud (dark smoke ring) | emitter 1 | 0.6 | 0.4 | VPerp  | scorched |
| `11381560992` | flipbook 8x8 small curly wisps | emitter 1 | 1 | 0.3 | VPerp Grid8x8 | scorched |
| `14050223758` | bright soft cloud burst | emitter 1 | 0.4 | 0.01 | FC  | scorched |
| `13992190852` | flipbook 4x4 faint dark ring puffs | emitter 1 | 1 | 2.5 | FC Grid4x4 | scorched |
| `12683695494` | flipbook 8x8 small comet sparks | emitter 1 | 0 | 0 | FC Grid8x8 | scorched |
| `108346029551649` | sparkly nebula dust | emitter 1 | 1 | 0.02 | FC  | scorched |
| `15441153502` | tiny dot | emitter 1 | 1 | 20 | FC  | scorched |
| `12363817291` | thin vertical soft streak (needle glow) | emitter 1 | 1 | 150 | VPar  | scorched |
| `875113764` | very soft faint orb (haze) | emitter 1 | 1 | 5 | VPerp Grid2x2 | temporal |
| `12221915979` | flipbook 2x2 torn flame splats | emitter 1 | 1 | 5 | VPerp Grid2x2 | temporal |
| `8966886535` | clock hand (ornate needle) | emitter 1 | 5 | 0 | VPerp  | temporal |
| `8084911316` | thin crescent arc left | emitter 1 | 1 | 1 | VPerp  | temporal |
| `15013979783` | flipbook 4x4 small smoke curls | emitter 1 | 1 | 1 | FC Grid4x4 | thermos |
| `11037547494` | on black: small star cluster points | emitter 1 | 1 | 1 | FC  | thermos |
| `18452750306` | fine noise speckle disk | emitter 1 | 1 | 3 | VPerp  | thermos |
| `14198026924` | horizontal thin line streak | emitter 1 | 1 | 3 | VPerp  | thermos |
| `7216979420` | horizontal soft streak (comet/wind streak) | emitter 1 | 1 | 10 | VPerp  | thermos |
| `9499725747` | paper/leaf flake sheet (like 79) | emitter 1 | 1 | 1 | FC Grid4x4 | thermos |
| `81898276106818` | broken glowing ring arcs | emitter 1 | 1 | 1 | VPerp  | thermos |
| `123048715142988` | faint smoky ring | emitter 1 | 1 | 1 | VPerp  | thermos |
| `17426702695` | spiral vortex rings (whirlpool swirl, bright) | emitter 1 | 1 | 1 | VPerp  | thermos |
| `118693937668103` | dotted speck ring cloud | emitter 1 | 1 | 1 | VPerp  | thermos |
| `15845909331` | flipbook 8x8 small square flakes | emitter 1 | 1 | 1 | VPar Grid8x8 | thermos |
| `11037514440` | soft fire glow blob | emitter 1 | 1 | 1 | VPerp  | thermos |
| `15824423571` | faint | emitter 1 | 1 | 1 | FC  | thermos |
| `120213047918540` | speckle blob | emitter 1 | 1 | 1 | FC  | thermos |
| `10472974536` | blobby plasma/liquid beam strip | beam(face) 1 | 1 | 1 |   | thermos |
| `15398097961` | molten/lava flow strip vertical soft (beam) | beam(face) 1 | 1 | 1 |   | thermos |
| `9281305957` | smoky swirl ring glowing | emitter 1 | 1 | 0.3 | VPar  | vulcan |
| `129568142890714` | faint smoky ring | emitter 1 | -1.5 | 0.1 | FC  | vulcan |
| `105475234358933` | nebula dust with stars | emitter 1 | -1 | 0 | FC  | vulcan |
| `76294528710224` | grainy cloud ball | emitter 1 | -0.5 | 0.1 | FC  | vulcan |
| `80244224184875` | faint speckle cloud | emitter 1 | -3 | 0.5 | FC  | vulcan |
| `103785833837849` | invisible/very faint | emitter 1 | 0 | 0 | FC  | vulcan |
| `12865656309` | flipbook 8x8 small soft puffs | emitter 1 | 0 | 0 | FC Grid8x8 | vulcan |
| `14727016281` | flipbook 8x8 faint streaks | emitter 1 | 1 | 1 | FC Grid8x8 | vulcan |
| `6673021984` | soft radial glow medium | emitter 1 | 1 | 1 | FC Grid8x8 | vulcan |
| `16879591102` | flipbook 8x8 tiny dots | emitter 1 | 1 | 150 | VPar Grid8x8 | vulcan |
| `18870856433` | two tiny dots (sparse) | emitter 1 | 0 | 0 | VPar Grid8x8 | vulcan |
| `13490279224` | mesh/other | mesh 1 |  |  |   | vulcan |

Recipe keys: LE = LightEmission, B = Brightness, FC = FacingCamera, VPerp/VPar = velocity orientation, size/tr = NumberSequence time:value(~envelope), life, rate, spd = speed, z = ZOffset, locked = LockedToPart, ts = TimeScale, col = colors.