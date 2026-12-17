---
tags: [roblox, animation, r6, r15, rig]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/rig-builder
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid/RigType
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/characters/adaptive-animation
---
# R6 and R15 Rig Compatibility

Choose a character rig before animating. Roblox's legacy R6 rig has 6 visible body parts; R15 has 15 visible body parts and more joints for motion. A `Humanoid.RigType` value that does not match the model structure can break Humanoid behavior. [Rig Generator](https://create.roblox.com/docs/studio/rig-builder) · [Humanoid.RigType](https://create.roblox.com/docs/reference/engine/classes/Humanoid/RigType)

## Choose a rig

| Use | Fit |
| --- | --- |
| R6 | Simple block-style characters and projects that deliberately use the legacy six-part structure. |
| R15 | More joint articulation, avatar customization, layered clothing, and broader standard animation coverage. |
| Custom humanoid | Distinct proportions or mesh bodies that still need to map to Roblox's standard humanoid animation set. |
| Independent creature rig | Non-humanoid movement with its own authored animations and state logic. |

R15 is a significant expansion of R6's movement range, and the Rig Generator states that layered clothing is for R15. Do not assume an animation built on one rig type will fit another without an explicit retargeting path and visual test. [Rig Generator](https://create.roblox.com/docs/studio/rig-builder)

## Compatibility checklist

1. Select R6, R15, custom humanoid, or creature before producing animations.
2. Use a Studio Rig Generator model of the chosen type as the reference.
3. Check body part/joint names and the Humanoid `RigType` in the imported or generated model.
4. Test idle, walk, jump, attack, and tool poses on the actual avatar proportions.
5. If a custom character should use standard R15 animations, evaluate Adaptive Animation. It maps custom joints to the standardized 15-joint skeleton; use its remap and T-pose tools and test the result. [Adaptive Animation](https://create.roblox.com/docs/characters/adaptive-animation)

The Animation Editor supports pose tracks for `Bone` and `MeshPart` objects in a rig. Its default timeline runs at 30 frames per second. [Animation Editor](https://create.roblox.com/docs/animation/editor)

See [[Custom Character and Creature Rigs]], [[Posing Anticipation and Timing]], and [[Characters and Creatures for Roblox]].

**Back:** [[Animation Index]]
