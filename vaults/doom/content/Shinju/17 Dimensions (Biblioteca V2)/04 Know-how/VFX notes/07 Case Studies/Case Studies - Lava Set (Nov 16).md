---
tags: [case-study, lava]
---
# Case Studies – Lava Set (Nov 16)

vfx place, `workspace.Lava` row at z −2300, mirroring the Overworld rarities (1/5K, 25K, 100K, 500K, 1M, 5M, 20M, 100M, 500M). Built 3 at a time with OverworldKit (its texture library covers every map folder) and a clone of OverworldAnimator per block. Sizes follow the Overworld tiers (root 14/18/26 → bbox ~18/28/34). Transferred to the testing server (Spawn "Lava", cash = rarity/10, `ObsidianCrown` without a space); no Lava map there yet. Pro sources: [[scorched (lava)]], [[magma (lava)]], [[vulcan (lava)]], [[ignityx (lava)]], [[mercury (lava)]], [[thermos (lava)]], [[blaze (lava)]], [[eruption (lava)]], [[temporal (lava)]], [[sacrinare (lava)]].

## Trio 1
### Cinderdrip 1-5K
(−2500, 300) from scorched + magma + blaze. Core with scorched em1top face stacks; basalt crust rocks (scorched rock mesh, Basalt #261814) on the top corners. 4 bottom corners carry drips: a short FC flame beam 13712010449 + blaze spike 6893847210 drops (acc −16) + a plasma glob, falling into a pool (scorched em1floor ×0.75 + scorched Bottom ripple rings + blaze flame-flick splashes). Scorched SideBottom smoke/embers, em1fog atmosphere ×1.25, 3 molten-blob orbiters. Music 1836968810.
### Fumarole 1-25K
(−2400, 300) from vulcan + scorched + ignityx + blaze. Vulcan Face1 stack on the faces (hue 0.03). Vent cone of 5 rock rings (60 basalt rocks aimed at the axis, Y×1.3) around a **dim** Neon magma ball (95,20,4) glowing through the gaps. Crater = scorched em1floor ×5/12. Plume = smoke + dark ash + ignityx jet dots + embers + cinders + flames. **Vulcan Atmosphere ×2.2** — the layered haze the user later held up as the standard ("like you did here") → `ServerStorage.LavaHaze`. 4 burning basalt bombs orbit. Music 1836341637.
### Obsidian Crown 1-100K
(−2290, 300) from magma + eruption + temporal. Face template from magma's unique emitters. Crown = spin mover tilted 16° with 9 obsidian spikes (store crystal mesh 11198047053 → `ServerStorage.ObsidianShard`, black Glass + ForceField rim ×1.08). Eruption BeamAxis swirl (Vortex/Rings/Flames only) at 3 points on the crown, temporal needle/aura/splats on the core, eruption Haze (noise/haze1/Burst only). Music 9038867563.

Trio-1 lessons: vulcan "G;low" (6673021984) has Grid8x8 on a non-flipbook glow → hard squares → FlipbookLayout None. Eruption's Haze stack (fog out 77, Glow 91, haze2 51) and swirl sprayers (speed 47, Lines at 180/s) are explosion-sized and wash the frame orange → drop. Geodessa's shard meshes read as debris → single crystal mesh for spikes. A big Neon ball reads solid → dim, mostly hidden behind rocks. In Edit, `Emit()` everything before capturing.

## Trio 2
### Basaltine 1-500K
(−2160, 300) from mercury + ignityx + thermos + scorched. Faces = mercury Face.Center stack (big plates ×0.6). 18 hex basalt columns, each 3 Block parts rotated 0/60/120°: 11 tall outer ring, 7 short platform. Neon hex caps (lava tops) with thermos smoke wisps; every 2nd has ignityx ember bits. Each column a spin mover with Speed 0 and Phase k·π/3 (hex rotation hidden, only bobs). Ignityx lava falls under the cube, thermos fLOOR disc at the base, thermos Spin disc haze, scorched embers/smoke from the gaps. Music 1839459453.
### Pyrocyclone 1-1M
(−2000, 320) from thermos + blaze + eruption + scorched. Thermos Effects.1 face stack. Funnel radius 5 + 17·t^1.4 from y −32 to 34. Body = 11 spin-mover stations (speed 1.7 bottom → 0.7 top), each with a Cylinder FlameRing part whose emitters use Shape Cylinder, Surface, LockedToPart, rates ∝ circumference (blaze flame flicks, smoke puff swirl, scorched smoke, embers). Accents: an eruption vortex ring per main station, 7 twisting thermos flame-strip walls 14952985177 at Br 0.45. 8 basalt debris rocks spiral up, scorched Bottom rings ×3, dark smoke cap. Music 1841476670.
### Caldera 1-5M
(−1840, 330) from ignityx + thermos + blaze + scorched. Ignityx core emitters as faces, ignityx glints, ignityx Big FF Cube aura as a **Sphere** (24). Island spin mover (0.04, bob 1): 6-ring rock underside tapering to a tip, 26 jagged crags on the rim, Neon lava lake (Cylinder 46) with thermos fLOOR + ignityx crust marks + splash flicks + heat smoke. 5 lavafalls with thermos lava-flow beam 15398097961 (w 10→6) + flame core, spill droplets, ember/mist at the foot. 5 orbiting rock islets, a sphere of soft ash/embers/cinders/glints, a dim heat glow 1075864321. Music 1838626086.

Trio-2 lessons: a hex shell "seam" bigger than its column covers it; mercury's Em3 (explodes with streaks) and Bubble (LE −10 dark sphere shell) aren't ambient; port emitters on spinning parts show 3 clumps in Edit → Cylinder-surface emitters locked to the spinning part give a full ring; ignityx Big FF Cube emitters are Box-shaped (square cloud) → Sphere.

## Trio 3
### Emberwing 1-20M
(−1640, 340): a phoenix. Each wing a hinge mover (X axis = ±Z, Sway 0.14) with 2 feather rows (9 primaries + 7 secondaries); each feather = FC lava-flow 15398097961 under-layer + flame strip 14952985177 (roots fade to T .85, or overlapping bases blow out white) + a Box-volume particle feather (blaze flicks + smoke puff, LockedToPart) from 0.35 to 0.97 of its length. Neck hinge with a beam neck, head particle volume, 3 crest beams, eye glints; tail hinge with 5 streamers + flame plumes. Layered LavaHaze clusters on body, wings, tail. Music 9038328601.
- "**pheonix looks weird now**" after I set black-bg flame flicks to LE 0.65 → dark square tiles. Dim black-bg emitters with Brightness/size/rate, never LE.
### Wyrmcoil 1-100M
(−1400, 440): a lava dragon. Spin mover body (0.07) carrying a 2.2-turn helix of 71 segments, each a dim Neon magma ball (105,22,4) + 4 big basalt scales, obsidian spines + ForceField rims every 3rd. Horned head hinge with fire breath (flicks at speed 40–55). Sacrinare fork "Bottom VFX" lightning + 4 crackle bolts 12713360851 under an ash-crown haze. Fill: 16 overlapping haze sleeve clusters along the coil, 5 stacked updraft clusters inside the helix, molten pool (thermos fLOOR, scorched Bottom rings ×9), 330-stud ember/cinder/glint/speck cylinder. ~504 emitters. Music 1845241709. Has a spawn cutscene (erupts out of the ground) in the testing server.
- "**empty**" → fill the inside and around big set pieces with contiguous layered haze + an updraft + a base.
### Heartcore 1-500M
(user moved it to ~−862, 470): a planet split open. Two counter-rotating crust caps (hemisphere shells of basalt rocks, 35% CrackedLava) separated by a band, crack flames/embers/smoke from ShapePartial 0.42 sphere-surface emitters. A Cylinder seam of flames in the gap around the 26 cube, 14 CrackedLava plates orbiting with haze, a 16-cluster continuous haze belt at r≈104, polar flame jets + stacked jet haze, an ember field. ~650 emitters. Music 9038326521.
- "**i really dont like how the beams look on**" it → molten strands, bridges and jet beams removed; big blocks stay particle-driven.

## Top-trio feedback (the haze rules came from here)
1. "**the haze is too bright and soft**" → no 1075864321 halo / sun-ray sprites.
2. "**never make haze like this again its horrible always layer it**" (Caldera ash, Emberwing smoke) → isolated puffs in a big sphere banned; `ServerStorage.LavaHaze` (Fumarole's vulcan stack) created.
3. Wyrmcoil "empty" → fill inside and around set pieces.
4. Heartcore beams disliked → particle-driven.
- Neon spheres read as flat red toy balls → CrackedLava or hide them under rocks.
- Edit captures often fail with 500+ emitters around → re-emit, hold the camera 5 s.
See [[Fog Haze and Atmosphere#2. Layered haze (2026-11-16, the current standard)]].
