---
tags: [guide, vfx]
updated: 2026-11-07
sources:
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/enums/ParticleFlipbookLayout
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/Trail
  - https://create.roblox.com/docs/reference/engine/classes/Highlight
  - https://create.roblox.com/docs/reference/engine/classes/EditableImage
  - https://devforum.roblox.com/t/client-beta-optimize-your-particle-animations-with-custom-flipbook-layouts/4005128
  - https://devforum.roblox.com/t/particles%E2%80%99-flipbook-release/2029388
  - https://devforum.roblox.com/t/let-there-be-unified-light-unified-lighting-is-fully-live/3401512
  - https://devforum.roblox.com/t/can-i-create-subtractive-blending-with-beams/889244
  - "[[Roblox ParticleEmitters Beams and Trails]]"
  - "[[VFX Performance Budgets and Cleanup]]"
  - "[[Particle Flipbooks and Sheet Animation]]"
  - "[[vfx-engine]]"
  - "[[Workflow - Map Measured Particles to Roblox Effects (Recreation Research)]]"
---
# VFX Engine Guide (2026)

This guide covers the Roblox engine side of effects: what ParticleEmitter, Beam, Trail and Highlight can do, their real limits, flipbooks, and how to keep effects cheap and clean. It merges five older notes and checks them against the Creator Hub docs as of 2026-11-07. Values marked **doc** come from the API pages. Values marked **pack** were measured in pro VFX packs, not promised by the docs. Values marked **start** are tuning starting points. For combat looks (slashes, hits, auras), use [[Anime Combat VFX Guide (2026)]].

## 1. Pick the right object

| You need | Use | Why |
|---|---|---|
| Sprites that spawn, move and die (sparks, smoke, flashes) | `ParticleEmitter` | Only object with Rate, bursts, speed and lifetime |
| A fixed link between two points (laser, tether, lightning, god ray) | `Beam` | Cubic curve between `Attachment0` and `Attachment1` |
| A ribbon behind something moving (blade, projectile, wing) | `Trail` | Records the path of two attachments |
| A glow or flash on a whole model | `Highlight` | Fill and outline over a model |

Do not carry particle settings over to Beams or Trails. Beams and Trails have no Rate, Speed or burst.

## 2. ParticleEmitter: properties that matter

| Property | Rule | Source |
|---|---|---|
| Parent | A `BasePart` emits from its volume or `Shape`, aimed by `EmissionDirection`. An `Attachment` emits from a point; rotate the attachment to aim. | doc [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters) |
| `Rate` | Particles per second while `Enabled`. Capped at **400/s per emitter on desktop, 100/s on mobile**. The property accepts higher numbers; the engine caps output. | doc [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters) |
| `Lifetime` | NumberRange, max **20 s** (higher is capped). 0 means nothing emits. | doc |
| `Emit(n)` | One-shot burst. Default count is **16** if you pass nothing. Keep `Rate = 0` on burst emitters. | doc [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) |
| `Enabled = false` vs `Clear()` | `Enabled = false` lets live particles finish. `Clear()` deletes them now. | doc |
| `Speed` | NumberRange, studs/s. Negative reverses direction. Changing it does not touch live particles. | doc |
| `SpreadAngle` | Vector2 degrees. One axis 360 = circle, both 360 = sphere. | doc |
| `Acceleration` | Vector3 in **world** space, studs/s². | doc |
| `Drag` | Seconds for a particle to lose half its speed. **Negative Drag makes particles speed up.** | doc |
| `WindAffectsDrag` | Follows `Workspace.GlobalWind`, only when `Drag > 0`. | doc |
| `VelocityInheritance` | 0 = none, 1 = match the parent's speed. | doc |
| `LockedToPart` | Live particles move with the parent. Use for auras on moving bodies. | doc |
| `TimeScale` | 0–1. 1 normal, 0.5 half speed, 0 frozen. Good for slow-motion moods. | doc |
| `Orientation` | `FacingCamera` (default), `FacingCameraWorldUp`, `VelocityParallel` (streaks), `VelocityPerpendicular` (flat rings, slash sprites). | doc |
| `Squash` | NumberSequence. **Positive = thinner and taller; negative = wider and shorter.** | doc |
| `ZOffset` | Studs toward (+) or away from (−) the camera. Sorts layers without changing screen size. | doc |
| `Rotation` / `RotSpeed` | Degrees and degrees/s, picked at spawn. Positive is clockwise. | doc |
| `Shape` | Box, Sphere, Cylinder, Disc. `ShapeStyle` Volume or Surface. `ShapeInOut` Outward, Inward (charge-up), or both. | doc |
| `ShapePartial` | Cylinder: top radius (0 = cone). Disc: inner radius (1 = rim only). Sphere: dome angle (0.5 = half dome). | doc |
| `TextureContent` | Content-typed twin of `Texture`. Setting it updates `Texture`. | doc |
| `LocalTransparencyModifier` | Hidden, client-only fade multiplier (0 = none, 1 = invisible). Does not replicate. | doc |

