---
tags: [roblox, vfx, particle, ember, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
---
# Volcanic Ember Particle Recipe

The Creator Hub volcano sample uses an elongated asset texture with `VelocityParallel` orientation, upward motion, negative Squash, and a changing color sequence to make small ember particles appear to streak out of the caldera and cool as they rise. Its exact opacity values are intentionally unspecified by the lesson, and it does not list a Rate; the deterministic Transparency curve and Rate below are author-proposed starting values. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

## Anchor

Add a cylinder Part named `GlowingEmbers` on top of the surface-ripple layer. Scale it to fill the caldera interior and set `Transparency = 1`. The tutorial provides no numeric dimensions, coordinates, anchoring, or collision settings.

## Documented emitter values

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://17581858560` |
| `Orientation` | `VelocityParallel` |
| `Color` sequence | `(0, RGB 130, 53, 2)`, `(0.5, RGB 224, 82, 0)`, `(1, RGB 147, 5, 0)` |
| `Size` sequence | `(0, 0.313, envelope 0.1)`, `(1, 0, envelope 0)` |
| `Squash` sequence | `(0, -3, envelope 0)`, `(0.323, -0.188, envelope 0)`, `(1, -0.5, envelope 0)` |
| `ZOffset` | `1` |
| `Lifetime` | `NumberRange.new(1, 5)` seconds |
| `Speed` | `NumberRange.new(5, 8)` studs/second |
| `SpreadAngle` | `Vector2.new(180, 180)` |
| `Acceleration` | `Vector3.new(0, 10, 0)` |
| `Drag` | `0.8` |
| `LightEmission` / `LightInfluence` / `Brightness` | `1` / `0` / `20` |

Negative Squash grows the particle horizontally and shrinks it vertically. The baked streak texture and `VelocityParallel` orientation reinforce the direction of travel; the Squash sequence then changes that aspect over the particle's lifetime. The tutorial's prose says particles reform into a 1:1 ratio at the end, but its final documented Squash value is `-0.5`, which is still negative and does not return to neutral `0`. Keep the numeric curve as transcribed; the prose and final geometry do not fully agree. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Author-proposed exact setup values

The lesson says Transparency should vary through the lifetime to suggest glowing embers, but gives no numeric keypoints. This proposed five-point sequence supplies an exact, repeatable starting curve while fading out at the end:

| `Transparency` keypoint | Proposed `(time, value, envelope)` |
|---|---|
| Start | `(0, 0.15, 0.05)` |
| Early flicker | `(0.22, 0.32, 0.12)` |
| Mid-life | `(0.48, 0.08, 0.05)` |
| Late flicker | `(0.76, 0.28, 0.12)` |
| End | `(1, 1, 0)` |

The tutorial does not state a `Rate`. Use a proposed `Rate = 6` particles per second for a first authored build, then adjust from camera captures. The estimate `Rate × Lifetime` gives roughly 6–30 active particles across the configured 1–5 second lifespan at steady emission; this is a planning range, not measured. The proposed rate is under the current emitter cap, including mobile, but particle size and transparent-pixel overdraw still require device checks. [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters) [ParticleEmitter API sample](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

## Build order

1. Place the invisible `GlowingEmbers` cylinder at the caldera surface and size it to the interior. **Done when:** its bounds cover the intended emission area and are recorded for the target map.
2. Add a ParticleEmitter named `Embers` and set its Texture and documented Color, Size, Squash, motion, offset, and lighting values. **Done when:** every documented property matches the table and the asset ID is classified as uploaded content.
3. Add the proposed Transparency sequence and `Rate = 6` only as labeled author choices. **Done when:** those values are separated from the official sample settings in the change log.
4. Capture the ember layer at the target camera, with the actual caldera lighting and low/high graphics settings. **Done when:** the streak direction, fade, density, and any adjusted values are saved as measured results.

## Limits

- The texture is an uploaded `rbxassetid://` asset, not a built-in `rbxasset://` path. Ownership, current availability, and image channels were not inspected.
- The source omits Rate and exact Transparency keypoints; both exact values here are proposals. The authored result has not been captured or tested.
- Part geometry, camera readability, light response, and device cost remain unverified. See [[VFX Preview Stage and Capture Recipes]] and [[Built-In Roblox Texture Evidence Inventory]].

**Back:** [[VFX Index]]
