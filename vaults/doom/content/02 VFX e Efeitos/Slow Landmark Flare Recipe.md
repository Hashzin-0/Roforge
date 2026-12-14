---
tags: [roblox, vfx, flare, particles, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/core/building/create-basic-visual-effects
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/projects/assets
---
# Slow Landmark Flare Recipe

Use this as a low-rate particle marker for a landmark, high platform, or distant point of interest. The current Creator Hub lesson supplies the emitter's main scalar values and a `PointLight`, but describes the Size and Transparency curves only in words. The exact keypoints below are proposed values added to make the idea reproducible; they are untested. [Create basic visual effects](https://create.roblox.com/docs/tutorials/curriculums/core/building/create-basic-visual-effects)

## Documented sample values

The lesson's `Island Jump` example places a flare at the top of its tallest platform. These coordinates belong to that sample world, not a reusable map:

| Sample part field | Documented value |
|---|---|
| `Size` | `Vector3.new(20, 20, 20)` |
| `CFrame.Position` | `Vector3.new(400, 331, 79)` |
| `CFrame.Orientation` | `Vector3.new(0, 0, 0)` degrees |
| `Transparency` / `Anchored` | `1` / `true` |

The lesson places an `Attachment` inside the part, with the `ParticleEmitter` as its child. The `PointLight` is a sibling of the Attachment under the part. It gives these emitter and light values:

| Property | Documented value |
|---|---|
| `Texture` | `rbxassetid://8983307836` |
| `Color` | `Color3.fromRGB(127, 84, 59)` |
| `LightEmission` / `ZOffset` | `1` / `1` |
| `Lifetime` / `Rate` | `NumberRange.new(10, 10)` seconds / `0.45` particles per second |
| `RotSpeed` / `Speed` | `NumberRange.new(20, 20)` / `NumberRange.new(0, 0)` |
| `PointLight.Brightness` / `Range` | `2` / `36` studs |

`PointLight.Range` measures radial distance in studs. A PointLight must be a direct child of a `BasePart` or `Attachment` that is in `Workspace`; the sample's sibling placement under the part satisfies that requirement. [Light sources](https://create.roblox.com/docs/effects/light-sources)

The lesson's Size curve starts at zero, grows slowly at first, then reaches `10` and stays there. Its Transparency stays close to zero for most of the life, flickers near the end, and finishes at `1`. Those curve descriptions do not specify numeric keypoints. The Texture uses an `rbxassetid://` cloud asset reference, not a packaged `rbxasset://` texture; no asset ownership or channel inspection is recorded. [Asset URI schemes](https://create.roblox.com/docs/projects/assets) Keep it separate from packaged-path evidence in [[Built-In Roblox Texture Evidence Inventory]].

## Reusable proposed starter

For another map, place a small invisible anchor at the landmark's actual world position instead of copying the Island Jump coordinates. These anchor values are proposals; they keep the visual location separate from the sample map geometry:

| Anchor property | Proposed value |
|---|---|
| `Part.Size` | `Vector3.new(2, 2, 2)` |
| `Transparency` / `Anchored` / `CanCollide` | `1` / `true` / `false` |
| `Attachment.Position` | `Vector3.new(0, 0, 0)` |

Keep the documented emitter scalar values above. Add these proposed keypoints to make the two qualitative curves exact:

| Curve | Proposed `NumberSequence` keypoints |
|---|---|
| `Size` | `(0, 0)`, `(0.25, 0.2)`, `(0.4, 1)`, `(0.55, 10)`, `(1, 10)` |
| `Transparency` | `(0, 0.25)`, `(0.72, 0.12)`, `(0.84, 0.15)`, `(0.88, 0.4)`, `(0.92, 0.18)`, `(0.96, 0.55)`, `(1, 1)` |

The emitter's approximate steady active-particle count is `Rate × Lifetime = 0.45 × 10 ≈ 4.5`; this is a planning estimate, not a measured count. The documented rate is below the current per-emitter cap, including the mobile cap. [ParticleEmitter limits](https://create.roblox.com/docs/effects/particle-emitters)

## Build order

1. Place the proposed `2 × 2 × 2` anchored, transparent, non-collidable part at the landmark. **Done when:** it is in `Workspace` at the intended map position and does not block players.
2. Add an `Attachment` at the part center and place the `ParticleEmitter` under it. **Done when:** the emitter is attached to a part in `Workspace`.
3. Set the documented `Texture`, `Color`, `LightEmission`, `ZOffset`, `Lifetime`, `Rate`, `RotSpeed`, and `Speed` values from the table. **Done when:** each scalar and asset reference matches the documented sample.
4. Add the proposed Size and Transparency keypoints in order. **Done when:** the sequences begin, flicker/fade, and end at the listed values; this checks configuration only.
5. Add a `PointLight` as a sibling of the Attachment and set `Brightness = 2` and `Range = 36`. **Done when:** the PointLight is under the anchor part with the documented values.

## Review limits

- The asset ID may have ownership or availability limits; the URI is a tutorial example, not a built-in or production guarantee.
- The proposed curve keypoints have not been captured or tested. Review the result from the actual player camera against both light and dark surroundings and at low and high graphics quality. See [[VFX Preview Stage and Capture Recipes]].
- The source's `20 × 20 × 20` part and `(400, 331, 79)` coordinates are sample-world placement, not design requirements for another game.
- This recipe adds no test result. Do not claim it reads well, illuminates nearby surfaces as intended, or meets a device budget until those checks are run.

For general emitter attachment, direction, and cleanup guidance, see [[Roblox ParticleEmitters Beams and Trails]].

**Back:** [[VFX Index]]
