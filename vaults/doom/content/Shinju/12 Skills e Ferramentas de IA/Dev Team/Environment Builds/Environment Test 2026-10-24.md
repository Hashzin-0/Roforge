---
tags: [dev-team, world-builder, test]
updated: 2026-10-24
---
# Environment test: Deepwoken forest ruins (Clash Anim place)

Back to [[world-builder]] · methods from [[environment-video-study]]

Vanta asked to test the new video lessons in his open Studio (Clash Anim, place 124170825464817, not Nullwave). He then sent two notes:
- a reference picture (sepia forest with ruins) to match;
- "add more world behind this to make the picture look full".

![[envtest_river.webp]]
![[envtest_clearing.webp]]

## What was built
Everything is in `Workspace.NecroTest` at about (500, 0, 500), far from `ClashRigs`. The total is about 21k parts, and the folder is safe to delete. The builder is `ServerStorage._NecroTestKit` (ModuleScript).

| Method | Source | Status |
|---|---|---|
| Slate block + flush grass cap on walkable ground, inset caps higher up, blocks rotated off the axes | NecromancerGS terrain | 🟡 |
| Grass-layer patches in olive and fawn, two heights, walkable | NecromancerGS, TYGGRS | 🟡 |
| Messy coast grass, rocks and moss slivers at the water, lily pads | NecromancerGS | 🟡 |
| Water from parts: dark bottom plus transparent top | NecromancerGS | 🟡 |
| Flat fight plateau; detail at edges and cliff foot (detail blocks and transition stones) | NecromancerGS, style notes | 🟡 |
| A giant part-spammed arch over the river ("bigger than yourself"), in-and-out border | NecromancerGS | 🟡 |
| Dense pines from 4-wedge tiers (9 tiers), random tiers repainted | NecromancerGS pine | 🟡 |
| Tall forked forest trees with clusters of small rotated square leaf cards | Vanta's reference picture | 🟡 |
| Ruined stone plinths with moss caps, steps and broken leaning slabs; boulders; ivy wall; grass tufts; ferns | reference picture, DatBoiEle ruins | 🟡 |
| Background layers: valley forest beyond the arch, fog pillars, waterfall, a far cliff ring with low-detail ("far") pines and trees | "add more world behind", NecromancerGS background terrain | 🟡 |
| Sepia mist lighting: warm Atmosphere (density 0.48, offset 0.12, haze 2.6), ColorCorrection saturation −0.38, contrast 0.2, low warm sun | reference picture | 🟡 |

## Lighting changed in Clash Anim
- Lighting values were changed, and `Lighting.NecroTestCC` and `Terrain.NecroTestClouds` were added.
- The original values are saved as JSON in the `OriginalLighting` attribute on `Workspace.NecroTest`. Claude can restore them on request.
- Remember to save the place (Ctrl+S) if you want to keep the test.

## Learned while testing
- The cool blue-green mist looked generic. The warm sepia grade from the reference sold the Deepwoken mood much better.
- Wide pad-style "curvy" trees didn't fit; tall thin forked trunks with leaf cards did.
- An empty skyline was the biggest giveaway. Three depth layers fixed it: the near forest, a mid valley with pillars and a waterfall, and a far cliff ring with low-detail trees.
- Square leaf cards cost about 20–30 parts per cluster. Background trees use fewer, bigger cards ("far" mode).

## Cinematic shots and lighting restored (2026-10-24, later)
Seven cinematic captures are in `Dev Team/img/envtest_cinematic/` (cine_01–07: river, ruin clearing, boulders, canopy, aerial).

![[cine_01.webp]]
![[cine_02.webp]]

Afterwards, Clash Anim's original lighting was restored from the saved values (ClockTime 14.5, Brightness 3, original Ambient and Atmosphere), and `NecroTestCC` and `NecroTestClouds` were removed. The `NecroTest` folder and `_NecroTestKit` are still in the place.

Weak spots the shots showed:
- The valley behind the arch reads as plain walls.
- The waterfall is hidden from most angles.
- The aerial view shows the edge of the baseplate.
