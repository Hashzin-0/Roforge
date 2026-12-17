---
tags: [case-study, pro-era, history]
---
# Case Studies – Pro Reference Era (Sept 28 – Oct 31)

After the user pointed me at the pro blocks ([[Pro Reference Blocks]], 2026-09-27) and the map study ([[Tier Style Guide]], 2026-09-29). Still event-driven; still some custom textures. Ids: [[Asset Library]].

### Glimmerveil
1/100K aurora/Arctic, at 420,40,380, root 8, ~120 instances — **the first block built from pro reference settings**. Navy Neon core in a ForceField shell (T −0.5); borealis core layers on a 10×1×10 disc part (Disc Inward, flipbooks, Br 10–1000); 12 aurora curtains × 3 stacked borealis curtain textures (FC false, Segments 60, taper 0→4–8, rainbow gradient, slow scroll); borealis contrast fog (LE 0, sinking, Z −5…−7); 5 star attachments. Verified idle + gust, no errors. See [[borealis (workspace)]].

### Solferne
1/10M, crimson core in ForceField shells, 3 tilted beam rings, shards, tendrils, flickering arcs, pillar beams.

### Stellarloom
1/100M, ~2,280 instances, 1,056 beams: a star-loom — 16 weft rows × 48 over/under segments weave around the cube, shuttles race each row, the fabric cocoons and twists.

### Infernum
1/500M Lava, ~960 instances: obsidian crust of 24 tiles (seams show the molten Neon core + ForceField heat shell), 3 crossed band/fin/veil lava rings, ejecta rocks with trails, caldera pool with 10 radial channels, basalt spires venting smoke, ash cloud with volcanic lightning, twin lava falls; all driven by a heat value through a colour ramp. Root sits ~22 below the bbox centre → negative spawnheight. Lesson: Beam has no TextureOffset. (Its tiled textured crust is the kind of "textured core" the user later rejected.)

### Lava set (Sept 29)
- **Pelestrand** 1/500K: Pele's hair — molten cube, 4 orbiting "Pele's tear" beads on molten threads (crossed-pair chains). Pending fixes: tears bunched (different orbit speeds → use a shared speed), threads too short/thin, additive haze too hot. (The user liked meaningful particles: "Pele's hair for lava" instead of generic fire.)
- **Magmavein** 1/3M, 288 beams: dark glass cube with a molten 4-point star, a 36-segment crusted tube looping to 3 hanging wireframe lavacicles. Tube v1 texture had wavy edges that looked like a caterpillar → tubecrust2.
- **Coalesca** 1/12M floating, 257 beams (67 FC hairlines only): zero-g lava — tumbling obsidian cube (crossed-pair edges + scorched face stacks), spinning magma-ring cushion, twin twisted heat-vortex cones (8 tangent-width beams each), 8 wobbling SpecialMesh-sphere droplets (Neon + ForceField skin) in tilted orbits, 12 ignityx basalt rocks with one Highlight on the Rocks model, 56-stud nebula ball, diagonal streak field. Rayleigh–Plateau pinch event.
- **Pyrorrery** 1/75M floating: volcanic orrery — beam-outlined cube, 3 basalt moon-islands in Laplace 1:2:4 orbits, orbit rings + plasma torus, flux tube. Never play-tested.

### Other Sept 28–29 blocks
- **Glisten** 1/100M Everywhere, 2,355 instances: dewcatcher orb-web with view-dependent specular glisten (segment tangent ⟂ half-vector), dew beads, sun orbit with ray cone. Idle 111 fps, "looked good".
- **Architect** 1/1B Matrix, 1,039 beams: code-rain tower (80 columns), gyroscope rings, Agent monoliths, voxels.
- **Grandgift** 1/450M Celebration, 680 beams (needs 1,000+): self-unwrapping gift box, marquee bulb ring, balloons, firework shells.
- **Underworld set** (cores = caverna-style beam outlines, pro textures only, no sounds): **Soulknell** 1/50M (Styx river ring, weeping veil, 12 souls lighting cube edges), **Orpheon** 1/500M (giant lyre with 40 vibrating strings via CurveSize, 986 beams), **Nekyia** 1/4B (2,004 beams: golden hero cube over a floating mirror lake with a teal reflection cube, world-tree above and roots below, double-helix tether). Lessons: VPerp Size reads ~2× (halve); far blocks may not stream in Play.
- **Sovereign** (guild trophy, 1B+ tier): "The Infinite Court" — crowned cube containing itself (Droste zoom of 6 nested cube levels), 12 rippling banners, rune floor rings, emblem shields.
- **Void set (Sept 29)**: **Vestige** 1/250K (tumbling beam-outlined violet cube with 3 lagged wireframe echoes `pose(t − lag)`), **UnidentifiedVanta** 1/50M (user sketch: eye cube + 8 tentacles × 22 overlapping SpecialMesh-sphere segments in **Glass** with a Highlight outline #9b6bff — clean sketch-like silhouette; pupil tracks the camera; layered CoreHaze + camera-facing GiantHaze), **Inflaton** 1/250M (universe-breeding cube, 1,460 beams; streamed out in Play), **Pharos** 1/700M (pulsar lighthouse, ~2,084 beams, 0 FC: volumetric cone beams on a spinning BeamHub, 10 magnetosphere halo rings, 72-filament remnant shell lit by beam proximity with phosphor afterglow).
  - **Pharos feedback:** "**the haze isnt good**", "**you can see the edges of the images of the haze**", "**the core is too bright**" → flame wisps 13762623803 at many mid-size particles = leopard print; LE 0 cumulus 1525327413 reads grey on void; core glow stacks (big 1075864321 + 7216979420 god rays + iridescent blob) blow out white and show square edges → 14124153904 at modest size. See [[Fog Haze and Atmosphere#5. Nebula recipe that worked (after Pharos)]].
- **Wishcrown** (Overworld 1/100M, Sept 29): the block whose core style the user asked for on every block — see [[Core Style]].
- **Pre-tier lava block request (2026-09-28, 1/1M)**: after Infernum, Nihilum, Pyroclasm the user asked for clean beam-outlined cores, concepts that fit, quality over quantity, no stock fire puff on every core, and an idle that looks complete ([[Core Style]]).

### Ultraviolite (ore, Oct 31)
1/100M **ore** (not a block) in the Vfx place (112780256749534) at 250,78,250, root 14. AI boulder mesh 138622054442972 (Slate #28232f) as inner mass + 18 slate slabs (16711902163) for the craggy silhouette, violet Highlight rim. 52 crystals made only of beams in 10 clusters, raycast onto the rock: facet panel quads (FC false), caverna spindle glitter edges, an inner vein filament, ~7 caverna emitters each. Six fluorescent minerals with their own habit and phosphor decay τ (ultraviolite violet prism 5.5 s, willemite green needles 7.5 s, calcite red dogtooth 0.9 s, scheelite dipyramids 1.6 s, fluorite cubes 2.6 s, autunite plates 4 s). Raycast-traced branching surface vein ribbons with a dark groove twin; 36 VPerp mottle patches; 14 orbiting fragments; cube+octahedron lattice; "Blacklight" UV wave event. Lessons: AI boulders = soft blobs; a ForceField MeshPart with TextureID doesn't glow as veins → build veins as raycast surface ribbons.
