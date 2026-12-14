---
tags: [roblox, lighting, setup, environment]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/reference/engine/classes/Lighting
  - https://create.roblox.com/docs/reference/engine/enums/Technology
  - https://create.roblox.com/docs/tutorials/curriculums/core/building/customize-global-lighting
---
> [!tip] Updated guide: [[Lighting Guide (2026)]]
# Lighting Technology and Environment Setup

Treat Lighting as a small global configuration, then add atmosphere and local lights only where the scene needs them. Roblox's current lighting controls include `LightingStyle` (`Soft` or `Realistic`) and `PrioritizeLightingQuality`. The older `Technology` property and its enum are deprecated; don't build a new workflow around switching `Technology`. [Lighting](https://create.roblox.com/docs/environment/lighting) · [Technology enum](https://create.roblox.com/docs/reference/engine/enums/Technology)

## Global controls

- `ClockTime` / `TimeOfDay` set the simulated time; `GeographicLatitude` affects the sun path.
- `Brightness`, `ExposureCompensation`, `Ambient`, `OutdoorAmbient`, and `ColorShift_Top` / `ColorShift_Bottom` shape global illumination and color.
- `GlobalShadows` enables global shadowing. `ShadowSoftness` is available with the `Realistic` lighting style.
- `EnvironmentDiffuseScale` and `EnvironmentSpecularScale` affect environment contribution to materials.
- `PrioritizeLightingQuality` favors lighting quality over view distance at lower graphics settings. Check the resulting tradeoff on target devices.

The Creator Hub's global-lighting tutorial demonstrates one cool morning look using `LightingStyle = Realistic`, `ClockTime = 9`, `GeographicLatitude = 78`, and non-default ambient, color shift, and Atmosphere values. Those are tutorial example values, not a recommended preset for every map. [Customize global lighting](https://create.roblox.com/docs/tutorials/curriculums/core/building/customize-global-lighting)

## Setup sequence

1. Start with neutral world materials and a fixed camera location; choose a representative indoor and outdoor view.
2. Set time of day, lighting style, brightness, exposure, ambient colors, and global shadows.
3. Add an Atmosphere and Sky only after the basic world reads correctly.
4. Add restrained color grading and local PointLight, SpotLight, or SurfaceLight sources for intentional focal areas.
5. Record chosen values and review low and high graphics quality.

Do not assume a Studio screenshot proves mobile or console appearance. Global lighting, visual effects, and shadows can change across graphics quality levels. See [[Lighting Performance and Device Checks]] and [[Workflow - Build and Verify a Lighting Preset]].

**Back:** [[Lighting and Atmosphere Index]]
