---
tags: [guide, lighting]
updated: 2026-11-07
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/reference/engine/classes/Lighting
  - https://create.roblox.com/docs/reference/engine/enums/Technology
  - https://create.roblox.com/docs/reference/engine/classes/Atmosphere
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/art/modeling/surface-appearance
  - https://create.roblox.com/docs/tutorials/3D-art/enhancing-outdoor-environments-with-future-lighting
  - https://create.roblox.com/docs/tutorials/curriculums/core/building/customize-global-lighting
  - https://devforum.roblox.com/t/let-there-be-unified-light-unified-lighting-is-fully-live/3401512
  - https://devforum.roblox.com/t/extended-light-ranges-doubling-the-limit-to-120/3954367
  - https://devforum.roblox.com/t/emissive-masks-are-now-live-for-published-experiences/4357705
  - https://devforum.roblox.com/t/compatibility-lighting-becomes-retro-tone-mapping-sunset-migration/3128560
  - https://devforum.roblox.com/t/creator-roadmap-2026-spring-update/4625473
  - "[[Lighting Technology and Environment Setup]]"
  - "[[Toy Room TD Lighting and Playmat Readability]]"
  - "[[10-Materials-Lighting-Reflections]]"
  - "[[interior-lighting]]"
  - "[[Workflow - Estimate Roblox Lighting and Screen Effects from a Frame (Recreation Research)]]"
  - "[[Atmosphere Sky and Post-Processing]]"
  - "[[Lighting Performance and Device Checks]]"
---
# Lighting Guide (2026)

This guide covers Roblox lighting as of November 2026: the global `Lighting` settings that replaced the old `Technology` switch, Atmosphere and Sky, post effects, local lights, PBR materials and the new emissive masks, mood presets with exact values, and device checks. It merges the overlapping vault lighting notes and checks them against current Creator Hub docs and DevForum posts. Values marked "tested" came from a vault test build. Everything else is a starting point to tune by eye at player height.

## 1. Lighting tech in 2026: LightingStyle, not Technology

