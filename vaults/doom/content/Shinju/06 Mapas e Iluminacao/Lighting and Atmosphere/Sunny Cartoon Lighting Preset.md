---
tags: [roblox, lighting, preset, cartoon]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/environment/post-processing-effects
---
# Sunny Cartoon Lighting Preset

This is an **authoring starting point**, not an engine requirement or tested universal recipe. It aims for bright, readable colors with gentle shadow shape. Change values against the target map and avatars; Roblox settings and effects may look different at other graphics levels. [Lighting](https://create.roblox.com/docs/environment/lighting) · [Atmosphere](https://create.roblox.com/docs/environment/atmosphere)

| Property | Starting value |
|---|---:|
| `LightingStyle` | `Soft` |
| `ClockTime` | `14` |
| `Brightness` | `2.5` |
| `ExposureCompensation` | `0.1` |
| `Ambient` | `(90, 90, 100)` |
| `OutdoorAmbient` | `(160, 165, 175)` |
| `GlobalShadows` | `true` |
| Atmosphere `Density` / `Offset` | `0.15` / `0.25` |
| Atmosphere `Haze` / `Glare` | `0.4` / `0.1` |
| Color correction `Brightness` / `Contrast` / `Saturation` | `0.02` / `0.08` / `0.08` |

Keep a bright neutral tint as the first pass. The low saturation and contrast adjustments are intentionally restrained so colored pickups and UI can remain distinct. Add a Sky only if the map needs a designed horizon; add local shadows or lights around important covered spaces rather than making the whole scene uniformly bright.

## Readability checks

- Check avatars and enemy silhouettes against the brightest and darkest map backgrounds.
- Confirm white UI, yellow rewards, red damage, and any color-coded teams remain distinguishable.
- View both direct sun and shaded areas; adjust exposure and ambient balance before adding more post effects.
- Compare a screenshot with ColorCorrectionEffect disabled to ensure the palette is not dependent on an overly strong tint.

The property meanings and effect behavior are documented in Roblox's [Lighting](https://create.roblox.com/docs/environment/lighting), [Atmosphere](https://create.roblox.com/docs/environment/atmosphere), and [post-processing](https://create.roblox.com/docs/environment/post-processing-effects) references. Values above are untested artistic suggestions.

See [[Workflow - Build and Verify a Lighting Preset]].

**Back:** [[Lighting and Atmosphere Index]]
