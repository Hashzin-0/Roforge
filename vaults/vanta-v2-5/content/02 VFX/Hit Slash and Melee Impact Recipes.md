---
tags: [roblox, vfx, combat, hit, slash, melee]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/effects/trails
  - https://create.roblox.com/docs/resources/weapons-kit
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/Trail
  - https://create.roblox.com/docs/reference/engine/classes/Attachment
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
---
> [!tip] Updated guide: [[Anime Combat VFX Guide (2026)]]
# Hit, Slash, and Melee Impact Recipes

Build combat feedback in layers that read in order: weapon motion, contact flash, small directional particles, then a short fade. The hit effect should confirm a real gameplay event; it must not decide whether damage happened. Keep validation in the combat system and trigger visuals after the hit result is known. See [[Combat, Hitboxes, and Guns]].

## Short melee slash

1. Put two `Attachment` objects across the blade, one near each edge. Their spacing sets the Trail width. [Trails](https://create.roblox.com/docs/effects/trails)
2. Enable the `Trail` only across the active part of the swing animation. Start with `Lifetime = 0.25` seconds and a `Transparency` NumberSequence that becomes fully clear at the end; treat this as a tuning starting point.
3. Add a small particle burst at the blade tip on the impact marker, not on every animation frame. Start with `Emit(3)` and short `Lifetime = 0.15–0.3` seconds; tune to the weapon speed and camera distance.
4. Use a contrasting thin texture for the trail and a short, bright impact texture for particles. Keep both smaller than the target's readable silhouette.

Roblox's weapons kit uses 3 hit particles as its default and supports hit particles tinted by the struck part color; these are useful initial references, not universal balance values. [Weapons kit](https://create.roblox.com/docs/resources/weapons-kit)

## Hit impact

- Spawn the contact effect at the confirmed hit position and orient it to the surface normal when the texture is directional.
- Use one quick flash, a few sparks traveling away from contact, and an optional small ring or decal. Do not stack several long-lived opaque puffs over the target.
- For slash trails, put the two attachments far enough apart to cover the blade but avoid including the hand or hilt. Reduce lifetime if the arc obscures the next attack.
- For surface marks, align a bullet hole or scorch effect to the surface normal. Roblox's weapons kit uses `AlignHitMarkToNormal = true` by default for marks that sit flat against a surface. [Weapons kit](https://create.roblox.com/docs/resources/weapons-kit)

## Timing guide

These are starting windows to tune in the actual animation, not Roblox timing requirements:

| Layer | Starting duration | Purpose |
| --- | ---: | --- |
| Contact flash | 0.04–0.08 s | Make contact immediate |
| Sparks | 0.15–0.30 s | Show direction and force |
| Trail segment | 0.20–0.35 s | Preserve a readable swing arc |
| Optional smoke or dust | 0.30–0.60 s | Add weight without hiding the target |

Use animation markers to line up effect and sound with the contact frame. See [[Animation Index]], [[Roblox ParticleEmitters Beams and Trails]], and [[Workflow - Build a Layered Roblox VFX Asset]].

## Compact contact spark recipe

Use this as the minimum no-upload spark for a confirmed melee, projectile, or bullet impact. It is a shape/readability starting point, not a damage indicator or engine limit.

| Layer | Exact proposed setup | Role |
|---|---|---|
| Contact star | Texture `rbxasset://textures/particles/sparkles_main.dds`; `Rate = 0`; `Enabled = false`; call `Emit(1)`; lifetime `0.04–0.08 s`; `Brightness = 2`; warm-white tint | One instant contact point. Brightness 2 is an unverified starting value. |
| Directional streaks | Texture `rbxasset://textures/particles/SquareParticle.png`; `Orientation = VelocityParallel`; `Squash = 3`; `Rate = 0`; `Enabled = false`; call `Emit(3)`; `Speed = 14–22`; `Lifetime = 0.15–0.30 s`; `Drag = 4–6`; `Acceleration = (0, -30, 0)`; `SpreadAngle = Vector2.new(85, 85)`; `LightEmission = 1`; warm gold-to-orange tint | Read as a few short directional splinters rather than a cloud. All values are recipe starting values. |

For an upload-free alternative that avoids depending on the packaged contact-star path, see [[Runtime-Generated Contact Star Particle Recipe]]. It supplies an exact four-point alpha formula and a separate one-particle setup; the image and `TextureContent` assignment remain untested.

For a generated tapered streak alternative, use [[Runtime-Generated Directional Streak Particle Recipe]]. It starts from a 128×128 mask and a proposed three-particle `VelocityParallel` setup.

Put both emitters on an impact Attachment and orient it from the impact data. For a nearly vertical floor hit, check from the overhead gameplay camera; for a wall/character hit, rotate the Attachment so the streaks cross the view without firing directly into the camera. `EmissionDirection` is a parent face; on an Attachment, rotate the Attachment itself when its local axis needs to follow the surface. [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) · [Attachment](https://create.roblox.com/docs/reference/engine/classes/Attachment)

Keep this stack to one star plus three streaks. If the star washes out pale surfaces, lower its `Brightness` again or shift it amber; if streaks look like a continuous line, lower `Emit(3)` to `Emit(2)` or lower speed/size. Do not put smoke or an unverified ring on top. Trigger from the confirmed result; cancel/round cleanup stops related Trails/Beams and releases the impact attachment. [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService)

Use [[VFX Preview Stage and Capture Recipes]] to capture the same burst on dark and pale backgrounds, then verify in Play motion at the real event timing. A still only proves one visible frame; the Brightness correction and the cross-screen direction remain proposals.

**Back:** [[VFX Index]]
