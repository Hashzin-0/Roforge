---
tags: [case-study, sibling, merge]
---
# Case Studies – Siblings and Merges (Nov 14–16)

vfx place. Each has a client animator `<Name>Animator` (RunContext Client) and one `Music` Sound under the root. First built with timed events; on **2026-11-15** loops became mandatory and Vinculum/Solace/Pulsar/Armilla were rewritten as loops (compile-checked, not play-verified). Workflow: [[Sibling and Merge Workflow]].

## Whiteout
**glacier → blizzard eye**, 2026-11-14, `workspace.Whiteout` at (1687, 45, −250). Later deleted by the user from the place.
- Reference [[glacier (arctic)]]: 309×323×290, 62 emitters, 54 beams, 18 meshes, no script. Signature: ice-lake mesh bowl (903888897) + Neon copy, giant floor VPerp disc stack (33 emitters on "Floor th (no cobtrast)"), tall spire beams 209 wide (103154446443770 LE .15 Br 2.27; 112026818256420 LE 1 Br 5), FC wisps 111048811919632 Br 12, god rays 107454342224231.
- **v1 "Rimecrown"** (crown petals over a lake, pillar, halo, shells) → z-fighting in the bowl, VFX disappears at distance, then **"change it completely"**. Backup `ServerStorage.BlockBackups."Rimecrown (old)"`.
- **v2**: root 20 cube; Storm walls Veil/Gale/Shear (24 twisting FC-false ring beams, radius animated), 7 cloud stations (alpha body LE 0 + glow), 12 glass ice shards, 2 crossed lightning bolts (1 FC false + 1 FC hairline), glacier floor/centre emitters kept. Music 139115711175705 (user-given, "no sound effects").
- "**too much** — learn balance like glacier": 160 beams → ~76 beams / 74 emitters. Far readability needs wide beams; LakeGlow overlay with a different height ratio z-fights.

## Vinculum
**sacrinare → violet void chains**, 2026-11-14, `workspace.Vinculum` at (2200, 117, −400). Hue 0.765. Music 9038128309.
- Reference [[sacrinare (lava)]]: 81×195×86 vertical egg, 45 emitters, 78 beams, CylindricalConstraint spinners. Signature: 8 arm arcs (12251459424 / 13712010449 FC) converging to a top flare, grabbing hand meshes, fork mesh, black Tornado mesh 5705014362, cross sigil of 58 crackle beams 12713360851.
- Cloned; hands/fork invisible (child VFX kept), grabby hands + Tornado + Spinners deleted, crackle and arm beams disabled. New: 4 chains of link-pair meshes (store mesh 9772738118 → `ServerStorage.VinculumLinkPair`, scale 0.2, period 8.4) in an X from cube corners to anchors, ForceField glow copies ×1.06 T −1, a 12-link chain halo round the top flare, hand fire puffs moved to "Shackle1–4".
- First pass (retinted, arcs kept) → "too similar but i like the way its going". Removing arcs/tornado so the **chains became the silhouette** fixed it.
- Loop: whole chain X + shackles turn about the cube Y (0.12 rad/s), links crawl inward continuously (wrap every 8.4-stud period, end links fixed), halo spins, cube spins + bobs, glow pulses gently with music.

## Solace
**iris → gold lotus**, 2026-11-14, `workspace.Solace` at (2650, 160, −1050). Music 106569755240833.
- Reference [[iris (overworld)]]: 220³, 159 emitters, 256 beams. Signature: butterfly wings = outline beams (18454568370) + vein beams (18454669652) + dust fill from Box emitters on 10 flat "em1" parts per wing; god-ray spikes 88460091981595 w 0→458; stem ribbon; black ForceField core T −55.
- Fresh root + cloned iris Core (stem removed) + Aura. 12 petal hinges (6 outer L78 W30, 6 inner L46 W18, offset 30°), petal shape `w(t)=W·sin(π·t^0.85)^0.75·(1−0.2t)`, cup `y=0.35z²/W + 6t²`; outline 9 steps/side, 7 veins; Fill parts with iris em1 emitters carrying `Rest`/`Hinge`; 7 stamen beams with iris "dot" anthers. Beam settings copied from iris beams of the same texture.
- Lessons: my crown of 88460091981595 beams without iris's transparency curve rendered as **opaque ribbons** → removed; outlines needed width 2.6 / Br 3.5 to read.
- Loop: flower turns (0.07 rad/s) and floats, each petal breathes ±4° around its open tilt (outer 22°, inner 48°) on its own phase, stamens sway, core spins + floats.

