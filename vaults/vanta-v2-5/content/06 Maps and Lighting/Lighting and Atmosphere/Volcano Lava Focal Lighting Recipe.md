---
tags: [roblox, lighting, atmosphere, volcano, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/reference/engine/classes/PointLight
---
# Volcano Lava Focal Lighting Recipe

This Creator Hub sample makes a lava canyon feel like a point of interest by combining three orange PointLights with a dark early-morning global setup, Bloom, and ColorCorrection. Use the values as a sample recipe; the source gives relative placement descriptions rather than numeric coordinates or holder-part dimensions. The target scene has not been built or captured. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

## Local light holders

Create a `Workspace/LocalLighting` Folder with three block Parts. Place them by the sample's landmarks: `LightCaldera` between the caldera and cliff, `LightMagma` in the crevice between the caldera and the magma outflow, and `LightOutflow` slightly above the fork in the outflow. Add a PointLight to each Part. The tutorial does not specify exact coordinates, dimensions, anchoring, collision, or shadow settings, so those still need to be chosen for the target map. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [PointLight API](https://create.roblox.com/docs/reference/engine/classes/PointLight)

| Holder | PointLight property | Value |
|---|---|---|
| `LightCaldera` | `Brightness` | `15` |
| `LightCaldera` | `Color` | `Color3.fromRGB(255, 85, 0)` |
| `LightCaldera` | `Range` | `60` |
| `LightMagma`, `LightOutflow` | `Brightness` | `2` |
| `LightMagma`, `LightOutflow` | `Color` | `Color3.fromRGB(255, 81, 0)` |
| `LightMagma`, `LightOutflow` | `Range` | `50` |

After positioning the holders, set each holder Part's `Transparency = 1`. This hides the geometry while keeping its child light. The source says nothing about the holders' other BasePart properties. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes)

## Global lighting

Set these `Lighting` properties together for the sample's dim, early-morning environment:

| Property | Value |
|---|---|
| `Ambient` | `Color3.fromRGB(133, 152, 176)` |
| `Brightness` | `2` |
| `ColorShift_Top` | `Color3.fromRGB(207, 178, 72)` |
| `LightingStyle` | `Realistic` |
| `ClockTime` | `4.3` |
| `GeographicLatitude` | `199` |
| `ExposureCompensation` | `-1` |

The tutorial describes `ClockTime = 4.3` as about a quarter after 4 a.m. Since `ClockTime` is measured in hours, `4.3` is 4:18 a.m.; keep the numeric sample value and treat its prose time as approximate. Current guidance defines negative ExposureCompensation as underexposure and confirms GeographicLatitude changes sun/moon position without changing ClockTime. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Global lighting](https://create.roblox.com/docs/environment/lighting)

## Post-processing and optional clouds

Use a `BloomEffect` child of `Lighting`, named `Bloom` in the tutorial, with `Intensity = 0.75`, `Size = 80`, and `Threshold = 0.85`. The tutorial assumes this child exists in the sample. If building from a blank place, insert a BloomEffect first; its purpose is to exaggerate bright lava and Beam highlights. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Post-processing effects](https://create.roblox.com/docs/environment/post-processing-effects)

Add a `ColorCorrectionEffect` to `Lighting` with `Brightness = 0.017`, `Contrast = 0.25`, `Saturation = -0.15`, and `TintColor = Color3.fromRGB(255, 214, 143)`. The optional cloud layer is a `Clouds` object under `Terrain` with `Cover = 1`, `Density = 0.08`, and `Color = Color3.fromRGB(136, 143, 152)`. [Volcano VFX tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) [Post-processing effects](https://create.roblox.com/docs/environment/post-processing-effects)

## Build order

1. Place the three invisible light-holder Parts at the described canyon landmarks and add their PointLights. **Done when:** the holders occupy the intended light zones, are invisible, and their target coordinates and dimensions are recorded.
2. Set each PointLight to the exact role-specific Brightness, Color, and Range values above. **Done when:** the caldera light is the strong focal source and both outflow lights use the lower sample values.
3. Apply the seven global Lighting properties, then configure Bloom and ColorCorrection. **Done when:** the scene reads as a dim early-morning canyon with bright lava highlights, and the measured property values match the tables.
4. Optionally add the Clouds values, then inspect the scene at the target camera and low/high graphics levels. **Done when:** the cloud layer helps the scene without washing out the caldera, and screenshots record the graphics level and any target-specific changes.

## Limits

- Exact holder coordinates and dimensions are not published in the tutorial. Do not treat placement descriptions as measured map values.
- PointLight shadow behavior, holder anchoring/collision, optional-cloud impact, and the complete target-camera result remain unverified.
- Current Creator Hub guidance says Lighting post-processing effects appear to all players and may require a high rendering quality level to show in Studio. Check the result at both quality extremes before calling it complete. [Post-processing effects](https://create.roblox.com/docs/environment/post-processing-effects)
- No Studio scene or lighting property was changed, and no test or screenshot was made.

**Back:** [[Lighting and Atmosphere Index]]
