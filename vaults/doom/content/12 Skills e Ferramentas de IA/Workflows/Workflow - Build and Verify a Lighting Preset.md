---
tags: [workflow, roblox, lighting, performance, verification]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/performance-optimization/design
  - https://create.roblox.com/docs/performance-optimization/identify
---
# Workflow - Build and Verify a Lighting Preset

## Goal

Set up a mood-specific Roblox lighting configuration and verify that the target scene stays readable at relevant graphics levels and devices.

## Tools

- Roblox Studio Lighting, Atmosphere, Sky, and post-processing instances
- A representative map blockout or test room
- One lower-end target device and a higher graphics reference
- Studio/client performance statistics and MicroProfiler

## Steps

1. Choose the target mood, time of day, gameplay sightlines, and the map's brightest and darkest views. **Done when:** the exact views and visual requirements are listed.
2. Set `LightingStyle`, time, brightness, exposure, ambient colors, and global shadows. **Done when:** characters and key geometry read without post-processing.
3. Add Atmosphere and Sky only where the map needs distance haze or a designed sky. **Done when:** distant landmarks, horizon, and indoor/outdoor transition remain clear.
4. Add local lights and post-processing one at a time. **Done when:** every effect has a visible purpose and its contribution can be compared by disabling it.
5. Capture the same views at low and high graphics quality on target devices. **Done when:** silhouettes, routes, prompts, objective colors, and UI pass on each checked configuration.
6. Profile the densest scene, adjust only measured costs, and record final values plus test evidence. **Done when:** the visual review and performance observation are documented together.

## Quality checks

- Gameplay targets remain identifiable in the brightest and darkest views.
- Warning, reward, team, and objective colors stay distinct.
- Shadows and post-processing enhance the scene without obscuring motion or navigation.
- At least one lower-end target device has been checked.
- Configuration values, device, quality level, and representative screenshots are recorded.

## Pitfalls

- Using deprecated `Lighting.Technology` instead of current `LightingStyle` controls.
- Treating untested preset numbers as guaranteed results.
- Adding global post effects before the unprocessed scene reads well.
- Checking only Studio's highest graphics quality or relying on emulator results for hardware performance.

See [[Lighting and Atmosphere Index]], [[Lighting Performance and Device Checks]], and [[Workflow - Greybox and Validate a Roblox Map]].

## Lessons from tests


**Back:** [[Workflow Index]]
