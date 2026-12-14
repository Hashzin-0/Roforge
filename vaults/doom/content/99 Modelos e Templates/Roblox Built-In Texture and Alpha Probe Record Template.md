---
tags: [roblox, template, vfx, texture, alpha, evidence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/AssetService
  - https://create.roblox.com/docs/reference/engine/classes/EditableImage
  - https://create.roblox.com/docs/reference/engine/datatypes/Content
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/projects/assets
---
# Roblox Built-In Texture and Alpha Probe Record Template

Duplicate this page for one URI and one target OS / Studio-client build. It records a potential `EditableImage` decoded-alpha read plus a separate particle-render comparison. Creator Hub describes `rbxasset://` as pointing into Roblox's content folder on the user's device, so the OS and exact version matter when recording a result. The probe assigns `Content.fromUri(uri)` to `ParticleEmitter.TextureContent` and passes that Content property to `AssetService:CreateEditableImageAsync()`, following the official MeshPart example's Content-property pattern. Creator Hub does not explicitly confirm that packaged particle paths load through the EditableImage API. A failed load means **unknown**, not “no alpha.” Do not edit pixels, publish an asset, or upload anything during this check.

## Run identity

| Field | Value |
|---|---|
| Run ID | `VFX-TEX-YYYYMMDD-01` |
| Exact URI | `rbxasset://...` |
| Evidence category | Studio observation / official URI / community lead |
| Source note and source URL |  |
| Date and tester |  |
| Target OS / architecture |  |
| Roblox product / release channel | Studio or client / channel if known |
| Roblox Studio/client version or build |  |
| Test mode and target device | Edit / Play / local client / device model |
| Experience owner and relevant sharing |  |
| Mesh / Image APIs setting | Enabled / disabled / not applicable |
| Script capabilities available | `AssetRead` / `DynamicGeneration` / unknown |
| Test hypothesis |  |

## Decoded-alpha load attempt

Use the guarded `inspectDecodedAlpha()` code pattern in [[Built-In Roblox Texture Evidence Inventory#Potential decoded-alpha read route (not run; built-in URI support unverified)]]. It assigns the URI through `ParticleEmitter.TextureContent`, then passes that property directly to the image-load method. Try one URI at a time. Record the result before changing the test.

| TextureContent assignment | EditableImage load status | Error text or success | EditableImage size | ReadPixelsBuffer status | Notes |
|---|---|---|---|---|---|
| Not run | Not run |  |  | Not run |  |

If the image loads and the pixel read succeeds, record the decoded pixel alpha counts:

| Fully transparent (`A = 0`) pixels | Partially transparent (`A = 1–254`) pixels | Fully opaque (`A = 255`) pixels | Total pixels | Decoded alpha status for this run |
|---:|---:|---:|---:|---|
|  |  |  |  | Unknown until measured |

The buffer reports decoded RGBA values, not the raw bytes of a DDS or PNG file. Keep the URI and client/build version with the counts. Do not claim the path works in other client versions from one successful run.

## Particle appearance comparison

Use the exact same camera, attachment position, and candidate URI over both a dark and a light background. Start with this proposed baseline from the inventory. It has not been run unless this record is filled with evidence.

| Property | Baseline |
|---|---|
| `Enabled` | `true` |
| `Rate` / `Lifetime` | `4` particles/s / `1` s |
| `Speed` / `SpreadAngle` | `0` / `(0, 0)` |
| `Size` | constant `4` studs |
| `ParticleEmitter.Transparency` | constant `0` |
| `Color` / lighting response | white / `LightInfluence = 0`, `LightEmission = 0` |
| `Orientation` / `Squash` | `FacingCamera` / `0` |
| Capture | same camera and particle position, front and side, dark and light backgrounds |

Record rendered appearance separately from decoded alpha:

| View and background | Edit or Play | URI loaded? | Observed silhouette / edge | Screenshot path | Appearance conclusion |
|---|---|---|---|---|---|
| Front / dark |  |  |  |  |  |
| Front / light |  |  |  |  |  |
| Side / dark |  |  |  |  |  |
| Side / light |  |  |  |  |  |

Optional emitter-control comparison: repeat with a constant `ParticleEmitter.Transparency` of `0.5`, then `1`. These values change emitter rendering over the particle lifetime; they do not inspect the source image's alpha.

## Result and evidence boundary

- **Decoded alpha:** Unknown / measured from decoded RGBA for this URI and build.
- **URI compatibility:** Unknown / loaded in the recorded build only / failed with recorded error.
- **Appearance:** Describe only the shown setup, camera, and background.
- **Use recommendation:** Proposed / supported by this run / no recommendation.
- **Remaining uncertainty:**  

Do not infer channel alpha from a square silhouette, an emitter Transparency setting, `LightEmission`, or a screenshot alone. One successful URI read does not establish an exhaustive catalog or guarantee that a packaged path remains available.

## Source checks

- [AssetService API](https://create.roblox.com/docs/reference/engine/classes/AssetService)
- [EditableImage API](https://create.roblox.com/docs/reference/engine/classes/EditableImage)
- [Content data type](https://create.roblox.com/docs/reference/engine/datatypes/Content)
- [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)
- [Asset URI guide](https://create.roblox.com/docs/projects/assets)

**Back:** [[Templates Index]]
