---
tags: [roblox, vfx, beam, waterfall, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls
  - https://create.roblox.com/docs/effects/beams
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/projects/assets
---
# Waterfall Edge Outflow Beam Recipe

The Creator Hub waterfall sample uses a wide Beam that narrows toward a cliff edge. A wrapped foam texture scrolls toward the edge under a blue-white color ramp and fades across the Beam's span. The exact attachment locations, holder-part dimensions, and visual result in another map are not published. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Geometry and attachments

Create a `Workspace/Outflow` Folder with block Parts `OutflowStart` and `OutflowStop`. Place the first where the water approaches the edge and the second at the cliff edge. Add an Attachment to each and rotate them so the Studio yellow visual aids point upward. Add a Beam named `OutflowWater` to the folder and assign `OutflowStart`'s Attachment to `Attachment0` and `OutflowStop`'s Attachment to `Attachment1`. The tutorial gives no numeric coordinates, dimensions, anchoring, or collision values. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [Beams guide](https://create.roblox.com/docs/effects/beams)

Set every holder Part's `Transparency = 1` after aligning the Beam so only the water texture renders. Scale the parts so the effect covers the desired outflow width; this coverage step has no numeric dimensions in the source. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Exact Beam values

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://4787437624` |
| `Width0` / `Width1` | `60` / `20` studs |
| `TextureSpeed` | `0.4` cycles per second |
| `TextureLength` | `64` studs |
| `TextureMode` | `Enum.TextureMode.Wrap` |

The texture is an uploaded `rbxassetid://` asset, not a packaged `rbxasset://` texture path. Ownership, current availability, and image channels were not checked. With `Wrap`, the repeat count is the Beam's length in studs divided by `TextureLength`; the source's `64` therefore uses a different visible repeat count for each target Beam length. Positive `TextureSpeed` moves the image from Attachment0 toward Attachment1. [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam) [Assets and URI schemes](https://create.roblox.com/docs/projects/assets)

## Color across the Beam

`Beam.Color` follows these six keypoints along the Beam span, from Attachment0 to Attachment1. They are not a time animation. [Beams guide](https://create.roblox.com/docs/effects/beams) [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

| Time | RGB |
|---:|---|
| `0` | `(208, 247, 255)` |
| `0.135` | `(146, 235, 255)` |
| `0.248` | `(255, 255, 255)` |
| `0.384` | `(128, 183, 202)` |
| `0.757` | `(166, 213, 248)` |
| `1` | `(255, 255, 255)` |

The current Beam API requires at least `n - 1` segments to display a sequence with `n` keypoints. This Beam has six Color and five Transparency keypoints, so use `Segments >= 5`; the API sample uses `10` for its default curve resolution. The waterfall tutorial does not assign Segments, so this is an API check, not a tutorial value. [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

## Transparency across the Beam

`Beam.Transparency` also maps along the Beam span. The ordered source values reveal the foam texture most strongly through the middle and fade it near the ends. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

| Time | Transparency |
|---:|---:|
| `0` | `1` |
| `0.375` | `0.725` |
| `0.615` | `0` |
| `0.92` | `1` |
| `1` | `1` |

## Build order

1. Place `OutflowStart` and `OutflowStop` at the water approach and cliff edge. **Done when:** their positions and dimensions are recorded for the target map.
2. Create and orient both Attachments, then assign them to `OutflowWater`. **Done when:** the yellow visual aids point upward and the Beam connects the intended start/end points.
3. Set the exact asset, widths, speed, length, and Wrap mode from the table. **Done when:** properties match the recipe and the asset is recorded as uploaded content.
4. Set the Color and Transparency sequences along the Beam span. **Done when:** all eleven keypoints appear at the documented values and times in order, and `Segments >= 5` is recorded as the current API requirement.
5. Make the holder Parts transparent and scale them to cover the target outflow. **Done when:** no holder geometry shows, the Beam covers the intended water approach, and low/high graphics captures are saved with any measured revisions.

## Limits

- The tutorial does not give attachment coordinates, holder dimensions, or a target outflow width. Rebuild those from the map, then record actual measurements.
- The recipe does not claim the uploaded image's ownership, alpha channel, or current appearance. No asset content was inspected.
- The Beam and camera result has not been built, captured, or tested on devices. See [[VFX Preview Stage and Capture Recipes]] and [[Workflow - Build a Layered Roblox VFX Asset]].

**Back:** [[VFX Index]]
