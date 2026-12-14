---
tags: [roblox, vfx, beam, lava, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/effects/beams
---
# Layered Lava Flow Beam Recipe

The Creator Hub volcano sample builds a broad color bed and two textured crust Beams between the caldera edge and a downstream fork. The two crust layers reuse the same uploaded texture but scroll in opposite directions and use different curves and widths, helping break visible repetition. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

## Geometry and attachments

Create a Workspace folder named `FlowingMagma` and a `MagmaRiverBeam` Part just under the caldera edge. Add two Attachments: `CalderaEdge` at the start and `CreviceFork` at the downstream fork. Rotate the first attachment's axis toward the caldera; rotate the second so its axis points down into the ground. The Beam's curve control points depend on attachment positions and orientations, so these placements are map-specific. The tutorial publishes no exact coordinates, part dimensions, or attachment rotations. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Beam curvature](https://create.roblox.com/docs/reference/engine/classes/Beam)

Assign both attachments to three Beam objects under the same part. A Beam renders only when both attachments and the Beam are descendants of Workspace. [Beams guide](https://create.roblox.com/docs/effects/beams)

## Bottom magma color bed

The first Beam, named `Magma`, has no `Texture` assignment; the Beam reference says a missing texture renders as a solid line tinted by `Color`.

| Property | Documented value |
|---|---|
| `Width0` / `Width1` | `50` / `50` studs |
| `CurveSize0` / `CurveSize1` | `-50` / `5` studs |
| `Color` sequence | `(0, RGB 255, 51, 0)`, `(0.5, RGB 211, 39, 0)`, `(1, RGB 118, 24, 0)` |
| `Transparency` sequence | `(0, 1)`, `(0.0916, 0)`, `(0.867, 0)`, `(0.941, 0.725)`, `(1, 1)` |
| `LightEmission` / `LightInfluence` / `Brightness` | `1` / `0` / `8` |

The tutorial describes color and transparency changes “over” the Beam's lifetime. The current Beam reference defines both sequences across Beam segments, so interpret keypoint times along its length; they do not animate over elapsed time. Five transparency keypoints need at least four Beam segments; the current Beam default is 10, which is sufficient. [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

## Middle crust layer

Create a second Beam named `Crust1` using the uploaded crust image. It is an asset ID, not a packaged built-in texture path.

| Property | Documented value |
|---|---|
| `Texture` | `rbxassetid://17023930265` |
| `Width0` / `Width1` | `35` / `25` studs |
| `TextureSpeed` / `TextureLength` | `0.01` cycles/second / `3` |
| `CurveSize0` / `CurveSize1` | `-50` / `5` studs |
| `Color` | `Color3.fromRGB(83, 83, 83)` |
| `Transparency` sequence | `(0, 1)`, `(0.22, 0)`, `(0.85, 0)`, `(1, 1)` |
| `ZOffset` | `1` |

## Top crust layer

Duplicate `Crust1` as `Crust2`. Keep its texture, color, transparency, and other unchanged settings. Reverse `Attachment0` and `Attachment1`, then set these values:

| Property | Documented override |
|---|---|
| `Width0` / `Width1` | `25` / `35` studs |
| `TextureSpeed` / `TextureLength` | `-0.008` cycles/second / `2` |
| `CurveSize0` / `CurveSize1` | `-5` / `50` studs |
| `ZOffset` | `2` |

The reversed attachment direction, slower negative texture speed, different width direction, and changed curve sizes keep the two crust layers from tracking each other. The sample's `TextureMode` is not stated. Because the current API says `TextureLength` repeats differently under `Wrap`/`Static` versus `Stretch`, record the mode used in a target build before claiming exact texture repetition. [Beams guide](https://create.roblox.com/docs/effects/beams)

## Build order

1. Add `MagmaRiverBeam` under Workspace and place the two Attachments at the caldera edge and crevice fork. **Done when:** both Attachment axes face the directions described above and the path follows the target map.
2. Add `Magma` and assign both Attachments. Set the widths, curves, color/transparency sequences, and light values from the table; leave `Texture` unset. **Done when:** the Beam has the documented values and is structurally connected in Workspace.
3. Add `Crust1`, assign the same attachments, and enter its table values. Record the current `TextureMode` explicitly. **Done when:** the uploaded texture ID and every listed value match the table, with the mode recorded.
4. Duplicate `Crust1` to `Crust2`, reverse its attachment properties, and enter the override values. **Done when:** both crust Beams share the unchanged values but use the specified opposite direction and settings.
5. Capture the path from the intended player camera at low and high graphics quality. **Done when:** screenshots and any adjustments are recorded; until then, this source recipe is not a verified target look.

## Limits

- The `Crust1`/`Crust2` texture is `rbxassetid://17023930265`; ownership, availability, channels, and current rendering were not checked. It is not a built-in package path.
- Coordinates, part dimensions, attachment rotations, `TextureMode`, and any other omitted Beam values are not specified by the tutorial. Record actual values during a later Studio build.
- The layered visual and performance have not been tested in Studio or on target devices. See [[VFX Preview Stage and Capture Recipes]] and [[Built-In Roblox Texture Evidence Inventory]].

**Back:** [[VFX Index]]
