---
tags: [index, roblox, lighting]
updated: 2026-11-01
sources: []
---
# Lighting and Atmosphere Index

Roblox Lighting setup, Atmosphere, Sky, post-processing, style recipes, and device checks. Preset values are artistic starting points unless explicitly tested in a target experience.

## Setup and effects
- [[Lighting Technology and Environment Setup]]
- [[Atmosphere Sky and Post-Processing]]
- [[Lighting Performance and Device Checks]]

## Mood recipes
- [[Sunny Cartoon Lighting Preset]]
- [[FPS Port Industrial Lighting Preset]] — Test 004 v3 map-only grade plus exact, clearly untested overcast, dusk, and pole-lit night variants
- [[Toy Room TD Lighting and Playmat Readability]] — target-specific proposed setup and lane/tower visibility checks
- [[Night and Horror Lighting Preset]]
- [[Sci-Fi Lighting Preset]]
- [[Volcano Lava Focal Lighting Recipe]] — exact Creator Hub local-light, global-light, Bloom, ColorCorrection, and optional-cloud settings; placement geometry remains sample-relative
- [[Reference Breakdown - KH Studios 100x Lighting Tutorial]] — exact values from a 783K-play TikTok: Ambient 124,155,184, OutdoorAmbient 157,178,255, Brightness 4, Bloom Size 56, CC Contrast/Saturation 0.5, Tint 243,234,255, black Highlight outline script

## Workflow
- [[Workflow - Build and Verify a Lighting Preset]]
- For effect contrast across neutral, sunny, dark, toy-room, and sci-fi looks, use [[VFX Preview Stage and Capture Recipes]]. These captures are a verification plan; no new VFX value or target scene was measured.

The baseline setup, mood recipes, and performance guidance are indexed above. Final values and device performance must be checked in the target builds; see the deferred build phase.

**Back:** Home
