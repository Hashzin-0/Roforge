> [!tip] Updated guide: [[VFX Engine Guide (2026)]]
# Roblox VFX engine facts (Creator Docs, read 2026-10-19)

> For effect recipes and production patterns (beats, hit flashes, damage numbers, shake, cutscenes, 2D sprite FX), use the `roblox-vfx` skill. This file holds the property facts and limits.

## Contents
1. ParticleEmitter
2. Flipbooks
3. Beam
4. Trail
5. Highlight
6. Camera and shake
7. Budgets
8. Sources

## 1. ParticleEmitter
- **Where it emits:**
  - Under a **BasePart**: particles spawn in the part's volume or `Shape`, aimed by `EmissionDirection`.
  - Under an **Attachment**: particles spawn at a point. Rotate the attachment to aim. Sphere and Cylinder shapes misrender on attachments.
- **`Texture`:** a PNG with alpha. A greyscale texture without alpha needs `LightEmission = 1`.
- **Appearance over life:**
  - `Color` is a ColorSequence.
  - `Size` and `Transparency` are NumberSequences with envelopes for randomness.
  - **Always fade transparency in and out** to avoid popping.
- **`Lifetime`:** a NumberRange, max **20 s**. **`Rate`:** max **400/s** per emitter (**100/s on mobile**).
- **Motion:**
  - `Speed` (NumberRange). Changing it doesn't affect particles already alive.
  - `SpreadAngle` (Vector2), `Acceleration` (gravity, wind).
  - `Drag` is the half-life of speed in seconds.
  - `VelocityInheritance`, `LockedToPart`, `TimeScale` (0–1, for slow motion).
- **`Orientation`:** FacingCamera, FacingCameraWorldUp, VelocityParallel (streaks and sparks), VelocityPerpendicular (ground rings).
- **`Squash`:** positive values make particles tall and thin. Use negative values for VelocityParallel streaks.
- **Lighting:**
  - `LightEmission`: 0 = normal blend, 1 = additive glow.
  - `LightInfluence`: 0 = unlit, so `Brightness` applies.
- **`ZOffset`:** pushes particles toward or away from the camera without changing their screen size. Use it to layer emitters (glow behind, sparks in front).
- **`Rotation` / `RotSpeed`:** NumberRanges in degrees.
- **Emission shape:** `Shape` (Box, Sphere, Cylinder, Disc), `ShapeStyle` (Volume or Surface), `ShapeInOut` (Inward = implode or charge-up), `ShapePartial`.
- **Bursts:** `emitter:Emit(n)` fires a one-shot burst. Keep `Rate = 0` on burst emitters. `:Clear()` removes live particles; `Enabled = false` lets live particles finish.

## 2. Flipbooks
- **Layout:** `FlipbookLayout` Grid2x2, 4x4 or 8x8 (64 frames on a 1024² sheet), or Custom via `FlipbookSizeX/Y`.
- **Mode:** `FlipbookMode` Loop, OneShot (spreads the frames over the particle's lifetime), PingPong or Random.
- **Framerate:** `FlipbookFramerate` max **30**. `FlipbookStartRandom` with framerate 0 gives a random static frame (variety from one sheet).
- **Pad each frame** to avoid bleeding.
- **Low-memory clients drop flipbooks**, so design a non-flipbook fallback look.

## 3. Beam
- **Shape:** a cubic Bézier between `Attachment0` and `Attachment1`.
  - `CurveSize0` pushes the curve along Attachment0's +X; `CurveSize1` along Attachment1's −X. **Rotate the attachments to shape the arc.**
- **Detail and width:** `Segments` (2 triangles each), `Width0`/`Width1`.
- **`TextureMode`:**
  - Wrap/Static: repeats every `TextureLength` studs.
  - Stretch: repeats `TextureLength` times.
- **Animated textures:** `TextureSpeed` scrolls the texture (lasers, energy).
- **Other:** `FaceCamera`, `LightEmission`, plus Color and Transparency sequences.
- **Uses:** lightning, lasers, tethers, wayfinding guides to objectives.

## 4. Trail
- **Width:** set by the distance between its two attachments. **Length:** set by `Lifetime`.
- **Over time:** `Color` and `Transparency` change across the trail's lifetime.
- **`TextureMode`:** Stretch, Wrap, or Static (stamps the texture in place, for footprints and tyre tracks).
- **Other:** `MinLength`, `MaxLength`, `WidthScale` (NumberSequence; taper), `FaceCamera`.
- **Sword slash:** attachments at the hilt and the tip. Enable the trail only during the active frames (animation markers). Lifetime 0.1–0.25 s.

## 5. Highlight
- **Limit:** **255** per client. Extra highlights are silently ignored, and disabled ones still use a slot.
- **Properties:** Fill and Outline Color/Transparency, `DepthMode` (AlwaysOnTop or Occluded), `Adornee`.
- **Cost:** the first visible highlight costs up to about 1 ms of GPU time on mobile, and cost scales with screen coverage.
- **Toggle properties instead of creating and destroying highlights**, because creating and destroying rebuilds geometry.
- **Don't nest highlighted objects.**
- **Uses:** hover targets, hit flash (white fill at 0 transparency for about 0.08 s), interactables.

## 6. Camera and shake
- **Scriptable camera:** set `Camera.CameraType = Scriptable` and drive `CFrame`. `FieldOfView` ranges 1–120 (default 70). Update `Focus` every frame.
- **Shake without fighting the default camera:**
  - Offset in `RenderStepped` with `BindToRenderStep("Shake", Enum.RenderPriority.Camera.Value + 1, fn)`. Multiply the camera's CFrame by a decaying noise rotation.
  - Or use `Humanoid.CameraOffset` for small positional bumps.
  - Use trauma-based shake: `shake = trauma²`, where trauma decays linearly.
  - **Respect `GuiService.ReducedMotionEnabled`.**
- **FOV kick:** +3 to +8 FOV on dash or impact, eased back over 0.2–0.4 s.

## 7. Budgets
- Spawn VFX **on clients**. The server sends only the event and its position.
- **Limits:** emitters at 400/s (100 mobile), Lifetime 20 s, 255 Highlights.
- **Textures:** 512² or less; tiny sparks at 64–128².
- **Overdraw is the real cost:** big, transparent, overlapping particles. Prefer more smaller particles, or a single mesh.
- **Pooling:** pool effect models and keep `Rate = 0` with `Emit()`. Avoid creating and destroying instances every hit.
- **Testing:** test at the lowest and highest graphics quality. Emitter property changes "can have a dramatic impact".
- **MicroProfiler:** particle cost shows under `Perform/Scene/UpdateView`.

## 8. Sources
- create.roblox.com/docs/en-us/effects/particle-emitters (B/I), /effects/beams (B), /effects/trails (B), /effects/highlighting (B), /workspace/camera (B)
- reference ParticleEmitter, Beam, Trail (I)
- Search for creator tutorials yourself; see `video-references.md`
