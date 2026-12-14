---
tags: [workflow, research, lighting, post-processing, roblox]
updated: 2026-11-03
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/reference/engine/classes/Lighting
  - https://create.roblox.com/docs/reference/engine/classes/Atmosphere
  - https://create.roblox.com/docs/reference/engine/classes/BloomEffect
  - https://create.roblox.com/docs/reference/engine/classes/ColorCorrectionEffect
  - https://create.roblox.com/docs/reference/engine/classes/DepthOfFieldEffect
  - https://create.roblox.com/docs/reference/engine/classes/SunRaysEffect
  - https://create.roblox.com/docs/reference/engine/classes/Sky
---
> [!tip] Updated guide: [[Lighting Guide (2026)]]
# Workflow - Estimate Roblox Lighting and Screen Effects from a Frame

**Goal:** separate measurable pixel cues from property guesses, then map them to Lighting, Atmosphere, post effects and Sky. Property mapping is **doc-checked**; no reference frame was measured in this task.

## Frame-to-property procedure

1. Use the same reference frame at its original resolution; crop to game pixels, excluding editor chrome, HUD overlays and black bars. Record camera view, time in clip, exposure differences, and whether the sun/shadow direction is visible.
2. Sample sky, direct-lit surfaces, shadowed surfaces, and the brightest visible highlights separately. Record RGB or luma histograms/percentiles and count clipped near-white pixels; do not infer a material color from an area with strong lighting or post tint.
3. Estimate global illumination from shadow/indoor regions (`Lighting.Ambient`); compare outdoor shade (`OutdoorAmbient`), lit hue shifts (`ColorShift_Top/Bottom`), brightness/exposure, and shadow edge softness. Use sun direction and shadow length to estimate `ClockTime`/`GeographicLatitude`, then confirm against sky orientation.
4. Estimate distance fade and horizon silhouettes for `Atmosphere.Density`, `Offset`, `Haze`, `Glare`, `Color`, and `Decay`; haze/glare/decay interactions require Haze above 0, and Decay also requires Glare above 0.
5. For screen effects, compare bright-pixel halo for Bloom, dark/light separation and hue for ColorCorrection, near/far defocus for DepthOfField, and sun-centered halo rays for SunRays. These effects are global when parented to Lighting and per-player when parented to `Workspace.CurrentCamera`.
6. For `Sky`, record all six cubemap faces/asset IDs, celestial body visibility and star count if visible. A single frame cannot reveal hidden faces or decide whether a skybox is custom.
7. Build a property table with measured value, inferred value, confidence and source frame. Change one property family at a time and compare the same camera/frame; missing evidence stays `unverified`.

## Property and documented bounds/defaults

| Class / property | What to measure or enter | Range/default evidence |
|---|---|---|
| Lighting: `ClockTime`, `GeographicLatitude` | sun position, shadow direction/length | `ClockTime` represents hour `0–24`; default not listed in current reference |
| Lighting: `Brightness`, `ExposureCompensation` | pixel histogram and highlight clipping | Creator Hub examples: brightness `0.5, 1.5, 3.75`; exposure `0, -1, 1.25`; no formal bounds/default published there |
| Lighting: `Ambient`, `OutdoorAmbient`, `ColorShift_Top/Bottom` | RGB of shadow, exterior shade and lit hue | `Color3` properties; defaults not listed in opened class reference |
| Lighting: `GlobalShadows`, `ShadowSoftness`, `LightingStyle` | shadow presence, edge softness, lighting style | softness `0–1`, only valid with `LightingStyle=Realistic`; default not listed |
| Atmosphere: `Density`, `Offset` | distant object visibility/horizon blend | docs show Density `0`, `0.35`, `0.391`; Offset `0`, `1`; examples, not stated hard limits/defaults |
| Atmosphere: `Haze`, `Glare`, `Color`, `Decay` | horizon haze, solar glare, hue falloff | examples Haze `1`, `2.8`; Glare `0`, `1`; Decay visible only with Haze and Glare >0; bounds/defaults otherwise not listed |
| BloomEffect: `Intensity`, `Size`, `Threshold` | additive glow, radius in px, highlight onset | Size `0` disables bleed; threshold `0` lets all colors bloom, `1` only pure white; no maximum/default published in opened reference |
| ColorCorrectionEffect: `Brightness`, `Contrast`, `Saturation`, `TintColor` | luma, dark/light separation, chroma and RGB scale | numeric properties / Color3; official sample uses Contrast `0.05`, Saturation `0.1`; bounds/defaults not stated in opened class reference |
| DepthOfFieldEffect: `FocusDistance`, `InFocusRadius`, `NearIntensity`, `FarIntensity` | in-focus plane, clear-band width, near/far blur | number properties; units/bounds/defaults not stated in opened class reference |
| SunRaysEffect: `Intensity`, `Spread` | ray opacity and width | both are defined on `[0,1]`; outside-range behavior undefined; default not stated |
| Sky: `SkyboxBk/Dn/Ft/Lf/Rt/Up`, `CelestialBodiesShown`, `StarCount` | six face asset IDs, visible sun/moon and stars | ContentId/boolean/number; numeric bounds/defaults not stated in opened class reference |

**Limits:** post effects only render when Enabled and parented to Lighting or CurrentCamera; quality settings can alter appearance; SunRays may not render on low-end devices. Fog properties are hidden when Lighting contains Atmosphere.

**Quality checks:** compare at the same resolution/time/camera; use patches for shadow and highlights separately; do not treat example values as inferred reference settings.

**Pitfalls:** a frame cannot uniquely identify a lighting configuration; post tint, material color and display exposure can produce similar pixels. Creator Hub does not publish defaults for many of these properties in the opened class references; capture those in Studio later.

**Lessons from tests:** no Studio/image measurement; doc-checked property map only.

**Back:** [[Workflow Index]]
