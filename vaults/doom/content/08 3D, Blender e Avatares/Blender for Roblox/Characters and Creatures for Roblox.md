---
tags: [roblox, blender, characters, creatures, rigging]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/art/modeling/specifications
  - https://create.roblox.com/docs/art/characters
  - https://create.roblox.com/docs/studio/importer
---
> [!tip] Updated guide: [[Blender to Roblox Pipeline Guide (2026)]]
# Characters and Creatures for Roblox

First decide whether the character is static, animated as separate parts, or a skinned mesh with a skeleton. Those are different delivery jobs. Roblox's Importer recognizes supported rigging and skinning data, while avatar bodies and accessories have additional requirements beyond a normal game creature. [General specifications](https://create.roblox.com/docs/art/modeling/specifications) · [Importer](https://create.roblox.com/docs/studio/importer)

## Static creature

1. Set a gameplay scale and camera view before modeling. Use a reference Roblox avatar or known in-game part as a scale check.
2. Build a readable silhouette from a few forms. Keep face and color cues large enough to read at encounter distance.
3. Place the origin at the creature's ground contact or another useful placement point.
4. Make a separate simplified collision shape if the visible body has horns, tails, or small gaps that snag movement.
5. Import into Studio and verify floor contact, scale, collision, and shadows.

## Rigged creature

- Use a clear hierarchy with one root bone at the origin. Roblox's general mesh guidance specifies frozen bone/joint transforms, a root at `(0, 0, 0)`, no more than four bone influences per vertex, and no root-bone influence. [General specifications](https://create.roblox.com/docs/art/modeling/specifications)
- Put joints where bending should happen, then test extreme poses for collapsing or stretching.
- Keep weighted geometry and animation export as a separate validation pass from static prop export.
- Import with the intended rig type, inspect the skeleton and deformations, and test the actual animation in Studio before building a full creature set.

These are general custom game asset notes. Avatar-ready bodies, layered accessories, R6/R15 scale, and Marketplace publishing each have more specific rules; use the linked character docs before attempting those asset types. See [[Animation Index]] and [[Workflow - Create and Validate a Roblox Blender Asset]].

**Back:** [[Blender for Roblox Index]]