## Pulsar
**desolate → blue magnetosphere**, 2026-11-15, `workspace.Pulsar` at (2950, 210, −1750). Hue 0.585. Music 1843822217.
- Reference [[desolate (void)]]: 168 wide, violet black hole, 47 emitters, 16 beams. Signature: horizontal accretion disc + vertical lensing disc (VPerp stacks), 16 radial beams (76597795513833 / 3517446796 FC false), dark horizontal streak emitters.
- Cloned; removed disc below, lens disc, radial beams, debris/clouds, streaks; kept core darkness + one disc (×0.62, tilted 18°). New `Magnetosphere`: 2 jets × 8 ring beams (16616704876, r 2.6→17, ±135, twist 70°), 2 FC spine streaks (15253860988), 12 dipole field loops (3517446796, FC hairlines, reach 70/125, `Reach` attribute).
- Loop: axis precesses 16° and spins, loop reach breathes ±8% per phase, disc turns at 0.4× axis speed, cube spins, everything floats ±1.5.

## Armilla
**euphoria → indigo armillary**, 2026-11-15, `workspace.Armilla` at (3350, 300, −2400). Hue 0.66, saturation lifted to 0.62× (0.38× looked grey). Music 1840932200.
- Reference [[euphoria (Everywhere)]]: 234×219×206, 180 emitters, 392 beams. Signature: Block2 tilted outer cube (336 beams), Block4 beams, star-halo meshes 90262156470167, diagonal spine, Spinny constraints.
- Cloned; kept VFX1–4 nebula spheres + Block1 inner cube; removed Block2/3/4, Stars, Things, Spinny, VFX1.Beams. New `Gimbals`: 4 rings (r 34/50/68/90, 20–32 segments), each a band layer + crossed flat layer, texture 18454568370 (Band T .05 Br 6, Flat T .55 Br 3) — euphoria's ring texture 108208410888098 was too faint — 2 moon cubes per ring with an eyecandy emitter.
- Loop: endless gyroscope, each ring spins on its own wobbling axis, moons orbit along their rings, core spins + floats.

## Penumbra
**hypergiant + expanse = Void → umbral eclipse**, 2026-11-15, `workspace.Penumbra` at (3800, 320, −2950). 42 emitters / 72 beams. Music "In the Heart of the Vortex" 139371088930869.
- Parents: [[hypergiant (void)]] (161-stud red giant: Neon sphere mesh 7746757129 + 10 VPerp surface emitters + corona + rays) and [[expanse (void)]] (132-stud cosmic window: 12-stud ForceField cube with Face emitters, dark cloud shell ring "Outer", spinning Blue/Pink hemisphere meshes 131179470660323, 96 spiral beams, cosmos VPerp discs, anamorphic flares on "portals").
- Concept: navy inner cube in a cold-blue ForceField shell with crossed edges (11624551967) + expanse's face emitters; faint white corona (hypergiant 11446801985 on Box surface) and very faint soft halo (1075864321) behind; dim steel-blue galaxy swirl (expanse arm set "1" only, 48 beams, transparency +60%, Br ×0.13); 4 dark moons with ForceField rims orbiting.
- Feedback in order: (1) the orbiting black star (hypergiant mesh recoloured) "**just recolored and doesnt fit**" → never reuse a parent's hero mesh; (2) "**the block is too bright**" / "**core is still to bright**" → desaturated expanse discs blow out white; dim cosmos/centerpiece to ~0.1–0.3×, halos Br ≤ 0.1; (3) "**i dont like the core its just black**" → dark coloured inner + FF shell + crossed edges + face emitters.
- Also removed: expanse's dark cloud shell ring (its signature frame), the hemispheres, the flare portals, the star face emitters (12362727262), the LE −3 "window" puffs.

