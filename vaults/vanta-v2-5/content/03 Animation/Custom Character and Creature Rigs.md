---
tags: [roblox, animation, custom-rig, creature, blender]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/characters/adaptive-animation
  - https://create.roblox.com/docs/art/modeling/specifications
  - https://create.roblox.com/docs/studio/importer
---
> [!tip] Updated guide: [[Blender to Roblox Pipeline Guide (2026)]]
> [!tip] Updated guide: [[Animation Guide (2026)]]
# Custom Character and Creature Rigs

Decide whether the character uses `Motor6D` joints, a skinned mesh with `Bone` objects, or a custom humanoid that maps to standard R15. The Animation Editor can pose and animate rigs, and the Importer supports mesh rigs and skinning. [Animation Editor](https://create.roblox.com/docs/animation/editor) · [Importer](https://create.roblox.com/docs/studio/importer)

## Plan the skeleton

- Start from the movement list: idle, locomotion, turn, attack, hit reaction, death, and any creature-specific motion.
- Put joints at actual bend points. Too few joints limit silhouette control; too many create unnecessary authoring and runtime complexity.
- Use a stable root at the model origin. For imported skinned meshes, Roblox's general specification calls for bone transforms to be frozen, root at `(0, 0, 0)`, at most four bone influences per vertex, and no root-bone influences. [General mesh specifications](https://create.roblox.com/docs/art/modeling/specifications)
- Test extreme poses for pinching, stretching, and intersecting geometry before making animation clips.

## Two supported paths

### Motor6D rig for Studio posing

Build a Model whose body parts are connected with `Motor6D` joints. Select the intended stationary root and confirm it becomes `AssemblyRootPart`; setting a `PrimaryPart` does not choose the assembly root. Then select the rig in Animation Editor and pose the jointed parts. [Animation Editor](https://create.roblox.com/docs/animation/editor)

### Skinned mesh or custom humanoid

Export mesh, armature, and skin weights from Blender. Import with `Rig Type = Custom` for a custom humanoid workflow. If the character must play standard R15 animations, add Adaptive Animation joint descriptions, assign joints, and create a baseline T-pose; the system requires at least 15 joints mapped to Roblox's standardized 15-joint skeleton. [Adaptive Animation](https://create.roblox.com/docs/characters/adaptive-animation)

For a non-humanoid creature, use its own rig and animation set unless there is a clear reason to map it to the humanoid skeleton. Confirm which asset type is being created: in-game NPC, player character, avatar body, and Marketplace accessory have different specifications.

## Validate

Import the character, inspect the rig tree, test a neutral pose, then scrub a short bend/turn animation. Check root movement, feet contact, facial silhouette, accessories, and skin deformation from the gameplay camera. See [[R6 and R15 Rig Compatibility]], [[Characters and Creatures for Roblox]], and [[Workflow - Prepare a Roblox Character Animation Rig]].

**Back:** [[Animation Index]]