Sphere and Cylinder shapes misrender when the parent is an Attachment. Use a part parent for those. (Older note; not re-tested.)

### Light and colour

| Property | Doc rule | What packs actually do |
|---|---|---|
| `LightEmission` | 0 = normal blend, 1 = additive. No range is stated for particles. | Pro packs use **−40 to 2**. Negative values give dark, saturated "ink". Not documented; test before relying on it. |
| `LightInfluence` | **0–1 only**; outside is undefined. Default is **1 when inserted in Studio, 0 from `Instance.new()`**. | Effect particles are almost always **0** (19/19, 382/382, 970/975 in three packs). |
| `Brightness` | Scales emitted light **only when LightInfluence is 0**. | Median 5–15 in newer packs, up to 128 on peaks, 312 on tiny far sprites. |

Rule: set `LightInfluence = 0` on energy, then drive colour with `Brightness`. Keep `LightInfluence` 0.4–1 only for things that should look lit, like dust or sweets. A greyscale texture with no alpha needs `LightEmission = 1`.

### Starter recipes

| Effect | Values | Source |
|---|---|---|
| Spark burst | `Lifetime 0.6–1`, `Speed 40`, `Drag 8`, `LightEmission 0.4`, `SpreadAngle (360,360)`, `Rate 0`, `Emit(10)` | doc [burst lesson](https://create.roblox.com/docs/education/build-it-play-it-mansion-of-wonder/using-particles-for-actions) |
| Flat ring or slash sprite | `VelocityPerpendicular`, `Speed 0.001` (gives a facing; 0 gives none), constant Size | pack |
| Streak | `VelocityParallel` + Squash; tune sign against your texture | pack + doc |
| Debris that shoots out and stops | `Speed 150–380`, `Drag 7–17` | pack |
| Falling rain/snow over a map | flat box 0.001–1 stud thick, `EmissionDirection = Bottom` | pack |

## 3. Flipbooks

| Setting | Rule | Source |
|---|---|---|
| `FlipbookLayout` | `None`, `Grid2x2` (4), `Grid4x4` (16), `Grid8x8` (64), **`Custom`** | doc [Layout enum](https://create.roblox.com/docs/reference/engine/enums/ParticleFlipbookLayout) |
| `FlipbookSizeX` / `FlipbookSizeY` | Columns and rows, **1–64 each**, used only with `Custom` | [Custom layouts announcement, Oct 2025](https://devforum.roblox.com/t/client-beta-optimize-your-particle-animations-with-custom-flipbook-layouts/4005128) |
| Texture size | Grid layouts: square power of two, 8×8 to 1024×1024. Custom: **non-square and non-power-of-two allowed**. Must divide exactly by the grid or `FlipbookIncompatible` shows the error. | [2022 release](https://devforum.roblox.com/t/particles%E2%80%99-flipbook-release/2029388), [2025 beta](https://devforum.roblox.com/t/client-beta-optimize-your-particle-animations-with-custom-flipbook-layouts/4005128) |
| `FlipbookMode` | `Loop`, `OneShot`, `PingPong`, `Random` | doc |
| `OneShot` | Plays once across each particle's life. **Ignores `FlipbookFramerate`.** | doc |
| `FlipbookFramerate` | NumberRange, **max 30 fps** | doc |
| `FlipbookStartRandom` | Random first frame. With framerate 0 you get a random still frame per particle (variety from one sheet). | doc |
| `FlipbookBlendFrames` | true = crossfade, false = hard swap | doc |

**Default choice:** `Grid4x4` + `OneShot`. It is 423/483 flipbooks in one big pack and 233/233 in another.

**Sheet recipe:** 1024×1024 at 8×8 gives 128 px cells. Draw in order from top-left, keep the subject centred, pad each cell with clear pixels (mip filtering bleeds), export PNG.

**Low memory:** clients low on memory (old phones) **switch flipbooks off**. Design a still-frame fallback that still reads. Reuse sheets; fewer unique sheets cost less. [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters)

**Mesh flipbook (no particle):** swap a MeshPart or decal texture each step (`task.wait(duration / framerate)`). Preload every frame under a part in Workspace so frames do not flicker on first use. [Community breakdown, Apr 2025](https://devforum.roblox.com/t/serious-punch-recreation-creation-overview-part-3/3630207)

## 4. Beam

| Property | Rule (doc) |
|---|---|
| Shape | Cubic Bézier. `CurveSize0` pushes along Attachment0's +X, `CurveSize1` along Attachment1's −X. Rotate attachments to shape the arc. |
| `Segments` | Default 10. More = smoother. Colour and Transparency need at least n−1 segments for n keypoints. |
| `Width0` / `Width1` | Studs, linear taper. |
| `TextureMode` | Wrap/Static: repeats every `TextureLength` studs. Stretch: repeats `TextureLength` times. |
| `TextureSpeed` | Cycles per second. Positive runs 0→1, negative reverses. `SetTextureOffset(0–1)` jumps the scroll. |
| `LightEmission` | **0–1** (no negatives on Beams). |
| `LightInfluence` | Clamped 0–1. |
| `Brightness` | **0–10000**, default 1, works when LightInfluence < 1. |
| `FaceCamera` | Keeps it visible from any angle. |
| `ZOffset` | Studs toward the camera; stops Z-fighting when stacking beams on one pair. |
| Render | Beam and both attachments must be in Workspace. An unloaded texture draws a solid line, so preload. |
| Texture axis | The image's X axis runs **across** the beam. Put a line's core along Y or you get dashes. |

[Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

**Doc sample (curved sparkle link):** attachments 10 studs apart, `CurveSize0 2`, `CurveSize1 −2`, `FaceCamera true`, `Segments 10`, `Width0 0.2`, `Width1 2`, texture `rbxasset://textures/particles/sparkles_main.dds`, `Wrap`, `TextureLength 1`, `TextureSpeed 1`, white→cyan, `LightEmission 1`, `LightInfluence 0`, Transparency `(0,0) (0.8,0) (1,1)`. Beam Transparency is along the beam, not over time; tween it for a fade.

**Half-circle arc (pack):** attachments ±11.9 studs apart, `CurveSize0 = CurveSize1 ≈ 15.8`, `Segments 40–50`.

## 5. Trail

| Property | Rule (doc) |
|---|---|
| Width | Distance between its two attachments × `WidthScale` (NumberSequence, 0–1). |
| `Lifetime` | **0.01–20 s**, default 2. Also the time axis for Color and Transparency. |
| `MinLength` / `MaxLength` | Distance before a new segment; max length (0 = none). |
| `TextureMode` | Wrap (tiles), Static (stamps in place: footprints, tyre marks), Stretch. |
| `LightEmission` 0–1, `LightInfluence` 0–1, `Brightness` 0–10000 | Same rules as Beam. |
| `Clear()` | Removes segments now; also set `Enabled = false` to stop new ones. |

[Trail API](https://create.roblox.com/docs/reference/engine/classes/Trail)

**Sword trail start:** attachments at hilt side and tip, `Lifetime 0.1–0.25`, enable only during the active frames (animation markers). Taper with `WidthScale [0:1, 0.79:0.56, 1:0]` (pack).

## 6. Highlight

- **255 at once per client.** Extras are silently ignored. **Disabled highlights still use a slot**, so delete ones you no longer need. [Highlight API](https://create.roblox.com/docs/reference/engine/classes/Highlight)
- `DepthMode`: `AlwaysOnTop` or `Occluded`.
- Hit flash: white fill, `FillTransparency` to 0–0.6, back over 0.08–0.3 s.
- For flashes you repeat, toggle properties on a kept highlight instead of creating new ones. (Older note: first visible highlight can cost about 1 ms GPU on mobile; not re-verified.)

## 7. Budgets and cleanup

**There is no global particle cap in the docs.** Mobile limits are much lower, and wide rain hits limits fast. If far particles flicker, lower emitter height, Lifetime, Rate or covered area. [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters)

| Rule | Value |
|---|---|
| Particles alive (steady) | `Rate × mean Lifetime` (20/s × 0.5 s ≈ 10). Add bursts on top. An estimate only. |
| Real cost | Screen area and overlapping transparent layers (fill rate, overdraw), not count. |
| Textures | 512² or less; tiny sparks 64–128². |
| Lights | No PointLight per spark. A few short lights on key hits only. |
| Where VFX run | On clients. The server sends the event and position. |
| Pooling | Keep `Rate = 0` + `Emit()`. Reuse effect models; reset Enabled, Rate, colours before reuse. |
| End of effect | `Enabled = false`, wait for max Lifetime, then pool or destroy. `Clear()` only for instant removal. |
| Testing | Lowest and highest Editor Quality Level, plus a real phone, in the busiest fight. |
| Profiling | MicroProfiler: particle cost sits under `Perform/Scene/UpdateView` (older note). |

Set separate budgets for one weapon hit, one common ability, a full fight and ambient. A start value from the older studies: about 6–10 emitters per weapon hit. Measure the rest on your target phone.

## 8. Map measured footage to properties

| Measured | Property |
|---|---|
| Visible time | `Lifetime = NumberRange.new(min, max)` |
| Size over life | `Size` NumberSequence (time 0–1) |
| Colour over life | `Color` ColorSequence |
| Fade | `Transparency` (0 visible, 1 hidden) |
| Count | `Rate`, or `Emit(n)` for bursts |
| Launch speed and scatter | `Speed`, `SpreadAngle` |
| Spin | `Rotation` (start angle) vs `RotSpeed` (spin rate) |
| Slow-down / fall | `Drag`, `Acceleration` |
| Animated sprite | `FlipbookLayout`, `FlipbookMode` |

Mark anything hidden in the footage as `unverified`.

## What changed / what's new in 2025-2026

- **Custom flipbook layouts** (client beta, 13 Oct 2025): `FlipbookLayout = Custom` with `FlipbookSizeX/Y` 1–64, rectangular and non-power-of-two sheets. Example from the post: 4096×4096 as a 32×8 grid of 128×512 frames. **Warning:** old emitters with a flipbook layout set on a texture that used to be "incompatible" may start animating. Review them. `Custom` is now in the docs enum. [Announcement](https://devforum.roblox.com/t/client-beta-optimize-your-particle-animations-with-custom-flipbook-layouts/4005128) · [Enum](https://create.roblox.com/docs/reference/engine/enums/ParticleFlipbookLayout)
- **`TextureContent`** (Content type) now sits on ParticleEmitter, Beam and Trail. With `Content.fromObject(editableImage)` you can feed runtime-drawn textures. EditableImage max is **1024×1024**, memory is tight on clients, and published games must turn on "Allow Mesh / Image APIs". Whether ParticleEmitter accepts an EditableImage was not confirmed in the docs. [EditableImage](https://create.roblox.com/docs/reference/engine/classes/EditableImage)
- **Unified Lighting** (fully live 23 Jul 2025): `Lighting.Technology` is replaced by `LightingStyle` (Realistic or Soft) and `PrioritizeLightingQuality`. Future = Realistic + priority on. Hit PointLights and shadows now depend on these. [Announcement](https://devforum.roblox.com/t/let-there-be-unified-light-unified-lighting-is-fully-live/3401512)
- **Doc facts missing from the older notes** (date added unknown): negative `Drag` speeds particles up, `LightInfluence` defaults differ by creation method, and `LocalTransparencyModifier` exists on emitters, beams and trails.
- Unchanged and re-checked: 400/100 Rate cap, 20 s Lifetime, 30 fps flipbook max, 255 Highlights.

## Where the older notes disagreed

- **Squash sign.** The old engine fact sheet said "use negative for VelocityParallel streaks". The docs say positive makes particles taller and thinner. Packs stretch rain with +1 to +2. **Docs win:** start positive for long needles; negative only if your streak texture is drawn sideways. Check in Studio.
- **LightEmission range.** The measurement workflow called "max 1" doc-checked. That is true for Beams and Trails. For particles the docs give no range, and packs use −40 to 2. Both are right for their object.
- **Speed for flat sprites.** One study said Speed 0; the slash kits use 0.001. Use **0.001**: with zero velocity the sprite has no direction to face.
- **Pack values over the limits.** Packs set Rate 5,120–17,900 and Loop flipbooks at 52.8 fps. The docs cap these at 400/s and 30 fps, so those numbers do nothing extra.
- **Flipbook sizes.** Old notes said square grids only. Custom layouts (2025) lift that.

## Go deeper

- [[Roblox ParticleEmitters Beams and Trails]]
- [[VFX Performance Budgets and Cleanup]]
- [[Particle Flipbooks and Sheet Animation]]
- [[vfx-engine]]
- [[Workflow - Map Measured Particles to Roblox Effects (Recreation Research)]]
- [[Anime Combat VFX Guide (2026)]]
