---
tags: [workflow, roblox, animation, rig, character]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/rig-builder
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/characters/adaptive-animation
  - https://create.roblox.com/docs/art/modeling/specifications
---
# Workflow - Prepare a Roblox Character Animation Rig

## Goal

Choose, import, and verify a Roblox character rig that supports its intended animations.

## Tools

- Roblox Studio Rig Generator and Animation Editor
- Roblox 3D Importer for custom assets
- Blender for externally modeled or skinned rigs
- A movement and animation checklist

## Steps

1. Choose R6, R15, custom humanoid, or independent creature rig. **Done when:** the decision matches the avatar, movement range, clothing, and animation plan.
2. Insert a Studio reference rig or prepare the custom model and skeleton. **Done when:** the reference has the intended body proportions, root, and joint hierarchy.
3. Verify object/joint names, `Humanoid.RigType`, assembly root, and root location. **Done when:** Studio recognizes the selected rig without warnings or a misplaced root.
4. For a skinned mesh, check frozen bone transforms, root at the origin, no more than four influences per vertex, and no root influence. **Done when:** the rig satisfies Roblox's general mesh requirements.
5. Import a custom rig and use Adaptive Animation only if standard R15 compatibility is required. **Done when:** joint mapping and baseline T-pose are configured and a standard animation plays correctly.
6. Create a short neutral-to-bend test clip and scrub every joint. **Done when:** the mesh deforms without severe stretching, collapse, or unintended root motion.
7. Test the intended movement clips and accessories from gameplay views. **Done when:** locomotion, turns, attacks, and hit reactions match the character proportions.
8. Record rig type, file names, export settings, animation compatibility, and known limits. **Done when:** future clips can be created against the correct rig without guessing.

## Quality checks

- `Humanoid.RigType` matches the actual structure.
- Root and facing direction are deliberate.
- The chosen animation library is compatible or explicitly retargeted.
- The character holds its floor contact and silhouette in extreme poses.
- R6, R15, custom humanoid, and creature requirements are not conflated.

## Pitfalls

- A custom character is not automatically R15-compatible because it has a humanoid or a skeleton.
- A wrong `Humanoid.RigType` can cause Humanoid behavior to fail.
- `PrimaryPart` does not automatically select a Motor6D rig's assembly root.
- Avatar-ready characters and Marketplace items have extra requirements beyond a game NPC.

## Lessons from tests


**Back:** [[Workflow Index]]
