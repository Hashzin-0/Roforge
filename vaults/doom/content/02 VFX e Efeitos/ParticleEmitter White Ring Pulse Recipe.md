---
tags: [roblox, vfx, particles, ring, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/projects/assets
---
# ParticleEmitter White Ring Pulse Recipe

Use this as a source-backed starting recipe for a steadily expanding colored ring. The current Creator Hub `ParticleEmitter` code sample uses `rbxassetid://1266170131` and describes it as a transparent white-ring image. Creator Hub defines `rbxassetid://` as a user-uploaded cloud-asset reference and `rbxasset://` as packaged content, so this image does not add a built-in path to the [[Built-In Roblox Texture Evidence Inventory]]. The documentation description is appearance evidence for the sample image, but no channel-level inspection or Studio capture is recorded here. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) · [Asset URI schemes](https://create.roblox.com/docs/projects/assets)

## Exact documented settings

| Group | Sample values |
|---|---|
| Continuous emission | `Rate = 5`; `Lifetime = NumberRange.new(1, 1)`; `Enabled = true` |
| Texture | `rbxassetid://1266170131` (Creator Hub describes a transparent white ring) |
| Color over life | `ColorSequence`: time `0` white `(1, 1, 1)`, time `0.5` orange `(1, 0.5, 0)`, time `1` red `(1, 0, 0)` |
| Transparency over life | `NumberSequence`: `(0, 1)`, `(0.1, 0)`, `(0.5, 0.25)`, `(1, 1)` |
| Light response | `LightEmission = 1`; `LightInfluence = 0` |
| Direction and motion | `EmissionDirection = Enum.NormalId.Front`; `Speed = NumberRange.new(0, 0)`; `Drag = 0`; `VelocityInheritance = 0`; `Acceleration = Vector3.new(0, 0, 0)`; `LockedToPart = false`; `SpreadAngle = Vector2.new(0, 0)` |
| Size over life | `NumberSequence`: `(0, 0)` to `(1, 10)` studs |
| Depth and rotation | `ZOffset = -1`; `Rotation = NumberRange.new(0, 360)`; `RotSpeed = NumberRange.new(0)` |
| Attachment | `Attachment.Position = Vector3.new(0, 5, 0)`; parent it to the emitter's part, then parent the `ParticleEmitter` to the Attachment |

These are the published example's inputs, not target-game tuning. With `Rate = 5` and a one-second lifetime, the documentation's `Rate × Lifetime` estimate gives about five active particles during steady emission. Actual counts can vary with timing and runtime conditions.

## Build order

1. Add a `BasePart` to `Workspace`. Create an `Attachment` under it and set `Position` to `(0, 5, 0)`. **Done when:** the Attachment is under a part that is a descendant of `Workspace`.
2. Create a `ParticleEmitter` under the Attachment. Apply the `Rate`, `Lifetime`, and `Texture` values in the table. **Done when:** the emitter references the listed image asset and is parented to the Attachment.
3. Set the color and transparency sequences to the table's four time/value rows. These sequences describe each particle's own lifetime. **Done when:** the emitter has all listed keypoints in order.
4. Set the light, direction, motion, size, depth, and rotation fields to the exact values above. **Done when:** each listed property matches the table.
5. Set `Enabled = true`. **Done when:** the Attachment and emitter are descendants of `Workspace`, the sample fields are assigned, and the emitter is enabled. This verifies configuration only; capture and review the rendered ring before using it in a game.

## Compatibility and evidence limits

- The API page's older sample also sets `VelocitySpread = NumberRange.new(0, 0)`, but the current reference marks `VelocitySpread` deprecated. Leave it out of a new setup; the sample's current `SpreadAngle = Vector2.new(0, 0)` expresses the zero-spread setting.
- `Transparency` here changes over the lifetime of each particle. This differs from a Beam's transparency sequence, which describes positions along the Beam.
- The source identifies the texture as a transparent white ring but does not establish who owns the asset, whether it will remain available, or its exact edge/channel data. Treat the URI as an example dependency, not a built-in or production guarantee.
- The recipe has not been run in Studio. Its silhouette, ring thickness, color appearance, and scaling still need review at the target camera and graphics quality.

For general emission, attachment, and cleanup rules, see [[Roblox ParticleEmitters Beams and Trails]]. For packaged texture evidence, see [[Built-In Roblox Texture Evidence Inventory]].

**Back:** [[VFX Index]]
