---
tags: [roblox, vfx, particle, waterfall, foam, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/projects/assets
---
# Waterfall Foam Ripple Particle Recipe

The Creator Hub waterfall sample emits slow foam ripples across the plunge pool where the main cascade lands. It uses a camera-independent particle orientation perpendicular to movement, a near-zero speed, and a Size curve that expands from 5 to 20 studs. The exact impact-area dimensions are not published. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Anchor

Create `Workspace/Foam` and a block Part named `MainDropFoam`. Position and scale the Part over the surface where the densest part of the main cascade hits the plunge pool. Add a ParticleEmitter called `FoamRipples`. The tutorial gives no numeric position or Part size, and it does not specify anchoring or collision. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Exact emitter values

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://16811365086` |
| `Orientation` | `VelocityPerpendicular` |
| `Size` | `(0, 5, envelope 0)` → `(1, 20, envelope 5)` |
| `Transparency` | `(0, 1, 0)` → `(0.143, 0.119, 0.1)` → `(0.664, 0.125, 0.112)` → `(1, 1, 0)` |
| `Lifetime` | `NumberRange.new(0.5, 0.7)` seconds |
| `Rate` | `5` particles/second |
| `Rotation` | `NumberRange.new(0, 360)` degrees |
| `RotSpeed` | `NumberRange.new(-15, 15)` degrees/second |
| `Speed` | `NumberRange.new(0, 0.01)` studs/second |
| `LightEmission` / `LightInfluence` | `0.25` / `0` |

The tutorial does not set a `Color` override; keep that property at the emitter's default for this source recipe. Its uploaded texture ID is not a packaged `rbxasset://` path. Ownership, availability, channels, and current image appearance were not inspected. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [Assets and URI schemes](https://create.roblox.com/docs/projects/assets)

The source sets the Size curve using the Command Bar and hides the holder with `MainDropFoam.Transparency = 1`. The sequence grows the sprite from 5 to 20 studs; particle size can increase GPU fill cost when the effect covers many screen pixels. [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

`Rate × Lifetime` estimates about 2.5–3.5 active particles at steady emission. This is a planning range, not a measured count. The Rate is below the current 100/s mobile per-emitter cap, but particle size, overlap, and camera fill still need device review. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Build order

1. Place `MainDropFoam` across the densest impact surface and size it to the target pool. **Done when:** the map-specific coordinates and dimensions are recorded.
2. Add `FoamRipples`, set the uploaded Texture and `VelocityPerpendicular` orientation, and apply the Size, Transparency, motion, rate, and light values above. **Done when:** every property and sequence keypoint matches the tables.
3. Set `MainDropFoam.Transparency = 1` and inspect at the target camera and lowest/highest graphics quality. **Done when:** the holder is hidden, foam reads as a low, expanding impact ripple, and captures record any revisions.
4. Compare the result with the separate dense-splash and mist layers so the same impact area stays readable. **Done when:** the foam contributes a low surface layer without obscuring the cascade impact; log any measured target changes.

## Limits

- `Speed = 0–0.01` is intentionally very slow and only makes sense when the emitter part covers the real impact area. The source provides no dimensions.
- Asset ownership and image channels are not confirmed; no current appearance check, Studio test, or screenshot was made.
- The proposed scene must be checked for transparent-pixel overdraw and mobile performance. See [[VFX Preview Stage and Capture Recipes]] and [[Workflow - Build a Layered Roblox VFX Asset]].

**Back:** [[VFX Index]]
