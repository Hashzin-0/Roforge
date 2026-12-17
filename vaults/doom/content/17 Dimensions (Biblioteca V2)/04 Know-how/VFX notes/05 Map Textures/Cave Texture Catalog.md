---
tags: [textures, map/cave]
---
# Cave Texture Catalog

Every texture used by the pro blocks in `ReplicatedStorage.cave` of the vfx test place, most used first, with how the pros use it (LightEmission, median Brightness, orientation, flipbook layout). **Use this map's textures first** when building a block for the map, then [[Everywhere Texture Catalog]], then [[Texture Index]].

Pro blocks on this map: [[amethyst (cave)]] · [[azure (cave)]] · [[caverna (cave)]] · [[crystalline (cave)]] · [[exagonios (cave)]] · [[geode (cave)]] · [[opal (cave)]] · [[prismatic (cave)]] · [[resonance (cave)]]

See also [[Texture Pipeline and Rules]] and [[Map Fit]].

Scripts inside these blocks were lost on save (their sources are empty). The whole look comes from parts + emitters + beams + trails. Script names hint at the original motion: Spin, Float, SpawnStar, rotation.

## Texture catalog (147 assets, most used first)

| id | looks like | roles (count) | LE | median Brightness | orient / flipbook | used by |
|---|---|---|---|---|---|---|
| `117603286277337` | on black: glitter strands vertical (beam, like 95) | beam(face) 432 | 1 | 4 |   | caverna |
| `8965648552` | wispy smoke strip vertical (beam) | beam(3D) 96, beam(face) 77 | 1 | 5 |   | caverna |
| `16711902163` | mesh/other | mesh 55 |  |  |   | caverna |
| `14545014898` | wispy energy beam strip (soft flame streak vertical) | beam(face) 45, beam(3D) 7 | 1 | 1 |   | crystalline |
| `107753644422271` | dense fluffy cloud puff (big) | emitter 48 | 1 | 1 | FC,VPar  | prismatic |
| `112595161689481` | mesh/other | mesh 30 |  |  |   | geode |
| `12781850191` | jagged energy/flame curtain strip (beam) | beam(face) 26 | 1 | 1 |   | resonance |
| `128655661691531` | flipbook 8x8 small flame/ember tongues | emitter 24 | 1 | 3 | FC,VPar Grid8x8 | caverna |
| `14878902953` | soft flame/plasma strip vertical (beam) | beam(face) 24 | 1 | 1 |   | caverna |
| `119237127898216` | frosty feathered vertical streak (ice fern beam) | beam(face) 24 | 1 | 0.5 |   | crystalline |
| `105542632319158` | 4-point star flare with dark outline (stylized) | emitter 24 | 1 | 3 | VPerp  | geode |
| `16512006463` | small soft dot glow | emitter 23 | 1 | 10 | FC  | crystalline, exagonios |
| `123745944369120` | soft cloud ball | emitter 23 | 1,0 | 0.1 | FC,VPerp  | crystalline, exagonios |
| `17332847873` | flipbook 8x8 colored fire/dust puffs (orange/brown) | emitter 20 | 1,0 | 0.05 | FC,VPar Grid8x8 | caverna |
| `14029063178` | faint wispy flame strand vertical | beam(3D) 19 | 1 | 2 |   | resonance |
| `6091474388` | vertical scratchy glitter lines (rain beam) | beam(3D) 19 | 1 | 1 |   | resonance |
| `14919880888` | flipbook 4x4 dark smoke puffs | emitter 18 | 1 | 5 | FC Grid4x4 | caverna |
| `16877832428` | flipbook 4x4 smoke rings | emitter 18 | 1 | 0.1 | FC Grid4x4 | exagonios |
| `7216855914` | soft blurry orb (flat) | beam(face) 18 | 1 | 10 |   | exagonios |
| `18543716576` | faint speckle field | emitter 17 | 1 | 0.25 | FC,VPerp  | crystalline, exagonios |
| `15841621175` | flipbook 8x8 small curved shards/flakes | emitter 14 | 1 | 3 | FC Grid8x8 | caverna, geode |
| `138340322744613` | on black: soft point glow | emitter 13 | 1 | 1 | FC  | caverna |
| `7216852031` | cloudy noise puff (medium detail) | emitter 13 | 0 | 0.01 | FC  | exagonios |
| `18243064228` | vertical gradient white->transparent (fade quad) | beam(3D) 13 | 1 | 1 |   | resonance |
| `17636295291` | faint specks | beam(3D) 13 | 1 | 200 |   | resonance |
| `14608917498` | faint scattered specks | emitter 12 | 1 | 3 | VPerp  | exagonios |
| `131410914029395` | invisible/faint | emitter 12 | -20,-6 | 750 | VPerp,FC Grid8x8 | geode |
| `114556864641053` | faint vertical ornamental strip | beam(face) 12 | 1 | 10 |   | geode |
| `102033975360642` | soft vertical streaks (light rain/curtain beam) | beam(face) 12 | 1 | 25 |   | geode |
| `18454669652` | vertical dotted sparkle chain (beam) | beam(face) 12 | 1 | 5 |   | geode |
| `14006773822` | flipbook 4x4 small smoke wisps | emitter 12 | 0.2,1 | 1 | VPerp Grid4x4 | resonance |
| `10472974536` | blobby plasma/liquid beam strip | beam(face) 12 | 1 | 5 |   | resonance |
| `75542841051997` | 4-point star flare thin | emitter 11 | 1 | 12 | FC  | caverna, geode |
| `15989904878` | chromatic sliver (thin rainbow-edged lens streak) | beam(face) 6, emitter 4 | 1 | 1 | VPar  | azure, geode |
| `95413229504542` | sparkle glitter cloud | emitter 10 | 1 | 0.07 | FC  | geode |
| `9841245292` | dark soft smoke curl | emitter 9 | 1 | 1 | FC  | caverna |
| `82317825693183` | colored nebula wisp (pinkish) | emitter 9 | 1 | 0.5 | FC  | caverna |
| `115470063682950` | sharp 8-point star sparkle | emitter 9 | 1 | 0.25 | VPerp  | crystalline |
| `81080758719887` | faint specks | emitter 8 | 1 | 25 | FC  | geode |
| `92489502550990` | thin 4-point cross flare, very long thin | emitter 8 | 1 | 19 | FC  | geode |
| `15548827059` | chromatic small sparkle star | emitter 7 | 1,0 | 12 | FC,VPar  | caverna |
| `106880439890999` | dark curly smoke cluster | emitter 6 | 1,0 | 0.07 | FC,VPerp  | caverna, geode |
| `18870857123` | sparse specks | emitter 6 | 1 | 50 | FC  | exagonios |
| `91166737800498` | radial ray burst (spiky starburst) | emitter 6 | 1 | 0.5 | FC  | geode |
| `15845909331` | flipbook 8x8 small square flakes | emitter 6 | 1 | 15 | FC Grid8x8 | geode, resonance |
| `14124153904` | very soft round glow, low contrast | emitter 6 | 1 | 6 | FC  | geode |
| `77466523484849` | chromatic 4-point cross flare | emitter 6 | 1 | 0.5 | VPerp  | geode |
| `134095631127258` | chromatic vertical crystal band (prism beam) | beam(face) 6 | 1 | 5 |   | geode |
| `79953981971079` | tiny cross speck | beam(3D) 6 | 1 | 6 |   | geode |
| `85224036722577` | iridescent swirl/spiral dust (holographic) | emitter 5 | 1 | 0.2 | FC  | caverna |
| `98695080779648` | iridescent shell/wave curl (opal-like) | emitter 5 | 1 | 0.02 | FC  | caverna |
| `17332831347` | flipbook 8x8 tiny faint puffs | emitter 5 | -3 | 0.5 | FC Grid8x8 | crystalline |
| `126300425138523` | iridescent crystal cluster blob (holo colors) | emitter 5 | 1 | 0.05 | FC  | crystalline |
| `10809840874` | thick hexagon outline (white) | emitter 5 | 1 | 0.01 | VPerp,FC  | exagonios |
| `12812752267` | mesh/other | mesh 5 |  |  |   | exagonios |
| `17110165592` | flipbook 8x8 triangle shards (like 52) | emitter 5 | 1 | 15 | FC Grid8x8 | geode, opal |
| `3052949762` | horizontal thin flare line with soft glow (anamorphic) | emitter 4 | 1 | 1 | VPar  | azure |
| `12111991408` | on black: vertical wispy light strands (soft beam column) | trail 4 |  |  |   | azure |
| `18454329983` | thin outlined 4-point star | emitter 4 | 1 | 1 | VPerp  | crystalline |
| `18450708444` | faint thin arcs | emitter 4 | 1 | 10 | VPerp  | geode |
| `102105924928801` | faint web dust | emitter 4 | 1 | 2 | FC  | geode |
| `129718016511843` | iridescent bubble/shell fragments | emitter 4 | 1 | 0.6 | FC  | geode |
| `106609862846788` | crystal/shard shape (faceted low-poly crystal sprite) | emitter 4 | 1 | 0.1 | FC  | geode |
| `81263673272731` | faceted crystal gem sprite (octahedron, glossy) | emitter 4 | 1 | 0.6 | FC  | geode |
| `97150015500227` | faint scratch arcs | emitter 4 | 1 | 15 | FC  | geode |
| `18450523933` | faint noisy dust cloud | emitter 4 | 1 | 0.25 | FC  | geode |
| `130717140488290` | speckle ring (dusty ring of dots) | emitter 4 | 1 | 2 | FC  | geode |
| `74107509887069` | dark vertical glitter scratch tile (beam) | beam(3D) 4 | 1 | 0.1 |   | geode |
| `17561811734` | caustic/electric web tile (wrap beam texture) | beam(3D) 4 | 1 | 0.25 |   | geode |
| `13490279224` | mesh/other | mesh 3 |  |  |   | amethyst, azure |
| `13463784319` | scattered white triangle shards (debris sheet) | emitter 3 | 1 | 2 | FC Grid4x4 | exagonios, resonance |
| `125486691846127` | faint dotted ring | emitter 3 | 1 | 1 | FC  | prismatic |
| `12781804519` | on black: vertical thin light strands (beam) | trail 3 |  |  |   | prismatic |
| `15824417274` | dark smoky ring | emitter 2 | 1,0 | 1 | VPerp  | amethyst, azure |
| `14197920028` | soft orb | emitter 2 | 1 | 1 | VPerp  | azure |
| `130349753568504` | chromatic prism fan (rainbow reflections, top & bottom) | emitter 2 | 1 | 0.1 | VPerp  | caverna |
| `86675933909444` | on black: chromatic anamorphic flare (blue/orange streak) | emitter 2 | 1 | 0.1 | FC  | caverna |
| `104092687735075` | lightning web / cracked vein branch | emitter 2 | 1 | 1 | FC  | caverna |
| `16879800718` | white square with soft glow | emitter 2 | 1 | 10 | VPar  | crystalline |
| `13580351149` | big soft white orb | emitter 2 | 1,0 | 0.05 | FCup,FC  | exagonios |
| `18453327840` | thin faint ring arc | emitter 2 | 1 | 1 | VPerp  | geode |
| `135345122142415` | dense fine speckle disc (particle cloud) | emitter 2 | 1 | 0.3 | FC  | geode |
| `99935715353229` | invisible | emitter 2 | 1 | 500 | FC  | geode |
| `131197606107666` | soft dusty cloud faint | emitter 2 | 1 | 10 | FC  | geode |
| `88964718184904` | crescent ice/crack arc with texture | emitter 2 | 1 | 0.05 | VPerp  | geode |
| `102697831417964` | chromatic starburst flare (rainbow rays) | emitter 2 | 1 | 0.01 | VPerp  | geode |
| `115643455808734` | soft dot glow small | emitter 2 | 1 | 1 | FC  | geode |
| `123944171771230` | faint dark ring swirl | emitter 2 | 1 | 0.7 | VPerp  | geode |
| `18455182594` | thin circle outline large | emitter 2 | 1 | 3 | VPerp  | geode |
| `97361573928005` | swirling dust vortex disk (galaxy dust) | emitter 2 | 1 | 1 | FC  | prismatic |
| `102108673611194` | horizontal flare streak with core | emitter 2 | 1 | 1 | VPerp  | prismatic |
| `17096211053` | flipbook 8x8 white shard/triangle debris spinning | emitter 2 | 1 | 2 | FC Grid8x8 | resonance |
| `17334135713` | single tiny dot bottom-left | emitter 2 | 1 | 1 | FC  | resonance |
| `13828245530` | white diamond/rhombus solid (crystal shard) | emitter 2 | 1 | 1 | VPerp  | resonance |
| `14590086212` | 4-point star flare, long thin rays | emitter 1 | 1 | 25 | FC  | amethyst |
| `14163269969` | dark fuzzy ring | emitter 1 | 1 | 1 | VPerp  | amethyst |
| `17729696629` | furry glowing ring (spiky edge halo) | emitter 1 | 1 | 1 | VPerp  | amethyst |
| `11037547494` | on black: small star cluster points | emitter 1 | 1 | 1 | VPerp  | amethyst |
| `2065086791` | bright soft white disc (big) | emitter 1 | 1 | 0.1 | VPerp  | amethyst |
| `16878181512` | small bright dot glow | emitter 1 | 1 | 25 | FC  | amethyst |
| `116288310246844` | four corner dots (pixel markers) | emitter 1 | 1 | 25 | FC  | amethyst |
| `11037493954` | on black: horizontal soft ellipse glow | emitter 1 | 1 | 25 | VPar  | amethyst |
| `15106252612` | mesh/other | mesh 1 |  |  |   | amethyst |
| `7216854486` | soft concentric glow rings (target orb) | emitter 1 | 1 | 0.005 | VPerp  | azure |
| `14005221169` | thick soft ring glow (halo ring) | emitter 1 | 1 | 0.3 | VPerp  | azure |
| `136381635604038` | faint dusty crescent | emitter 1 | 1 | 1 | FC  | azure |
| `8890671325` | faint swirl line | emitter 1 | 1 | 1 | FC  | azure |
| `14183571391` | soft faint orb | emitter 1 | 1 | 1 | FC  | azure |
| `9841301023` | bright hot dot with glow halo | emitter 1 | 1 | 1 | FC  | azure |
| `14780651881` | thin 4-point cross flare | emitter 1 | 1 | 1 | FC  | azure |
| `124284659328694` | faint tiny specks grid | emitter 1 | 1 | 12 | VPerp Grid4x4 | caverna |
| `7216849703` | small 4-point sparkle | emitter 1 | 1 | 1 | FC  | caverna |
| `116952126710178` | thin arc sliver right side | emitter 1 | 1 | 0.1 | VPerp  | caverna |
| `117149902699043` | faint cracked ring | emitter 1 | 1 | 1 | VPerp  | caverna |
| `99980265941271` | on black: smoky ring / portal ring dark edge | emitter 1 | 1 | 0.1 | VPerp  | crystalline |
| `6793543531` | solid white hexagon | emitter 1 | 0 | 0 | VPerp  | exagonios |
| `80514058454844` | nearly invisible/very faint texture | emitter 1 | 1 | 0.25 | FC  | exagonios |
| `13958163726` | faint dark tendrils | emitter 1 | 1 | 0.1 | FC  | exagonios |
| `75112911631719` | mesh/other | mesh 1 |  |  |   | exagonios |
| `403078676` | hex lattice frame (3D grey honeycomb) | meshTex 1 |  |  |   | exagonios |
| `10695004167` | mesh/other | mesh 1 |  |  |   | geode |
| `13886149913` | solid 4-point star (curved concave) | emitter 1 | 1 | 3 | FC  | opal |
| `12222002958` | soft dot glow off-center top-left (small orb) | emitter 1 | 1 | 6 | FC  | opal |
| `11137599166` | flipbook-like sheet of white paper/leaf flakes (confetti squares) | emitter 1 | 1 | 3 | FC Grid4x4 | opal |
| `2671910894` | soft dark grey cloud | emitter 1 | 0 | 0 | FC  | opal |
| `12713359614` | on black: electric plasma ball (lightning web sphere) | emitter 1 | 1 | 4 | FC  | opal |
| `13712006632` | crescent arc (bottom arc glow) | emitter 1 | 1 | 6 | VPerp  | opal |
| `13886150128` | solid white rounded 5-point star | emitter 1 | 1 | 3 | FC  | opal |
| `12713358298` | soft-edged white disc | emitter 1 | 1 | 4 | FC  | opal |
| `12302665387` | noisy speckle cloud (dense dust/sparkle cluster) | emitter 1 | -2 | 0 | FC  | opal |
| `11390649234` | on black: thin wispy ring (smoke ring) | emitter 1 | 1 | 1 | VPerp  | prismatic |
| `18951936601` | dark scribbled/smudged ring (ink ring, dark alpha) | emitter 1 | 1 | 1 | VPerp  | prismatic |
| `123208871794688` | on black: lens flare with halo arcs | emitter 1 | 1 | 1 | FC  | prismatic |
| `75944551840788` | thin concentric scratchy rings | emitter 1 | 1 | 1 | VPerp  | prismatic |
| `80442316249038` | anamorphic flare w/ halo | emitter 1 | 1 | 1 | FC  | prismatic |
| `93245648535243` | wispy web cloud faint | emitter 1 | 1 | 1 | VPerp  | prismatic |
| `104123573384505` | dark noisy cloud | emitter 1 | 1 | 1 | VPerp  | prismatic |
| `12713358795` | on black: X-shaped 4-point starburst | emitter 1 | 1 | 5.65 | FC  | prismatic |
| `15419160032` | tiny white square bottom-left | emitter 1 | 1 | 2 | VPar  | prismatic |
| `11534281007` | flipbook 4x4 small blotch splats | emitter 1 | 1 | 6 | FC Grid4x4 | prismatic |
| `72590504084030` | flipbook 8x8 faint wisps | emitter 1 | 1 | 4 | FC Grid8x8 | prismatic |
| `12482525722` | bright sparkle cluster | emitter 1 | 1 | 1 | FC  | resonance |
| `18446116015` | white square with glow (same as 275) | emitter 1 | 1 | 1 | FC  | resonance |
| `15753665886` | blurry torn wisp shapes | emitter 1 | 1 | 1 | FC  | resonance |
| `11037784926` | fluffy bright smoke burst | emitter 1 | 1 | 0 | FC  | resonance |
| `18451844545` | flipbook 8x8 soft dots | emitter 1 | 1 | 1 | FC Grid8x8 | resonance |
| `10044280909` | crystal wall tile texture (faceted rock, grey) (Texture/meshTex) | SpecialMesh.tex 1 |  |  |   | resonance |

Recipe keys: LE = LightEmission, B = Brightness, FC = FacingCamera, VPerp/VPar = velocity orientation, size/tr = NumberSequence time:value(~envelope), life, rate, spd = speed, z = ZOffset, locked = LockedToPart, ts = TimeScale, col = colors.