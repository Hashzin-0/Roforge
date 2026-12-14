---
tags: [roblox, vfx, particle, waterfall, splash, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/datatypes/NumberSequenceKeypoint
---
# Waterfall Impact Splash Particle Recipe

The Creator Hub waterfall sample layers a dense splash and finer droplets where the main cascade hits the plunge pool. Both emitters share one invisible Part, but run at different rates and use separate Size and Transparency curves. The tutorial's uploaded image IDs and emitter values are recorded below; impact-area dimensions and appearance in another map remain unverified. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Anchor and shared emitter setup

Create a `Workspace/Splashes` Folder and a block Part named `MainDropSplashes`. Position and scale the Part over the full surface where the cascade meets the plunge pool. Add a ParticleEmitter named `SplashDense`, then duplicate it as `SplashDroplets` so the two layers share their common values. The tutorial gives no numeric Part coordinates or dimensions, and does not specify anchoring or collision. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

The two `Texture` values are uploaded IDs (`rbxassetid://`), not built-in `rbxasset://` paths. The lesson does not inspect image ownership, channels, or current appearance. New ParticleEmitters use camera-facing particles by default; the sample does not set Orientation. [Assets and URI schemes](https://create.roblox.com/docs/projects/assets) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Dense splash values

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://16829556885` |
| `Color` | `(0, RGB 189, 246, 255)` → `(1, RGB 255, 255, 255)` |
| `Size` | `(0, 1.81, envelope 0.562)` → `(1, 5.75, envelope 1.31)` |
| `Transparency` | `(0, 1, envelope 0)` → `(0.5, 0.181, envelope 0.181)` → `(1, 1, envelope 0)` |
| `Lifetime` | `NumberRange.new(0.25, 0.35)` seconds |
| `Rate` | `30` particles/second |
| `Rotation` | `NumberRange.new(-45, 45)` degrees |
| `RotSpeed` | `NumberRange.new(-40, 40)` degrees/second |
| `Speed` | `NumberRange.new(20, 35)` studs/second |
| `SpreadAngle` | `Vector2.new(50, 50)` |
| `Acceleration` | `Vector3.new(0, -40, 0)` studs/second² |
| `LightEmission` / `LightInfluence` | `0.5` / `0.1` |

The tutorial's `Rotation` prose incorrectly describes its `-45, 45` values as degrees per second. Current API guidance defines `Rotation` in degrees for each newly emitted particle; use the table's property assignment. Its `RotSpeed` property assignment is `-40, 40` degrees per second, while the nearby prose says `-45, 40`; preserve the numeric property values and flag that mismatch. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

## Droplet overrides

`SplashDroplets` inherits the dense emitter's Color, Rotation, RotSpeed, Speed, SpreadAngle, Acceleration, LightEmission, LightInfluence, and any other unchanged properties. Apply only these explicit overrides from the tutorial:

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://17082061238` |
| `Size` | `(0, 1.81, envelope 0.562)` → `(1, 8.69, envelope 1.31)` |
| `Transparency` | `(0, 1, envelope 0)` → `(0.104, 0.0625, envelope 0.0625)` → `(0.429, 0.0562, envelope 0.0562)` → `(1, 1, envelope 0)` |
| `Lifetime` | `NumberRange.new(0.15, 0.6)` seconds |
| `Rate` | `20` particles/second |

The `Rate × Lifetime` estimate is about 7.5–10.5 active dense particles and 3–12 active droplet particles at steady emission. These are planning ranges from the source values, not measured counts; actual overlap depends on the chosen lifetimes and render timing. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

## Build order

1. Place `MainDropSplashes` over the cascade impact area. **Done when:** the part covers the actual plunge-pool impact footprint and its target-map coordinates and dimensions are recorded.
2. Create `SplashDense` and enter its texture, Color, Size, Transparency, motion, lifetime, Rate, and lighting values. **Done when:** every documented dense value matches the table and both sequence keypoint times are ordered.
3. Duplicate `SplashDense` to `SplashDroplets`, then apply only the listed overrides. **Done when:** all shared values remain inherited and the droplet-specific Texture, Size, Transparency, Lifetime, and Rate match the table.
4. Set `MainDropSplashes.Transparency = 1`, then inspect the two layers at the target camera and lowest/highest graphics levels. **Done when:** the holder Part is hidden, dense body and droplets read as separate layers, and captures record any target-specific revisions.

## Limits

- The active-count ranges are estimates; no runtime particle counts or GPU measurements were recorded.
- Both individual Rates are below the current 100/s mobile per-emitter cap, but overlapping particle fill cost still needs device review. [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)
- The property values use the tutorial's numeric assignments where its prose disagrees. Current image ownership, availability, channels, camera readability, and mobile cost are unverified.
- No Studio scene was changed, and no test or screenshot was made. See [[VFX Preview Stage and Capture Recipes]] and [[Workflow - Build a Layered Roblox VFX Asset]].

**Back:** [[VFX Index]]
