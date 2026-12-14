---
tags: [roblox, vfx, forcefield, shield, character, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/ForceField
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
---
# Roblox ForceField Character Shield Recipe

Roblox's `ForceField` class adds a built-in shield-style particle effect to a character. The current Creator Hub example sets `Visible = true`, parents the object to the character, and uses `FORCE_FIELD_DURATION = 15` before destroying it with `task.delay`. This is a native class effect, not a `ParticleEmitter` texture; the API lists `Visible` as its only direct property and publishes no image URI or alpha evidence. [ForceField](https://create.roblox.com/docs/reference/engine/classes/ForceField)

## Exact source setup

1. After the character exists, create an Instance of class `ForceField`. **Done when:** Explorer shows the object under the character Model. [ForceField](https://create.roblox.com/docs/reference/engine/classes/ForceField)
2. Set `Visible = true`, then parent the ForceField to the character. **Done when:** the built-in effect is enabled on the character rather than replaced by a custom particle layer. [ForceField](https://create.roblox.com/docs/reference/engine/classes/ForceField)
3. Use `FORCE_FIELD_DURATION = 15` only when matching the Creator Hub sample. **Done when:** the 15-second example value is kept distinct from any game-specific shield duration. [ForceField](https://create.roblox.com/docs/reference/engine/classes/ForceField)
4. Schedule `forceField:Destroy()` with `task.delay(duration, ...)`, matching the sample's cleanup pattern. **Done when:** the instance is removed after the chosen duration and character lifecycle cleanup is accounted for. [ForceField](https://create.roblox.com/docs/reference/engine/classes/ForceField)
5. For the built-in effect, account for rig placement: an R15 character emits it from `UpperTorso`; other rigs use `Torso`. **Done when:** the correct torso part exists in the target rig and the effect's overall appearance has been checked from the game camera. [ForceField](https://create.roblox.com/docs/reference/engine/classes/ForceField)

## Gameplay side effect

A ForceField is not visual-only. It protects a Humanoid from damage applied with `Humanoid:TakeDamage()` and protects BasePart joints from breaking due to an `Explosion`; directly changing `Humanoid.Health` does not use the `TakeDamage()` protection path. Use this class only when that protection behavior is intended. For a cosmetic-only shield, use a separate VFX layer and keep damage authority in the game's server-side combat system. [ForceField](https://create.roblox.com/docs/reference/engine/classes/ForceField) [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid)

## Limits

- The API exposes `Visible`, but no texture, color, size, rate, or alpha controls. The internal artwork and channel data are not identified.
- The 15-second value is an official sample constant, not a measured balance recommendation.
- No appearance, camera-angle, device-quality, replication, or damage-flow test was run.
- For a custom particle layer that cleans up with gameplay state, see [[Workflow - Build a Layered Roblox VFX Asset]].

**Back:** [[VFX Index]]
