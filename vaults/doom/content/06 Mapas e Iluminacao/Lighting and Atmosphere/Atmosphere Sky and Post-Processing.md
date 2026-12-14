---
tags: [roblox, lighting, atmosphere, sky, post-processing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/environment
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/environment/skybox
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/reference/engine/classes/Sky
---
> [!tip] Updated guide: [[Lighting Guide (2026)]]
# Atmosphere, Sky, and Post-Processing

Use these as separate layers with different jobs: Atmosphere shapes distance haze and sky blending, Sky supplies the skybox and celestial display, and post-processing adjusts the rendered image. Atmosphere, Sky, and post-processing effects can be parented to `Lighting`; post-processing effects can also be placed under `CurrentCamera` when a camera-local effect is intended. [Environment](https://create.roblox.com/docs/environment)

## Atmosphere

`Atmosphere` exposes `Density`, `Offset`, `Haze`, `Color`, `Glare`, and `Decay`. Density and offset affect how strongly the atmosphere obscures distant objects; haze and color influence the horizon and distance appearance. Adjust one or two properties at a time while viewing distant silhouettes and landmarks, since heavy haze can hide gameplay information. [Atmosphere](https://create.roblox.com/docs/environment/atmosphere)

## Sky

`Sky` uses six face textures to form a skybox. Its celestial body settings control whether the sun, moon, and stars appear; `StarCount` sets star count. The skybox faces should align as a seamless cube. A skybox does not itself create local illumination for an interior, so use actual light sources where players need to read objects. [Skybox](https://create.roblox.com/docs/environment/skybox) · [Sky class](https://create.roblox.com/docs/reference/engine/classes/Sky)

## Post-processing

- `ColorCorrectionEffect` adjusts brightness, contrast, saturation, and tint.
- `DepthOfFieldEffect` blurs outside a focus range; keep gameplay targets legible.
- `SunRaysEffect` adds directional rays; judge it in the actual camera composition.
- `BloomEffect` adds glow around bright image regions; it cannot repair flat lighting or unclear materials.
- `ColorGradingEffect` applies a tonemapper preset; the `Retro` preset intentionally emulates an older rendering style.

Effects accumulate. Test each effect alone before layering, then compare an ungraded capture with the final image. Avoid tinting the entire scene so strongly that team colors, warning colors, or UI lose their meaning. [Post-processing effects](https://create.roblox.com/docs/environment/post-processing-effects)

See [[Sunny Cartoon Lighting Preset]], [[Night and Horror Lighting Preset]], [[Sci-Fi Lighting Preset]], and [[Workflow - Build and Verify a Lighting Preset]].

**Back:** [[Lighting and Atmosphere Index]]
