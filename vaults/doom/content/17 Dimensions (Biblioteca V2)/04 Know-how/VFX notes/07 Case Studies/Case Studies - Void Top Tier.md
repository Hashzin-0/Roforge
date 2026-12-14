---
tags: [case-study, void]
---
# Case Studies – Void Top Tier (Nihilhenge, Event Horizon)

vfx place (122713004485072), `workspace.Void`. Both use loop-only animators and one APM track. Related: [[Map Fit]] · [[Readable Composition]] · [[Fog Presets Fog1-5]] · [[Case Studies Index]]

## Event Horizon 1-500M
**2026-11-23**, `workspace.Void.EventHorizon` at (−1550, 400, −2650). "Majestic" void black hole. Music APM "Majestic Power (c)" **9040208178** (139371088930869 was taken by Penumbra). Ported to the testing server (Void, 500M, spawnheight −84) with its own spawn cutscene.

**Build (v1)**
- **Core:** kit.core 30 — near-black Neon inner + magenta ForceField shell + edges; **Fog3** plasma faces; **Fog5** corona.
- **Accretion disc** tilted 13°/−7°: **Fog4** dust flattened to 290 (violet) + 150 (hot rose); whirlpool ring emitters **time-reversed** = infall swirl; 4 flat wisp ring beams (76597795513833 / 13280050232 / 14545014898).
- **Billboard Halo** (faces the camera, pushed 20 toward it): photon ring r29 + lensing bands + controller web 129732204988744 + Light4 shadow + Einstein ring r118/124.
- **Polar jets:** Fog1 haze + 8-beam twisted columns + spine glow + Fog2 LineEffect streaks.
- **6 dark orbiter cubes** with trails at Kepler speeds.
- **Atmosphere:** Fog2 nebula ×1.35, slow spin.
- Custom `EventHorizonAnimator` (Client, loop only; music drives beam brightness + spin boost).

**User feedback:** "it looks really good but something is missing: Übersicht. Too much is going on… I like a lot going on, but I like it organised."

**v2 declutter (what worked):** keep **4 readable layers** — core + photon ring, disc, jets, soft nebula. ~99 emitters/beams **disabled, not deleted** (v1 backup `ServerStorage.BlockBackups['EventHorizon (v1)']`): random debris/petal/shard sprites, diagonal streaks and lens flares (Fog2 VFX2/3/4 extras), jet black blobs and sparkle flares, corona burst and face sparks, the Einstein ring and extra concentric rings (camera-facing circles + tilted ellipses = tangle; kept 1 photon ring + 1 band + 3 disc rings), 2 of 6 orbiters. Fog2 ContrastFog/Contrast1 (425-stud low-res alpha disc) showed a hard stepped rim.

**Lessons:** list systems by layer and cut extra sparkle; keep presets' soft bodies, drop their debris/streaks; mix ring families sparingly. Not play-tested (user rule).

## Nihilhenge 1-2.5B
**2026-11-16**, `workspace.Void.Nihilhenge` at (−300, 520, −2650), ~300 wide × 420 with atmosphere. "Henge of Nothing" — picked by the user over a cosmic eye (Oculus) and a fractal shatter (Fracture). **Teal** hue 0.475 (no other void block uses teal). OverworldKit + OverworldAnimator clone (`NihilhengeAnimator`; BaseSize 30, FloatHeight 2, FloatSpeed 0.45, CoreSpin 0.12). Music APM "Majestic Power (e)" **9040208531**. 246 emitters / 116 beams.
- **Core:** kit.core 30 (inner #031618, teal FF shell, edges) + expanse Face stack + an 11037515626 dark layer + 110626865664288 stars; CoreAura = expanse Centerpiece set with cosmos brightness ×0.05; soft 14124153904 glow Br 0.4; PointLight R110 B3.2.
- **Henge** (spin mover, tilt 9°/4°, Speed 0.035, Sway 2.5, Bob 1.5): 12 Slate monoliths at r128 (h 76–94, w 20–24, t 8, random lean) each with a ForceField sheen; monolith 6 is a broken stump (h44) with its fragment floating tilted above (asymmetry). Inscription beam 136973575773549 (plasma ornament strip, FC false, w = half the slab, Br 2.2) on each inner face, 4 FC 15781441958 vertical edge lines, crown flare + glow on top.
- 5 floating lintels 9 studs above the pairs (one drifted and tilted), with mote drips underneath.
- 12 ley lines (15781441958 + 3517446796) from r19 at the core to each monolith foot.
- **HazeBelt**: 12 layered clusters (quantumyx Emitter2 minus lightning/debris/d6, speeds ×0.25, LE>0 brightness ×0.35, + expanse Outer d1/bf1) on a 50 ball between the feet.
- Light axis: 12781750620 (w30→2) + 3517446796 hairline, 175 up and 135 down.
- Floor: 300-wide cylinder spin mover (−0.02) with LE −3 void body, faint cosmos discs, speckle, motes, dark puffs.
- Atmosphere: 420 ball (star flares, sparkles, speckle, faint stars, dark puffs, star field). 4 Slate obelisks orbit (r58–80) with trails 17561586543.
- Edit captures came back blank during the build (viewport not rendering); first visual check still pending.

## Other Void-row blocks (vfx place)
Moonlets, Nebulith, Riftshard, Supernova, Starforge, Leviathan (placeholder rarities 5K → 50M in the testing server), Astral Hourglass (no animator/music yet; its overlapping FaceCamera frame pieces produced the "avoid this at all cost make the connections smooth" rule — see [[Beam Craft]]). Details not recorded beyond these notes.

## Penumbra (Void merge) → see [[Case Studies - Siblings and Merges (Nov 14-16)#Penumbra]]
