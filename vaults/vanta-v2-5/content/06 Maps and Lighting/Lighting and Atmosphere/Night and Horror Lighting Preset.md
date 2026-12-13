---
tags: [roblox, lighting, preset, night, horror]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Night and Horror Lighting Preset

This is an **untested authoring starting point**, not a Roblox requirement. A dark scene still needs enough contrast to reveal navigation, threats, and interactive objects. Keep the primary gameplay path readable and use local lights as deliberate information cues. [Lighting](https://create.roblox.com/docs/environment/lighting) · [Light sources](https://create.roblox.com/docs/effects/light-sources)

| Property | Starting value |
|---|---:|
| `LightingStyle` | `Realistic` |
| `ClockTime` | `0.4` |
| `Brightness` | `1.2` |
| `ExposureCompensation` | `-0.3` |
| `Ambient` | `(20, 22, 35)` |
| `OutdoorAmbient` | `(35, 40, 65)` |
| `GlobalShadows` | `true` |
| `ShadowSoftness` | `0.2` |
| Atmosphere `Density` / `Offset` | `0.28` / `0.1` |
| Atmosphere `Haze` / `Glare` | `1.8` / `0` |

Use a small number of readable light cues: a warm room light, a cool route marker, or a limited SpotLight reveal. These point players toward exits or distinguish a threat from scenery. Avoid adding many shadow-casting lights without profiling; Roblox performance guidance notes that lights and shadow casters have rendering costs, especially in complex scenes. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

## Safety and readability checks

- Test the darkest intended scene on low graphics quality and a lower-end device.
- Confirm doors, stairs, enemies, hazards, and objective prompts can still be identified.
- Keep important warnings legible without relying only on red/green contrast.
- If darkness hides the route, adjust ambient or local fill lighting before increasing screen-wide brightness and contrast effects.

See [[Atmosphere Sky and Post-Processing]] and [[Lighting Performance and Device Checks]]. All values are artistic suggestions and require a target-game test.

**Back:** [[Lighting and Atmosphere Index]]
