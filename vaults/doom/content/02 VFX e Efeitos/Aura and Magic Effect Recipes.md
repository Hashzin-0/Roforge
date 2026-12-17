---
tags: [roblox, vfx, aura, magic, abilities]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/effects/beams
  - https://create.roblox.com/docs/effects/trails
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/classes/Attachment
  - https://create.roblox.com/docs/reference/engine/enums/QualityLevel
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
> [!tip] Updated guide: [[Anime Combat VFX Guide (2026)]]
# Aura and Magic Effect Recipes

Magic effects need a clear charge, release, and cooldown read. Keep the main silhouette simple, then use small particles or a Beam to add motion. All values below are starting art values that need playtesting; they are not platform requirements.

## Character aura

1. Add one `Attachment` near the torso and one near the feet. Add a slow particle emitter at each point rather than one huge emitter around the whole character.
2. Set a low continuous rate (start around 4–8 particles/s per emitter), lifetime around 0.8–1.4 s, and speed near 0–2 studs/s for drifting motes.
3. Make the size grow slightly then fade using `Size` and `Transparency` NumberSequences. Use one shared monochrome texture tinted by a `ColorSequence`.
4. For a stronger rank or shield aura, add a short Beam loop or a sparse Trail around moving points. Avoid making the character outline wider than its body.
5. Turn off and clear effects when the ability ends or the character is removed.

### Bounded two-emitter aura recipe

For one local cosmetic aura, use exactly two small emitters at first: one body attachment and one foot attachment. Start each with `Rate = 4` particles/s, `Lifetime = NumberRange.new(0.8, 0.8)`, `Speed = NumberRange.new(0.8, 1.5)` studs/s, `SpreadAngle = Vector2.new(18, 18)`, `LightEmission = 0.35`, `LightInfluence = 0.5`, `LockedToPart = false`, and `VelocityInheritance = 0`. Use a small transparent dot/star texture already cleared for the experience. Suggested `Size` is `0.12 → 0.22 → 0.06` studs and `Transparency` is `0.15 → 0.35 → 1` over normalized lifetime. This gives a rough steady-state estimate of `2 emitters × 4 particles/s × 0.8 s ≈ 6–7 particles alive`; bursts and rate variance can change the actual count. It is a low-density starting budget, not measured performance. [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

Use one restrained color family and a visible icon or status label for the ability. A cool cyan aura may read on a dark map but disappear on a blue/bright map; a warm amber may disappear in sunlit sand. Capture it against the [[VFX Preview Stage and Capture Recipes]] dual background and the target gameplay environment before selecting the palette. Do not add a point light for each mote.

Only start the aura after the server says the ability/effect state is active. On stop, death, character removal, or round end, set `Enabled = false`, allow the short particles to expire, and clear/destroy the attachment after the effect owner no longer needs it. A client cannot declare ability acceptance from a local keypress. If Reduced Motion is enabled, replace a looping orbit/rotation with static color, silhouette, and a stable status cue; the effect should remain understandable without continuous motion. Current accessibility guidance includes the reduced-motion preference, and the client-server boundary guidance requires validation of client-triggered state changes. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Charged spell or ability

- **Charge (0.4–0.8 s):** use a small looping emitter with slow inward or orbiting particles. Keep the core visible through the character and environment.
- **Release (instant):** call `Emit()` for one flash burst and a smaller outward set. The official sample uses `Emit(10)` for a burst pattern, which is a useful starting point for a small effect. [ParticleEmitter reference](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)
- **Travel:** add a narrow Beam or a few particles on the projectile attachment. Keep the effect behind or around the aim point so it does not obscure the reticle.
- **Impact:** reuse the projectile impact pattern and color; expand one ring or puff, then fade. Do not keep charge particles running after release.

## Light and color

Use `LightEmission` for additive blending, not as a replacement for an actual world light. It changes the particle's blend with colors behind it. Layer two colors at most until the effect reads clearly on both dark and bright maps. [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters)

See [[Tools, Abilities, and Cooldowns]], [[Roblox ParticleEmitters Beams and Trails]], and [[Workflow - Build a Layered Roblox VFX Asset]].

**Back:** [[VFX Index]]
