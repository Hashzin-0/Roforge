---
tags: [roblox, vfx, particle, flipbook, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/enums/ParticleFlipbookMode
---
# Layered Lava Splash Flipbook Recipe

This recipe captures the Creator Hub volcano tutorial's three particle layers for a churning lava pool: thin webby splashes, a denser variation, and a fast fill layer. The example uses three uploaded `rbxassetid://` textures, not packaged `rbxasset://` files, so none belongs in the built-in texture inventory. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

## Anchor

Create a `Cylinder` Part named `SplashingLava` over the caldera, just above the surface-ripple layer. Scale and position it to cover the middle area where splashes should appear, then set `Transparency = 1`. The lesson publishes no part dimensions, coordinates, `Anchored`, or `CanCollide` values; choose those from the target map and record them during the later build. Parent all three emitters to this part. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

## Webby base layer

Use this as the first emitter and the common base for the dense variation. `NumberSequenceKeypoint` values below are `(time, value, envelope)`; color is a constant ColorSequence.

| Property | Documented value |
|---|---|
| `Texture` | `rbxassetid://17363668312` |
| `Orientation` | `FacingCameraWorldUp` |
| `Color` | `Color3.fromRGB(255, 152, 79)` |
| `Size` | `(0, 4.31, 0.762)`, `(1, 6.2, 0.875)` |
| `Squash` | `(0, -0.075, 0.263)`, `(1, -0.413, 0.412)` |
| `ZOffset` | `1` |
| `Lifetime` | `NumberRange.new(1.5, 2)` seconds |
| `Rate` | `0.37` particles/second |
| `RotSpeed` | `NumberRange.new(-20, 20)` degrees/second |
| `Speed` | `NumberRange.new(2, 2)` studs/second |
| `SpreadAngle` | `Vector2.new(5, 5)` |
| `FlipbookLayout` / `FlipbookMode` | `Grid8x8` / `OneShot` |
| `Drag` / `LightEmission` / `LightInfluence` | `0.5` / `0.1` / `0.25` |

`Grid8x8` selects 64 frames. The current API spells the enum `OneShot`; the tutorial writes `Oneshot`. One-shot playback divides the particle's lifetime across its frames, so the API does not use `FlipbookFramerate` for this mode. [ParticleEmitter reference](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) [ParticleFlipbookMode enum](https://create.roblox.com/docs/reference/engine/enums/ParticleFlipbookMode)

The lesson does not publish a Transparency sequence for this layer. Leave that field out of the documented-value list rather than treating a guessed curve as a Creator Hub setting. If a fade is needed, a possible author-proposed starting sequence is `(0, 1)`, `(0.08, 0)`, `(0.82, 0)`, `(1, 1)`; this is untested and should be adjusted to the supplied texture.

## Dense variation

Duplicate the configured webby emitter, rename it `DenseSplashes`, and keep the common settings above. Replace only the following values:

| Property | Documented override |
|---|---|
| `Texture` | `rbxassetid://17363669906` |
| `Size` | `(0, 5.75, 0.762)`, `(1, 7.37, 0.875)` |
| `Squash` | `(0, 0, 0.225)`, `(1, -0.262, 0.15)` |
| `Rate` | `0.289` particles/second |

The tutorial describes `Rate = 0.289` as “nearly every fourth of a second.” Since `Rate` is particles per second, the numeric value is about one particle every 3.46 seconds. The phrase is ambiguous, so this recipe preserves the documented number and does not treat that prose as its cadence.

The tutorial's duplication sentence is ambiguous: it says to duplicate `DenseSplashes` before the step that names the emitter `DenseSplashes`. This recipe makes the practical order explicit by duplicating the already-configured webby base, then applying the listed differences. Verify against the sample place if exact asset parity is needed. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

The lesson says the two flipbook layers' differing properties help hide repetition. It also recommends reusing textures and limiting unique animated effects because flipbooks consume memory and may be disabled on low-memory clients. [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Fast fill layer

Add a third emitter named `SplashFill` to the same part:

| Property | Documented value |
|---|---|
| `Texture` | `rbxassetid://17082061238` |
| `Orientation` | `FacingCameraWorldUp` |
| `Color` | `Color3.fromRGB(255, 152, 33)` |
| `Size` | `(0, 1.25, 0.388)`, `(1, 6.38, 0.563)` |
| `Transparency` | `(0, 1, 0)`, `(0.19, 0, 0)`, `(0.795, 0, 0)`, `(1, 1, 0)` |
| `ZOffset` / `Lifetime` | `1` / `1.5` seconds |
| `Rate` | `8` particles/second as written in the property instruction |
| `Rotation` / `RotSpeed` | `NumberRange.new(0, 360)` / `NumberRange.new(-50, 50)` degrees |
| `Speed` / `SpreadAngle` | `NumberRange.new(12, 20)` studs/second / `Vector2.new(45, 45)` |
| `Acceleration` | `Vector3.new(0, -25, 0)` |
| `Drag` / `LightEmission` / `LightInfluence` / `Brightness` | `1` / `1` / `0` / `8` |

**Source conflict:** the same tutorial line says `Rate = 8` “to emit a particle every 8 seconds.” The property value means eight particles per second, not one every eight seconds; the lesson does not resolve which was intended. Record this conflict and do not claim the documented cadence. If a target build is later made, verify the layer's actual density before adopting either interpretation. The rate is within the current per-emitter cap, but that does not verify appearance or device cost. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Build order

1. Place the transparent cylinder above the ripple surface and size it to the target caldera. **Done when:** the part spans the intended emission area and has `Transparency = 1`; its target-specific dimensions are recorded.
2. Add `WebbySplashes` and enter the documented values and both sequences in the base-layer table. **Done when:** every listed property and keypoint is configured and the flipbook layout is `Grid8x8` with `OneShot` mode.
3. Duplicate the webby emitter as `DenseSplashes`, replace the four override values, and retain the rest of the shared settings. **Done when:** only the listed differences separate the two configuration tables.
4. Add `SplashFill` and enter the fast-fill table. **Done when:** the configured `Rate = 8` is recorded together with the source's conflicting interval sentence.
5. Review asset availability, visibility, layering, and memory on the actual target camera and graphics levels. **Done when:** screenshots and any rate changes are recorded as measured results; until then, treat this as a recipe, not a verified look.

## Limits

- The three textures are uploaded asset IDs; ownership, availability, channels, and current rendered appearance were not inspected.
- The source omits dimensions and exact placement, the webby layer's Transparency values, and the fill layer's Flipbook properties. This note does not invent documented values for those fields.
- The proposed webby fade is an author suggestion only. The current client has not been captured, and all values still need camera, lighting, and device review.
- See [[VFX Preview Stage and Capture Recipes]] for the later evidence capture plan and [[Built-In Roblox Texture Evidence Inventory]] for the separate packaged-path catalog.

**Back:** [[VFX Index]]
