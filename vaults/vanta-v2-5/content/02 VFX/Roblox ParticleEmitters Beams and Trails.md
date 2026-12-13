---
tags: [roblox, vfx, particles, beams, trails, attachments]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/classes/Attachment
  - https://create.roblox.com/docs/effects/beams
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/effects/trails
  - https://create.roblox.com/docs/reference/engine/classes/Trail
---
> [!tip] Updated guide: [[VFX Engine Guide (2026)]]
# Roblox ParticleEmitters, Beams, and Trails

Use an `Attachment` as a precise effect anchor. It moves with its parent and can control particle position and direction. A `ParticleEmitter` can also be parented directly to a `BasePart`, which emits from its shape or bounding box. [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters)

## ParticleEmitter recipe

Tune these first: `Texture`, `Lifetime`, `Rate` or `Emit()`, `Speed`, `SpreadAngle`, `Size`, and `Transparency`.

- Use `Rate > 0` for a sustained effect such as fire, steam, or dust. Use `Rate = 0`, leave the emitter disabled, and call `Emit(count)` for a discrete muzzle flash, impact, or burst.
- Set `Lifetime` as a min/max range. Active particle count is roughly rate × average lifetime; shorten lifetime before adding more particles.
- Fade the `Transparency` NumberSequence in at birth or out at death to avoid hard popping. Values range from `0` (visible) to `1` (invisible).
- `Speed` is in studs per second. Use `Acceleration`, `Drag`, and `VelocityInheritance` to shape motion after spawn.
- Use a transparent PNG texture. Add `LightEmission` for additive blending; use `LightInfluence` to control how much the world lighting changes the particle color.
- A single emitter's `Rate` is capped at 400 particles/s (100 on mobile). High overlap and large screen coverage can still cost GPU fill-rate, so keep rate and size low and test mobile. [Particle emitter limits and performance](https://create.roblox.com/docs/effects/particle-emitters)

### Direction and particle orientation

`Rate` is particles per second while `Enabled` is true. `Lifetime` is a `NumberRange`; `Speed` is studs per second; `SpreadAngle` uses degrees around the selected emission direction. A particle emitter must be parented to a `BasePart` or an `Attachment` under a part. With an Attachment, particles spawn at the attachment's position and the Attachment itself can be rotated to orient emission. `EmissionDirection` selects a face of the emitter's parent; when the parent is an Attachment, prefer rotating the Attachment instead of assuming the BasePart's face matches the effect direction. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

| `ParticleEmitter.Orientation` | Use |
|---|---|
| `FacingCamera` | Standard camera-facing billboard; default |
| `FacingCameraWorldUp` | Camera-facing with rotation constrained around world Y |
| `VelocityParallel` | Streak texture aligned along its movement direction |
| `VelocityPerpendicular` | Particle plane aligned perpendicular to movement |

