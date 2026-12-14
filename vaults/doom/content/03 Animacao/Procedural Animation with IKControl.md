---
tags: [roblox, animation, procedural, ik, IKControl]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/IKControl
  - https://create.roblox.com/docs/animation/inverse-kinematics
---
> [!tip] Updated guide: [[Animation Guide (2026)]]
# Procedural Animation with IKControl

`IKControl` adjusts a rig toward a target using inverse kinematics. It can make a hand reach a handle, feet respond to slopes, a head look at a point, or hands stay on a steering wheel. [IKControl reference](https://create.roblox.com/docs/reference/engine/classes/IKControl)

An `IKControl` must be parented to a `Humanoid` or `AnimationController` that has an `Animator`. It needs `Type`, `EndEffector`, `Target`, and `ChainRoot`. The chain root must be an ancestor of the end effector; do not use the character root as the chain root for an arm. [IKControl reference](https://create.roblox.com/docs/reference/engine/classes/IKControl)

## Minimal hand reach

```lua
local ik = Instance.new("IKControl")
ik.Type = Enum.IKControlType.Position
ik.ChainRoot = character.LeftUpperArm
ik.EndEffector = character.LeftHand
ik.Target = targetAttachment
ik.Parent = character.Humanoid
```

The target can be an Attachment. Add `Weight` to blend with the authored animation, and `SmoothTime` to smooth movement toward a changing target. The documented default `SmoothTime` is `0.05` seconds; inspect it before changing it. [IKControl reference](https://create.roblox.com/docs/reference/engine/classes/IKControl)

## Use it for corrections

- Use authored animation for character intent and timing.
- Use IK for the final contact correction: hand to grip, feet to uneven ground, or head to look target.
- Blend `Weight` down when the character releases or exits the interaction.
- Test the full range of target positions. Incorrect chain/target setup can create unnatural poses or override every joint in the chain.

IK reduces the number of hand-authored variants but does not replace animation design. See [[Tools, Abilities, and Cooldowns]], [[Vehicles and Network Ownership]], and [[Workflow - Prepare a Roblox Character Animation Rig]].

**Back:** [[Animation Index]]
