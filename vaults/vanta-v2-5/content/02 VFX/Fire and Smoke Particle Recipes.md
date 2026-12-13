---
tags: [roblox, vfx, fire, smoke, particles]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/projects/assets
  - https://devforum.roblox.com/t/recreating-the-classic-fire-object-in-a-particle-emitter/2885322
  - https://devforum.roblox.com/t/the-smoke-texture-i-was-using-is-gone/45917
---
# Fire and Smoke Particle Recipes

These are future Studio starting recipes, not a tested effect. A 2024 Developer Forum reply identifies `rbxasset://textures/particles/fire_main.dds` and suggests a warm tint with `LightEmission = 1`; the original poster says the path worked for them. The page was JavaScript-gated during this research, so this is a search-indexed community lead, not a vault capture. The texture and the authored values below have not been checked in this vault. Creator Hub explains that particle textures are influenced by emitter color, transparency, light influence, and light emission, and says transparent-background images work best. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) · [Community fire texture lead](https://devforum.roblox.com/t/recreating-the-classic-fire-object-in-a-particle-emitter/2885322)

Packaged `rbxasset://` paths are fragile prototype leads. A dated 2017 forum reply warns that paths can break without notice; use an owned image asset for a stable production dependency when a custom texture is needed. See [[Built-In Roblox Texture Evidence Inventory]].

## Compact vertical flame (proposed)

Parent the emitter to an Attachment at the center of a torch, burner, or small campfire. Align the Attachment's Top direction to world-up. These values are proposed for a roughly 2–3-stud flame and need a light/dark capture:

```lua
local emitter = Instance.new("ParticleEmitter")
emitter.Texture = "rbxasset://textures/particles/fire_main.dds" -- community lead; unverified in this vault
emitter.Rate = 12
emitter.Lifetime = NumberRange.new(0.45, 0.70)
emitter.Speed = NumberRange.new(1.5, 3.5)
emitter.SpreadAngle = Vector2.new(12, 12)
emitter.EmissionDirection = Enum.NormalId.Top
emitter.Orientation = Enum.ParticleOrientation.FacingCameraWorldUp
emitter.Size = NumberSequence.new({
	NumberSequenceKeypoint.new(0, 0.55),
	NumberSequenceKeypoint.new(0.4, 1.1),
	NumberSequenceKeypoint.new(1, 0.15),
})
emitter.Transparency = NumberSequence.new({
	NumberSequenceKeypoint.new(0, 0.12),
	NumberSequenceKeypoint.new(0.65, 0.55),
	NumberSequenceKeypoint.new(1, 1),
})
emitter.Color = ColorSequence.new({
	ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 236, 180)),
	ColorSequenceKeypoint.new(0.55, Color3.fromRGB(255, 153, 55)),
	ColorSequenceKeypoint.new(1, Color3.fromRGB(190, 43, 18)),
})
emitter.LightInfluence = 0
emitter.LightEmission = 0.8
emitter.Brightness = 1
emitter.Acceleration = Vector3.new(0, 2, 0)
emitter.Drag = 1.5
emitter.Rotation = NumberRange.new(-8, 8)
emitter.RotSpeed = NumberRange.new(-18, 18)
emitter.Squash = NumberSequence.new(0)
emitter.Parent = attachment
```

At a mean lifetime of `0.575 s`, the approximate active count is `Rate × mean lifetime = 12 × 0.575 ≈ 7` particles. This is an estimate, not a measured rendering or performance result. Use one continuous flame emitter as a first pass. If it reads as a flat square or an oversized cloud, stop and use an owned transparent texture in future authorized art work rather than hiding the problem with more layers.

## Optional ignition sparks (proposed)

Use a second disabled emitter at the flame's base and trigger only on the ignition event.

| Property | Proposed starting value |
|---|---|
| Texture | `sparkles_main.dds` for a single contact star, or `SquareParticle.png` for streaks, using the full paths from [[Built-In Roblox Texture Evidence Inventory]] |
| `Rate` / `Enabled` | `0` / `false`; call `Emit(1)` for the star or `Emit(3)` for streaks |
| `Lifetime` | star `0.04–0.08 s`; streak `0.15–0.30 s` |
| `Speed` / `SpreadAngle` | star `0–1`; streak `14–22` studs/s / `(85, 85)` degrees |
| `Orientation` / `Squash` | star `FacingCamera` / `0`; streak `VelocityParallel` / constant `3` |
| `Color` / `LightEmission` | warm white-to-gold / `1` |

Trigger the actual ignition event in Play and judge the spark against a grey/dark target; do not infer timing from one frozen still.

## Smoke limitation

Its alpha channel was not inspected, so do not infer that every similarly named file lacks alpha; the practical finding is only that this path did not make a clean standalone smoke sprite in that scene. For a proposed runtime-generated alternative, see [[Runtime-Generated Soft Smoke Particle Recipe]]; its 128×128 mask, `TextureContent` assignment, and exact emitter values are untested and require EditableImage support. Do not recommend the old `rbxasset://textures/smoke.png` path: historical forum reports describe it as removed/migrated.

## Future verification

Use [[VFX Preview Stage and Capture Recipes]] and [[Workflow - Build a Layered Roblox VFX Asset]]. Test one emitter first over both the dark and light panels. Record client/build version, whether the texture loaded, first/peak/fade timing, camera, orientation, quality level, and target device. A static appearance test cannot prove motion, gameplay timing, runtime cleanup, or device cost. For a production version, compare an owned transparent texture against this fragile built-in lead; no upload or Studio change was performed here.

**Back:** [[VFX Index]]
