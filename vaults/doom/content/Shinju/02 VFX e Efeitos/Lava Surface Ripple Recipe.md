---
tags: [roblox, vfx, particle, lava, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/datatypes/NumberSequenceKeypoint
---
# Lava Surface Ripple Recipe

The Creator Hub volcano sample places slow, expanding particle ripples over a dark Foil backdrop to suggest churn on the caldera surface. The published Size and Color sequences are exact. The printed Transparency sequence has an invalid final time, and the Speed prose does not match its numeric value. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

## Backdrop and particle layer

Create a `Backdrop` Part in the Workspace `Caldera` folder, sized slightly larger than the caldera surface. Set `Color = Color3.fromRGB(0, 0, 0)` and `Material = Enum.Material.Foil`. Duplicate it as `MagmaRipples`, scale that part slightly smaller than the caldera area, and set `Transparency = 1`. The tutorial gives no exact dimensions, coordinates, anchoring, or collision values. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

Parent a ParticleEmitter named `Ripples` to `MagmaRipples`. The caption calls its foam-ripple image `rbxassetid://16811365086`, but the actual `Texture` property instruction assigns `rbxassetid://16829556885`. Use the property-assignment ID for this recipe; preserve the caption ID as separate source evidence. Both are uploaded asset IDs, not packaged built-in paths. No asset ownership, availability, image channels, or current appearance was checked. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Asset URI schemes](https://create.roblox.com/docs/projects/assets)

## Documented emitter values

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://16829556885` (property instruction) |
| `Orientation` | `VelocityPerpendicular` |
| `Color` sequence | `(0, RGB 130, 53, 2)`, `(0.5, RGB 224, 37, 0)`, `(1, RGB 147, 5, 0)` |
| `Size` sequence | `(0, 4.81, envelope 0.438)`, `(0.341, 8.75, 0.48)`, `(0.497, 9.38, 0.5)`, `(0.644, 8.75, 0.48)`, `(1, 4.81, 0.438)` |
| `Transparency` as printed | `(0, 1, 0)`, `(0.3, 0.387, 0.0375)`, `(0.5, 0.269, 0.0812)`, `(0.7, 0.381, 0.05)`, `(0, 1, 0)` — invalid ordering; see below |
| `ZOffset` | `-2` |
| `Lifetime` | `NumberRange.new(5, 8)` seconds |
| `Rate` | `12` particles/second |
| `Rotation` | `NumberRange.new(-360, 360)` degrees |
| `Speed` as printed | `0.01` studs/second |
| `LightEmission` / `LightInfluence` / `Brightness` | `1` / `0` / `15` |

The tutorial describes the Speed `0.01` as “one tenth of a stud per second,” but `0.01` studs/second is one hundredth. The numeric property and prose disagree; this recipe retains the property value without claiming the prose cadence. Current guidance defines Speed values in studs per second. [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Transparency correction and count estimate

The last Transparency keypoint is printed at time `0` after a keypoint at `0.7`. NumberSequence points must start at `0`, end at `1`, and use ascending times. A proposed correction preserving the stated clear → visible → clear shape is `(0, 1, 0)`, `(0.3, 0.387, 0.0375)`, `(0.5, 0.269, 0.0812)`, `(0.7, 0.381, 0.05)`, `(1, 1, 0)`. Treat the final `Time = 1` as a likely typo fix, not a confirmed source value; the recipe has not been captured. [NumberSequenceKeypoint](https://create.roblox.com/docs/reference/engine/datatypes/NumberSequenceKeypoint)

The rough steady active count is `Rate × Lifetime`, or about `60–96` particles across the stated 5–8 second lifetime range. This is only an estimate. The rate is below the current per-emitter cap (400 desktop, 100 mobile), but overlapping translucent particles and a broad backdrop still need GPU and target-device review. [ParticleEmitter reference](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Build order

1. Place the black `Foil` Backdrop slightly beyond the target caldera surface. **Done when:** the backdrop covers the ripple area and is recorded at the actual target dimensions.
2. Duplicate it as the slightly smaller `MagmaRipples` part, set `Transparency = 1`, and add `Ripples`. **Done when:** the invisible emitter part spans the intended surface area and the ParticleEmitter is its child.
3. Set `Texture` to `rbxassetid://16829556885`, then enter the documented `Orientation`, Color, Size, ZOffset, Lifetime, Rate, Rotation, Speed, and light values. **Done when:** each property matches the table, with the Speed prose mismatch recorded.
4. Enter the proposed Transparency sequence with final time `1`, not the invalid printed endpoint. **Done when:** keypoint times are ordered and the change is labeled as a proposal.
5. Capture from above the surface in the actual caldera lighting at low and high graphics quality. **Done when:** the visual review, particle count, and any adjustments are recorded; until then, this recipe remains unverified.

## Limits

- The image caption ID and the `Texture` property ID differ; the note uses the explicit property value and preserves the discrepancy.
- The Transparency correction is inferred from the current NumberSequence requirements and tutorial description. No runtime capture validates it.
- Part dimensions, map placement, and visual appearance remain unspecified or unverified. The two image IDs are uploaded-asset references, not built-in catalog entries.
- For evidence stages and capture labels, see [[VFX Preview Stage and Capture Recipes]]. For packaged-path evidence, see [[Built-In Roblox Texture Evidence Inventory]].

**Back:** [[VFX Index]]
