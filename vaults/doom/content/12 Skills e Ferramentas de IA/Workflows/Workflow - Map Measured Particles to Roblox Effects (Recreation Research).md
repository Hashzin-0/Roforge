---
tags: [workflow, research, vfx, particles, roblox]
updated: 2026-11-03
sources:
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/Trail
  - https://create.roblox.com/docs/reference/engine/datatypes/NumberSequence
  - https://create.roblox.com/docs/reference/engine/datatypes/ColorSequence
  - https://create.roblox.com/docs/reference/engine/datatypes/NumberRange
---
> [!tip] Updated guide: [[VFX Engine Guide (2026)]]
# Workflow - Map Measured Particles to Roblox Effects

**Goal:** convert measured look and motion into ParticleEmitter, Beam or Trail properties. API names, types and numeric limits below are **doc-checked**, not Studio-tested.

## Measurement to property map

| Measured cue | Roblox mapping | Evidence / constraint |
|---|---|---|
| Particle visible duration (seconds) | `ParticleEmitter.Lifetime = NumberRange.new(min,max)`; per-particle random lifetime | doc-checked; zero prevents emission |
| Particle size through age | `ParticleEmitter.Size = NumberSequence.new({NumberSequenceKeypoint.new(t,size),...})`; `t` spans life | doc-checked; NumberSequence time is normalized |
| Particle hue through age | `ParticleEmitter.Color = ColorSequence.new({ColorSequenceKeypoint.new(t,Color3),...})` | doc-checked |
| Particle opacity/fade | `ParticleEmitter.Transparency = NumberSequence`; `0` opaque, `1` invisible; sample curve at normalized age | doc-checked |
| Continuous count | `ParticleEmitter.Rate` = particles/sec; steady active estimate `Rate × mean Lifetime` | doc-checked formula / estimate |
| Burst count | disable continuous `Rate`; call `ParticleEmitter:Emit(count)` once for measured count | doc-checked; count is caller supplied, API default is `16` |
| Initial velocity | `ParticleEmitter.Speed = NumberRange.new(min,max)` in studs/sec; negative reverses direction | doc-checked |
| Direction scatter | `ParticleEmitter.SpreadAngle = Vector2.new(xDegrees,yDegrees)`; each axis may be set to `360` for full directional coverage | doc-checked |
| Initial angle / spin | `Rotation` in degrees; `RotSpeed` in degrees/sec, each as NumberRange | doc-checked |
| Slow-down / drift | `Drag` number; `Acceleration` Vector3; `VelocityInheritance` number | doc-checked; no universal effect-specific target value |
| Glow / scene-light response | `LightEmission` 0 normal blend→1 additive; `LightInfluence` 0–1 | doc-checked; LightEmission max 1; LightInfluence outside 0–1 undefined |
| Texture | `ParticleEmitter.Texture` ContentId (or `TextureContent`); transparent PNG recommended | doc-checked |
| 4x4 / 8x8 animated texture | `FlipbookLayout=Grid4x4` / `Grid8x8`; frames 16 / 64; `FlipbookMode`, `FlipbookFramerate=NumberRange.new(fps)` | doc-checked; texture dimensions must divide exactly by layout |
| Flipbook play mode | `Loop`, `OneShot`, `PingPong`, `Random`; OneShot spans Lifetime evenly and ignores FlipbookFramerate | doc-checked |
| Flipbook speed / blend | `FlipbookFramerate` maximum `30` fps; `FlipbookBlendFrames` crossfades when true | doc-checked |
| Beam width/color/fade | `Beam.Width0`, `Width1`, `Color=ColorSequence`, `Transparency=NumberSequence` | doc-checked; Beam connects `Attachment0` to `Attachment1` |
| Beam arc/texture | `CurveSize0`, `CurveSize1`, `Segments`, `Texture`, `TextureMode`, `TextureSpeed` | doc-checked; no emitter Rate, burst or particle Lifetime |
| Moving ribbon lifespan/profile | `Trail.Lifetime`, `WidthScale=NumberSequence`, `Color`, `Transparency`, `Texture` | doc-checked; Trail requires two attachments; no particle Rate, speed or burst |

## Limits that cap the visible effect

- Estimate steady particle count per emitter as `Rate × mean Lifetime`; burst count adds at once. Summing those estimates across emitters gives a first budget, not a render guarantee.
- Roblox docs specify no single global numeric active-particle cap. They state particle limits vary by device, mobile limits are lower, graphics quality changes visual quality, and excess on-screen particles can flicker; reduce Rate, Lifetime, emitters or covered area.
- Numeric guards documented here: flipbook frame rate `<=30`; `LightEmission<=1`; `LightInfluence` defined on `[0,1]`; `TimeScale` on `[0,1]`; each SpreadAngle axis can reach `360` degrees. A zero ParticleEmitter Lifetime prevents emission.
- Do not transfer particle-only controls to Beam/Trail: their bounding controls are attachments, widths, transparency/color sequences, Beam segments/curve, and Trail lifetime/width profile.

## Steps
1. From frames, record lifetime, normalized size/color/opacity curves, per-second rate or burst count, speed, spread, spin, drag and texture layout.
2. Choose ParticleEmitter for discrete sprites, Beam for a fixed attachment-to-attachment arc, or Trail for a moving ribbon between attachments.
3. Enter measured values in the property map; keep an explicit `unverified` mark for values hidden by footage or texture not accessible.
4. Check estimated active particle count and the documented flipbook/light/time constraints; compare on low and high graphics quality on target devices.

**Quality checks:** distinguish initial rotation from RotSpeed; distinguish LightEmission from LightInfluence; use transparency values in the correct direction.

**Pitfalls:** `Rate × Lifetime` is an estimate; device limits are adaptive and Roblox publishes no single universal cap. Flipbook rows must match the image grid exactly.

**Lessons from tests:** none run; doc-checked only.

**Back:** [[Workflow Index]]