## Geodessa
**jellyfish + caverna = Cave → cracked rose-quartz geode**, 2026-11-15, `workspace.Geodessa` at (4250, 320, −3450). Music 1841379361. User let me pick the parents ("get creative").
- **v1 "Medulith"** kept jellyfish's bell + tentacles + fog stack rose-tinted and upright → "**it looks like jellyfish recolored, the main rule should be you shouldnt be able to tell its the same block just recolored**".
- **v2**: dome-sheet beam technique as two separate half-shells (UpperShell tilted −28° open, LowerShell flipped and dropped) with caverna's facet texture 8965648552 and caverna settings; wide sheets (>60 studs) dark wine alpha body (LE 0), narrow sheets dim facet glow (LE 1, Br 0.35); wine core + rose FF shell + crossed edges; caverna crystal sprites on the rim (8) and in a crystal bed (9×3); 8 glass rose shards orbit.
- **v3** after "**i dont like when the block is beam dominating**" and "**it looks incomplete**": the 96 shell beams deleted; each half-shell is an invisible Ball (84) whose emitters use Shape Sphere, Surface, ShapePartial 0.5, EmissionDirection Top, LockedToPart (caverna crystal sprites ×2.6, dark wine alpha crust, faint rose glow) → particle hemisphere crusts. Fill: a 150-stud Atmosphere ball with caverna "Outer" sparkle/haze, caverna Base fog/shards on the core shell, faint 1075864321 glow (Br 0.25), 14 orbiting ForceField rose shards. 164 emitters / 24 beams (edges only).
- Lessons: particles carry the body; always far ambient + mid + near core layers; a bulk LE edit must preserve each beam's role (all LE 1 = blown-out plasma ball).

## Culmora
**arboric + prismatic = Overworld → glowing bamboo grove**, 2026-11-16, `workspace.Overworld.Culmora` at (−1600, 440, −3450), 1/500M (replaced Yggdrel in the testing server). Music APM "Druid Equinox (d)" **1841349483**. Picked over a succulent rosette and a samara seed storm. The user wanted it "absolutely majestic".
- Parents: [[arboric (overworld)]] (103-stud tree: spiky icosphere core, cardboard trunk, canopy of 8 Box plates with shard/cumulus/speck/splash emitters, wide 0→165 tendril fan beams; 83E/24B) and [[prismatic (cave)]] (10×165×165: puff-drawn wire cube, spinning VPerp ring stack + lens flare, vertical 165 Cylinder `Disc` of splats/wisps/streaks/debris, 3 orbiting stars with Trails 12781804519; 66E/0B).
- Culms are hinge movers (X axis = tangent, so sway leans them radially): Glass segments + ForceField sheen ×1.12 + Neon node rings (T .55), sprays at the tip, 0.8, 0.68, 0.56. Hero leaves = gaia leaf-outline beams with the normal tilted 45° (reads from side and above).
- From arboric: canopy plate recipe as a ring on a spin mover, core glint stack, base mist puffs, flicks as leaves, atmosphere specks. From prismatic: Cylinder disc emission as the floor, Fog/Fog2 in the atmosphere, star Trails on 24 leaf orbiters.
- Rejected: prismatic's swirl wisps 72590504084030 and floor ring stack (read as prismatic's disc); a FaceCamera glow beam along each curved culm (stray parallel streaks).
- What made it 1/500M: a second inner ring of culms, a core PointLight (R95, B3.2) lighting the glass culms from inside, LeafBurst 100173379619646 + SunRays 1084975295 behind the core, falling-leaf curtains 8091475665, tier-3 green nebula in a 300 ball, wellspring glow. 293E/153B.
- **Push v2** ("push it further"): 3 giant culms (240–285, Ø7.4→3.4, crown haze) for scale contrast + skyline; central light column (two 14191603094 ray beams, 22→62 and 8→18 wide); spinning leaf vortex (4 emitter ports at r15 on a spin mover at 0.55 rad/s, not locked) through the canopy gap; glowing roots (FC 15781441958 line + 13712010449 flame pairs) from every outer culm foot to the heart on a yaw-matched spin mover (0.025); atmosphere 340×380 cylinder centred +70. 347E / 215B, ~354 tall.
- Lessons: grow the atmosphere whenever the block gets taller; hold the drifting camera with a loop before capturing.
