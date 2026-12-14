---
tags: [roblox, vfx, explosion, projectile, combat]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/resources/weapons-kit
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/effects/beams
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/classes/Part
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
---
# Explosion and Projectile Effect Recipes

Separate the projectile's travel cue from its impact. A projectile can use an attachment ParticleEmitter for a short moving trail or a Beam for a visible connection; at impact, stop the travel layer and spawn a brief flash, directional debris/sparks, and an optional expanding smoke or ring layer. Roblox's weapons kit organizes these as shot, projectile, hit, sound, beam, and particle components. [Weapons kit](https://create.roblox.com/docs/resources/weapons-kit)

The visual can follow a locally drawn trajectory while the server owns collision and impact. Use [[Server-Owned Projectile Simulation and Client Presentation]] for that authority split and [[Workflow - Build and Verify a Server-Owned Projectile]] for later collision and cleanup verification.

## Projectile travel

1. Place an `Attachment` at the projectile rear and another at its front if using a Beam trail.
2. Use a narrow Beam or a few particles from the moving projectile. Set the beam's `Attachment0`/`Attachment1`; keep width and transparency low enough to preserve aim visibility.
3. Stop emitting or remove the trail when the projectile hits or expires. Do not leave trail emitters enabled on pooled projectiles between launches.
4. If the projectile is not visually represented by a moving mesh, keep its presentation as effect geometry; do not create extra physical parts just to draw a streak.

## Compact explosion stack

The following values are artist starting points to tune in Studio:

| Layer | Suggested start | Job |
| --- | --- | --- |
| Flash | One burst, 0.05–0.10 s lifetime | Mark the instant of impact |
| Sparks | 6–12 particles, 0.2–0.5 s lifetime, outward spread | Show impact direction |
| Smoke | 4–8 particles, 0.5–1.0 s lifetime, low speed, growing size | Give the blast weight |
| Ring | One thin expanding mesh or particle, 0.2–0.4 s | Show radius without filling the screen |

Anchor the effect at the confirmed hit point. Rotate directional bursts to the hit normal. Reduce count and size before increasing density; large overlapping transparent particles increase fill cost. Roblox recommends keeping particle rate low and notes the GPU cost of size and overdraw. [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters)

### No-upload segmented ring proposal

Until a real transparent ring texture or approved mesh exists, approximate the radius with a single loop of short flat `Part`s. This creates a visibly segmented toy/arcade ring, not a smooth shockwave. Do not call it tested.

1. Create `16` thin block segments around the ground-plane impact center. Set each `Anchored = true`, `CanCollide = false`, `CanTouch = false`, `CanQuery = false`, and `CastShadow = false`. Use `Enum.Material.SmoothPlastic`, proposed color `#FFC85A`, initial transparency `0.12`, and thin cross-section `0.06 × 0.04` studs.
2. For each equally spaced angle `theta = 2*pi*i/16`, place a segment center at radius `r`. Orient its long axis tangent to the circle and its thin axis upward. Use the derived chord length `0.92 * 2 * r * sin(pi/16)` studs; the `0.92` factor leaves a small visible gap between pieces. This is a mathematical layout recipe, not an engine property.
3. Start `r = 0.5` studs; expand to the accepted server `SplashRadius` over `0.28 s` with `Enum.EasingStyle.Quad` and `Enum.EasingDirection.Out`. Tween each segment's `CFrame`, long-axis `Size`, and `Transparency` from `0.12` to `1` together, then destroy or return the 16 parts to a local pool. The starting radius, factor, color, thickness, transparency, and duration are proposed values.
4. Trigger only after the server confirms an impact with splash. Use a stable event ID so duplicate/late impact messages do not create multiple rings. If the move has no meaningful gameplay radius, omit the ring or set a separately named cosmetic radius; never imply an unapproved damage range.

This is more geometry than a single ParticleEmitter, so keep it to one ring per event and profile concurrent explosions at the target's busiest moment. A lower-cost variant uses `8` segments with wider gaps; it may read as a dotted circle at close range and must be judged from the gameplay camera. For reduced motion, place a static, faint outline at its final server radius with no flash or expansion, and keep the accepted-hit/result cue in the HUD. Do not add rapid on/off flashing or a full-screen white frame. See [[VFX Preview Stage and Capture Recipes]] and [[VFX Performance Budgets and Cleanup]]. [Part](https://create.roblox.com/docs/reference/engine/classes/Part) · [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService)

## Tune by weapon class

- **Hitscan rifle:** tiny muzzle flash, a brief shot line or no visible tracer, and a small material-aware hit effect. The official weapons kit's default `NumHitParticles` is 3. [Weapons kit](https://create.roblox.com/docs/resources/weapons-kit)
- **Rocket or grenade:** visible moving projectile, short trail, clear contact flash, larger but brief smoke/debris layer. Keep the damage radius communicated separately from the art.
- **Cartoon magic projectile:** bright core and a few color-matched motes while traveling; use an expanding ring and a short color burst on impact.

The hit or explosion VFX never confirms damage by itself. Trigger it from the authoritative result and keep damage/radius in the gameplay code. See [[Combat, Hitboxes, and Guns]], [[Roblox ParticleEmitters Beams and Trails]], and [[Workflow - Build a Layered Roblox VFX Asset]].

**Back:** [[VFX Index]]
