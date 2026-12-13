---
tags: [roblox, vfx, fire, smoke, no-upload, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Fire
  - https://create.roblox.com/docs/reference/engine/classes/Smoke
  - https://create.roblox.com/docs/reference/engine/classes/Debris
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
---
# Roblox Fire and Smoke Class Torch Recipe

This source-backed torch recipe uses Roblox's built-in `Fire` and `Smoke` effect classes. These are not `ParticleEmitter` objects, and their class references do not publish texture URIs. The recipe therefore adds no `rbxasset://textures/` entry to [[Built-In Roblox Texture Evidence Inventory]]. The Creator Hub examples provide a useful no-upload starting point, but the actual effect and multiplayer behavior have not been captured in this vault. [Fire](https://create.roblox.com/docs/reference/engine/classes/Fire) [Smoke](https://create.roblox.com/docs/reference/engine/classes/Smoke)

## Torch holder

Use a BasePart as the torch head or flame origin and parent `Fire` and optional `Smoke` instances to that same Part. The Fire sample sizes the effect to the larger horizontal dimension; exact Part dimensions and placement depend on the target prop. This recipe uses the source formula rather than inventing one universal torch size. [Fire](https://create.roblox.com/docs/reference/engine/classes/Fire)

## Fire values

Create a `Fire` instance under the torch Part and set:

| Property | Creator Hub value |
|---|---|
| `Heat` | `10` |
| `SecondaryColor` | `Color3.new(1, 1, 1)` (white) |
| `Size` | `math.max(torchPart.Size.X, torchPart.Size.Z)` |
| `Color` | No override in the sample; retain the class default unless a separately tested tint is chosen |

`Heat` and `Size` are marked **Not Replicated** in the current Fire reference. Do not assume server-side property changes appear on every client; verify them in the intended client/server setup before using this for shared gameplay visuals. [Fire](https://create.roblox.com/docs/reference/engine/classes/Fire)

## Optional Smoke values

Create a `Smoke` instance under the same torch Part when a low-opacity dark plume is wanted. The Creator Hub sample finds a Fire object, then parents Smoke to that Fire's parent Part. It sets:

| Property | Creator Hub value |
|---|---|
| `Color` | `Color3.new(0, 0, 0)` (black) |
| `Opacity` | `0.15` |
| `RiseVelocity` | `4` |
| `Size` | `fire.Size / 4` |

The `Smoke` reference marks `Opacity`, `RiseVelocity`, and `Size` **Not Replicated**. Smoke is optional; no claim is made that its look blends with a custom torch style. [Smoke](https://create.roblox.com/docs/reference/engine/classes/Smoke)

## Build order

1. Select the intended torch BasePart and confirm its horizontal dimensions. **Done when:** the target part and its X/Z size are recorded; no map-independent world coordinates are assumed.
2. Add `Fire` under that Part and apply the three documented settings. **Done when:** `Heat = 10`, white `SecondaryColor`, and `Size = max(X,Z)` are set, with `Color` kept separate from the documented override.
3. Add sibling `Smoke` only if a plume is needed. **Done when:** its Color, Opacity, RiseVelocity, Size, and parent match the table and the effect does not obscure the torch silhouette in the target view.
4. Stop new emission by setting each class's `Enabled = false`, then remove it after existing particles expire. The Fire sample uses a `Debris` delay of `2` seconds; the Smoke sample uses `10` seconds. **Done when:** cleanup delay is recorded per effect and no removed object leaves an unverified persistent visual.
5. Check the effect from each intended client and gameplay camera. **Done when:** replicated behavior is verified, or the technique is explicitly treated as local-only decoration; no multiplayer claim relies only on the Studio property panel.

## Limits

- These class APIs do not expose a `Texture` property or packaged particle path; this note does not identify the hidden artwork or inspect its channels.
- Fire `Heat`/`Size` and Smoke `Opacity`/`RiseVelocity`/`Size` are marked Not Replicated. Their client presentation needs a multiplayer check before this is treated as a shared-effect recipe.
- Exact holder geometry, flame appearance, smoke silhouette, lighting, and device cost remain untested. No Studio scene, screenshot, or test was made.

**Back:** [[VFX Index]]
