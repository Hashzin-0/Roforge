---
tags: [roblox, vfx, flipbook, particles, texture]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/enums/ParticleFlipbookLayout
---
> [!tip] Updated guide: [[VFX Engine Guide (2026)]]
# Particle Flipbooks and Sheet Animation

A particle flipbook is one texture containing multiple animation frames. Roblox supports 2×2 (4 frames), 4×4 (16), 8×8 (64), or a custom grid using `FlipbookSizeX` and `FlipbookSizeY`. [Particle flipbooks](https://create.roblox.com/docs/effects/particle-emitters) · [Layout enum](https://create.roblox.com/docs/reference/engine/enums/ParticleFlipbookLayout)

## Make a sprite sheet

1. Choose a grid based on how much shape change the effect needs: 2×2 for a small variation, 4×4 for a short burst, 8×8 for more detailed motion.
2. Draw frames in playback order from top-left, keeping the subject centered and its scale consistent unless an intentional growth or collapse is part of the animation.
3. Add transparent padding between cells. Roblox notes that mip filtering can require extra spacing; preview in Studio for bleeding from neighboring frames.
4. Export a PNG whose pixel dimensions divide evenly into the selected grid. For example, a 1024×1024 8×8 sheet has 128×128 pixel cells.
5. Upload the sheet and set it as `ParticleEmitter.Texture`. Set the matching `FlipbookLayout` and choose a `FlipbookMode`.

## Playback

- `Loop`: repeats through the frames.
- `OneShot`: plays once across the particle lifetime. In this mode `FlipbookFramerate` does not apply; Roblox distributes frames across the lifetime.
- `PingPong`: plays forward and then backward repeatedly.
- `Random`: selects frames in random order, useful for subtle variations such as twinkles.
- For other modes, use `FlipbookFramerate` up to 30 frames per second and adjust `FlipbookBlendFrames` if frame blending suits the art.

Frame size must be an exact multiple of the grid layout. Check `FlipbookIncompatible` if Studio reports a layout error. [ParticleEmitter flipbook properties](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

## Budget and inspect

Animated custom textures consume memory. Reuse flipbook sheets across effects when possible; use fewer unique sheets or smaller dimensions for mobile. Roblox can deactivate flipbooks on low-memory clients. Test in Studio at low and high graphics quality and on a low-memory/mobile target. [Particle emitter guidance](https://create.roblox.com/docs/effects/particle-emitters)

See [[VFX Texture Creation for Roblox Effects]] and [[Roblox ParticleEmitters Beams and Trails]].

**Back:** [[VFX Index]]
