---
tags: [roblox, lighting, preset, sci-fi]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Sci-Fi Lighting Preset

This **authoring starting point** aims at a cool, controlled environment with colored accents. It is not a tested universal recipe. Keep base illumination and emissive-looking materials separate from local lights so bright trim does not wash out characters or UI. [Lighting](https://create.roblox.com/docs/environment/lighting) · [Light sources](https://create.roblox.com/docs/effects/light-sources)

| Property | Starting value |
|---|---:|
| `LightingStyle` | `Realistic` |
| `ClockTime` | `0` |
| `Brightness` | `1.5` |
| `ExposureCompensation` | `-0.1` |
| `Ambient` | `(24, 30, 55)` |
| `OutdoorAmbient` | `(45, 55, 85)` |
| `EnvironmentDiffuseScale` | `0.25` |
| `EnvironmentSpecularScale` | `0.6` |
| Atmosphere `Density` / `Offset` | `0.08` / `0.5` |
| Atmosphere `Haze` | `0.4` |

Use a restrained base palette, then choose one or two accent colors for signage, consoles, or route markers. Place PointLight or SurfaceLight instances at fixtures that should visibly illuminate nearby geometry; use SpotLight for a directed beam. The material's color alone should not be treated as proof that nearby objects receive useful light. [Light sources](https://create.roblox.com/docs/effects/light-sources)

## Keep the look controlled

- Keep neon trims small and reserve saturated accents for landmarks or interaction cues.
- Test bright panels against avatars to catch clipped highlights and lost facial detail.
- Add bloom or color correction only after the base values work; avoid stacking intense tint, glow, and exposure changes.
- Check that UI contrast and color-coded combat feedback remain readable.

Many shadow-casting lights or parts can increase rendering work; measure the densest room and reduce unnecessary shadows if profiling identifies a cost. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

See [[Workflow - Build and Verify a Lighting Preset]]. Values are untested artistic suggestions.

**Back:** [[Lighting and Atmosphere Index]]
