---
tags: [roblox, vfx, particle, waterfall, mist, rainbow, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/projects/assets
---
# Waterfall Mist and Rainbow Particle Recipe

The Creator Hub waterfall sample layers a radiating mist plume, a slower rising plume, and a faint camera-facing rainbow around the plunge-pool impact. The page provides detailed values, but several prose descriptions conflict with their numeric assignments, and its Rainbow emitter parent name is unclear. This note keeps source values separate from the likely hierarchy correction. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Shared hierarchy and assets

Create `Workspace/Mist`. Add a Part named `BaseMist`, angle and scale it so its top face points away from the densest cascade impact, then add a ParticleEmitter named `Mist`. Duplicate `BaseMist` as `RiseMist`; its child emitter remains named `Mist`. Orient the duplicate so its top face points skyward. The tutorial gives no exact Part coordinates, dimensions, or anchoring/collision values. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

Both mist emitters use `rbxassetid://16830667309`; the rainbow uses `rbxassetid://16828911033`. These are uploaded asset IDs, not packaged `rbxasset://` paths. Ownership, availability, image channels, and current appearance were not inspected. [Assets and URI schemes](https://create.roblox.com/docs/projects/assets)

## BaseMist values

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://16830667309` |
| `Color` | `(0, RGB 171, 244, 255)` → `(0.339, RGB 251, 254, 255)` → `(1, RGB 255, 255, 255)` |
| `Size` | `(0, 8, envelope 0)` → `(1, 10, envelope 0)` |
| `Transparency` | `(0, 1, envelope 0)` → `(0.0971, 0.8, envelope 0.0625)` → `(1, 1, envelope 0)` |
| `ZOffset` | `2` |
| `Lifetime` | `NumberRange.new(0.5, 1)` seconds |
| `Rate` | `20` particles/second |
| `Rotation` | `NumberRange.new(-360, 360)` degrees |
| `RotSpeed` | `NumberRange.new(-50, 50)` degrees/second |
| `Speed` | `NumberRange.new(35, 50)` studs/second |
| `SpreadAngle` | `Vector2.new(25, 25)` |
| `Acceleration` | `Vector3.new(-10, -25, -10)` studs/second² |
| `Drag` | `1.5` |

The tutorial's lifetime prose says `500` and `100` milliseconds. The numeric property assignment `0.5, 1` means 500–1,000 milliseconds; keep the numeric range and flag the prose error. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)

## RiseMist inherited values and overrides

`RiseMist` duplicates the `BaseMist` Part, so its child emitter keeps BaseMist's `Texture`, `Color`, `Transparency`, `ZOffset`, `Rotation`, `SpreadAngle`, and other unchanged settings. The tutorial explicitly changes the following values on the child emitter:

| Property | RiseMist value |
|---|---|
| `Size` | `(0, 20, envelope 1)` → `(1, 25, envelope 5)` |
| `Lifetime` | `4` seconds |
| `Rate` | `3` particles/second |
| `RotSpeed` | `NumberRange.new(-10, 10)` degrees/second |
| `Speed` | `25` studs/second |
| `Acceleration` | `Vector3.new(0, 0, 0)` studs/second² |
| `Drag` | `1` |

The tutorial prose says the size goes from 20 to 20 studs, but its Command Bar assignment sets 20 to 25, with envelopes 1 and 5. The table preserves the actual command values and labels the prose mismatch. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Rainbow emitter

Add a Part named `RainbowPart` slightly above the mist holders. The tutorial then says to insert a ParticleEmitter into `Rainbow`, but it has not created a Part or Attachment with that name. Current guidance requires a ParticleEmitter parent to be a BasePart or Attachment. **Likely correction, inferred from the preceding steps:** parent the `Rainbow` ParticleEmitter to `RainbowPart`. Keep this correction separate from the tutorial's original wording. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://16828911033` |
| `Size` | `25` studs |
| `Transparency` | `(0, 1, envelope 0)` → `(0.497, 0.363, envelope 0.05)` → `(1, 1, envelope 0)` |
| `Lifetime` | `NumberRange.new(2, 4)` seconds |
| `Rate` | `0.25` particles/second |
| `Rotation` | `-20` degrees |
| `Speed` | `0` studs/second |
| `Drag` | `1` |
| `LightEmission` / `LightInfluence` | `1` / `0` |
| `Orientation` | Not set in the property list; the tutorial describes the layer as camera-facing. The current default is `FacingCamera`. |

The tutorial's Rainbow Lifetime prose says 200–400 milliseconds, but its numeric property range is 2–4 seconds. The current API defines Lifetime in seconds, so preserve the numeric range and flag the tenfold prose mismatch. The source also says LightEmission hides the texture's black background; that visual result has not been checked because the uploaded image's channels were not inspected. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

At steady emission, `Rate × Lifetime` estimates about 10–20 BaseMist particles, 12 RiseMist particles, and 0.5–1 Rainbow particles. These are planning ranges, not measured counts. All three Rates are below the current 100/s mobile per-emitter limit; large transparent particles and overlapping layers still need device review. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters)

## Build order

1. Position and orient `BaseMist` away from the impact, then set its full documented emitter values. **Done when:** the source geometry is adapted to the target map and every property and sequence matches the table.
2. Duplicate the part as `RiseMist`, turn its top face skyward, and change only the listed values on its child `Mist` emitter. **Done when:** inherited values remain intact and the RiseMist overrides match the table.
3. Add `RainbowPart` above the other holders and place the `Rainbow` emitter under it as the labeled, likely hierarchy correction. **Done when:** the emitter has a valid BasePart/Attachment parent and the inference is recorded in the build notes.
4. Set the rainbow properties, then make all holder Parts transparent. **Done when:** no holder geometry shows and the source's four Lifetime/parent/size ambiguities remain explicit.
5. Inspect plume height, rainbow visibility, overlap, and quality-level behavior from the target camera. **Done when:** low/high graphics captures and any measured adjustments are saved; no untested result is marked passed.

## Limits

- Exact holder coordinates and dimensions are not published; target geometry is unmeasured.
- The source has three explicit prose/value mismatches and an unclear Rainbow parent. The suggested `RainbowPart` correction is an inference, not a tutorial setting.
- Current asset ownership, alpha channels, appearance, and target device cost are unverified. No Studio scene, test, or screenshot was made.
- See [[VFX Preview Stage and Capture Recipes]] and [[Workflow - Build a Layered Roblox VFX Asset]].

**Back:** [[VFX Index]]
