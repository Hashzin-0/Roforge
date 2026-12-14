---
tags: [textures, map/everywhere]
---
# Everywhere Texture Catalog

Every texture used by the pro blocks in `ReplicatedStorage.Everywhere` of the vfx test place, most used first, with how the pros use it (LightEmission, median Brightness, orientation, flipbook layout). **Use this map's textures first** when building a block for the map, then [[Everywhere Texture Catalog]], then [[Texture Index]].

Pro blocks on this map: [[controller (Everywhere)]] · [[euphoria (Everywhere)]] · [[zenith (Everywhere)]]

See also [[Texture Pipeline and Rules]] and [[Map Fit]].

Scripts inside these blocks were lost on save (their sources are empty). The whole look comes from parts + emitters + beams + trails. Script names hint at the original motion: Spin, Float, SpawnStar, rotation.

## Texture catalog (193 assets, most used first)

| id | looks like | roles (count) | LE | median Brightness | orient / flipbook | used by |
|---|---|---|---|---|---|---|
| `18762827354` | caustic web tile (like 6, liquid lines) | Texture.tex 120 |  |  |   | zenith |
| `134160165648626` | soft wispy ring | Texture.tex 114 |  |  |   | zenith |
| `130168789772049` | faint symmetric ornament | beam(3D) 48, beam(face) 24 | 1 | 10 |   | euphoria |
| `125488210374229` | on black: vertical dim glitter strip (beam) | beam(3D) 48, beam(face) 24 | 1 | 10 |   | euphoria |
| `13280050232` | vertical smoke plume strip (beam) | beam(3D) 48, beam(face) 24 | 1 | 10 |   | euphoria |
| `72422620405641` | on black: point star with thin cross | emitter 49 | 1 | 10 | FC  | euphoria, zenith |
| `123675807271031` | flipbook 4x4 faint puffs | emitter 37 | -1 | 500 | FC Grid4x4 | zenith |
| `121317112500387` | on black: glitter strip vertical (beam) | beam(face) 36 | 1,0.4 | 40 |   | controller |
| `87818535868275` | mesh/other | mesh 32 |  |  |   | euphoria |
| `95941917493751` | faint | emitter 27 | 1 | 10 | FC,VPar Grid8x8 | euphoria |
| `132397344502727` | on black: tiny spark | emitter 24 | 1 | 2.725 | VPerp  | euphoria |
| `140324718477845` | on black: sparse glitter cloud | emitter 24 | 1 | 0.39 | FC  | euphoria |
| `91412813183168` | faint radial fibers | beam(3D) 24 | 1 | 0.12 |   | euphoria |
| `108208410888098` | vertical tendril lines (smoky veins, beam) | beam(3D) 21 | 1 | 1.3 |   | euphoria |
| `94513258966357` | flipbook 4x4 small smoke puffs | emitter 20 | -3 | 100 | FC Grid4x4 | zenith |
| `88301471259954` | flipbook 8x8 tiny faint marks | emitter 19 | -3 | 350 | FC Grid8x8 | zenith |
| `12278581364` | on black: thin twisting smoke strand (beam) | beam(3D) 12, trail 4, beam(face) 2 | 1 | 10 |   | euphoria |
| `89763422289713` | sparse specks | emitter 18 | 1 | 2500 | FC  | zenith |
| `91924863141962` | anamorphic lens flare (horizontal streak + halo) | emitter 17 | 1 | 15 | FC  | zenith |
| `91078333969112` | on black: tall smoke column curls (beam) | beam(3D) 16 | 1 | 0.26 |   | euphoria |
| `134030281358188` | faint vertical noise strip | beam(3D) 16 | 1 | 0.26 |   | euphoria |
| `73109947457110` | on black: diagonal flowing streak lines (beam) | beam(3D) 16 | 1 | 0.52 |   | euphoria |
| `15311536323` | voronoi cell pattern (grey cells tile) | meshTex 13 |  |  |   | euphoria |
| `18470709110` | flowing flame-like streak sheet | Texture.tex 12, beam(face) 1 | 1 | 15 |   | zenith |
| `135003532208120` | on black: horizontal band of sparse sparkles (beam) | beam(3D) 12 | 1 | 10 |   | euphoria |
| `16511986084` | point glow | beam(3D) 12 | 1 | 7.275 |   | euphoria |
| `128459532356137` | on black: vertical sparkle-dot column strip (beam) | beam(face) 12 | 1 | 10 |   | euphoria |
| `99418129568765` | on black: glitter strip vertical (dup) | beam(face) 12 | 1 | 2.21 |   | euphoria |
| `100711747748543` | chromatic twisted ribbons (rainbow-edged strands, beam) | beam(3D) 8, trail 4 | 1 | 0.13 |   | euphoria |
| `15222191191` | flipbook 8x8 dim dark smoke | emitter 12 | -15,1 | 70 | FC Grid8x8 | zenith |
| `87523041579344` | on black: faint chromatic bokeh blobs | Texture.tex 12 |  |  |   | zenith |
| `14545014898` | wispy energy beam strip (soft flame streak vertical) | Texture.tex 12 |  |  |   | zenith |
| `90262156470167` | mesh/other | mesh 8 |  |  |   | euphoria |
| `94625719867109` | mesh/other | mesh 8 |  |  |   | zenith |
| `74301966737736` | mesh/other | mesh 8 |  |  |   | zenith |
| `13135259077` | vertical wavy thick ribbon (beam) | beam(3D) 7 | 1 | 150 |   | zenith |
| `16056966102` | flipbook small droplet/flame tongues (few) | emitter 6 | -1 | 4 | VPar Grid4x4 | controller |
| `112999479321232` | on black: diagonal glitter streaks (beam) | beam(3D) 6 | 1 | 0.39 |   | euphoria |
| `110715652280143` | mesh/other | mesh 6 |  |  |   | zenith |
| `79372115249691` | mesh/other | mesh 6 |  |  |   | zenith |
| `81896358276668` | horizontal wispy dash lines (speed lines) | Texture.tex 6 |  |  |   | zenith |
| `10816143374` | caustic water pattern tile (light ripples) | Texture.tex 6 |  |  |   | zenith |
| `15059550875` | radial petal flower burst (dandelion wisps) | Texture.tex 6 |  |  |   | zenith |
| `16892453445` | vertical flame curtain strip (beam) | Texture.tex 6 |  |  |   | zenith |
| `14442131728` | flipbook 4x4 splash/smoke bursts (white, blotchy) | emitter 5 | 1,0.1 | 0.02 | FC,VPerp Grid4x4 | controller |
| `130270071822221` | faint cloud | emitter 5 | -3 | 1 | FC,FCup  | zenith |
| `129732204988744` | on black: dark smoky ring glowing edge | emitter 4 | 1 | 1 | VPerp  | controller |
| `6673021984` | soft radial glow medium | emitter 4 | 1,0 | 0.5 | FC  | controller, euphoria |
| `72550815923180` | glitter streak strip vertical (sparkle beam) | trail 4 |  |  |   | euphoria |
| `105733359835962` | vertical white band soft edges (plain column beam) | trail 4 |  |  |   | euphoria |
| `15270482724` | fluffy cloud puff | emitter 4 | 0 | 1 | FC  | zenith |
| `77885158367995` | shattered crack burst (broken glass star) | emitter 4 | 1 | 0.1 | VPerp  | zenith |
| `74145351397664` | mesh/other | mesh 4 |  |  |   | zenith |
| `17332847873` | flipbook 8x8 colored fire/dust puffs (orange/brown) | emitter 3 | 1,-1 | 0.5 | FC Grid8x8 | controller, zenith |
| `11355872735` | flipbook 8x8 smoke puffs (grey) | emitter 3 | 0.2,-2 | 15 | FC Grid8x8 | euphoria, zenith |
| `16512006463` | small soft dot glow | emitter 3 | 1 | 32 | FC  | euphoria, zenith |
| `90999859068012` | square knot/chinese border frame | meshTex 3 |  |  |   | euphoria |
| `134011190273375` | flipbook 4x4 small sparks dissolving | emitter 3 | -15 | 1500 | FC Grid4x4 | zenith |
| `15194500627` | flipbook 8x8 orange/colored ember dots | emitter 3 | 0 | 2 | FC Grid8x8 | zenith |
| `13575704611` | bright 4-point star flare | emitter 3 | 1 | 3 | FC  | zenith |
| `120003538191552` | on black: very faint point | emitter 3 | 1 | 4 | FC  | zenith |
| `82798669195289` | flipbook 4x4 faint wisps | emitter 3 | 1 | 45 | FC,VPerp Grid4x4 | zenith |
| `130303311883682` | mesh/other | mesh 3 |  |  |   | zenith |
| `135743768373499` | mesh/other | mesh 3 |  |  |   | zenith |
| `86092499883424` | mesh/other | mesh 3 |  |  |   | zenith |
| `14919880888` | flipbook 4x4 dark smoke puffs | emitter 2 | -1 | 1 | FC Grid4x4 | controller |
| `130383728635819` | faint | emitter 2 | 1 | 25 | FC Grid8x8 | controller |
| `114617146949361` | faint thin wisp | emitter 2 | 1 | 5 | FC Grid4x4 | controller |
| `130665832047450` | very faint dust | emitter 2 | 1 | 5 | FC Grid4x4 | controller |
| `76049055618028` | faint wispy | emitter 2 | 1 | 25 | FC Grid4x4 | controller |
| `15922928385` | flipbook 4x4 curly wisp strokes | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `15923930072` | flipbook 4x4 wind swirl strokes | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `15923888277` | flipbook 4x4 wind curls (horizontal) | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `15924029758` | flipbook 4x4 small curl wisps | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `15923960174` | flipbook 4x4 curl hooks | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `15923272267` | flipbook 4x4 wind loops | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `15923184309` | flipbook 4x4 wind wave strokes | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `15923017416` | flipbook 4x4 wind waves | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `97095404538384` | on black: faint star speck field (additive) | emitter 2 | 1 | 10 | FC Grid8x8 | controller |
| `107442426047040` | faint dark bubble ring | emitter 2 | -5 | 0.4 | VPerp  | controller |
| `71129968102374` | thin top arc | emitter 2 | 1 | 2 | VPerp  | controller |
| `71254194809253` | two tiny specks | emitter 2 | 1,-3 | 25 | FC  | controller |
| `89165101624851` | mesh/other | mesh 2 |  |  |   | controller |
| `6220384067` | mesh/other | mesh 2 |  |  |   | controller |
| `12401154143` | flipbook 8x8 faint dots | emitter 2 | 1 | 5.065 | FC Grid8x8 | euphoria |
| `119899405322213` | lacy nebula cloud | emitter 2 | 0,-15 | 10 | VPerp,FC  | euphoria |
| `137462662362184` | on black: horizontal scanline stripes (CRT lines) | emitter 2 | 1 | 0.15 | FC  | euphoria |
| `115742930526861` | faint small wisps | emitter 2 | 1 | 15 | FC  | euphoria, zenith |
| `83188057226383` | on black: small cross flare | emitter 2 | 1 | 0.13 | VPar  | euphoria |
| `18450717315` | thin diamond outline | emitter 2 | 1 | 0.07 | VPerp  | euphoria |
| `18453178759` | diamond outline double (rotated squares, soft) | emitter 2 | 1 | 0.11 | VPerp  | euphoria |
| `8956101641` | vertical torn smoke strip (beam) | beam(face) 2 | 1 | 0.07 |   | euphoria |
| `446111271` | lightning bolt beam strip (jagged vertical) | beam(face) 2 | 1 | 3.245 |   | euphoria |
| `13530571563` | vertical flame/drip tendrils (beam) | beam(face) 2 | 1 | 0.04 |   | euphoria |
| `103607439203825` | flipbook 4x4 small puffy splats | emitter 2 | -0.3 | 150 | FC Grid4x4 | zenith |
| `83727995611577` | flipbook 2x2 wispy flame tongues | emitter 2 | -2 | 175 | VPar Grid2x2 | zenith |
| `106835138892794` | faint star specks | emitter 2 | 1 | 75 | FC  | zenith |
| `75542841051997` | 4-point star flare thin | emitter 2 | 1,-1 | 45 | FC  | zenith |
| `2784679817` | small point flare | emitter 2 | 1 | 250 | FC  | zenith |
| `13380517587` | fluffy smoke/cloud puff bright | emitter 2 | -0.4 | 1 | VPerp,FC  | zenith |
| `15414238622` | flipbook crescent arcs row (smile arcs) | emitter 2 | 1 | 5 | FC Grid4x4 | zenith |
| `16511961942` | point flare with horizontal line | emitter 2 | 1 | 15 | FCup,FC  | zenith |
| `107264993528590` | on black: lens flare orb with ghosts | emitter 2 | 1 | 2 | FC,VPerp  | zenith |
| `101732777596309` | mesh/other | mesh 2 |  |  |   | zenith |
| `112861863860040` | mesh/other | mesh 2 |  |  |   | zenith |
| `111264901914115` | speckle nebula cluster | emitter 1 | 1 | 0.02 | FC  | controller |
| `70672579185599` | fluffy cloud puff | emitter 1 | 1 | 0.02 | FC  | controller |
| `138843460199010` | scattered lightning squiggles | emitter 1 | 1 | 25 | VPar Grid4x4 | controller |
| `14004145197` | flipbook 4x4 small bright splats | emitter 1 | 1 | 10 | FC Grid4x4 | euphoria |
| `13762623803` | flipbook 4x4 small flame wisps | emitter 1 | 1 | 0.39 | FC Grid4x4 | euphoria |
| `124619276075298` | flipbook 8x8 small flame tongues | emitter 1 | 1 | 10 | FC Grid8x8 | euphoria |
| `123782296718441` | flipbook 8x8 faint marks | emitter 1 | 1 | 0.26 | FC Grid8x8 | euphoria |
| `15419160032` | tiny white square bottom-left | emitter 1 | 1 | 10 | FC  | euphoria |
| `138565632737877` | flipbook 4x4 white square flakes (tumbling) | emitter 1 | 1 | 12 | FC Grid4x4 | euphoria |
| `13803008213` | flipbook 8x8 tiny curved flicks | emitter 1 | 1 | 0.01 | FC Grid8x8 | euphoria |
| `124283109946757` | flipbook 8x8 small streaks | emitter 1 | 1 | 10 | FC Grid8x8 | euphoria |
| `13802408466` | flipbook 4x4 petal/leaf flakes | emitter 1 | 1 | 3.765 | FC Grid4x4 | euphoria |
| `115162635802910` | invisible | emitter 1 | 1 | 10 | FC Grid8x8 | euphoria |
| `110170832236629` | soft glow orb | emitter 1 | 0.15 | 0.07 | FC  | euphoria |
| `92489502550990` | thin 4-point cross flare, very long thin | emitter 1 | 1 | 0.13 | VPerp  | euphoria |
| `7216855364` | bright swirly cloud burst | emitter 1 | 0.5 | 0.03 | FC  | euphoria |
| `113815553397496` | on black: flipbook 4x4 radial spark bursts | emitter 1 | 1 | 0.13 | FC Grid4x4 | euphoria |
| `97900364373667` | on black: very dark (black) | emitter 1 | 1 | 2.595 | FC  | euphoria |
| `80337463314642` | two chromatic lens bokeh slivers | emitter 1 | 1 | 0.52 | FC  | euphoria |
| `118981546443022` | chromatic radial starburst faint | emitter 1 | 1 | 2.595 | VPar  | euphoria |
| `15333819074` | flipbook 4x4 rough ring puffs | emitter 1 | 0.2 | 0.05 | VPerp Grid4x4 | euphoria |
| `17510992903` | flipbook 8x8 small sparks/embers | emitter 1 | 0.2 | 0.26 | FC Grid8x8 | euphoria |
| `11447021694` | flipbook 8x8 faint marks | emitter 1 | 0.2 | 0.13 | FC Grid8x8 | euphoria |
| `111508092337743` | tiny cross speck | emitter 1 | 1 | 1.95 | FC  | euphoria |
| `104713912387228` | horizontal thin flare | emitter 1 | 1 | 10 | FCup  | euphoria |
| `75175053186913` | on black: faint thin ring | emitter 1 | 1 | 0.75 | VPar  | euphoria |
| `112314090994834` | electric tendril spark burst (plasma branches) | emitter 1 | 1 | 0.09 | VPar  | euphoria |
| `72105230542920` | faint scattered sparks | emitter 1 | 1 | 0.78 | VPar Grid4x4 | euphoria |
| `134299351406955` | invisible | emitter 1 | 1 | 1.82 | FC  | euphoria |
| `16867389591` | flipbook 4x4 small smoke curls | emitter 1 | 0 | 0.52 | FC Grid4x4 | euphoria |
| `114305132798975` | chromatic prism shard (rainbow triangle glow) | emitter 1 | 1 | 0.06 | FC  | euphoria |
| `78719212883680` | faint sparse sparks | emitter 1 | 1 | 10 | FC Grid4x4 | euphoria |
| `122058622640638` | on black: flipbook 4x4 dark spark splats | emitter 1 | 1 | 0.13 | FC Grid4x4 | euphoria |
| `71993045257806` | flipbook 4x4 small comet flicks | emitter 1 | 1 | 10 | FC Grid4x4 | euphoria |
| `119056994068600` | faint dust | emitter 1 | 1 | 10 | FC  | euphoria |
| `139851738398320` | faint dust | emitter 1 | 1 | 10 | FC  | euphoria |
| `131987480265561` | on black: faint speck dust | emitter 1 | 1 | 0.13 | FC  | euphoria |
| `109843767992256` | on black: falling light streaks (vertical rain, sparse) | emitter 1 | 1 | 0.16 | VPar  | euphoria |
| `132603164248575` | on black: falling light streaks dense | emitter 1 | 1 | 0.08 | VPar  | euphoria |
| `112664491606298` | flipbook 4x4 star outlines / sparkle icons | emitter 1 | 1 | 10 | VPar Grid4x4 | euphoria |
| `6444340454` | tiny vertical wisp | emitter 1 | 1 | 10 | VPar  | euphoria |
| `16879840263` | vertical needle glow | emitter 1 | 1 | 10 | VPar  | euphoria |
| `116990121010112` | on black: thin smoke swirl strand (beam) | beam(3D) 1 | 1 | 0.52 |   | euphoria |
| `9295449811` | invisible | emitter 1 | 1 | 15 | FC Grid4x4 | zenith |
| `11802275950` | flipbook 4x4 lightning squiggles | emitter 1 | 1 | 250 | FC Grid4x4 | zenith |
| `131946373681101` | flipbook 4x4 faint curls | emitter 1 | 1 | 250 | FC Grid4x4 | zenith |
| `79288171292319` | few dark shard bits | emitter 1 | 1 | 1500 | FC  | zenith |
| `133979830017636` | faint specks | emitter 1 | 1 | 750 | FC  | zenith |
| `11338531964` | flipbook 8x8 faint slashes | emitter 1 | 1 | 2500 | VPar Grid8x8 | zenith |
| `13368444414` | flipbook 8x8 faint dots | emitter 1 | 0 | 5 | FC Grid8x8 | zenith |
| `16879806460` | tiny speck top | emitter 1 | 1 | 45 | FC  | zenith |
| `18870856433` | two tiny dots (sparse) | emitter 1 | 1 | 250 | FC  | zenith |
| `12878027420` | flipbook 8x8 small dots | emitter 1 | 0 | 6 | FC Grid8x8 | zenith |
| `75389644060501` | flipbook 4x4 grey square flakes | emitter 1 | 1 | 80 | FC Grid4x4 | zenith |
| `7556127048` | point flare horizontal | emitter 1 | 1 | 3 | FC  | zenith |
| `82921243876307` | anamorphic flare faint | emitter 1 | 1 | 3 | FC  | zenith |
| `74836328997968` | small radial spark burst (thin rays) | emitter 1 | 1 | 0.5 | FC  | zenith |
| `124535207786292` | lens flare streak with ghost dots | emitter 1 | 1 | 15 | FC  | zenith |
| `12105193694` | chromatic rainbow ring (soft) | emitter 1 | 1 | 1 | FC  | zenith |
| `13452217224` | flipbook 4x4 small spark bursts | emitter 1 | 1 | 0.2 | VPerp Grid4x4 | zenith |
| `14985053168` | flipbook 4x4 golden flame/leaf flicks (colored orange) | emitter 1 | 1 | 3 | FC Grid4x4 | zenith |
| `13958121160` | twisted smoke tendrils (wispy knot) | emitter 1 | 1 | 0.6 | FC  | zenith |
| `8684351794` | soft wisp swirl | emitter 1 | -3 | 15 | FC  | zenith |
| `81080758719887` | faint specks | emitter 1 | 1 | 5 | FC  | zenith |
| `124412739232895` | dark soft smoke cloud | emitter 1 | -5 | 15 | FC  | zenith |
| `8890673700` | small crescent swoosh with soft smoke | emitter 1 | 1 | 4 | FC  | zenith |
| `135326978114122` | faint electric field lines (magnetic) | emitter 1 | -1 | 3 | VPerp  | zenith |
| `12363778394` | radial sparkle burst with spikes (star glint) | emitter 1 | 1 | 5 | FC  | zenith |
| `79476683599471` | tiny bright point flare | emitter 1 | 1 | 0.4 | FCup  | zenith |
| `132837915552375` | chromatic X lens streak | emitter 1 | 1 | 0.1 | VPerp  | zenith |
| `74633209088223` | radial fuzzy ring (sun corona dark center) | emitter 1 | 0.7 | 0.2 | FC  | zenith |
| `17268259842` | radial light ray star (sunburst) | emitter 1 | 1 | 4 | FC  | zenith |
| `106290110024655` | radial ray petal burst (soft fan) | emitter 1 | 0.1 | 0.1 | VPerp  | zenith |
| `16511998441` | small bright point flare | emitter 1 | 1 | 35 | FC  | zenith |
| `8905832887` | small 4-point sparkle | emitter 1 | 1 | 150 | FC  | zenith |
| `10911246475` | tiny 4-point sparkle | emitter 1 | 1 | 35 | FC  | zenith |
| `13026594575` | flipbook 8x8 faint marks | emitter 1 | -3 | 19 | FC Grid8x8 | zenith |
| `18454698699` | twisted sparkle strands (DNA glitter helix beam) | beam(face) 1 | 1 | 150 |   | zenith |
| `15501861373` | on black: soft glowing swirl orb (nebula core) | beam(face) 1 | 1 | 15 |   | zenith |
| `102697831417964` | chromatic starburst flare (rainbow rays) | beam(face) 1 | 1 | 2 |   | zenith |
| `115544666170781` | on black: vertical smoke wisp strip (beam) | beam(face) 1 | 1 | 5 |   | zenith |
| `126201798833358` | mesh/other | mesh 1 |  |  |   | zenith |
| `97021422407701` | mesh/other | mesh 1 |  |  |   | zenith |
| `139310931456092` | mesh/other | mesh 1 |  |  |   | zenith |
| `72229591302681` | mesh/other | mesh 1 |  |  |   | zenith |
| `129039668996508` | mesh/other | mesh 1 |  |  |   | zenith |
| `2930247814` | hexagon honeycomb grid tile | SpecialMesh.tex 1 |  |  |   | zenith |
| `2936644507` | mesh/other | SpecialMesh.mesh 1 |  |  |   | zenith |

Recipe keys: LE = LightEmission, B = Brightness, FC = FacingCamera, VPerp/VPar = velocity orientation, size/tr = NumberSequence time:value(~envelope), life, rate, spd = speed, z = ZOffset, locked = LockedToPart, ts = TimeScale, col = colors.