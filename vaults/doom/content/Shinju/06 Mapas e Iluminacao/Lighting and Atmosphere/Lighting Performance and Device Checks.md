---
tags: [roblox, lighting, performance, devices]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/performance-optimization/design
  - https://create.roblox.com/docs/performance-optimization/identify
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/reference/engine/enums/QualityLevel
---
> [!tip] Updated guide: [[Lighting Guide (2026)]]
# Lighting Performance and Device Checks

Roblox graphics quality affects more than resolution: rendering distance, shading, apparent geometry, texture detail, particles, trails, and post effects can differ by level. The exact result also depends on device and runtime conditions, so use actual target hardware for final decisions. [Quality level](https://create.roblox.com/docs/reference/engine/enums/QualityLevel)

## Check the expensive view

Profile the busiest scene: maximum players, combat effects, transparent layers, particle emitters, dense foliage, and the most overlapping lights. Many shadow-casting lights and parts can add rendering cost; disable shadows selectively when they do not help gameplay, then measure the result. Don't strip every shadow by default. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

## Device test loop

1. Pick a lower-end baseline device and test it throughout development, not only at release. [Design for performance](https://create.roblox.com/docs/performance-optimization/design)
2. Capture the same interior, exterior, dark route, and bright focal point at low and high graphics settings.
3. Check silhouettes, navigation landmarks, prompts, warning colors, UI contrast, and effect clutter.
4. Use client performance statistics and the MicroProfiler to locate a measured cost. Studio statistics can differ from a live client; confirm with a client build. [Identify performance issues](https://create.roblox.com/docs/performance-optimization/identify)
5. Change one cost or visual setting at a time and recapture the same views.

Studio device emulation helps inspect layouts and aspect ratios, but it does not substitute for testing graphics quality and performance on actual mobile hardware. Record device model, quality level, scene, frame-rate observation, and the specific change so a later preset adjustment remains traceable.

See [[Workflow - Build and Verify a Lighting Preset]], [[Lighting Technology and Environment Setup]], and [[Performance and Device Coverage]].

**Back:** [[Lighting and Atmosphere Index]]
