---
tags: [roblox, vfx, particle, waterfall, white-water, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/datatypes/NumberSequenceKeypoint
---
# Waterfall White Water Particle Recipe

The Creator Hub waterfall sample creates white water at the cliff edge with two emitters on one invisible part. `GentleWW` makes the broader, longer-lived layer; a duplicate called `TurbulentWW` adds smaller, shorter-lived bursts. The source publishes exact property values but no target-map dimensions. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Anchor and shared values

Create `Workspace/WhiteWater` and a block Part named `MainDropWW`. Position and scale it over the surface area where the outflow begins to spill over the cliff. Add a ParticleEmitter called `GentleWW`. The tutorial does not provide numeric part coordinates or dimensions, or anchoring and collision settings. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

| Property | `GentleWW` value |
|---|---|
| `Texture` | `rbxassetid://16808075391` |
| `Color` | `(0, RGB 189, 246, 255)` → `(1, RGB 255, 255, 255)` |
| `Size` | `(0, 1.13, envelope 0.562)` → `(1, 5.56, envelope 0.563)` |
| `Transparency` | `(0, 1, 0)` → `(0.143, 0.462, 0.0625)` → `(0.336, 0.462, 0.0562)` → `(0.622, 0.788, 0.0538)` → `(1, 1, 0)` |
| `ZOffset` | `2` |
| `Lifetime` | `NumberRange.new(1.25, 1.5)` seconds |
| `Rate` | `12` particles/second |
| `Rotation` | `NumberRange.new(-45, 45)` degrees |
| `RotSpeed` | `NumberRange.new(-40, 40)` degrees/second |
| `Speed` | `NumberRange.new(15, 18)` studs/second |
| `SpreadAngle` | `Vector2.new(5, 5)` |
| `Acceleration` | `Vector3.new(0, -35, 0)` studs/second² |
| `Drag` | `0.25` |
| `LightEmission` / `LightInfluence` | `0.6` / `0.1` |

The numeric assignments are the recipe values. Three nearby prose descriptions conflict with them: `Rotation` is a range of initial angles in degrees, not degrees per second; `RotSpeed` is `-40, 40`, although prose says `-45, 40`; and `Speed` is `15, 18` studs/second, although prose says `20, 35`. Current ParticleEmitter guidance defines these units, so the note preserves the property numbers and records each wording conflict. The tutorial introduction also says the emitter does not use built-in lighting, while its property steps set `LightEmission = 0.6` and `LightInfluence = 0.1`; treat the broad wording as imprecise rather than skipping those exact settings. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

## Turbulent layer overrides

Duplicate `GentleWW` and rename the copy `TurbulentWW`. It inherits `Texture`, `Color`, `ZOffset`, `Rotation`, `RotSpeed`, `SpreadAngle`, `Drag`, `LightEmission`, `LightInfluence`, and other unchanged values. Override only these settings:

| Property | `TurbulentWW` value |
|---|---|
| `Size` | `(0, 1.6, envelope 0.562)` → `(1, 2.63, envelope 0.563)` |
| `Transparency` | `(0, 1, 0)` → `(0.156, 0.0437, 0.0437)` → `(0.55, 0.075, 0.0252)` → `(1, 1, 0)` |
| `Lifetime` | `NumberRange.new(0.25, 0.5)` seconds |
| `Rate` | `20` particles/second |
| `Speed` | `NumberRange.new(5, 6)` studs/second |
| `Acceleration` | `Vector3.new(0, -15, 0)` studs/second² |

At steady emission, `Rate × Lifetime` estimates about 15–18 active GentleWW particles and 5–10 TurbulentWW particles. These are planning estimates, not measured counts. Both per-emitter rates are below the current 100/s mobile cap; overlapping transparent particles and actual fill cost still need device review. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Build order

1. Place `MainDropWW` across the source's cliff-edge white-water area. **Done when:** the target map's placement and dimensions are recorded and the Part covers the intended outflow footprint.
2. Add `GentleWW` and set the shared values and sequences above. **Done when:** the texture, all scalar properties, and every keypoint match the table.
3. Duplicate it as `TurbulentWW` and apply only the overrides. **Done when:** inherited settings remain the same and the six listed values match their table.
4. Set `MainDropWW.Transparency = 1`, then inspect both layers at the target camera and lowest/highest graphics quality. **Done when:** the holder is hidden, the layers remain readable at both quality levels, and captures record any revisions.

## Limits

- Both emitters use an uploaded `rbxassetid://` image, not a built-in packaged texture path. Ownership, availability, channels, and current appearance are unverified.
- The tutorial's Rotation, RotSpeed, and Speed prose conflicts with its numeric assignments. Its broad statement that the emitter does not use built-in lighting is imprecise beside the explicit LightEmission and LightInfluence values. No source numbers were silently changed.
- No Studio scene, test, or capture was made. Target geometry, camera readability, particle overlap, and mobile GPU cost remain unverified. See [[VFX Preview Stage and Capture Recipes]] and [[Workflow - Build a Layered Roblox VFX Asset]].

**Back:** [[VFX Index]]
