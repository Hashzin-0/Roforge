---
tags: [case-study, overworld]
---
# Case Studies – Overworld Set (Nov 15–16)

vfx place, all green plant blocks built with **OverworldKit + OverworldAnimator** (see [[Places and Tooling]]). All 9 were integrated into the blockrate x testing server (BlockConfig 5K–500M, photo icons via IconImage); Culmora later replaced Yggdrel at 1/500M. Rules learned here: [[Map Fit]] (plants + green only), [[Readable Composition]].

## Low tiers "Seasons of a meadow" (row z −2750, y 300)
Built from the small Overworld refs [[life (overworld)]], [[viridian (overworld)]], [[evergreen (overworld)]], [[sovereign (overworld)]].
### Dandelume 1-5K
(−2500) from life → dandelion seed head. Lime hue 0.2. Faces use the **scorched em1top stack retinted** with brightness capped. 22 Fibonacci hairline stalks, each with a starburst pappus (12363771993 VPerp) and a bead; starburst seeds drift downwind; 4 tufts orbit. Music 122521938921860.
- v1 (flat olive ForceField faces, white flake sphere) = "**not bad but not good, quality lacks**" → tier-1 face stacks + a real dandelion silhouette (stalks + pappus) fixed it.
### Mossling 1-25K
(−2400) from viridian, replaced **Fireflit** (amber firefly swarm, "reads as Autumn"). The cube nestles in a moss mound: an invisible Ball below with ShapePartial 0.42 Top emitters (dark 14050526759 bulk, 12302665387 moss LE 0.4, 13802408466 clover); spores rise; 9 glowing spore pods orbit.
### Greenshade 1-100K
(−2290) from evergreen → leaf canopy dome above the cube (sphere surface emitters ShapePartial 0.45 Top, 13802408466 foliage over a dark 14050526759 mass); underside shade disc drops leaves; 6 light-shaft beams (14191603094); mossy mist below; 6 leaf orbiters. Music 131304471734751.
### Ivyheart 1-500K
(−2160) from sovereign, replaced **Petrichor** (rain cloud, "reads as Ocean"). 3 helix ivy vines (24 points each, 1.35 turns, r 9.5→6, y −14→16) on a spinning `Vines` part; thin smooth FC stem beams with tangent-axis attachments and CurveSize ±0.33·len; a leaf emitter per point (13802408466, Drag 3, alternating tones), foliage every 3rd, dew every 4th; tip blossoms (petals + dim glow + wreath 17492035906); leaf litter; 6 glass seed pods orbit. 182 emitters / 96 beams.
- Lesson: a few big leaf clusters look like beads on a string; **many small overlapping clusters read as a vine**.

Low-tier lessons: a Box Surface emitter on the core shows as a black face under the shell → face plates outside; cloned pro emitters keep huge sizes (iris dust, sovereign billow 60, mist) → set sizes; grass-tuft sprites 109845035152958 read as stickers; never play-test; pre-place orbiters at t=0.

## Mid tiers "Clover, Willow, Fern" (row z −3000)
### Quatrefoil 1-1M
(−2500, 320) from [[gaia (overworld)]]: a four-leaf clover drawn with gaia's leaf-outline 3D beams (17671381935 + 17671379919, w 11.5, FC false). Each leaflet = 2 lobes at ±12.5° (at ±21° it read as an 8-petal flower). Glitter fill plates, S-wave stem, halo glow + ring behind, **tier-3 nebula** (17332831347 darken, 123745944369120 cloud balls, 126300425138523, speckle, dot glows, streaks), 6 lucky flare orbiters. Music 99678007903413.
### Willowfall 1-5M
(−2390, 320) from [[arboric (overworld)]]. v1 (dark crown bulk + thin strands) read as a **rain cloud**, and a crown with no trunk reads as a cloud. Final: twisted bark trunk through the cube + roots, 8 arching rib branches, 24 hanging strands (8091475665 falling-leaves beam + Box-volume leaf emitter parts), arboric atmosphere retinted, leaf litter and swirl. Overlapping additive leaf clusters made white hot spots → LE 0.5, Br 0.55. Music 107109676872817.
### Frondspire 1-20M
(−2240, 330): central fern stalk with 6 spiralling fronds (60 long, heading 60−300·s^3.6 so only the tip curls); pinnae = leaf-outline beam pairs; fiddlehead tips 17492035906; swirl rings, comet bursts. "**it doesnt read as a 1/20m**" → cylinder spore nebula (bloom/wisps/depth), 10 god-ray beams (14191603094), rising 18-orb spore vortex, hero flare + halo, glade pool, brighter cube face. 190 emitters / 354 beams. Music 94896816660936.
- Lesson: a high tier needs **atmosphere filling the frame, light (god rays / halo) and a lit hero cube**, not only a nice silhouette.

## Top tiers
### Snapjaw 1-100M
(−2400, 400, −3400): a giant flytrap, iris clone (kept Core + Aura + em1 wing-fill template; removed Beams/WingComplex). Its Base was rotated → `base.CFrame = CFrame.new(base.Position)` first.
- Central trap: 2 hinge lobes (W60 H92, 46° open, 28 rim points); outline 18454568370 + 121803756043246; veins 18454669652 bulging outward; cilia 121803756043246 tapered to 0.05 with dew; 4 em1 fill plates per lobe. Petiole leaf beam, 12 god rays, prey motes spiralling in the mouth, 6 glass nectar orbs, mossy bog mound below.
- Feedback, in order: (1) "**reads as 1/10M**" — jaws overlapped into a ball from the front, too small → 1.5× size, wider opening, rosette of 6 small traps, rays, slow yaw; (2) "**core too bright**" → iris core emitters Br ≥ 10 ×0.22, Br 2–10 ×0.45, halve sizes over 60; (3) "**bottom too empty**" → bog mound; (4) "**bottom jaws too empty**" → veins, 3 fill plates, inner glow on the small traps.
- **v5** (2026-11-16, "**zu hell, struktur gefällt mir nicht, übersichtlich aber krass**"): removed the 12 rosette traps and petioles; dimmed everything (`BrV4` stores old Brightness); disabled 12 duplicate core emitters, Aura f3/f4, 3 fill fogs per plate (`V4Enabled`); stronger BG1 negative-LE lobe darkening; rims kept bright; Bog Bulk mid-green LE 0.3. Backup `ServerStorage.BlockBackups."Snapjaw (v4)"`; testing-server template still v4 pending the user's OK.
### Yggdrel 1-500M
(−2000, 440, −3450): world tree. Iris Core clone (dimmed), 5 braided trunk strands up and down, 10 arching boughs with 22 Ball foliage clusters (**Bulk must be mid-green LE 0.3 or it reads as black smoke**), 8 spiral roots with glow + spores, 14 god rays, wellspring swirl, 300-stud nebula, 8 glass fruit moons. "**doesnt read as a 1/500m**" → v2: 8-cluster mid-canopy tier + value/hue variation per cluster (not one neon blob), 128-stud LeafBelt ring (24 leaf nodes, smooth ring beams), sap column (scrolling 14191603094 + rising motes), big nebula wisps and veils, hero halo + flare, fruit moons 12–16 studs. Arboric tendril beams as huge 3D veils showed hard flat edges → removed. 264 emitters / 417 beams. Later replaced by Culmora in the testing server (Yggdrel → `removedBlocks`).
### Culmora 1-500M
See [[Case Studies - Siblings and Merges (Nov 14-16)#Culmora]].

OverworldAnimator gained Mode "hinge" (rotation about local X with Sway in radians) + a "Yaw" attribute during this set.
