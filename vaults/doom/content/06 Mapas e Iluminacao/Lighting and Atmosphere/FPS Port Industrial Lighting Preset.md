---
tags: [roblox, lighting, preset, fps, port, industrial]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Lighting
  - https://create.roblox.com/docs/reference/engine/classes/Atmosphere
  - https://create.roblox.com/docs/reference/engine/classes/ColorCorrectionEffect
  - https://create.roblox.com/docs/reference/engine/classes/Clouds
  - https://create.roblox.com/docs/reference/engine/classes/SpotLight
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/environment/clouds
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/performance-optimization/improve
---
# FPS Port Industrial Lighting Preset

This note has one scored map-only lighting starting point from Test 004 - FPS Port Map Greybox and Theme and three exact-value variants that are still proposals. Test 004 later records an unscored v9 map revision without a lighting re-score. This does not establish lighting balance for the complete FPS match or every device.

## Test 004 v3 starting point

The v3 map pass scored 6/10. Its explicit lighting changes were `ClockTime = 16.5`, `Ambient = Color3.fromRGB(84, 80, 76)`, and `OutdoorAmbient = Color3.fromRGB(140, 130, 120)`. The `Atmosphere` used `Density = 0.38`, `Haze = 2.2`, `Color = Color3.fromRGB(214, 202, 188)`, `Decay = Color3.fromRGB(128, 114, 100)`, and `Glare = 0.4`. Its `ColorCorrectionEffect` used `TintColor = Color3.fromRGB(255, 238, 222)`, `Saturation = -0.05`, and `Contrast = 0.12`. Test 004 - FPS Port Map Greybox and Theme [Lighting](https://create.roblox.com/docs/reference/engine/classes/Lighting) [Atmosphere](https://create.roblox.com/docs/reference/engine/classes/Atmosphere) [Color correction](https://create.roblox.com/docs/reference/engine/classes/ColorCorrectionEffect)

The v2 record set `Brightness = 2` and `Technology = Realistic`; v3 does not repeat those fields, so treat them as likely inherited rather than explicitly remeasured. Current Creator Hub marks `Lighting.Technology` deprecated. For a new place, use `LightingStyle = Realistic`; the v3 screenshot is evidence for its tested look, not proof that the deprecated property will remain supported. [Lighting](https://create.roblox.com/docs/reference/engine/classes/Lighting) [Global lighting](https://create.roblox.com/docs/environment/lighting)

Test 004 does not report `GlobalShadows`, `Atmosphere.Offset`, ColorCorrection brightness, a `Clouds` object, or pole lights. Do not fill those fields into the tested profile by inference. The warmer grade reduced the blue cast in the map image; the v3 sightline blocker still hid the crane landmark. Test 004 - FPS Port Map Greybox and Theme

## Proposed variants

Use one profile at a time. These values are authored starting points, not measured results.

### Overcast dock

| Object | Property | Proposed value |
|---|---|---:|
| `Lighting` | `LightingStyle` | `Realistic` |
| `Lighting` | `ClockTime` / `Brightness` / `ExposureCompensation` | `13` / `1.8` / `-0.1` |
| `Lighting` | `Ambient` / `OutdoorAmbient` | `(90, 94, 98)` / `(120, 124, 129)` |
| `Lighting` | `GlobalShadows` / `ShadowSoftness` | `true` / `0.3` |
| `Atmosphere` | `Density` / `Haze` / `Offset` | `0.36` / `1.6` / `0.1` |
| `Atmosphere` | `Color` / `Decay` / `Glare` | `(186, 192, 197)` / `(125, 133, 138)` / `0.05` |
| `Clouds` under `Terrain` | `Enabled` / `Cover` / `Density` | `true` / `0.82` / `0.42` |
| `Clouds` | `Color` | `(190, 198, 203)` |
| `ColorCorrectionEffect` | `Brightness` / `Contrast` / `Saturation` | `0` / `0.08` / `-0.15` |
| `ColorCorrectionEffect` | `TintColor` | `(238, 241, 243)` |

### Dusk shift

| Object | Property | Proposed value |
|---|---|---:|
| `Lighting` | `LightingStyle` | `Realistic` |
| `Lighting` | `ClockTime` / `Brightness` / `ExposureCompensation` | `17.8` / `1.7` / `-0.1` |
| `Lighting` | `Ambient` / `OutdoorAmbient` | `(75, 65, 65)` / `(115, 98, 93)` |
| `Lighting` | `GlobalShadows` / `ShadowSoftness` | `true` / `0.22` |
| `Atmosphere` | `Density` / `Haze` / `Offset` | `0.38` / `2.2` / `0.1` |
| `Atmosphere` | `Color` / `Decay` / `Glare` | `(216, 165, 140)` / `(112, 81, 83)` / `0.3` |
| `Clouds` under `Terrain` | `Enabled` / `Cover` / `Density` | `true` / `0.5` / `0.25` |
| `Clouds` | `Color` | `(205, 151, 128)` |
| `ColorCorrectionEffect` | `Brightness` / `Contrast` / `Saturation` | `0` / `0.12` / `-0.1` |
| `ColorCorrectionEffect` | `TintColor` | `(255, 229, 212)` |

### Night shift with pole lights

| Object | Property | Proposed value |
|---|---|---:|
| `Lighting` | `LightingStyle` | `Realistic` |
| `Lighting` | `ClockTime` / `Brightness` / `ExposureCompensation` | `21.5` / `0.85` / `-0.2` |
| `Lighting` | `Ambient` / `OutdoorAmbient` | `(21, 27, 38)` / `(37, 46, 62)` |
| `Lighting` | `GlobalShadows` / `ShadowSoftness` | `true` / `0.25` |
| `Atmosphere` | `Density` / `Haze` / `Offset` | `0.3` / `1.2` / `0.12` |
| `Atmosphere` | `Color` / `Decay` / `Glare` | `(105, 127, 159)` / `(46, 58, 87)` / `0.03` |
| `Clouds` under `Terrain` | `Enabled` / `Cover` / `Density` | `true` / `0.6` / `0.28` |
| `Clouds` | `Color` | `(89, 105, 126)` |
| `ColorCorrectionEffect` | `Brightness` / `Contrast` / `Saturation` | `0` / `0.16` / `-0.12` |
| `ColorCorrectionEffect` | `TintColor` | `(207, 222, 244)` |
| `SpotLight` on each pole | `Face` / `Angle` / `Range` | `Bottom` / `65` / `34` studs |
| `SpotLight` | `Color` / `Brightness` / `Shadows` | `(255, 199, 147)` / `2.1` / `false` |

Parent each `SpotLight` to a downward-facing pole `BasePart` or `Attachment` in `Workspace`. A spotlight lights a cone; its `Face` sets the direction, `Angle` sets cone width, and `Range` is measured in studs. Keep the fixture count low until frame cost is checked. [SpotLight](https://create.roblox.com/docs/reference/engine/classes/SpotLight) [Light sources](https://create.roblox.com/docs/effects/light-sources) [Performance](https://create.roblox.com/docs/performance-optimization/improve)

For the physical no-upload pole, shade, visible bulb, and the Test 004 v8 short-range `PointLight` observation, see [[FPS Port Pole Light Fixture Recipe]]. Keep v8's `Shadows = true` observation separate from this night preset's proposed `Shadows = false` value.

## Apply and verify

1. Keep the tested v3 values together as the reference profile; use current `LightingStyle = Realistic` for a fresh build. **Done when:** the deprecated `Technology` property is not required for the new setup and the property origin of every copied value is recorded.
2. Choose one proposed variant and apply its `Lighting`, `Atmosphere`, `Clouds`, and post-processing values as a complete set. **Done when:** no second `Atmosphere` or `ColorCorrectionEffect` silently stacks over the selected profile. [Atmosphere](https://create.roblox.com/docs/environment/atmosphere) [Post-processing](https://create.roblox.com/docs/environment/post-processing-effects) [Clouds](https://create.roblox.com/docs/environment/clouds)
3. Review the first-person spawn view and both main routes. **Done when:** container colors, crane silhouette, warehouse entry, quay edge, and target outlines remain readable and the v3 blocker does not hide the crane.
4. Review at the lowest and highest intended graphics quality, then capture the same camera and material targets. **Done when:** each variant has separately labeled captures, graphics quality, device, and any values changed after the first pass. [Lighting](https://create.roblox.com/docs/environment/lighting)

## Limits

- Test 004 v3 is the only recorded scored lighting pass; v9 is later but unscored and has no reported lighting comparison. Neither establishes gameplay balance, character route travel, client/server behavior, or all devices.
- The overcast, dusk, and night tables are exact proposed values; none has been built or compared in Studio.
- Roblox notes that Clouds color depends on Lighting and Atmosphere, and that local lights and shadow casters have rendering costs. Check pole-light clarity and performance on target devices. [Clouds](https://create.roblox.com/docs/environment/clouds) [Performance](https://create.roblox.com/docs/performance-optimization/improve)
- No Studio/Blender properties were changed and no new test or screenshot was made.

**Back:** [[Lighting and Atmosphere Index]]