`Lighting.Technology` is deprecated. Unified Lighting replaced it and went live in all experiences on 2025-07-23. ([DevForum](https://devforum.roblox.com/t/let-there-be-unified-light-unified-lighting-is-fully-live/3401512), [Technology enum](https://create.roblox.com/docs/reference/engine/enums/Technology))

| Old `Technology` | New `LightingStyle` | New `PrioritizeLightingQuality` |
|---|---|---|
| Future | Realistic | on |
| ShadowMap | Soft | on |
| Voxel | Soft | off |
| (no old equivalent) | Realistic | off = Future tech with a shorter shading distance |
| Compatibility | removed | use Voxel look + `ColorGradingEffect.TonemapperPreset = Retro` |

- **Realistic:** "the most advanced and realistic lighting and shadows". **Soft:** flatter, diffused, classic Roblox. ([Lighting](https://create.roblox.com/docs/environment/lighting))
- **PrioritizeLightingQuality on:** keeps good shadows and shading close up as quality drops, and cuts draw distance first. **Off:** cuts lighting quality first.
- Neither property is scriptable. Set them in Studio Properties.
- Old places were auto-migrated with the table above.

Default pick: `Realistic` + `PrioritizeLightingQuality` on for most games. Use `Soft` for a deliberately flat, cartoon or retro look.

## 2. Global Lighting properties

| Property | Range / unit | What it does | Start value |
|---|---|---|---|
| `ClockTime` | 0–24 | Sun time. 6.3 = 06:18 | aim the sun (see §6) |
| `GeographicLatitude` | degrees | Sun path tilt | adjust with ClockTime |
| `Brightness` | number, no published max | Sun strength | day 2–4, night 0.8–1.5 |
| `ExposureCompensation` | number | Camera exposure | change in 0.1 steps; −0.4 dark, +0.1 punchy |
| `Ambient` | Color3 | All shadow colour, indoor and out | slightly blue; low for horror |
| `OutdoorAmbient` | Color3 | Outdoor shade only | slightly blue |
| `ColorShift_Top` | Color3 | Tint where sun/moon hits | faint warm day, orange sunset, blue night |
| `ColorShift_Bottom` | Color3 | Opposite side | leave dark or black |
| `EnvironmentDiffuseScale` | 0–1 | Sky-derived ambient | see note below |
| `EnvironmentSpecularScale` | 0–1 | Sky reflections on smooth/metal | 1 for PBR metal; 0 = metal looks flat |
| `GlobalShadows` | bool | Sun shadows | true |
| `ShadowSoftness` | 0–1 | Shadow edge blur. Realistic only | 0.1–0.2 |

Sources: [Lighting](https://create.roblox.com/docs/environment/lighting), [Lighting class](https://create.roblox.com/docs/reference/engine/classes/Lighting). Docs publish no defaults for most of these. Read them in Studio.

**Environment scales.** Roblox's Future-lighting tutorial uses Diffuse 1 and Specular 1 for metal and specular highlights. When `EnvironmentSpecularScale` is 0, metalness has no visible effect. When you raise the scales, lower `Ambient` and `OutdoorAmbient`. ([Future lighting outdoors](https://create.roblox.com/docs/tutorials/3D-art/enhancing-outdoor-environments-with-future-lighting)) For moody realism, Diffuse 0.2–0.3 is a common craft choice; for horror, 0 / 0.

## 3. Atmosphere and Sky

`Atmosphere` properties: `Density`, `Offset`, `Haze`, `Glare`, `Color`, `Decay`. ([Atmosphere](https://create.roblox.com/docs/reference/engine/classes/Atmosphere))

- `Glare` needs `Haze` > 0. `Decay` needs `Haze` and `Glare` > 0.
- `Density` hides distant objects and terrain; it does not change the skybox.
- Adding an Atmosphere hides the old `FogStart`/`FogEnd` properties.
- Ranges and defaults are not in the docs. Studio commonly shows Density/Offset 0–1 and Haze/Glare 0–10. **Unverified.**

| Look | Density | Offset | Haze | Glare | Colour / Decay |
|---|---|---|---|---|---|
| Clear day | 0.15–0.3 | 0.25 | 0.4 | 0.1 | neutral |
| Industrial overcast (**tested**, 6/10) | 0.38 | — | 2.2 | 0.4 | (214,202,188) / (128,114,100) |
| Moody / dusk | 0.4+ | 0.1 | 1.2–2.2 | 0–0.4 | match sky |
| Horror | ~0.45 | low | 5–10 | 5–10 | black Colour + Decay |
| Small indoor board / arena | none, or 0.02 | 0.25 | 0.05 | 0 | — |

`Sky`: six faces (`SkyboxBk/Dn/Ft/Lf/Rt/Up`), `CelestialBodiesShown`, `StarCount`, `SunAngularSize`, `SkyboxOrientation`. The sky drives reflections and ambient look, so pick it first. It does not light an interior; use real lights there.

## 4. Post effects

Parent to `Lighting` for everyone, or to `Workspace.CurrentCamera` for one player (menu blur). ([Post-processing](https://create.roblox.com/docs/environment/post-processing-effects))

| Effect | Key properties | Recipe |
|---|---|---|
| `ColorCorrectionEffect` | Brightness, Contrast, Saturation, TintColor | Brightness ≈0, Contrast +0.05 to +0.15, Saturation −0.15 realistic / +0.1 to +0.2 cartoon, tint barely warm |
| `BloomEffect` | Intensity, Size, Threshold | Threshold 0 = everything blooms, 1 = pure white only. Raise threshold so steel doesn't glow |
| `DepthOfFieldEffect` | FocusDistance, InFocusRadius, Near/FarIntensity | near 0, InFocusRadius 50, tiny FarIntensity. Never blur gameplay units |
| `SunRaysEffect` | Intensity, Spread (both 0–1) | small values. May not show on low-end devices |
| `BlurEffect` | Size | menus only |
| `ColorGradingEffect` | `TonemapperPreset` = Default / Retro | Retro = pre-2019 look (less saturation and contrast) |

Rules: test each effect alone, then stacked. The game must still read with every effect off. Some effects vanish at low quality; set Studio Editor Quality Level to max when authoring.

## 5. Local lights

| Light | Use | Notes |
|---|---|---|
| `PointLight` | bulbs, candles, glows | stack 2: short + bright, long + dim. One alone gives a hard sphere edge |
| `SpotLight` | shaded lamps, ceiling fixtures, flashlights | `Angle` max 180. Range just reaches the floor |
| `SurfaceLight` | tubes, panels, screens, windows | uses the part's face size. Angle 0 = sharp, higher = softer |

- **Range max is now 120 studs** (was 60) for all three, since 2025-09-23. Cost rises steeply with range, but one 120 light can replace four 60 lights. Search old scripts for `.Range` above 60: those values now take effect. ([DevForum](https://devforum.roblox.com/t/extended-light-ranges-doubling-the-limit-to-120/3954367))
- Higher `Brightness` does not light a bigger area; `Range` does. ([Light sources](https://create.roblox.com/docs/effects/light-sources))
- Put lights in Attachments and name them (`Lamp3_PointNear`). Group in a folder.
- Hero lights cast shadows. Fill and bounce lights: `Shadows = false`.
- Room lights only faintly warm, e.g. `(255, 236, 214)`. Deep orange is for fire.
- One hero colour per zone.
- Many moving shadowed lights can stutter: a staff reply on the DevForum mentions a fixed per-frame budget for local-light updates. **Unverified** (seen only in search results, not in docs).

## 6. Recipes

### Order of work
1. Lay out the room or map first. Lighting cannot fix bad placement.
2. Pick the Sky.
3. Set `LightingStyle` + `PrioritizeLightingQuality`.
4. Aim the sun with `ClockTime` / `GeographicLatitude` (for windows: about 45° down so sun patches hit floor and furniture).
5. Set Brightness, Exposure, Ambient, OutdoorAmbient, ColorShift.
6. Add Atmosphere.
7. Place fixtures.
8. Fake bounce light (below).
9. Post effects last, subtle.
10. Check in Play mode at player height, at lowest and highest graphics quality.

### Fake global illumination (Roblox has no GI)
- At each window: a SurfaceLight on the window or a Point/SpotLight pointing in, sky-tinted, dimmer than outside.
- Raise `Ambient` slightly.
- Windows must be big enough to throw light in.
- Glass: turn `CastShadow` off, or the sun won't enter.
- Light leaking through seams: thicken walls; if it persists, lower `EnvironmentSpecularScale`.

### Light shaft (Beam)
Attachment at the lamp and on the floor. `Beam`: TextureMode Stretch, TextureLength 1, LightInfluence 1, LightEmission 1, transparency fading to 1 at the floor, Width0 slightly under Width1. Match the SpotLight angle. Avoid stacked-plane mesh "volumetric" models.

### Mood presets

| Mood | Style | Clock | Bright | Exposure | Ambient | OutdoorAmbient | Other | Status |
|---|---|---|---|---|---|---|---|---|
| Sunny cartoon | Soft | 14 | 2.5 | 0.1 | (90,90,100) | (160,165,175) | CC 0.02 / 0.08 / 0.08 | untested |
| Toy board (top-down TD) | Soft | **12.5** | 2.2 | 0 | (105,100,104) | (168,160,151) | no Atmosphere, no post | **tested**: needs mid-value ground |
| Bold stylised (tutorial clip) | Realistic | — | 4 | — | (124,155,184) | (157,178,255) | Bloom Size 56, CC Contrast/Sat 0.5, Tint (243,234,255) | from video; clips whites |
| Industrial dusk | Realistic | 16.5 | 2 (inherited) | — | (84,80,76) | (140,130,120) | CC tint (255,238,222), Sat −0.05, Contrast 0.12 | **tested** 6/10 |
| Night horror | Realistic | 0.4 | 1.2 | −0.3 | (20,22,35) | (35,40,65) | ShadowSoftness 0.2; Env scales 0 | untested |
| Sci-fi | Realistic | 0 | 1.5 | −0.1 | (24,30,55) | (45,55,85) | EnvDiffuse 0.25, EnvSpec 0.6 | untested |
| Tutorial cool morning | Realistic | 9 | — | — | — | — | Latitude 78 | Creator Hub example |
| Lava focal (Creator Hub) | Realistic | — | 2 | — | — | — | CC 0.017 / 0.25 / −0.15, tint (255,214,143); PointLight caldera Brightness 15 | Creator Hub sample |

## 7. Materials and PBR

`SurfaceAppearance` maps: Color, Normal, Roughness, Metalness, Emissive mask. ([SurfaceAppearance](https://create.roblox.com/docs/art/modeling/surface-appearance))

- Colour map: base colour only, no baked lighting.
- Normals: OpenGL tangent space only. Flat = (127,127,255).
- Roughness 0 glossy, 1 matte. Metalness 0 or 1.
- `AlphaMode`: Overlay (default), Transparency, TintMask, Opaque (beta).
- `SurfaceAppearance.Color` tints the colour map at no performance cost. Near-white maps tint best.
- Mirror floor: MaterialVariant with metalness white, roughness black. Indoors only (it reflects the sky).

**Emissive masks (live 2026-02-12)** on `SurfaceAppearance`, `MaterialVariant` and `TerrainDetail`. Not decals yet. ([DevForum](https://devforum.roblox.com/t/emissive-masks-are-now-live-for-published-experiences/4357705))
- `EmissiveMaskContent`: greyscale; only the red channel is read.
- Glow colour comes from the ColorMap, changed by `EmissiveTint`. A black ColorMap gives no glow unless you set a tint.
- `EmissiveStrength`: too high clips to white. Marketplace items must stay 0–40. Strength and tint can change from scripts at runtime.
- It glows like Neon and blooms. It does **not** light nearby surfaces. Add a real light for that.

## 8. Device and performance checks

- Graphics quality changes draw distance, shading, textures, particles and post effects. Test at low and high on a real low-end phone, not just Studio emulation.
- Profile the busiest view: most players, effects, transparent layers and overlapping shadowed lights. Use the MicroProfiler.
- Turn off shadows on lights that don't need them before cutting anything else.
- Big maps: full pass on hero areas, simpler elsewhere.

## 9. Reading a reference frame

Sample shadow, lit surface, sky and highlights separately. Shadow colour → `Ambient`. Shadow direction and length → `ClockTime`/`GeographicLatitude`. Distance fade → Atmosphere. Halo on brights → Bloom. One frame cannot prove a setup; mark guesses "unverified".

## What changed / what's new in 2025-2026

- **Unified Lighting is live** (2025-07-23). `Technology` is deprecated; use `LightingStyle` + `PrioritizeLightingQuality`. ([DevForum](https://devforum.roblox.com/t/let-there-be-unified-light-unified-lighting-is-fully-live/3401512))
- **Light range 60 → 120 studs** for Point, Spot and Surface lights (2025-09-23). ([DevForum](https://devforum.roblox.com/t/extended-light-ranges-doubling-the-limit-to-120/3954367))
- **Emissive masks** live on SurfaceAppearance, MaterialVariant, TerrainDetail (2026-02-12). ([DevForum](https://devforum.roblox.com/t/emissive-masks-are-now-live-for-published-experiences/4357705))
- **4K texture rendering** and texture streaming shipped by the Spring 2026 roadmap. ([Roadmap](https://devforum.roblox.com/t/creator-roadmap-2026-spring-update/4625473))
- **Compatibility lighting is gone** (2024). Its look is now Voxel-style + `ColorGradingEffect` Retro. ([DevForum](https://devforum.roblox.com/t/compatibility-lighting-becomes-retro-tone-mapping-sunset-migration/3128560))
- Not shipped (as of this check): custom light attenuation and higher-res shadows are open feature requests, not announced features.

## Where the older notes disagreed

- **`Technology = Future` vs `LightingStyle`.** Two older notes say set Technology to Future. That is out of date. Current docs mark Technology deprecated. Use `Realistic` + `PrioritizeLightingQuality` on, which is what Future migrated to.
- **"Soft only to save performance."** One note says this. Roblox frames Soft as a look, not a perf mode. Performance scaling is `PrioritizeLightingQuality`. Treat the perf claim as unverified.
- **EnvironmentDiffuseScale 1 vs 0.2–0.3.** Both are valid. 1/1 is Roblox's tutorial setup for PBR metal; 0.2–0.3 is a moody-realism taste. Lower Ambient as you raise them.
- **ClockTime 14 vs 12.5 (toy board).** The proposal said 14; the test showed a wall shadow over a third of the board, and 12.5 fixed it. Tested value wins.
- **SurfaceAppearance at runtime.** The docs page both says properties can't be changed during play and describes real-time tinting. Emissive strength and tint are confirmed scriptable. Treat other runtime changes as unverified.

## Go deeper

- [[Lighting Technology and Environment Setup]]
- [[Atmosphere Sky and Post-Processing]]
- [[Lighting Performance and Device Checks]]
- [[Toy Room TD Lighting and Playmat Readability]]
- [[10-Materials-Lighting-Reflections]]
- [[interior-lighting]]
- [[Workflow - Estimate Roblox Lighting and Screen Effects from a Frame (Recreation Research)]]
- [[Sunny Cartoon Lighting Preset]]
- [[Night and Horror Lighting Preset]]
- [[Sci-Fi Lighting Preset]]
- [[FPS Port Industrial Lighting Preset]]
- [[Volcano Lava Focal Lighting Recipe]]
- [[Reference Breakdown - KH Studios 100x Lighting Tutorial]]
- [[Workflow - Build and Verify a Lighting Preset]]

**Back:** [[Lighting and Atmosphere Index]]
