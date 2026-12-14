---
tags: [workflow, roblox, vfx, editableimage, texture]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/EditableImage
  - https://create.roblox.com/docs/reference/engine/classes/AssetService
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/projects/assets
---
# Workflow - Generate a No-Upload Roblox VFX Texture

## Goal

Prepare a small runtime-generated four-point contact star, directional streak, glow, ring, crescent, or soft-puff smoke image, keep an asset-free fallback ready, and verify appearance without claiming a target build that was not run.

## Tools

- Roblox Studio when this future build is authorized
- `AssetService`, `EditableImage`, `buffer`, and a supported image `Content` property
- [[VFX Texture Creation for Roblox Effects]] for the 128×128 radial alpha formulas
- [[Runtime-Generated Soft Smoke Particle Recipe]] for the five-puff Gaussian mask and proposed plume settings
- [[Runtime-Generated Contact Star Particle Recipe]] for the four-point alpha formula and proposed impact-emitter settings
- [[Runtime-Generated Directional Streak Particle Recipe]] for the tapered-streak mask and proposed motion-aligned burst
- [[VFX Preview Stage and Capture Recipes]] for the two-background stage and capture labels
- [[Built-In Roblox Texture Evidence Inventory]] for observed textures and their evidence limits

## Steps

1. Choose the smallest shape needed: four-point contact star, directional streak, soft glow, full ring, camera-space crescent, or soft-puff smoke. For a star, use [[Runtime-Generated Contact Star Particle Recipe]]; for a streak, use [[Runtime-Generated Directional Streak Particle Recipe]]; for smoke, use [[Runtime-Generated Soft Smoke Particle Recipe]]. Record color tint, display size, camera alignment, and whether the effect is a HUD image, a world sprite, or a particle. **Done when:** the intended context and silhouette are explicit.
2. Confirm the experience has an approved plan for EditableImage. Published experiences fail by default until Mesh / Image APIs are enabled, and Roblox says to review its terms before enabling them. Do not toggle this setting as part of research or an unapproved build. **Done when:** the setting state and decision owner are recorded, or the effect is routed to the Beam/part fallback.
3. Create one 128×128 image with `AssetService:CreateEditableImage({Size = Vector2.new(128, 128)})`. Handle `nil` as a memory-budget failure; use a static fallback rather than retrying in a loop. **Done when:** creation returns an image or a logged fallback is selected.
4. Fill a 128×128 RGBA buffer from the chosen radial, four-point star, tapered-streak, or Gaussian-puff formula, with white RGB and per-pixel alpha, then write it once with `WritePixelsBuffer`. Use the exact formula in [[Runtime-Generated Contact Star Particle Recipe]] or [[Runtime-Generated Directional Streak Particle Recipe]] as needed. **Done when:** the buffer dimensions equal `128 × 128 × 4` bytes and transparent pixels have alpha 0.
5. Wrap the image using `Content.fromObject(image)` and assign it to the selected image content property. For `ParticleEmitter`, use its image `TextureContent` property; for a preview, use `ImageLabel.ImageContent`. **Done when:** Studio renders the generated image in the intended object without an uploaded image asset, or the unsupported property is recorded and a fallback is chosen.
6. Reuse the generated image for matching effects and avoid changing displayed EditableImages every frame. When the effect is removed, detach references before destroying the image; confirm cleanup behavior in the future Studio run. **Done when:** the content has a documented owner/lifetime and is not repeatedly allocated or updated without a budget.
7. Capture the image over the light and dark halves of the stage, then inspect gameplay-sized front and side views. **Done when:** the saved captures are labeled Edit static preview or Play timing capture and record camera, image size, and texture formula.
8. For the star, compare with `sparkles_main.dds`; for the streak, compare with `SquareParticle.png`; use the same emitter and camera fixture for each texture pair. For the ring, compare with the 16-segment part ring; for the crescent, compare with the no-texture Beam pair; for smoke, compare with the square-looking built-in observation and a static transparent texture. **Done when:** the chosen look is readable from the actual gameplay camera and does not hide the target or UI.
9. Verify the experience setting, memory behavior, low/high graphics levels, and target device only in the planned authorized build. **Done when:** the notes contain the exact build/device/quality and observed result, or each remains explicitly untested.
10. Update the texture inventory with build context and alpha evidence only after examining the actual channel or controlled edge behavior. **Done when:** the new evidence is distinguished from appearance-only observations and linked to its source capture.

## Quality checks

- Runtime-generated images are not described as uploaded or persistent assets.
- The published-game Mesh / Image API setting is checked before relying on the feature; it is not changed by this workflow without authorization.
- The image dimensions stay at or below 1024×1024, and `nil` creation is handled.
- RGBA buffer bytes are ordered red, green, blue, alpha; alpha 0 is transparent and 255 is opaque.
- The test includes both light and dark backdrops and actual gameplay-scale framing.
- A successful API call or Edit preview is not described as published-game support, target-device proof, or visual approval.
- If EditableImage is unavailable, the Beam crescent or segmented-part ring is used with its known shape limits.

## Pitfalls

- Enabling EditableImage changes experience security settings and does not itself prove that the result is appropriate for every target device.
- An authored alpha formula is not verified until it is rendered and checked at the intended size.
- A ring sprite can become an oval when stretched or appear flat edge-on; use camera-facing composition and compare the gameplay camera.
- A texture shown by an ImageLabel may not match a ParticleEmitter's appearance or replication behavior.
- The generated contact-star formula and ParticleEmitter.TextureContent assignment are proposals; the alpha value follows the formula, while the displayed edge needs Studio verification.
- The soft-smoke puff mask and ParticleEmitter `TextureContent` assignment are proposed; the Creator Hub references do not show that exact generated-image particle setup.
- Do not infer texture alpha from a `_main` suffix or a square-looking render. Inspect the channel or record alpha as unknown.
- Destroying an image still referenced by visible content can invalidate the effect; detach first and verify the lifecycle in Studio.

## Lessons from tests


**Back:** [[Workflow Index]]
