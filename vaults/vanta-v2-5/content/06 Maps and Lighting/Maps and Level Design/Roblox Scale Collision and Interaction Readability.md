---
tags: [roblox, maps, scale, collision, interaction]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/reference/engine/enums/CollisionFidelity
  - https://create.roblox.com/docs/ui/proximity-prompts
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Roblox Scale, Collision, and Interaction Readability

Verify world scale with a live Roblox character and camera. A mesh can look correctly proportioned in Blender while creating a doorway that is difficult to pass or a prompt that appears from the wrong location. Roblox's laser-tag greybox uses 10-stud doorways/hallways and 10-stud walls for its sample and explains the fit against that environment's player/camera movement. Treat those dimensions as a reference, not a rule for every game. [Greybox your environment](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)

## Collision pass

- Walk every doorway, stair, ramp, platform, and cover edge with the target avatar and camera.
- Use simple collision shapes when detailed geometry catches, blocks, or changes movement in an unintended way.
- For MeshParts, `CollisionFidelity` options trade accuracy for computation: Box is cheapest, Hull fits a convex shell, Default approximates concave geometry, and PreciseConvexDecomposition is the most costly. Visualize collision in Studio and choose the least complex shape that preserves required gameplay. [Collisions](https://create.roblox.com/docs/workspace/collisions) · [CollisionFidelity](https://create.roblox.com/docs/reference/engine/enums/CollisionFidelity)
- Disable `CanTouch` for parts that do not need touch events. Keep `CanCollide` on only where the part should physically block. [Collisions](https://create.roblox.com/docs/workspace/collisions)

## Make interactions obvious

- Put the interaction point at the visible hand/handle/object location using a ProximityPrompt parented to an Attachment.
- Use short, verb-first `ActionText` such as “Open” or “Pick up”; use `ObjectText` for the object name when it helps.
- Set keyboard and gamepad keys and test the prompt across inputs. Roblox's default prompt uses `E` and `ButtonX`. [Proximity prompts](https://create.roblox.com/docs/ui/proximity-prompts)
- Adjust `MaxActivationDistance`, `RequiresLineOfSight`, and `HoldDuration` to match the action. Avoid prompts that appear through walls or from a different object.
- Validate the action on the server. Clients can manipulate prompt properties and fire events from arbitrary locations; server-side `Triggered` includes a distance check, but the rest of the action still needs authorization and state validation. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

See [[Gamepad and Console UI Navigation]], [[Secure Client-Server Actions]], and [[Workflow - Greybox and Validate a Roblox Map]].

**Back:** [[Maps and Level Design Index]]
