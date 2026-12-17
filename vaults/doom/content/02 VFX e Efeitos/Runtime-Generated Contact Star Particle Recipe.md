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
# Runtime-Generated Contact Star Particle Recipe

Use this as a proposed no-upload four-point contact flash when a generated sprite is preferable to depending on a packaged texture path. It does not reproduce or inspect Roblox's `sparkles_main.dds` image. The mask and emitter settings are authored starting values; they have not been rendered or profiled in Studio.

The exact proposed built-in setup is in [[Hit Slash and Melee Impact Recipes]]. For the generated alternative, compare both textures under the same controlled fixture; do not describe the generated shape as visually matched until a capture supports that. [[Built-In Roblox Texture Evidence Inventory]]

## Build one 128×128 RGBA star mask

Create one 128×128 `EditableImage` and one `128 × 128 × 4 = 65,536`-byte RGBA buffer, which stores 16,384 pixels. For each pixel at `(x, y)` where both indices run from 0 through 127, sample its center:

```text
dx = (x + 0.5) - 64
dy = (y + 0.5) - 64
r = sqrt(dx*dx + dy*dy)
theta = atan2(dy, dx)
outerRadius = 10 + 43 * abs(cos(2 * theta))^8
alpha = round(220 * clamp((outerRadius - r) / 4, 0, 1))
```

This is a fourfold-symmetric radial boundary: the long tips reach radius 53 pixels, the diagonal valleys reach radius 10, and the 4-pixel outer band softens the edge. Sampling from pixel centers around `(64, 64)` leaves at least 10.5 transparent pixels to the canvas edge. Write `(255, 255, 255, alpha)` at byte offset `(y * 128 + x) * 4`; white RGB lets `ParticleEmitter.Color` tint the sprite. Alpha 0 is transparent and the mask's maximum alpha is 220. These are formula-defined output values, not a measured appearance result. The Creator Hub API documents `WritePixelsBuffer()` and shows four bytes per pixel with the alpha byte at offset `+3`. The math library documents the `sqrt`, `atan2(y, x)`, `cos`, and `abs` functions used in the mask formula. [EditableImage](https://create.roblox.com/docs/reference/engine/classes/EditableImage) · [math library](https://create.roblox.com/docs/reference/engine/libraries/math)

The generation pass can follow this fresh Luau pattern:

```lua
local AssetService = game:GetService("AssetService")
local created, starImage = pcall(function()
    return AssetService:CreateEditableImage({ Size = Vector2.new(128, 128) })
end)
if not created or not starImage then
    return nil -- select the documented fallback; do not retry in a loop
end

local pixels = buffer.create(128 * 128 * 4)
local function clamp01(value)
    return math.max(0, math.min(1, value))
end

for y = 0, 127 do
    for x = 0, 127 do
        local dx = (x + 0.5) - 64
        local dy = (y + 0.5) - 64
        local radius = math.sqrt(dx * dx + dy * dy)
        local theta = math.atan2(dy, dx)
        local outerRadius = 10 + 43 * math.abs(math.cos(2 * theta)) ^ 8
        local alpha = math.floor(220 * clamp01((outerRadius - radius) / 4) + 0.5)
        local index = (y * 128 + x) * 4
        buffer.writeu8(pixels, index, 255)
        buffer.writeu8(pixels, index + 1, 255)
        buffer.writeu8(pixels, index + 2, 255)
        buffer.writeu8(pixels, index + 3, alpha)
    end
end

starImage:WritePixelsBuffer(Vector2.zero, starImage.Size, pixels)
local starContent = Content.fromObject(starImage)
```

The `EditableImage` creation and pixel-write API are documented. Published experiences require the Mesh / Image APIs setting, and `CreateEditableImage()` can return `nil` when the device memory budget is exhausted. Check the setting only in a later authorized build; this research note does not change it. [AssetService](https://create.roblox.com/docs/reference/engine/classes/AssetService) · [EditableImage](https://create.roblox.com/docs/reference/engine/classes/EditableImage)

## Attach one short contact flash

Parent one `ParticleEmitter` to an existing impact `Attachment` at the contact point and reuse the generated image for that emitter's lifetime. The snippet assumes `impactAttachment` names that attachment. These proposed values keep the flash still and brief:

```lua
local emitter = Instance.new("ParticleEmitter")
local assigned, assignError = pcall(function()
    emitter.TextureContent = starContent -- proposed; generated-image assignment needs Studio verification
end)
if not assigned then
    emitter:Destroy()
    starImage:Destroy()
    warn("Generated contact-star TextureContent assignment failed:", assignError)
    return nil -- record the failure and choose a verified fallback
end
emitter.Rate = 0
emitter.Enabled = false
emitter.Lifetime = NumberRange.new(0.06, 0.08)
emitter.Speed = NumberRange.new(0, 0)
emitter.SpreadAngle = Vector2.new(0, 0)
emitter.Acceleration = Vector3.zero
emitter.Drag = 0
emitter.VelocityInheritance = 0
emitter.LockedToPart = false
emitter.Orientation = Enum.ParticleOrientation.FacingCamera
emitter.Rotation = NumberRange.new(0, 360)
emitter.RotSpeed = NumberRange.new(0, 0)
emitter.Size = NumberSequence.new(0.8)
emitter.Transparency = NumberSequence.new({
    NumberSequenceKeypoint.new(0, 0),
    NumberSequenceKeypoint.new(0.7, 0),
    NumberSequenceKeypoint.new(1, 1),
})
emitter.Color = ColorSequence.new(Color3.fromRGB(255, 235, 180))
emitter.Brightness = 1
emitter.LightEmission = 1
emitter.LightInfluence = 0
emitter.Parent = impactAttachment
emitter:Emit(1) -- call only for the confirmed impact presentation event
```

The API documents `ParticleEmitter.TextureContent` as `Content` and `Emit()` as a one-shot particle method. It does not give a ParticleEmitter-specific example assigning `Content.fromObject(EditableImage)` to `TextureContent`, so the assignment remains unverified. `ParticleEmitter.Transparency` here fades the particle near the end of its lifetime; it does not read or replace the image's alpha bytes. [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) · [Content](https://create.roblox.com/docs/reference/engine/datatypes/Content)

## Verify before choosing it

- Save light- and dark-background captures at the actual contact scale. Inspect whether the four tips survive downscaling and whether the core overwhelms the hit point.
- Record exact Studio version/build, device, graphics level, API-setting state, and whether `TextureContent` accepted the generated `Content` value.
- Keep the contact event tied to confirmed gameplay result data. A visual burst must not determine hit or damage authority.
- Reuse the generated image; do not allocate one per impact. Detach visible content before destroying the image, and verify cleanup in the later build.
- If EditableImage is unavailable or the generated texture property fails, use the approved Beam/part fallback or the existing built-in prototype while documenting its compatibility risk.

**Back:** [[VFX Index]]
