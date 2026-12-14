---
tags: [roblox, tower-defense, lighting, atmosphere, toy-room, readability]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/environment/skybox
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/reference/engine/enums/QualityLevel
  - https://create.roblox.com/docs/performance-optimization/improve
---
> [!tip] Updated guide: [[Lighting Guide (2026)]]
# Toy Room TD Lighting and Playmat Readability

This is a proposed target-specific pass for the toy-room tower defense, not a tested scene or approved art direction. It starts from the vault's [[Sunny Cartoon Lighting Preset]] but reduces atmosphere and post-processing because players need to read a small playmat, lane turns, tower silhouettes, enemy health, and UI at once. All numeric values below are untested. The target's color/material proposals are in [[Toy Room TD Material Palette and PBR Transfer]].

## Global lighting starting point

Use `LightingStyle = Soft` for the stylized, softly lit starting look. Current Roblox docs describe `Soft` as a flat, retro-Roblox style with softer lights and shadows; `Realistic` is the more naturalistic style. The deprecated `Technology` property is not part of this recipe. [Global lighting](https://create.roblox.com/docs/environment/lighting) · [Lighting API](https://create.roblox.com/docs/reference/engine/classes/Lighting)

| Lighting property | Proposed start | Why |
|---|---:|---|
| `LightingStyle` | `Soft` | Gentle stylized treatment for rounded toy models |
| `ClockTime` | `14` | Bright afternoon direction for the bedroom-floor setting |
| `Brightness` | `2.2` | Clear playmat exposure without relying on a full-scene tint |
| `ExposureCompensation` | `0` | Keep base palette values neutral before grading |
| `Ambient` | `(105, 100, 104)` | Lift shaded tower/enemy faces without flattening every form |
| `OutdoorAmbient` | `(168, 160, 151)` | Warm light in unoccluded board space |
| `GlobalShadows` | `true` | Keep a soft contact direction so toys do not merge into the playmat |
| `ColorShift_Top` / `ColorShift_Bottom` | `(0,0,0)` / `(0,0,0)` | Start neutral; zero values avoid tinting the palette |

These values are design seeds, not Roblox defaults or a promise of cross-device parity. Roblox describes `Brightness` as illumination intensity, exposure as camera exposure, `Ambient` as hue across the game, and `GlobalShadows` as the shadow toggle. Tune ambient and exposure before changing saturation or adding effects. [Lighting properties](https://create.roblox.com/docs/environment/lighting)

## Atmosphere, sky, and local light

Start without a custom `Atmosphere` or `Sky`. This board is a compact indoor play space; distant haze is not needed to explain depth, and a visible room window is optional. If distant room landmarks need slight blending, test a low-strength `Atmosphere` only: `Density = 0.02`, `Offset = 0.25`, `Haze = 0.05`, `Glare = 0`. These are untested values. Atmosphere density and haze can obscure world objects, so remove the effect if it reduces the lane or enemy silhouettes. [Atmosphere](https://create.roblox.com/docs/environment/atmosphere)

Add a `Sky` only if the camera sees a designed sky through a room window. Design rule: treat the six-face skybox as background/celestial presentation; use global Lighting or actual light sources to illuminate the play space. [Skybox](https://create.roblox.com/docs/environment/skybox) · [Light sources](https://create.roblox.com/docs/effects/light-sources)

Do not add a light to every toy. Begin with the global sun and ambient setup; add one or two local `PointLight`, `SpotLight`, or `SurfaceLight` objects only if a lamp or focal prop needs its own visible light. Reserve emissive/neon accents for specific UI-visible tells, not every tower part. More lights and shadow casters must be measured on the busiest wave. [Light sources](https://create.roblox.com/docs/effects/light-sources) · [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve)

## Post-processing

Keep all post-processing disabled for the first capture. The optional color-correction starting values are `Brightness = 0.01`, `Contrast = 0.04`, `Saturation = 0.03`, and white `TintColor`; use them only if the ungraded view is already readable and the change makes the palette clearer. Do not add Bloom, DepthOfField, or SunRays to the baseline. Bloom can soften bright tower accents, depth of field can blur gameplay units, and rays can cross the lane. [Post-processing effects](https://create.roblox.com/docs/environment/post-processing-effects)

Roblox applies effects under `Lighting` to all players and can apply camera-parented effects to one player. Some post effects and render details change or disappear at low quality levels, and results vary by device. Keep the game legible with every post effect disabled. [Post-processing](https://create.roblox.com/docs/environment/post-processing-effects) · [QualityLevel](https://create.roblox.com/docs/reference/engine/enums/QualityLevel)

## Playmat readability checks

- Capture the default camera at the start pad, middle lane turn, and pillow-fort objective. Keep route edges distinct from the board and room background.
- Check every tower against both the playmat and its pad. Keep each tower's body color from the palette note and use silhouette as the main identity.
- Inspect the smallest enemy and boss at their farthest visible lane point. Health bars, route edges, tower range indicators, and the next-wave control must remain visible.
- Compare direct sun, a sheltered corner, and the objective area. Adjust ambient balance or shadow direction before adding saturation, fog, or local lamps.
- Compare ungraded and graded frames. The color correction cannot be the only reason an enemy, tower, or lane reads correctly.
- Repeat at high and low graphics quality, plus a named mobile device profile, during the busiest target waves. Graphics quality can change render distance, shading, texture resolution, particles, trails, and post effects. [Quality levels](https://create.roblox.com/docs/reference/engine/enums/QualityLevel)

## Tested in Test 003 - Toy Room TD Board and Lighting

- The table above (Soft, Brightness 2.2) **washed out** the pale `#F3E3C7` playmat to near white. It works once the mat is a mid-value color (`#8FCB7A` felt) and the pale colors are only accents.
- `ClockTime 14` let a room wall throw a shadow over a third of the mat. `ClockTime 12.5` kept it off. Recheck whenever walls or big props sit near the board.
- No Atmosphere, no post effects: the board read fine without them, which matches this note.

Use [[Workflow - Build and Verify a Lighting Preset]] and add the toy-room-specific captures in [[Toy Room TD Test Matrix]]. No lighting value is validated until the target is assembled and tested.

**Back:** [[Lighting and Atmosphere Index]]
