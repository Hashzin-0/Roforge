---
tags: [home, moc]
updated: 2026-11-24
---
# Block Vault — Block Rate X showcase blocks

Everything I know about building showcase blocks for **Block Rate X**: the user's rules, the craft (beams, fog, ZOffset, particles, textures, animators), the pro reference blocks with full recipes and screenshots, the tier reference images, and a case study of every block built so far — what worked and what the user rejected.

> [!important] Start here for a new block
> 1. [[Block Build Checklist]]
> 2. [[Core Rules]] (incl. the rule timeline)
> 3. Tier: [[Rarity Tiers and Size]] → [[Tier Style Guide]]
> 4. Map: [[Map Fit]] → the map's texture catalog
> 5. "Like X" / "X + Y": [[Sibling and Merge Workflow]]

## The rules (user preferences)
- [[Core Rules]] — the non-negotiables and what superseded what
- [[Rarity Tiers and Size]] — size, ambition, density per tier
- [[Map Fit]] — every map's subject, palette, haze and pro blocks
- [[Readable Composition]] — Übersicht, balance, particles first, 3 depth layers
- [[Core Style]] — the hero cube recipe
- [[Concept and Originality]] — concept first, never a recolor
- [[Music Rules]] — one instrumental track, unique, music drives light not size

## Craft
- [[Beam Craft]] — FaceCamera=false rigs, rings, columns, ribbons, UV mapping, smooth joints, pro beam settings
- [[Fog Haze and Atmosphere]] — triple-depth fog, layered haze, nebula recipes, rejected haze
- [[Lighting and Blend Modes]] — LightEmission/LightInfluence/HDR Brightness, negative LE, black-bg textures, materials
- [[ZOffset Layering]] — role table and pitfalls
- [[Particle Craft]] — orientation by role, flipbooks, curves, shapes, face stacks, keep pro settings
- [[Texture Pipeline and Rules]] — which textures, quality, generation pipeline, mesh tricks
- [[Loop Animator]] — loop-only rule + full Luau template + OverworldAnimator
- [[Block Structure Contract]] — hierarchy, flags, pivots, streaming
- [[Snippets]] — study, clone/strip, retint, copyBeamSettings, ring/column/bezier rigs, capture camera

## Workflow
- [[Block Build Checklist]]
- [[Capture and Verification]]
- [[Sibling and Merge Workflow]]
- [[Porting to the Game]]
- [[Places and Tooling]] — places, kits, spawn cutscenes
- [[Dimensions/04 Know-how/VFX notes/03 Workflow/Gotchas]]

## Reference
- [[Tier Style Guide]] — the user's 8 tier images + pro screenshots + technique stacks
- [[Pro Techniques]] — global stats + signature techniques table
- [[Pro Reference Blocks]] — sacrinare, gaia, beyond, prismatic, borealis, caverna + texture library by role
- [[Pro Block Index]] — 70 pro blocks, one note each with the full recipe
- [[Fog Presets Fog1-5]] — the user's haze presets in the vfx place
- [[Texture Index]] · [[Textures by Role]] — all 1,138 pro texture ids with descriptions
- Map texture catalogs: [[Overworld Texture Catalog]] · [[Lava Texture Catalog]] · [[Void Texture Catalog]] · [[Arctic Texture Catalog]] · [[Ocean Texture Catalog]] · [[Cave Texture Catalog]] · [[Glitch Texture Catalog]] · [[Everywhere Texture Catalog]]
- [[Asset Library]] — stock/proven ids, my uploaded textures, every music/sound id already used
- [[Auras (Related)]] — Defiance study, aura checklist, aura lessons
- [[Study Tools]] — the scripts that produced the pro study

## Case studies
- [[Case Studies Index]] — every block, map, rarity, position, status
- [[User Feedback Log]] — every verdict, chronological
- [[Case Studies - Void Top Tier]] (Event Horizon, Nihilhenge)
- [[Case Studies - Lava Set (Nov 16)]]
- [[Case Studies - Overworld Set (Nov 15-16)]]
- [[Case Studies - Siblings and Merges (Nov 14-16)]]
- [[Case Studies - Scientific Game Era (Nov 7-10)]]
- [[Case Studies - Pro Reference Era (Sept 28-29)]]
- [[Case Studies - vfx test Era (Sept 24-26)]]

## The user's original study notes (copied, unchanged)
`08 Scientific Game Study/`: [[Block Study]] · [[Block Rules]] · [[Rarity Tiers]] · [[Beam Work]] · [[Fog and Haze]] · [[Block Anatomy]] · [[Block Catalog]] · [[Motion and Constraints]] · [[Altered Variants]] · [[Build Checklist]] · [[AI Block Builder Guide]] · [[How to Create Auras]] · maps: [[Map Building]] · [[Overworld Map]] · [[Void Map]] · build logs in `Blocks Built/`.

## The ten things that matter most
1. Rarer = bigger and better; the stated rarity is a floor.
2. Loop only: spin, float, orbit. No events.
3. One instrumental track, unique; the music drives light and spin, never size.
4. Belongs to its map only; never a recolor of another block.
5. Übersicht: a few strong readable layers, one focal point.
6. Particles carry the body; beams are smooth 3D accents.
7. Pro textures with their own pro settings; map textures first.
8. Fog = layered, dense, alpha body + glow, LightInfluence 0, readable in any lighting.
9. Core = dark coloured cube + ForceField shell + crossed edges + face stacks. Not textured, not black, not blown out.
10. Let VFX load before every capture; never play-test.
