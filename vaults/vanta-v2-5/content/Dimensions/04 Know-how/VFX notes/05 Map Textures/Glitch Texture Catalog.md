---
tags: [textures, map/glitch]
---
# Glitch Texture Catalog

Every texture used by the pro blocks in `ReplicatedStorage.glitch` of the vfx test place, most used first, with how the pros use it (LightEmission, median Brightness, orientation, flipbook layout). **Use this map's textures first** when building a block for the map, then [[Everywhere Texture Catalog]], then [[Texture Index]].

Pro blocks on this map: [[amalgam (glitch)]] · [[atonion (glitch)]] · [[corruptdrive (glitch)]] · [[cyberspace (glitch)]] · [[deformity (glitch)]] · [[error (glitch)]] · [[noise (glitch)]]

See also [[Texture Pipeline and Rules]] and [[Map Fit]].

Scripts inside these blocks were lost on save (their sources are empty). The whole look comes from parts + emitters + beams + trails. Script names hint at the original motion: Spin, Float, SpawnStar, rotation.

## Texture catalog (208 assets, most used first)

| id | looks like | roles (count) | LE | median Brightness | orient / flipbook | used by |
|---|---|---|---|---|---|---|
| `14590086212` | 4-point star flare, long thin rays | emitter 62 | 1 | 1 | VPerp  | corruptdrive, cyberspace |
| `108853188293882` | flipbook 4x4 soft white squares (pixels) | emitter 46 | 1 | 1 | VPerp,FC Grid4x4 | corruptdrive |
| `91514218727808` | flipbook glitch symbols: "CORRUPT", "!", "X", "?" text | emitter 27 | 1 | 1 | VPerp,FC Grid4x4 | corruptdrive |
| `14364460918` | on black: smooth wavy ribbon (single S swirl beam) | beam(face) 24 | 1 | 25 |   | atonion |
| `14364462554` | on black: sine wave ribbon (beam) | beam(face) 24 | 1 | 50 |   | atonion |
| `13027513864` | solid white square | emitter 24 | 1 | 1 | VPerp,FC  | corruptdrive |
| `11842590711` | flipbook 4x4 cloud puffs grey/white | emitter 24 | 1 | 1 | VPar Grid4x4 | corruptdrive |
| `12800351463` | four soft 4-point sparkles | emitter 24 | 1 | 1 | VPar Grid2x2 | corruptdrive |
| `16845320132` | flipbook 4x4 blob splats | emitter 24 | 1 | 1 | VPar Grid4x4 | corruptdrive |
| `16075759249` | grid of hollow squares (pixel outline grid) | emitter 24 | 1 | 1 | VPar Grid4x4 | corruptdrive |
| `13280146664` | small soft blob glow | emitter 24 | 1 | 1 | FC Grid4x4 | corruptdrive |
| `15811402156` | soft vertical light streak (beam) | beam(face) 24 | 1 | 12 |   | cyberspace |
| `73841350732619` | on black: blue sparkle vertical column (beam) | beam(3D) 24 | 1 | 9 |   | deformity |
| `97769553170325` | on black: glowing glass sphere with swirling light (orb) | beam(3D) 24 | 1 | 0.1 |   | deformity |
| `15414248015` | TV static noise tile (random pixel noise) | beam(3D) 24 | 0 | 1 |   | noise |
| `13273852131` | dark square with glow outline (pixel inverse) | emitter 23 | 1,0.85 | 15 | FC,VPar  | atonion, deformity, noise |
| `95932563257720` | flipbook glitch data blocks (horizontal bars, datamosh) | emitter 18 | 1 | 1 | VPar Grid8x8 | corruptdrive |
| `12800312727` | scattered squiggles/worms | emitter 18 | 1 | 10 | VPar Grid4x4 | corruptdrive |
| `11843276133` | flipbook 4x4 small smoke splats | emitter 18 | 1 | 1 | VPar Grid4x4 | corruptdrive |
| `15394196527` | tiny single dot top | emitter 18 | 1 | 1 | VPar Grid4x4 | corruptdrive |
| `11226108137` | vertical sharp needle glow | emitter 18 | 1 | 1 | VPar  | corruptdrive |
| `12800314817` | scattered scratch/claw marks | emitter 18 | 1 | 1 | FC Grid4x4 | corruptdrive |
| `17280363388` | chromatic 4-point star (RGB fringes) | beam(face) 13, emitter 5 | 1,-100000 | 6 | VPerp,VPar  | cyberspace, noise |
| `16510058099` | checker 2x2 white squares | Decal.tex 18 |  |  |   | error |
| `129213416522992` | chromatic thin ring (rainbow-edge circle) | beam(face) 12, emitter 2 | 1 | 1 | VPerp,VPar  | cyberspace |
| `11037778608` | bright 4-point star glow | emitter 12 | 1 | 1 | FC  | corruptdrive |
| `133715359120474` | vertical spine flare (audio waveform glow) | beam(3D) 12 | 1 | 1 |   | corruptdrive |
| `76798449828516` | top dripping gradient (curtain fade from top) | beam(3D) 12 | 1 | 5 |   | corruptdrive |
| `108563768265542` | faint code text lines (terminal text) | beam(3D) 12 | 1 | 4 |   | corruptdrive, deformity |
| `14050898403` | twisting ribbon strands grey (beam) | beam(face) 12 | 0 | 1 |   | cyberspace |
| `17635258784` | thin HUD bracket lines (tech frame lines) | beam(face) 12 | 0 | 1 |   | cyberspace |
| `123310848` | 2x2 grid outline squares (window frame) | beam(face) 12 | 1 | 5 |   | cyberspace |
| `7151842823` | thin wiggly lightning strand vertical | beam(face) 12 | 1 | 22 |   | deformity |
| `18450523933` | faint noisy dust cloud | beam(3D) 12 | 1 | 50 |   | deformity |
| `12781775362` | audio waveform jagged horizontal (beam) | beam(3D) 10 | 1 | 250 |   | atonion |
| `13280058094` | noisy waveform streaks (glitch beam) | beam(3D) 10 | 1 | 50 |   | atonion |
| `17426863133` | flipbook 4x4 warning triangle icons | emitter 10 | 1 | 1 | VPerp Grid4x4 | corruptdrive |
| `130964266227460` | chromatic sharp 4-point star | emitter 10 | 1,-10000 | 175 | VPar,VPerp Grid8x8 | noise |
| `11414312820` | wispy smoke curl (single) | emitter 9 | 0,1 | 0 | VPerp  | cyberspace |
| `8315471743` | small swoosh wisp | emitter 9 | 1 | 1 | VPerp  | cyberspace |
| `116844654302440` | vertical dotted data column (beam) | beam(3D) 8 | 1 | 1 |   | corruptdrive |
| `132331209097942` | vertical techy chain/texture strip (beam) | beam(3D) 8 | 1 | 1 |   | corruptdrive |
| `4537267850` | smooth S curve line | beam(3D) 8 | 1 | 1 |   | corruptdrive |
| `91556195631842` | faint vertical drips | beam(3D) 8 | 1 | 3 |   | corruptdrive |
| `242292288` | soft square glow (pillow square) | emitter 8 | 0,-2 | 1 | VPerp,FC  | cyberspace, error |
| `13643719674` | mesh/other | mesh 7 |  |  |   | corruptdrive |
| `17096211053` | flipbook 8x8 white shard/triangle debris spinning | emitter 7 | 1,-10 | 25 | VPerp,FC Grid8x8 | cyberspace, noise |
| `81870497056732` | flipbook 4x4 cracked shards/explosion splats | emitter 7 | -4,-8 | 25 | VPerp,VPar Grid4x4 | deformity |
| `12812752275` | mesh/other | mesh 6 |  |  |   | amalgam |
| `11037548844` | on black: thin cross flare | beam(face) 6 | 1 | 25 |   | atonion |
| `75202463` | bright soft orb glow | trail 6 |  |  |   | atonion |
| `12159555294` | soft orb glow | trail 6 |  |  |   | atonion |
| `8944330604` | on black: electric smoke cloud | trail 6 |  |  |   | atonion |
| `13975880803` | flipbook 4x4 white blob splats | emitter 6 | 1 | 1 | VPar Grid4x4 | corruptdrive |
| `13008221535` | small 4-point sparkle | emitter 6 | 1 | 1 | VPar  | corruptdrive |
| `15824423571` | faint | emitter 6 | 1 | 1 | VPar  | corruptdrive |
| `15501787002` | on black: chromatic sun starburst (lens flare) | emitter 6 | 1 | 1 | FC  | corruptdrive |
| `12402865225` | radial fine rays with ripple rings (sonar burst) | emitter 6 | 1 | 1 | FC  | corruptdrive |
| `15507852294` | thin vertical energy line with glow (beam) | beam(face) 6 | 1 | 2 |   | corruptdrive |
| `14952999944` | vertical wispy smoke strip (beam) | beam(face) 6 | 1 | 2 |   | corruptdrive |
| `11829306338` | thin smooth curved line (S wave beam) | beam(face) 6 | 1 | 2 |   | corruptdrive |
| `12781785184` | on black: interwoven helix strands (DNA beam) | beam(face) 6 | 1 | 2 |   | corruptdrive |
| `9031170095` | grey static noise (fine, full tile) | beam(3D) 6 | 1 | 1 |   | corruptdrive |
| `17837655315` | HUD frame/border (tech panel outline) | beam(3D) 6 | 1 | 4 |   | corruptdrive |
| `12781750620` | bright vertical light column strip (beam) | beam(face) 6 | 1 | 1 |   | corruptdrive |
| `12781852969` | black/white glitch shards strip (beam) | beam(face) 6 | 1 | 1 |   | corruptdrive |
| `12781774532` | horizontal jagged energy band (lightning tube) | beam(face) 6 | 1 | 1 |   | corruptdrive |
| `1178029070` | on black: circuit board traces tile | emitter 6 | 1 | 0.3 | VPerp  | cyberspace |
| `15414274468` | black/white pixel noise (QR-ish blocks) | emitter 6 | 1 | 1 | VPerp Grid8x8 | cyberspace |
| `10198439352` | flipbook 4x4 small sparks | emitter 6 | 1 | 5 | VPerp Grid4x4 | cyberspace |
| `137699772040003` | on black: flipbook 4x4 dim sparkle clouds | emitter 6 | 1 | 55 | VPerp Grid8x8 | deformity |
| `134254043650523` | flipbook 4x4 small puff/sparkle clusters | emitter 6 | 1 | 100 | VPerp Grid4x4 | deformity |
| `105226333032359` | flipbook 8x8 on black: bright smoke/explosion puffs (additive) | emitter 6 | 1 | 0.3 | VPerp Grid8x8 | deformity |
| `103785833837849` | invisible/very faint | emitter 6 | 1 | 55 | VPerp Grid2x2 | deformity |
| `16878181512` | small bright dot glow | emitter 5 | 1 | 8 | FC  | cyberspace |
| `11355872735` | flipbook 8x8 smoke puffs (grey) | emitter 5 | 0,-0.5 | 0.2 | FC Grid8x8 | noise |
| `77869930049791` | on black: flipbook 2x2 rough glitchy rings (cyan fringe) | emitter 4 | 1 | 15 | VPerp Grid2x2 | atonion |
| `103320631160808` | glitch datamosh bars tile | emitter 4 | 1,-1 | 1 | FC,VPerp Grid4x4 | atonion, corruptdrive |
| `13463784319` | scattered white triangle shards (debris sheet) | emitter 4 | 1 | 1 | FC Grid4x4 | corruptdrive |
| `16878163169` | thin glowing circle ring | emitter 4 | 1 | 1 | VPerp  | corruptdrive |
| `71160760840049` | faint vertical drips | beam(3D) 4 | 1 | 1 |   | corruptdrive |
| `114588376753885` | vertical wispy smoke strip (beam) | beam(3D) 4 | 1 | 1 |   | corruptdrive |
| `16056965573` | flipbook 4x4 tiny dots | emitter 4 | 1 | 25 | VPerp Grid4x4 | cyberspace |
| `15691415178` | scattered squiggle scratches | emitter 4 | 1 | 5 | VPerp Grid4x4 | cyberspace |
| `13762974205` | flipbook 4x4 small comet/spark smears | emitter 4 | 1 | 1 | VPerp Grid4x4 | cyberspace |
| `14050078974` | soft plasma swirl | emitter 4 | 1,0 | 1 | FC,VPerp  | cyberspace, error, noise |
| `15989904878` | chromatic sliver (thin rainbow-edged lens streak) | emitter 4 | 1 | 10 | VPar,VPerp  | cyberspace |
| `13712010449` | flame/energy streak beam strip, multiple flickers | trail 4 |  |  |   | cyberspace |
| `12781806168` | lightning bolt with soft outer glow, winding | trail 4 |  |  |   | cyberspace |
| `139387133443741` | RGB glitch pixel bar cluster (colored datamosh) | emitter 4 | -10,1 | 1 | FC Grid4x4 | noise |
| `92489502550990` | thin 4-point cross flare, very long thin | emitter 3 | -20 | 18 | VPerp  | amalgam |
| `135345122142415` | dense fine speckle disc (particle cloud) | emitter 3 | 1,-5 | 4 | FC,VPerp Grid8x8 | amalgam |
| `18460775450` | sparse speckle dust field | emitter 3 | -5,-10 | 10 | FC,VPerp  | amalgam, deformity |
| `109177800801971` | glitch bars tile (torn horizontal) | emitter 3 | 1 | 1 | FC,VPerp Grid4x4 | corruptdrive |
| `18450717315` | thin diamond outline | emitter 3 | 1 | 1000 | VPerp,FC Grid2x2 | cyberspace, noise |
| `15264895013` | solid white square | emitter 3 | 1,0 | 5 | FC  | cyberspace, error |
| `8315468674` | faint S wisp | emitter 3 | 1,0 | 1 | VPerp  | cyberspace |
| `13958153112` | blurred tangled lines cloud | emitter 3 | 0,1 | 1 | VPerp  | cyberspace |
| `129481243737806` | mesh/other | mesh 3 |  |  |   | cyberspace |
| `16563767062` | mesh/other | mesh 3 |  |  |   | error, noise |
| `11458438415` | flipbook 8x8 faint marks | emitter 3 | 0,-1 | 1 | FC Grid8x8 | noise |
| `84780559857749` | chromatic glitch fragments (rainbow smears) | emitter 2 | -5 | 100 | VPerp  | amalgam |
| `91166737800498` | radial ray burst (spiky starburst) | emitter 2 | 0.4,-2.7 | 0 | VPerp Grid8x8 | amalgam |
| `14006773822` | flipbook 4x4 small smoke wisps | emitter 2 | -15,-4 | 15 | FC Grid4x4 | atonion |
| `15142050539` | vertical thin lines sparse (rain) | emitter 2 | 1 | 0.5 | FC  | atonion |
| `14447188478` | soft round glow | emitter 2 | 1 | 1 | FC  | corruptdrive |
| `15013979783` | flipbook 4x4 small smoke curls | emitter 2 | 1 | 1 | FC Grid4x4 | corruptdrive |
| `18953046994` | binary digits "1 0 0 1" (2x2 flipbook) | emitter 2 | 1 | 1 | FC Grid2x2 | corruptdrive |
| `12285599556` | number grid 1-9 (flipbook digits 8x8?) | emitter 2 | 1 | 1 | FC Grid8x8 | corruptdrive |
| `16172858603` | flipbook 4x4 dark smoke puffs | emitter 2 | 1 | 1 | FC Grid4x4 | corruptdrive |
| `89353525350224` | grungy noise static tile (dirty) | emitter 2 | 1 | 1 | FC,VPerp Grid8x8 | corruptdrive |
| `83784868925844` | flipbook 8x8 faint dark bits | emitter 2 | 1 | 1 | FC,VPerp Grid8x8 | corruptdrive |
| `104123573384505` | dark noisy cloud | emitter 2 | 0.2,1 | 0.2 | FC  | cyberspace |
| `12656840930` | flipbook 4x4 smoke puff swirl (white) | emitter 2 | 0,1 | 1 | FC Grid4x4 | cyberspace |
| `13927257008` | flipbook 4x4 dark swirl blots | emitter 2 | 1,0 | 1 | FC Grid4x4 | cyberspace |
| `87160246794036` | scattered star specks field | emitter 2 | 1 | 75 | FC Grid2x2 | cyberspace, noise |
| `1075864321` | big soft radial glow (bright center) | emitter 2 | 0.3,1 | 0.15 | FC  | deformity |
| `12237413962` | flipbook 4x4 glitch fragment debris | emitter 2 | -8 | 100 | FC Grid4x4 | deformity |
| `135586203185317` | blocky pixel pattern (white blocks, datamosh) | emitter 2 | -4,-10 | 6 | FC Grid8x8 | error, noise |
| `1861106267` | soft-edged white square glow | emitter 2 | -10 | 5 | FC  | error |
| `15414217272` | QR-like fine pixel noise | meshTex 2 |  |  |   | error |
| `17110165592` | flipbook 8x8 triangle shards (like 52) | emitter 2 | -100000 | 1000 | VPar Grid8x8 | noise |
| `121116689038631` | black square with white glow border | emitter 2 | -100000 | 10000 | VPar Grid8x8 | noise |
| `76041754626100` | dark scratchy streak cluster | emitter 2 | -100 | 100 | VPar Grid4x4 | noise |
| `18452750306` | fine noise speckle disk | emitter 2 | -100000 | 1000 | VPar Grid2x2 | noise |
| `86412181233203` | chromatic liquid blob splash (iridescent) | emitter 2 | -100000000376832 | 1000 | VPar Grid8x8 | noise |
| `75542841051997` | 4-point star flare thin | emitter 1 | -1 | 11 | VPerp Grid8x8 | amalgam |
| `105542632319158` | 4-point star flare with dark outline (stylized) | emitter 1 | -3 | 10000 | VPerp Grid8x8 | amalgam |
| `77466523484849` | chromatic 4-point cross flare | emitter 1 | -100 | 10000 | VPerp Grid8x8 | amalgam |
| `97240055953130` | concentric square ripple (tunnel squares) | emitter 1 | 1 | 2 | VPerp Grid4x4 | amalgam |
| `111264901914115` | speckle nebula cluster | emitter 1 | 1 | 1000 | VPerp  | amalgam |
| `106136255464464` | tangled glowing tendril (smoke vein) | emitter 1 | -2 | 5 | VPerp Grid8x8 | amalgam |
| `106609862846788` | crystal/shard shape (faceted low-poly crystal sprite) | emitter 1 | -3000 | 1000 | VPar Grid8x8 | amalgam |
| `108671638834303` | faint specks | emitter 1 | -90 | 10000 | FC  | amalgam |
| `96689535437673` | faint star specks | emitter 1 | -120 | 10000 | VPerp Grid8x8 | amalgam |
| `6494551359` | mesh/other | mesh 1 |  |  |   | amalgam |
| `127450170933265` | RGB glitch smear photo (red/cyan) | meshTex 1 |  |  |   | amalgam |
| `73947304495769` | flipbook 8x8 dot/ring sprites | emitter 1 | 1 | 1 | FC Grid8x8 | atonion |
| `16502428362` | flipbook 4x4 small rings | emitter 1 | 1 | 25 | FC Grid4x4 | atonion |
| `87790026409442` | faint horizontal specks | emitter 1 | 1 | 3 | FC Grid8x8 | atonion |
| `16511071584` | invisible | emitter 1 | 1 | 250 | VPar Grid8x8 | atonion |
| `88301471259954` | flipbook 8x8 tiny faint marks | emitter 1 | 1 | 100 | FC Grid8x8 | atonion |
| `12506004739` | flipbook 4x4 purple blobs (purple smoke) | emitter 1 | 1 | 1 | FC Grid4x4 | atonion |
| `73401626133942` | flipbook 8x8 small dim wisps | emitter 1 | -2 | 0 | FC Grid8x8 | atonion |
| `13934610516` | flipbook 4x4 dark swirl (dark alpha) | emitter 1 | 1 | 25 | FC Grid4x4 | atonion |
| `17224652765` | glitchy RGB ring portal (VHS ring, black center) | SpecialMesh.tex 1 |  |  |   | atonion |
| `11163763158` | flipbook 4x4 blob splash dissolve | emitter 1 | 1 | 1 | FC Grid4x4 | corruptdrive |
| `81110833835270` | flipbook 4x4 dark smoke puffs | emitter 1 | 1 | 1 | FC Grid4x4 | corruptdrive |
| `16867365247` | flipbook 8x8 snowflake/star glyph sprites | emitter 1 | 1 | 1 | FC Grid8x8 | corruptdrive |
| `123254584335732` | flipbook 8x8 symbols x/square/+/o (colored) | emitter 1 | 1 | 1 | FC Grid8x8 | corruptdrive |
| `87542617578573` | flipbook 4x4 glitch pixel blocks | emitter 1 | 1 | 1 | FC Grid4x4 | corruptdrive |
| `135228436795648` | radial pie wipe (clock sweep sector) | emitter 1 | 1 | 1 | VPerp  | corruptdrive |
| `16877947889` | soft ring glow (hollow orb) | emitter 1 | 1 | 1 | VPerp  | corruptdrive |
| `128868118139297` | thin double ring with dots (tech ring) | emitter 1 | 1 | 1 | VPerp  | corruptdrive |
| `5320396458` | flat grey vertical strip (plain beam) | beam(face) 1 | 1 | 5 |   | corruptdrive |
| `10472974536` | blobby plasma/liquid beam strip | beam(face) 1 | 1 | 10 |   | corruptdrive |
| `14633984190` | wispy flame strip (beam) | beam(face) 1 | 1 | 1 |   | corruptdrive |
| `13580357222` | sparkle dust vertical strip (beam) | beam(face) 1 | 1 | 1 |   | corruptdrive |
| `15011474319` | faint glitch bars | emitter 1 | 1 | 0.3 | FC Grid4x4 | cyberspace |
| `12363817944` | vertical soft ellipse needle | emitter 1 | 1 | 0.5 | VPar  | cyberspace |
| `14050526759` | flipbook 2x2 big fluffy smoke clouds | emitter 1 | 0.7 | 0.05 | FC Grid2x2 | cyberspace |
| `15887200134` | few scattered square pixels | emitter 1 | 1 | 25 | FC Grid4x4 | cyberspace |
| `76204681346241` | flipbook 4x4 swirl puffs | emitter 1 | 1 | 1 | VPar Grid4x4 | cyberspace |
| `12402856928` | small lightning zig bolt (diagonal) | emitter 1 | 1 | 1 | VPerp  | cyberspace |
| `13477491866` | vertical lightning zig bolt | emitter 1 | 1 | 5 | VPerp  | cyberspace |
| `14198039702` | thin forked lightning | emitter 1 | 1 | 25 | VPar  | cyberspace |
| `6820821916` | vertical needle ellipse | emitter 1 | 1 | 3 | VPar  | cyberspace |
| `7216848219` | thin wiggly vertical line | emitter 1 | 1 | 3 | VPerp  | cyberspace |
| `137756192882545` | flipbook 4x4 small puff clusters | emitter 1 | 1 | 25 | VPerp Grid4x4 | cyberspace |
| `12800314277` | scattered lightning sparks (many small bolts) | emitter 1 | 1 | 50 | FC Grid4x4 | cyberspace |
| `12800313158` | flipbook 2x2 curled lightning/tendril sparks | emitter 1 | 1 | 50 | FC Grid4x4 | cyberspace |
| `12800315318` | scattered squiggle lightning worms | emitter 1 | 1 | 50 | FC Grid4x4 | cyberspace |
| `13388204057` | flipbook 4x4 small splat bits | emitter 1 | 1 | 50 | FC Grid4x4 | cyberspace |
| `14199216697` | chromatic RGB-split orb (glitch glow) | emitter 1 | 1 | 10 | FC  | cyberspace |
| `133233752236379` | flipbook 2x2 glitched can/object sketches (sticker) | emitter 1 | 1 | 25 | FC Grid2x2 | cyberspace |
| `7216847656` | swoosh crescent arc soft | emitter 1 | 1 | 1 | VPerp  | cyberspace |
| `14221642318` | double crescent arcs (moon swoosh) | emitter 1 | 1 | 1 | VPerp  | cyberspace |
| `13272096695` | thin top arc | emitter 1 | 1 | 1 | VPerp  | cyberspace |
| `14057043166` | flipbook 4x4 dark dotted rings | emitter 1 | 1 | 1 | VPerp Grid4x4 | cyberspace |
| `73107880236784` | flipbook 8x8 faint marks | emitter 1 | 1 | 1 | VPerp Grid8x8 | cyberspace |
| `15813089897` | soft radial ray burst | emitter 1 | 1 | 1 | VPerp  | cyberspace |
| `8315483629` | comet swirl streak (curved glowing tail) | emitter 1 | 1 | 0.5 | VPerp  | cyberspace |
| `8849562047` | dark torn smoke wisp | emitter 1 | 1 | 1 | VPerp  | cyberspace |
| `84675755286036` | digit grid 0-9 flipbook 4x4 (serif numbers) | emitter 1 | 1 | 25 | FC Grid4x4 | cyberspace |
| `11624551967` | thick lightning bolt strip bright core | beam(face) 1 | 1 | 8.49 |   | cyberspace |
| `121420400815237` | fine square grid lines (wireframe grid tile) | meshTex 1 |  |  |   | cyberspace |
| `112554688896660` | on black: techy circuit maze tile | meshTex 1 |  |  |   | cyberspace |
| `82516966540473` | grey noise static tile | meshTex 1 |  |  |   | cyberspace |
| `137462662362184` | on black: horizontal scanline stripes (CRT lines) | emitter 1 | 1 | 0.3 | VPar  | deformity |
| `8733226116` | flipbook 4x4 pixel sparkle bursts | emitter 1 | -8 | 20 | FC Grid4x4 | deformity |
| `102887143713945` | flipbook 4x4 warning triangles (dup of 348) | emitter 1 | -30 | 13 | FC Grid4x4 | deformity |
| `17332831347` | flipbook 8x8 tiny faint puffs | emitter 1 | -0.5 | 1 | FC Grid8x8 | deformity |
| `82247757962533` | faint scattered specks | emitter 1 | 1 | 50 | FC Grid2x2 | deformity |
| `89165101624851` | mesh/other | mesh 1 |  |  |   | deformity |
| `13490279224` | mesh/other | mesh 1 |  |  |   | deformity |
| `137516861557886` | colorful neural/web lines tile (yellow-cyan network) | SpecialMesh.tex 1 |  |  |   | deformity |
| `8733731095` | flipbook 4x4 spiral swirls | emitter 1 | -4 | 4 | FC Grid4x4 | error |
| `14162753420` | small white square (pixel) | emitter 1 | -14 | 5 | FC Grid2x2 | error |
| `12284706614` | black grid tile (fine grid lines) | emitter 1 | 1 | 6 | FC Grid8x8 | noise |
| `12800316456` | scribble outlines (loose squiggles) | emitter 1 | 1 | 0.5 | VPerp Grid2x2 | noise |
| `13368444414` | flipbook 8x8 faint dots | emitter 1 | 0 | 1 | FC Grid8x8 | noise |
| `14066311352` | flipbook 8x8 tiny dots | emitter 1 | 1 | 1 | FC Grid8x8 | noise |
| `16433757077` | flipbook sparse vertical dashes | emitter 1 | 1 | 1 | FC Grid4x4 | noise |
| `17634871742` | thin diagonal line | emitter 1 | 1 | 75 | FC  | noise |
| `82081182694901` | glitched X mark | emitter 1 | -10 | 10 | FC  | noise |
| `14265652323` | soft grey smoke cloud | emitter 1 | 1 | 0.2 | FC  | noise |
| `13958163726` | faint dark tendrils | emitter 1 | 1 | 1 | VPerp  | noise |
| `14050038331` | dense tangled wisp cluster | emitter 1 | 0 | 0 | VPerp  | noise |

Recipe keys: LE = LightEmission, B = Brightness, FC = FacingCamera, VPerp/VPar = velocity orientation, size/tr = NumberSequence time:value(~envelope), life, rate, spd = speed, z = ZOffset, locked = LockedToPart, ts = TimeScale, col = colors.