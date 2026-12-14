---
tags: [roblox, vfx, particle, smoke, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/datatypes/NumberSequenceKeypoint
---
# Volcano Smoke Plume Recipe

The Creator Hub volcano sample uses a broad particle plume to soften the caldera silhouette. It gives a color ramp, large expanding particles, upward acceleration, drag, wind response, and restrained light emission. Three source details need care: the tutorial presents two different texture IDs, requests a 50–60 second lifetime that current docs cap at 20 seconds, and prints a malformed final Transparency time. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Anchor and texture IDs

Add a block Part named `SmokePlume` below the caldera and scale it roughly to the caldera's surface area. The lesson does not provide exact dimensions, coordinates, anchoring, or collision settings.

The tutorial's image caption labels `rbxassetid://16830667309` as a smoke-plume image, but the actual `Smoke.Texture` instruction sets `rbxassetid://16830673704` and calls it thick smoke. Use the explicitly assigned `16830673704` for this emitter recipe. Both are uploaded-asset IDs; neither is a packaged built-in texture path. Ownership, current availability, and image channels were not checked. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Asset URI schemes](https://create.roblox.com/docs/projects/assets)

## Documented particle values

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://16830673704` |
| `Color` sequence | `(0, RGB 0, 0, 0)`, `(0.374, RGB 195, 104, 76)`, `(0.469, RGB 225, 121, 86)`, `(0.709, RGB 111, 111, 111)`, `(1, RGB 113, 113, 113)` |
| `Size` sequence | `(0, 40, envelope 5)`, `(1, 100, envelope 15)` |
| `Transparency` as printed | `(0, 1)`, `(0.0622, 0)`, `(0.845, 0)`, `(0, 1)` — invalid ordering; see below |
| `ZOffset` | `-10` |
| `Lifetime` as printed | `NumberRange.new(50, 60)` seconds; current engine documentation caps particle lifetime at 20 seconds |
| `Rate` | `0.3` particles/second |
| `Rotation` / `RotSpeed` | `NumberRange.new(-360, 360)` / `NumberRange.new(-5, 5)` degrees |
| `SpreadAngle` | `Vector2.new(5, 5)` |
| `Acceleration` | `Vector3.new(0, 7, 0)` |
| `Drag` / `WindAffectsDrag` | `1` / `true` |
| `LightEmission` / `LightInfluence` | `0.1` / `0.06` |

The tutorial separately assigns this exact Size sequence in the Command Bar: `NumberSequence.new{NumberSequenceKeypoint.new(0, 40, 5), NumberSequenceKeypoint.new(1, 100, 15)}`. The final size can vary within its envelope; at the last keypoint, the top of that range is 115 studs. Large particles can cost more GPU fill-rate because they cover more screen pixels. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Current-compatible proposal

The lesson prints the final Transparency keypoint at `Time = 0` after keypoints at `0.0622` and `0.845`. NumberSequence keypoints must begin at time 0, end at time 1, and be ordered by ascending time. Do not enter the printed sequence as-is. A proposed correction that preserves the described start/hold/fade shape is `(0, 1)`, `(0.0622, 0)`, `(0.845, 0)`, `(1, 1)`. This is a likely typo correction, not a source-confirmed setting, and it is untested. [NumberSequenceKeypoint](https://create.roblox.com/docs/reference/engine/datatypes/NumberSequenceKeypoint)

The current particle guide says lifetime values above 20 seconds are internally capped at 20. To keep a long plume with some variation while staying inside the documented maximum, a proposed current-compatible range is `NumberRange.new(19, 20)`. This differs from the tutorial's `50–60`; it is not an endorsed replacement until the plume is captured and tuned. [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

All other listed scalar and sequence values can be entered as documented. The expected steady count from `0.3 × 20` is about six particles if lifetime is capped at 20, but this is a planning estimate, not a measured rendering or performance result. The rate is below the guide's per-emitter cap, including mobile; the large particle size and overlapping transparent pixels still need review.

## Build order

1. Place the `SmokePlume` part below the caldera and size it to the target surface. **Done when:** the emitter region sits under the caldera and its dimensions are recorded for the map.
2. Add a `ParticleEmitter` named `Smoke` and set `Texture` to `rbxassetid://16830673704`. **Done when:** the emitter references the texture ID explicitly used in the tutorial's property instructions, not only its caption image.
3. Enter the documented Color, Size, motion, offset, wind, and lighting values from the table. **Done when:** every listed setting matches, and the source's lifetime cap is accounted for.
4. Enter the proposed Transparency sequence and proposed `NumberRange.new(19, 20)` lifetime only as labeled adjustments. **Done when:** the change log distinguishes these proposed values from the tutorial's malformed sequence and 50–60 second request.
5. Capture the plume on the target camera against the actual lighting and at low/high graphics quality. **Done when:** screenshots, particle density, and any tuned values are recorded; until then, appearance and performance remain unverified.

## Limits

- Both tutorial texture IDs use `rbxassetid://`; the source does not provide a built-in `rbxasset://` particle path.
- The caption texture and assigned emitter texture differ. Verify asset content during an approved later build; no image was inspected here.
- The tutorial's Transparency sequence is malformed and its 50–60 second lifetime exceeds the documented maximum. The corrected endpoint and 19–20 second lifetime are proposals, not official tutorial values.
- The plume's anchor dimensions, orientation, actual appearance, lighting response, and device cost remain unverified. See [[VFX Preview Stage and Capture Recipes]] and [[Built-In Roblox Texture Evidence Inventory]].

**Back:** [[VFX Index]]
