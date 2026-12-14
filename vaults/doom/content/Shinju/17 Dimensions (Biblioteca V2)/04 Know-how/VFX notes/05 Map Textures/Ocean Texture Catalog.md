---
tags: [textures, map/ocean]
---
# Ocean Texture Catalog

Every texture used by the pro blocks in `ReplicatedStorage.ocean` of the vfx test place, most used first, with how the pros use it (LightEmission, median Brightness, orientation, flipbook layout). **Use this map's textures first** when building a block for the map, then [[Everywhere Texture Catalog]], then [[Texture Index]].

Pro blocks on this map: [[aqua (ocean)]] · [[bubbly (ocean)]] · [[ethereal (ocean)]] · [[jellyfish (ocean)]] · [[luminescent (ocean)]] · [[midnight (ocean)]] · [[relic (ocean)]] · [[unbinilium (ocean)]] · [[whirlpool (ocean)]]

See also [[Texture Pipeline and Rules]] and [[Map Fit]].

Scripts inside these blocks were lost on save (their sources are empty). The whole look comes from parts + emitters + beams + trails. Script names hint at the original motion: Spin, Float, SpawnStar, rotation.

## Texture catalog (156 assets, most used first)

| id | looks like | roles (count) | LE | median Brightness | orient / flipbook | used by |
|---|---|---|---|---|---|---|
| `14952985177` | bright wispy flame strip (beam) | beam(face) 71 | 1 | 2 |   | relic |
| `12812752267` | mesh/other | mesh 53 |  |  |   | bubbly, unbinilium |
| `14191603094` | vertical soft streaks (waterfall/light beam strip) | beam(3D) 48 | 1,0 | 1 |   | jellyfish |
| `10472974536` | blobby plasma/liquid beam strip | beam(face) 48 | 1 | 2 |   | relic |
| `11829306338` | thin smooth curved line (S wave beam) | beam(face) 39, beam(3D) 5 | 1 | 1 |   | luminescent |
| `106439449216814` | on black: vertical glitter drip strip (beam) | beam(3D) 36 | 1 | 0.3 |   | ethereal |
| `102798883322216` | on black: vertical faint glitter drips (beam) | beam(3D) 36 | 1 | 8 |   | ethereal |
| `90779291713897` | thin hexagon outline | emitter 30 | 1 | 20 | VPerp  | unbinilium |
| `14124153904` | very soft round glow, low contrast | emitter 25 | 1 | 60 | FC  | unbinilium |
| `10537588488` | spiral galaxy swirl (bright arms) | emitter 24 | 1 | 1 | FC  | jellyfish |
| `114227609287213` | glowing square outline (neon frame) | beam(3D) 24 | 1 | 6 |   | unbinilium |
| `13273852131` | dark square with glow outline (pixel inverse) | beam(3D) 24 | 0.9 | 6 |   | unbinilium |
| `111983827344492` | on black: ornate symmetric filigree tile (kaleidoscope) | beam(3D) 24 | 1 | 0.25 |   | unbinilium |
| `98117279975189` | dotted grid with corner brackets (HUD) | beam(3D) 24 | 1 | 4 |   | unbinilium |
| `13365068138` | flipbook 8x8 tiny dim dots | emitter 17 | 1,-6 | 10 | VPerp,FC Grid8x8 | jellyfish, midnight |
| `10816143374` | caustic water pattern tile (light ripples) | beam(3D) 16 | 1 | 2 |   | relic |
| `12386363554` | sparse star specks | emitter 16 | 1 | 8 | FC,VPerp  | whirlpool |
| `111929153399942` | very faint tiny speck stars | emitter 13 | 1 | 40 | FC  | ethereal, unbinilium |
| `12781806168` | lightning bolt with soft outer glow, winding | beam(face) 12 | 1 | 1 |   | luminescent |
| `125552156591532` | soft blotchy fog cloud | emitter 12 | 1 | 0.08 | FC  | unbinilium |
| `98972505760150` | sparkle speck cluster dense | emitter 12 | 1 | 0.025 | FC  | unbinilium |
| `4886514859` | mesh/other | mesh 12 |  |  |   | unbinilium |
| `12302665387` | noisy speckle cloud (dense dust/sparkle cluster) | emitter 11 | 1 | 1 | VPerp,FC  | whirlpool |
| `12222002958` | soft dot glow off-center top-left (small orb) | emitter 9 | 1 | 2 | FC  | whirlpool |
| `18460775450` | sparse speckle dust field | emitter 8 | 1 | 1 | FC  | bubbly, unbinilium |
| `84335294670524` | faint jellyfish/eye-like wisps | beam(3D) 8 | 1 | 0.2 |   | ethereal |
| `12713360567` | lightning/energy wavy bolt strip w/ glow | beam(face) 8 | 1 | 2 |   | jellyfish |
| `12683695494` | flipbook 8x8 small comet sparks | emitter 8 | 1 | 8 | VPerp,FC Grid8x8 | whirlpool |
| `14878903031` | foamy water/bubble strip vertical (beam) | beam(3D) 8 | 1 | 0.5 |   | whirlpool |
| `15781442586` | on black: flowing water/smoke lines vertical (beam) | beam(3D) 8 | 1 | 0.2 |   | whirlpool |
| `13712011229` | soft wavy streak sheet (underwater light rays) | beam(3D) 8 | 1 | 0.2 |   | whirlpool |
| `13509311302` | on black: vertical light shafts (god rays beam) | beam(3D) 8 | 1 | 0.2 |   | whirlpool |
| `14878903342` | foamy bubbly strip vertical (beam) | beam(3D) 8 | 1 | 0.2 |   | whirlpool |
| `12191903502` | twisting translucent ribbon (silk helix beam) | beam(3D) 5, beam(face) 2 | 1 | 10 |   | jellyfish, luminescent |
| `11414312820` | wispy smoke curl (single) | emitter 7 | 1 | 0.2 | VPerp,VPar  | luminescent |
| `87160246794036` | scattered star specks field | emitter 7 | 1 | 25 | VPerp,FC  | luminescent |
| `79888277233564` | faint wisp | emitter 7 | 1 | 6 | FC  | unbinilium |
| `16995731379` | soft white blob (droplet highlight) | emitter 7 | 1 | 20 | FC  | unbinilium |
| `13336761812` | flipbook 4x4 fire/flame burst dissipating | emitter 6 | 1 | 1 | VPerp Grid4x4 | aqua |
| `11846336638` | flipbook 4x4 impact splash/spike burst | emitter 6 | 1 | 5 | VPerp Grid4x4 | aqua |
| `13455668887` | flipbook 4x4 big cloud puff bursts dissipating | emitter 6 | 1 | 1.5 | VPerp Grid4x4 | aqua |
| `80514058454844` | nearly invisible/very faint texture | emitter 6 | 1 | 150 | VPerp  | bubbly |
| `18155595035` | tiny dot center | emitter 6 | 1 | 25 | VPerp  | luminescent |
| `78348753856683` | small 4-point sparkle star | emitter 6 | 1 | 3 | VPerp  | unbinilium |
| `12830011666` | flipbook 8x8 small wisps/puffs | emitter 6 | 1 | 8 | FC Grid8x8 | whirlpool |
| `9295449811` | invisible | emitter 5 | 1,-1 | 1 | FC Grid4x4 | bubbly, jellyfish, relic |
| `15398097961` | molten/lava flow strip vertical soft (beam) | beam(3D) 5 | 1 | 0.2 |   | luminescent |
| `12352572126` | on black: wispy smoke lines tile (beam) | beam(3D) 4 | 1 | 0.1 |   | ethereal |
| `125735123184725` | glowing web sphere/ring (electric ring bubble) | emitter 3 | 1,0 | 0.1 | VPerp  | midnight |
| `16172858603` | flipbook 4x4 dark smoke puffs | emitter 3 | 0.8 | 1 | FC Grid4x4 | relic |
| `7216852031` | cloudy noise puff (medium detail) | emitter 2 | 0.1,0.2 | 0.08 | FC  | bubbly, unbinilium |
| `71358984643933` | dusty speckle ring cloud | emitter 2 | 1,-1 | 1 | FC  | ethereal |
| `129568142890714` | faint smoky ring | emitter 2 | 1 | 1 | FC,VPerp  | ethereal |
| `18870856433` | two tiny dots (sparse) | emitter 2 | 1 | 6 | FC  | ethereal |
| `122095002207836` | sparkle cluster | emitter 2 | 1,0.85 | 0.8 | VPerp  | ethereal |
| `129275412277054` | flipbook 8x8 small bubble/foam bits | emitter 2 | 1 | 0.15 | VPerp,FC Grid8x8 | ethereal |
| `74836328997968` | small radial spark burst (thin rays) | emitter 2 | 1 | 9 | VPerp  | ethereal |
| `116309038552133` | mesh/other | mesh 2 |  |  |   | ethereal |
| `12942158384` | soft dot top-left | emitter 2 | -1,1 | 10 | FC  | jellyfish |
| `13711999895` | 4-point star flare with glow | emitter 2 | 1,-1 | 1 | FC  | jellyfish |
| `14006783533` | sharp 4-point star | emitter 2 | -1,1 | 10 | FC  | jellyfish |
| `11389369395` | flipbook 4x4 small swirl puffs | emitter 2 | 1,-6 | 1 | FC Grid4x4 | jellyfish |
| `15989904878` | chromatic sliver (thin rainbow-edged lens streak) | emitter 2 | 1 | 5 | VPar  | luminescent |
| `106835138892794` | faint star specks | emitter 2 | 1 | 1.25 | VPerp  | midnight |
| `10372847108` | thick wispy ring (foamy ring) | emitter 2 | 0,1 | 0.1 | VPerp  | midnight |
| `120320962206652` | thin crescent arc large | emitter 2 | 0,1 | 0.5 | VPerp  | midnight |
| `99369537300149` | soft haze orb | emitter 2 | 0,1 | 1 | VPerp  | midnight |
| `8030760338` | tiny hard dot glow | emitter 2 | -3,0 | 1 | FC  | midnight |
| `92799382824634` | faint speckle cloud | emitter 2 | 0,1 | 0.25 | FC  | midnight |
| `1525327413` | cumulus cloud puff, detailed | emitter 2 | 0 | 0 | VPerp  | midnight |
| `6673021984` | soft radial glow medium | emitter 2 | 1 | 1 | FC  | relic |
| `18625401193` | faint thin arc | emitter 2 | 1 | 40 | VPerp  | unbinilium |
| `3052949762` | horizontal thin flare line with soft glow (anamorphic) | emitter 2 | 1 | 5 | VPar,VPerp  | unbinilium, whirlpool |
| `7185003058` | bubble sphere (translucent circle with rim) | emitter 2 | 1 | 1 | VPerp  | whirlpool |
| `10558425570` | thin crescent arc | emitter 2 | 1 | 6 | VPerp  | whirlpool |
| `15224581305` | vertical diamond needle glint | emitter 2 | 1 | 5 | VPerp  | whirlpool |
| `14735002879` | single tiny dot off-center (maybe spark) | emitter 1 | 1 | 25 | FC  | aqua |
| `7216855489` | speckled splash blob | emitter 1 | 1 | 0.8 | VPerp  | aqua |
| `836060185` | faint swirl eddies | emitter 1 | 1 | 3 | FC  | aqua |
| `16970250421` | on black: flipbook 8x8 dark bubbles/puffs | emitter 1 | 1 | 2 | FC Grid8x8 | aqua |
| `16970248646` | on black: flipbook 8x8 small comet/bubble sprites | emitter 1 | 1 | 2 | FC Grid8x8 | aqua |
| `13712002536` | flipbook 4x4 small bubble clusters | emitter 1 | 1 | 0.2 | VPerp Grid4x4 | bubbly |
| `11381560992` | flipbook 8x8 small curly wisps | emitter 1 | 1 | 0.1 | FC Grid8x8 | bubbly |
| `18870857123` | sparse specks | emitter 1 | 1 | 10 | FC  | bubbly |
| `8890668553` | small swoosh curl | emitter 1 | -0.1 | 0.2 | FC  | bubbly |
| `16877832428` | flipbook 4x4 smoke rings | emitter 1 | 1 | 0.035 | FC Grid4x4 | bubbly |
| `90005892805641` | faint dust cloud | emitter 1 | 1 | 0.1 | FC  | bubbly |
| `13763005781` | flipbook small blob droplets | emitter 1 | 1 | 20 | FC Grid4x4 | bubbly |
| `111264901914115` | speckle nebula cluster | emitter 1 | 0 | 0.3 | FC  | ethereal |
| `16879578139` | flipbook 8x8 small curved flakes | emitter 1 | 1 | 5 | FC Grid8x8 | ethereal |
| `72596724147924` | blurry smeared cloud | emitter 1 | 1 | 0.5 | VPerp  | ethereal |
| `8890659125` | small twisted wisp (figure-8 glow) | emitter 1 | 1 | 0.65 | VPerp Grid8x8 | ethereal |
| `129686026550546` | splatter speckle cloud (foam) | emitter 1 | 1 | 0.3 | VPerp  | ethereal |
| `130665832047450` | very faint dust | emitter 1 | 1 | 40 | FC  | ethereal |
| `103785833837849` | invisible/very faint | emitter 1 | 1 | 30 | VPerp  | ethereal |
| `16434901408` | crescent ring with wispy arc | emitter 1 | 0 | 0.3 | VPerp  | ethereal |
| `12363778394` | radial sparkle burst with spikes (star glint) | emitter 1 | 1 | 0.05 | VPerp  | ethereal |
| `14945581435` | flipbook 4x4 glossy bubbles (3D bubble sprites) | emitter 1 | 1 | 0.015 | FC Grid4x4 | ethereal |
| `11390649234` | on black: thin wispy ring (smoke ring) | emitter 1 | 1 | 0.8 | FC  | ethereal |
| `103748134777219` | mesh/other | mesh 1 |  |  |   | ethereal |
| `124751891255457` | mesh/other | mesh 1 |  |  |   | ethereal |
| `11895782540` | on black: flipbook 4x4 dissolving bubble rings | emitter 1 | 1 | 1 | VPerp Grid4x4 | jellyfish |
| `17599767264` | fish silhouette (black, dark alpha) | emitter 1 | 0.9 | 1 | VPerp  | jellyfish |
| `13934610516` | flipbook 4x4 dark swirl (dark alpha) | emitter 1 | 1 | 1 | FC Grid4x4 | jellyfish |
| `13958121160` | twisted smoke tendrils (wispy knot) | emitter 1 | 1 | 1 | VPar  | luminescent |
| `7216979420` | horizontal soft streak (comet/wind streak) | emitter 1 | 1 | 1 | VPar  | luminescent |
| `113206708550622` | flipbook 4x4 tiny sparkles | emitter 1 | 1 | 1 | FC Grid4x4 | luminescent |
| `92300947819364` | invisible | emitter 1 | 1 | 5 | FC Grid4x4 | luminescent |
| `12656877787` | flipbook 8x8 small bubble rings | emitter 1 | 1 | 2 | FC Grid8x8 | luminescent |
| `12386378844` | tiny dot center | emitter 1 | 1 | 5 | FC  | luminescent |
| `11355872735` | flipbook 8x8 smoke puffs (grey) | emitter 1 | 0 | 1 | FC Grid8x8 | luminescent |
| `13366434456` | wispy smoke plume curl | emitter 1 | 1 | 0.1 | FC  | luminescent |
| `89763422289713` | sparse specks | emitter 1 | 1 | 5 | FC  | luminescent |
| `6246398215` | double glossy ring arcs (bubble ring) | emitter 1 | 1 | 0.1 | VPerp Grid8x8 | midnight |
| `91458692181989` | shattered glass crack web | emitter 1 | 0 | 1 | VPerp  | midnight |
| `17223810605` | wispy vortex ring (thick) | emitter 1 | 0 | 1 | VPerp  | midnight |
| `16879806460` | tiny speck top | emitter 1 | -25 | 10 | FC  | midnight |
| `9841260857` | vertical flame/water wisp column | emitter 1 | 0 | 0.25 | FC  | midnight |
| `111384593565272` | grainy cloud ball | emitter 1 | 0 | 0 | FC  | midnight |
| `90699600186298` | faint specks | emitter 1 | 1 | 2 | FC  | midnight |
| `117962134521217` | speckled dust cloud medium | emitter 1 | 1 | 0.1 | FC  | midnight |
| `108463674494908` | on black: star cluster field | emitter 1 | 1 | 1 | VPerp  | midnight |
| `17005524119` | scattered small bird/tick shapes (flock v-shapes) | emitter 1 | 1 | 1.5 | VPerp Grid4x4 | midnight |
| `14050526759` | flipbook 2x2 big fluffy smoke clouds | emitter 1 | 1 | 1 | VPar Grid2x2 | relic |
| `81629302579760` | hand-drawn rune stroke (scratch glyph) | emitter 1 | 1 | 2 | FC  | relic |
| `73851212528388` | hand-drawn rune "4"-like scratch | emitter 1 | 1 | 2 | FC  | relic |
| `76058712839844` | hand-drawn caret rune | emitter 1 | 1 | 2 | FC  | relic |
| `102857635437534` | hand-drawn gate rune (scratch lines) | emitter 1 | 1 | 2 | FC  | relic |
| `7216848832` | X starburst (sharp 4 spikes diagonal) | emitter 1 | 1 | 10 | FC  | relic |
| `13486412308` | flipbook 4x4 leaf/petal flutters | emitter 1 | 1 | 1 | FC Grid4x4 | relic |
| `14006773822` | flipbook 4x4 small smoke wisps | emitter 1 | 1 | 1 | FC Grid4x4 | relic |
| `12482525722` | bright sparkle cluster | emitter 1 | 1 | 1 | FC  | relic |
| `13463784319` | scattered white triangle shards (debris sheet) | emitter 1 | 1 | 1 | FC Grid4x4 | relic |
| `13973317169` | flipbook 4x4 triangle outlines | emitter 1 | 1 | 1 | FC Grid4x4 | relic |
| `12591789267` | soft round glow | emitter 1 | 1 | 1 | FCup  | relic |
| `16878191468` | flipbook 4x4 soft dots | emitter 1 | 1 | 1 | VPerp Grid4x4 | relic |
| `12781880888` | on black: horizontal jagged waveform band (beam) | beam(face) 1 | 1 | 1 |   | relic |
| `7367444684` | dark rocky/lava-crust tile (dark noise) | SpecialMesh.tex 1 |  |  |   | relic |
| `18765326355` | smoke ring / vortex ring (circular wispy ring) | emitter 1 | 1 | 0.4 | VPerp  | unbinilium |
| `76073239693254` | blurry swirling vortex (dark) | emitter 1 | 0.25 | 0.1 | VPerp  | unbinilium |
| `16520870801` | crescent arc with bright point (slash/moon flare) | emitter 1 | 1 | 10 | VPerp  | unbinilium |
| `127726094452201` | dark grainy cloud noise | emitter 1 | 0.9 | 0.03 | FC  | unbinilium |
| `114514980738104` | dark swirling vortex (black hole spiral, dark alpha) | emitter 1 | 0.8 | 0.2 | FC  | unbinilium |
| `14734980747` | tiny dot | emitter 1 | 1 | 10 | VPar  | unbinilium |
| `14162753420` | small white square (pixel) | emitter 1 | 1 | 10 | VPerp  | unbinilium |
| `14315545709` | vertical gradient white top->transparent | emitter 1 | 1 | 30 | VPar  | unbinilium |
| `90520792878218` | flipbook 8x8 very faint wisps | emitter 1 | 1 | 3 | VPerp Grid4x4 | unbinilium |
| `10198439352` | flipbook 4x4 small sparks | emitter 1 | 1 | 2.5 | VPerp Grid4x4 | unbinilium |
| `15124481454` | flipbook 4x4 small crescent slashes | emitter 1 | 0 | 5 | VPerp Grid4x4 | unbinilium |
| `12363817291` | thin vertical soft streak (needle glow) | emitter 1 | 1 | 10 | VPar  | unbinilium |
| `13542725208` | on black: tiny curved streak (droplet glint) | emitter 1 | 1 | 5 | VPerp  | whirlpool |
| `13712006632` | crescent arc (bottom arc glow) | emitter 1 | 1 | 5 | VPerp  | whirlpool |
| `13712007548` | radial spiky wisp burst ring | emitter 1 | 1 | 5 | VPerp  | whirlpool |
| `13712001324` | soft star-shaped wisp burst | emitter 1 | 1 | 5 | VPerp  | whirlpool |
| `15224581407` | crescent cup with liquid splash (splash ring lower) | emitter 1 | 1 | 0.4 | VPerp  | whirlpool |
| `1084996536` | on black: top arc splash rim | emitter 1 | 1 | 0.1 | VPerp  | whirlpool |

Recipe keys: LE = LightEmission, B = Brightness, FC = FacingCamera, VPerp/VPar = velocity orientation, size/tr = NumberSequence time:value(~envelope), life, rate, spd = speed, z = ZOffset, locked = LockedToPart, ts = TimeScale, col = colors.