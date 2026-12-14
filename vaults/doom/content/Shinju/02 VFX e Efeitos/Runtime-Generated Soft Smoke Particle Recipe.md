---
tags: [roblox, vfx, smoke, particles, editableimage, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/AssetService
  - https://create.roblox.com/docs/reference/engine/classes/EditableImage
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/effects/particle-emitters
---
# Runtime-Generated Soft Smoke Particle Recipe

This is a proposed no-upload alternative for a small campfire or vent plume. It builds one 128×128 grayscale smoke sprite from five overlapping soft puffs, then uses it with a low-rate `ParticleEmitter`. The mask and emitter values have not been rendered in Studio. Treat the `TextureContent` assignment, visual result, client/server behavior, and device cost as unverified.

A separate 2015 forum tutorial used `fire_sparks_main.dds` as chimney smoke but gave `Rate = 500`, above today's documented cap of 400 particles/s per emitter and 100/s on mobile. This recipe avoids those two paths; it does not prove that a generated image will look good. See [[Built-In Roblox Texture Evidence Inventory]] and [[Fire and Smoke Particle Recipes]].

## 1. Draw a 128×128 soft-puff alpha mask

Create the image once. Each puff is a Gaussian ellipse; overlapping puffs combine opacity, and narrow fades keep both ends transparent. The RGB channels stay white so the emitter tint can set the smoke color.

```lua
local AssetService = game:GetService("AssetService")
local SIZE = 128

local smokeImage = AssetService:CreateEditableImage({
	Size = Vector2.new(SIZE, SIZE),
})
if not smokeImage then
	warn("Could not create the smoke EditableImage; use a static fallback")
	return
end

local puffs = {
	{cx = 0.50, cy = 0.10, rx = 0.13, ry = 0.12, opacity = 0.42},
	{cx = 0.56, cy = 0.29, rx = 0.18, ry = 0.16, opacity = 0.58},
	{cx = 0.45, cy = 0.49, rx = 0.17, ry = 0.16, opacity = 0.62},
	{cx = 0.53, cy = 0.69, rx = 0.16, ry = 0.15, opacity = 0.56},
	{cx = 0.48, cy = 0.88, rx = 0.11, ry = 0.10, opacity = 0.42},
}

local pixels = buffer.create(SIZE * SIZE * 4)
for y = 0, SIZE - 1 do
	local v = 1 - ((y + 0.5) / SIZE) -- bottom = 0, top = 1
	for x = 0, SIZE - 1 do
		local u = (x + 0.5) / SIZE
		local opacity = 0
		for _, puff in ipairs(puffs) do
			local dx = (u - puff.cx) / puff.rx
			local dy = (v - puff.cy) / puff.ry
			local contribution = puff.opacity * math.exp(-3.5 * (dx * dx + dy * dy))
			opacity = 1 - ((1 - opacity) * (1 - contribution))
		end

		local endFade = math.clamp(math.min(v / 0.06, (1 - v) / 0.06), 0, 1)
		local alpha = math.floor(math.clamp(opacity * endFade, 0, 1) * 180 + 0.5)
		local offset = (y * SIZE + x) * 4
		buffer.writeu8(pixels, offset, 255)
		buffer.writeu8(pixels, offset + 1, 255)
		buffer.writeu8(pixels, offset + 2, 255)
		buffer.writeu8(pixels, offset + 3, alpha)
	end
end

smokeImage:WritePixelsBuffer(Vector2.zero, smokeImage.Size, pixels)
```

The buffer is `128 × 128 × 4 = 65,536` bytes. Alpha values range from 0 to 180; 0 is transparent and 255 is opaque. The formula is an authored starting point, not measured artwork. It uses `CreateEditableImage()` and `WritePixelsBuffer()` from the current APIs. [AssetService](https://create.roblox.com/docs/reference/engine/classes/AssetService) · [EditableImage](https://create.roblox.com/docs/reference/engine/classes/EditableImage)

## 2. Set up one low-rate plume

Create an Attachment just above the flame or vent exit and align its local top with world up. Parent one emitter to it. These exact values are proposed for a modest, slow plume:

```lua
local emitter = Instance.new("ParticleEmitter")
emitter.TextureContent = Content.fromObject(smokeImage) -- proposed; verify this target property in Studio
emitter.Enabled = true
emitter.Rate = 8
emitter.Lifetime = NumberRange.new(2.5, 3.5)
emitter.Speed = NumberRange.new(1.2, 2.2)
emitter.SpreadAngle = Vector2.new(5, 5)
emitter.EmissionDirection = Enum.NormalId.Top
emitter.Orientation = Enum.ParticleOrientation.FacingCamera
emitter.Size = NumberSequence.new({
	NumberSequenceKeypoint.new(0, 1.4),
	NumberSequenceKeypoint.new(0.3, 2.2),
	NumberSequenceKeypoint.new(0.75, 3.6),
	NumberSequenceKeypoint.new(1, 4.2),
})
emitter.Transparency = NumberSequence.new({
	NumberSequenceKeypoint.new(0, 0.1),
	NumberSequenceKeypoint.new(0.2, 0.2),
	NumberSequenceKeypoint.new(0.75, 0.55),
	NumberSequenceKeypoint.new(1, 1),
})
emitter.Color = ColorSequence.new(Color3.fromRGB(160, 160, 160))
emitter.LightInfluence = 0.8
emitter.LightEmission = 0
emitter.Brightness = 1
emitter.Acceleration = Vector3.new(0, 0.5, 0)
emitter.Drag = 1.2
emitter.Rotation = NumberRange.new(-12, 12)
emitter.RotSpeed = NumberRange.new(-8, 8)
emitter.Squash = NumberSequence.new(0)
emitter.Parent = attachment
```

At a mean lifetime of 3 seconds, `Rate × mean lifetime` predicts about 24 active particles. This is a count estimate, not a performance result. Rate 8 stays below current documented per-emitter limits; overlapping transparent particles can still cost GPU time. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) · [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Limits and verification

- Published experiences fail EditableImage calls by default. The current docs require the Mesh / Image APIs setting and list account eligibility requirements. Recheck the live policy before relying on the technique; this note does not change settings.
- `TextureContent` is the ParticleEmitter's `Content` image property, and `Content.fromObject()` is documented for EditableImage references in image `Content` properties. Roblox's docs do not include a particle-specific example of a generated EditableImage, so this assignment is a proposal that needs an authorized Studio check.
- A generated image is runtime content. This note does not establish server replication, cross-client rendering, or persistence. Do not destroy the image while any emitter still uses it; verify cleanup and reuse one shared image only after checking the target behavior.
- Compare front and side views over dark and light panels at the actual gameplay size. Reduce Rate, maximum Size, or the number of visible plumes if the scene looks foggy or frame cost rises.
- Record the Studio/client version, target device, graphics level, API setting, texture dimensions, screenshot path, and whether the generated image and emitter rendered. Keep alpha formula, rendered appearance, timing, and performance as separate claims.

For the repeatable setup path, use [[Workflow - Generate a No-Upload Roblox VFX Texture]] and capture through [[VFX Preview Stage and Capture Recipes]]. No Studio run, screenshot, upload, or setting change was made for this recipe.

**Back:** [[VFX Index]]
