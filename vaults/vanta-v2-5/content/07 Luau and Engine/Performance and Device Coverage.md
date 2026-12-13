---
tags: [roblox, performance, mobile, console, optimization]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/performance-optimization
  - https://create.roblox.com/docs/performance-optimization/design
  - https://create.roblox.com/docs/performance-optimization/test-on-hardware
  - https://create.roblox.com/docs/input
---
# Performance and Device Coverage

Performance work is a loop: identify a measurable problem, find its cause, make a targeted change, then measure again. Track client frame rate, memory, join time, and server heartbeat; a smooth client can still be paired with a server bottleneck. [Performance optimization](https://create.roblox.com/docs/performance-optimization)

## Build with a baseline device

Choose a representative lower-end mobile device early and test it throughout production. Studio's device emulator helps inspect aspect ratios and input layouts, but it does not accurately predict device memory or sustained thermal behavior. Test on real hardware before release. [Design for performance](https://create.roblox.com/docs/performance-optimization/design) · [Test on hardware](https://create.roblox.com/docs/performance-optimization/test-on-hardware)

## High-value checks

- **Rendering:** inspect draw calls, triangles, transparency overdraw, and effects in the densest scene.
- **Physics:** anchor static parts, reduce unnecessary assemblies and constraints, and avoid precise mesh collision when simpler collision is adequate. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)
- **Networking:** do not replicate every input every frame; throttle requests and send only changed data. Create and remove large hierarchies sparingly. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)
- **Memory and loading:** inspect device-specific memory and joining time; reduce unnecessary content loaded at spawn.
- **Inputs:** Roblox supports mouse/keyboard, touch, gamepad, and VR. Use the Input Action System to map actions such as jump, sprint, and shoot across bindings, then test the real UI and controls on each target device. [Input](https://create.roblox.com/docs/input)

## Evidence to record

For each optimization, log the device, scene, player count, Studio/live context, measurement before and after, and whether quality changed. Do not rely only on a desktop editor playtest. The target depends on the experience and its audience; Roblox docs provide tools and principles, not one universal triangle or memory budget. See [[Remote Communication Patterns]] and [[Replication and Network Ownership]].

**Back:** [[Roblox Engine and Luau Index]]
