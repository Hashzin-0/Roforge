---
title: Materials, lighting and reflections
date: 2026-10-15
tags: [research, lighting, materials, pbr]
---
> [!tip] Updated guide: [[Lighting Guide (2026)]]

# Materials, lighting and reflections

## Facts

- **[Official]** `SurfaceAppearance` ([PBR textures](https://create.roblox.com/docs/art/modeling/surface-appearance)):
  - **Maps:** colour, normal, roughness, metalness, emissive mask. The colour map should hold base colour with **no baked lighting**.
  - **Normals** are **OpenGL tangent space** only; flat is (127, 127, 255).
  - **Roughness:** 0 = glossy, 1 = matte. Some surfaces need about +0.1 roughness to match Studio's Fresnel response.
  - **Metalness:** usually 0 or 1. Studio uses only the metalness workflow.
  - **Alpha modes:** Overlay (default), Transparency, TintMask, Opaque (beta).
  - **`SurfaceAppearance.Color`** multiplies the colour map at no performance cost.
  - The properties generally **can't be changed by scripts during gameplay** (pre-processing). Our runtime tint test worked in a Studio playtest, but don't rely on that live.
  - The look depends on the device and the graphics quality.
- **[Official]** `Lighting.EnvironmentSpecularScale` makes smooth objects reflect the environment and is "especially important to make metal look more realistic". **When it is 0, metalness has no effect.** When raising the environment scales, **lower Ambient and OutdoorAmbient**. ([Lighting class](https://create.roblox.com/docs/reference/engine/classes/Lighting/EnvironmentSpecularScale), [SurfaceAppearance](https://create.roblox.com/docs/en-us/reference/engine/classes/SurfaceAppearance.md))
- **[Official]** **Future** lighting + EnvironmentDiffuseScale 1 + EnvironmentSpecularScale 1 is the recommended setup for metal reflections and specular highlights. ([Future lighting outdoors](https://create.roblox.com/docs/tutorials/3D-art/enhancing-outdoor-environments-with-future-lighting), [indoors](https://create.roblox.com/docs/tutorials/building/environments/enhancing-indoor-environments))

## Our game now (read from Studio 2026-10-15)

| Setting | Value | Note |
|---|---|---|
| EnvironmentDiffuseScale / SpecularScale | 1 / 1 | ✔ as recommended |
| Ambient / OutdoorAmbient | 70, 70, 70 | **high.** Roblox says lower it when using environment lighting; dark fantasy needs darker shadows |
| Brightness | 3 | bright midday |
| ClockTime | 14.5 | midday |
| Effects | Sky, SunRays, Atmosphere, Bloom, DepthOfField | ✔ |
| Technology | *couldn't be read by script* | **check in Studio: should be Future** |
| Sword | SurfaceAppearance PBR on 4 parts: steel / iron / leather; blade tint 196/198/202 | ✔ ([[Weapons-Longsword|Weapons: longsword]]) |

## What to do

- [ ] Confirm `Lighting.Technology = Future` in the Properties window. Scripts can't read it.
- [ ] A **dark-fantasy lighting pass** (needs the user's approval, because it changes the whole look):
  - Ambient and OutdoorAmbient about 30–40 grey;
  - a slightly lower Brightness (about 2–2.5);
  - an Atmosphere with more Haze, and a cool tint for overcast Limgrave-like light, or a golden late afternoon (ClockTime about 16.5–17);
  - Bloom threshold up, so steel highlights don't bloom;
  - save several presets for the user to compare (screenshots side by side).
- [ ] Apply PBR (SurfaceAppearance or MaterialVariants) to the environment once the test map exists, so the sword doesn't look out of place on a plastic Baseplate.
- [ ] Keep the metalness maps at 0 or 1 (ours: steel 1, iron 0.95, leather 0) ✔.

Related: [[13-Roblox-Blender-Pipeline|13 Pipeline]], [[Weapons-Longsword|Weapons-Longsword]]
