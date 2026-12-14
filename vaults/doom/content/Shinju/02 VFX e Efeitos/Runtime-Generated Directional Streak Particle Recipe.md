---
tags: [roblox, vfx, editableimage, texture, particle]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/EditableImage
  - https://create.roblox.com/docs/reference/engine/classes/AssetService
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/datatypes/Content
  - https://create.roblox.com/docs/reference/engine/libraries/math
---
# Runtime-Generated Directional Streak Particle Recipe

Use this as a proposed no-upload image alternative for a few warm hit streaks. That is a visual observation from the built-in image, not proof that this new mask or its emitter settings will match. The generated sprite and `ParticleEmitter.TextureContent` assignment have not been rendered in Studio.

## Build one 128×128 tapered streak mask

Create a 128×128 `EditableImage` and a 65,536-byte RGBA buffer. The mask's long axis is horizontal in image space. The proposed `VelocityParallel` mode should align particles with movement; check the rendered image axis against the actual motion in Studio. Sample pixel centers with `x` and `y` from 0 through 127:

```text
u = ((x + 0.5) - 64) / 54
v = abs((y + 0.5) - 64)
profile = clamp(1 - abs(u), 0, 1)
halfWidth = 1 + 9 * sqrt(profile)
edge = clamp((halfWidth - v) / 2.5, 0, 1)
alpha = round(220 * profile^0.65 * edge)   if abs(u) <= 1
alpha = 0                                  otherwise
```

The mask reaches 54 pixels from its center along the long axis and has a 20-pixel maximum width. Its end fades to zero; a 2.5-pixel edge band softens the sides. The 128×128 canvas leaves at least 9.5 pixels of transparent padding at either tip. Set RGB to white and write `alpha` as byte four at offset `(y * 128 + x) * 4`. The alpha values are defined by the formula; no image was rendered or read back. `EditableImage:WritePixelsBuffer()` uses RGBA data with four bytes per pixel. The mask uses `math.abs`, `math.sqrt`, `math.clamp`, and `math.floor` from the Luau math library. [EditableImage](https://create.roblox.com/docs/reference/engine/classes/EditableImage) · [math library](https://create.roblox.com/docs/reference/engine/libraries/math)

Use one create-and-write pass, then retain the resulting `EditableImage` for matching streak emitters:

```lua
local AssetService = game:GetService("AssetService")
local created, streakImage = pcall(function()
    return AssetService:CreateEditableImage({ Size = Vector2.new(128, 128) })
end)
if not created or not streakImage then
    return nil -- record the failure and use the approved fallback
end

local pixels = buffer.create(128 * 128 * 4)
local function clamp01(value)
    return math.clamp(value, 0, 1)
end

for y = 0, 127 do
    for x = 0, 127 do
        local u = ((x + 0.5) - 64) / 54
        local v = math.abs((y + 0.5) - 64)
        local alpha = 0
        if math.abs(u) <= 1 then
            local profile = clamp01(1 - math.abs(u))
            local halfWidth = 1 + 9 * math.sqrt(profile)
            local edge = clamp01((halfWidth - v) / 2.5)
            alpha = math.floor(220 * profile ^ 0.65 * edge + 0.5)
        end
        local index = (y * 128 + x) * 4
        buffer.writeu8(pixels, index, 255)
        buffer.writeu8(pixels, index + 1, 255)
        buffer.writeu8(pixels, index + 2, 255)
        buffer.writeu8(pixels, index + 3, alpha)
    end
end

streakImage:WritePixelsBuffer(Vector2.zero, streakImage.Size, pixels)
local streakContent = Content.fromObject(streakImage)
```

A 128×128 buffer is 65,536 bytes: 16,384 pixels with RGBA bytes. `CreateEditableImage()` can return `nil` when the device-specific memory budget is exhausted; published experiences also require Mesh / Image APIs to be enabled. Handle API errors and `nil` without a retry loop, and check any setting only during a later authorized build. [AssetService](https://create.roblox.com/docs/reference/engine/classes/AssetService) · [EditableImage](https://create.roblox.com/docs/reference/engine/classes/EditableImage)

## Emit a few motion-aligned streaks

Place the snippet in a setup function that assumes `impactAttachment` is an existing impact `Attachment` oriented from the surface normal. These are proposed values for a short three-streak burst:

```lua
local emitter = Instance.new("ParticleEmitter")
local assigned, assignError = pcall(function()
    emitter.TextureContent = streakContent -- generated-image assignment remains unverified
end)
if not assigned then
    emitter:Destroy()
    streakImage:Destroy()
    warn("Generated streak TextureContent assignment failed:", assignError)
    return nil
end
emitter.Rate = 0
emitter.Enabled = false
emitter.Orientation = Enum.ParticleOrientation.VelocityParallel
emitter.Squash = NumberSequence.new(0) -- keep the authored image aspect ratio
emitter.Lifetime = NumberRange.new(0.15, 0.30)
emitter.Speed = NumberRange.new(14, 22)
emitter.SpreadAngle = Vector2.new(85, 85)
emitter.Acceleration = Vector3.new(0, -30, 0)
emitter.Drag = 4
emitter.VelocityInheritance = 0
emitter.LockedToPart = false
emitter.Rotation = NumberRange.new(0, 0)
emitter.RotSpeed = NumberRange.new(0, 0)
emitter.Size = NumberSequence.new({
    NumberSequenceKeypoint.new(0, 0.9),
    NumberSequenceKeypoint.new(1, 0.25),
})
emitter.Transparency = NumberSequence.new({
    NumberSequenceKeypoint.new(0, 0),
    NumberSequenceKeypoint.new(0.8, 0),
    NumberSequenceKeypoint.new(1, 1),
})
emitter.Color = ColorSequence.new(
    Color3.fromRGB(255, 220, 120),
    Color3.fromRGB(255, 120, 40)
)
emitter.LightEmission = 1
emitter.LightInfluence = 0
emitter.Parent = impactAttachment
emitter:Emit(3) -- only for the confirmed impact presentation event
```

The Creator Hub reference says `VelocityParallel` aligns particles parallel to their direction of movement and defines positive `Squash` as shrinking particles horizontally while growing them vertically. This proposal uses zero Squash because the image already has a long silhouette. The API documents `TextureContent` as an image `Content` property and `Emit()` for manual bursts, but its examples do not show this generated-image assignment on a ParticleEmitter. [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

## Compare before adopting

- Capture dark and light target surfaces at the gameplay camera. Check whether the thin tips survive downscaling and whether the motion direction reads correctly from the camera.
- Record the exact Studio/client build, target device, graphics level, API setting, and whether the generated `Content` assignment succeeded.
- Trigger the burst only from a confirmed impact result. It is presentation feedback, not a hit or damage authority.
- Reuse the image; do not allocate one per burst. Detach the emitter reference before destroying the `EditableImage`.
- If the feature or property assignment fails, choose the approved Beam/part fallback or the tested packaged image as a prototype. Keep the compatibility limits recorded.

**Back:** [[VFX Index]]