Treat `Attachment.CFrame`/`Orientation` as the local anchor setup and inspect the resulting `WorldCFrame`/world axis in the target orientation. The current API reference lists `Attachment.Rotation` and `WorldRotation` as deprecated; use `CFrame`, `Orientation`, `Axis`, or `SecondaryAxis` instead. For surface bursts, align the attachment to the confirmed surface normal, then inspect the emitted direction from the actual camera. [Attachment API](https://create.roblox.com/docs/reference/engine/classes/Attachment) · [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

### Example: short spark burst

The official Roblox burst lesson uses these as a starting recipe: `Lifetime = 0.6–1`, `Rate = 50`, `Speed = 40`, `Drag = 8`, `LightEmission = 0.4`, and `SpreadAngle = (360, 360)`, then disables continuous emission so code triggers it. For a one-shot, set `Rate = 0` and call `emitter:Emit(10)` when the event occurs. Tune the count, speed, size, and lifetime against the actual impact scale. [Roblox burst lesson](https://create.roblox.com/docs/education/build-it-play-it-mansion-of-wonder/using-particles-for-actions) · [Emit API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

`Enabled = false` stops new particles but does not remove ones already alive. Call `Clear()` only when the visual should disappear immediately. [ParticleEmitter reference](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

## Beam recipe

A `Beam` draws textured geometry between `Attachment0` and `Attachment1`. Both attachments and the Beam must be descendants of `Workspace` to render. Use attachment orientation and `CurveSize0`/`CurveSize1` to shape the cubic curve; set `Width0` and `Width1` in studs, `Color` and `Transparency` as sequences, and `TextureMode`/`TextureLength` to control texture repetition. [Beams](https://create.roblox.com/docs/effects/beams) · [Beam reference](https://create.roblox.com/docs/reference/engine/classes/Beam)

Use a Beam for an energy link, tether, lightning arc, or visible path between points. It is a 2D projection, so set `FaceCamera = true` when it must remain visible from different camera angles. Check the Beam at low and high Studio editor quality; the rendered look can change by graphics quality. [Beams](https://create.roblox.com/docs/effects/beams)

### Official sample: textured sparkle Beam

The current Creator Hub Beam code sample uses `rbxasset://textures/particles/sparkles_main.dds` as `Beam.Texture`. The values below are the sample's exact starting configuration, not a tested visual result or a `ParticleEmitter` default. The docs do not provide alpha-channel evidence or a captured image of this sample. [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam) · [[Built-In Roblox Texture Evidence Inventory]]

| Sample field | Exact documented value |
|---|---|
| Attachment parents and positions | Both Attachments parent to `workspace.Terrain`; `Attachment0.Position = Vector3.new(0, 10, 0)` and `Attachment1.Position = Vector3.new(0, 10, 10)`. |
| Beam parent | `Attachment0` |
| `CurveSize0` / `CurveSize1` | `2` / `-2` studs |
| `FaceCamera` / `Segments` | `true` / `10` |
| `Width0` / `Width1` | `0.2` / `2` studs |
| `Texture` | `rbxasset://textures/particles/sparkles_main.dds` |
| `TextureMode` / `TextureLength` / `TextureSpeed` | `Enum.TextureMode.Wrap` / `1` stud / `1` cycle per second |
| `Color` | `ColorSequence` from white `(255, 255, 255)` at `0` to cyan `(0, 255, 255)` at `1` |
| `LightEmission` / `LightInfluence` | `1` / `0` |
| `Transparency` | `NumberSequence` keypoints `(0, 0)`, `(0.8, 0)`, `(1, 1)` along the Beam |
| `ZOffset` / `Enabled` | `0` / `true` |

### Build the documented curved sparkle link

Use the table above as the exact value set. These steps follow the Creator Hub sample; they do not add game-specific values or claim a verified rendered look.

1. Create `Attachment0` and `Attachment1` as children of `workspace.Terrain`. Set their `Position` values to the two coordinates in the table. **Done when:** both Attachments are descendants of `Workspace` and are at the documented positions.
2. Create a `Beam`, assign `Attachment0` and `Attachment1` to its matching properties, then parent the Beam to `Attachment0`. **Done when:** both attachment references are set and the Beam is also a descendant of `Workspace`.
3. Set the curve and shape fields from the table: `CurveSize0 = 2`, `CurveSize1 = -2`, `FaceCamera = true`, `Segments = 10`, `Width0 = 0.2`, and `Width1 = 2`. **Done when:** the Beam has the documented curve, camera-facing behavior, segment count, and start/end width values.
4. Set `Texture` to `rbxasset://textures/particles/sparkles_main.dds`; use `TextureMode = Enum.TextureMode.Wrap`, `TextureLength = 1`, and `TextureSpeed = 1`. **Done when:** the Beam has the documented texture and repeating, scrolling configuration.
5. Apply the table's white-to-cyan `ColorSequence`, `LightEmission = 1`, `LightInfluence = 0`, three-point `Transparency` sequence, and `ZOffset = 0`. **Done when:** every appearance property matches the sample inputs.
6. Set `Enabled = true`. **Done when:** the Beam and both Attachments meet the documented Workspace-descendant requirements and the Beam is enabled. This checks configuration only; a Studio capture is still needed to judge appearance across views and graphics quality.

These numbers reproduce the published code sample's setup only. Use the sample as a source-backed Beam starting point, then compare its actual appearance at the target camera and graphics settings before choosing it for a game. Do not read the Beam's spatial `Transparency` sequence as a time fade; animate `Enabled` or a property explicitly if a timed fade is wanted. [Beam properties](https://create.roblox.com/docs/reference/engine/classes/Beam)

## Trail recipe

A `Trail` draws the recent path between two attachments as their parent moves. Place the attachments across the width of a blade, wing, or projectile; the distance between them determines trail width. Tune `Lifetime`, `MinLength`, texture, color, and transparency. Disable it outside the active motion window so it only records intentional movement. [Trails](https://create.roblox.com/docs/effects/trails) · [Trail reference](https://create.roblox.com/docs/reference/engine/classes/Trail)

## Shared setup checks

1. Name anchors by purpose: `Muzzle`, `ImpactPoint`, `TrailLeft`, `TrailRight`.
2. Keep each effect attached to the moving object or anchor whose transform should drive it.
3. Use Show Constraint Details in Studio to place and inspect Attachment positions.
4. Test effect size, direction, and visibility on the lowest supported graphics quality.
5. For mobile, lower particle rate, lifetime, screen coverage, texture resolution, and number of unique animated textures.

See [[VFX Texture Creation for Roblox Effects]], [[Particle Flipbooks and Sheet Animation]], and [[Game Feel and Polish Index]].

**Back:** [[VFX Index]]
