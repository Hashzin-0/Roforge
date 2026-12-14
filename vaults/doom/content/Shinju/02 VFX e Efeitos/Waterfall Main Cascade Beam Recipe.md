---
tags: [roblox, vfx, beam, waterfall, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls
  - https://create.roblox.com/docs/effects/beams
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/projects/assets
---
# Waterfall Main Cascade Beam Recipe

The main drop uses two overlapping Beam textures with different widths and speeds. Their distinct flow rates suggest depth and dispersion. This recipe covers `FastDrop` and its slower duplicate; the upstream taper is documented separately in [[Waterfall Edge Outflow Beam Recipe]]. The Creator Hub tutorial supplies exact values but leaves attachment positions, `TextureMode`, and one holder-visibility instruction unclear. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## MainDrop holders and attachments

1. In `Workspace`, create a Folder named `Cascades`.
2. Add block Parts `MainDropStart` and `MainDropStop` under `Cascades`.
3. Place `MainDropStart` at the cliff edge and `MainDropStop` beneath the plunge pool. Exact positions, dimensions, anchoring, and collision settings are not given.
4. Add one Attachment to each Part. The tutorial says the start attachment's yellow visual aid points away from the cliff; its stop instruction says “toward from the cliff,” which is unclear. It publishes no numeric attachment orientation. Current Beam guidance says attachment orientation affects rendered segments and curve direction, so inspect the Studio visual aids and fit them to the target map rather than inventing angles. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) [Beams](https://create.roblox.com/docs/effects/beams)

## FastDrop values

Add a Beam named `FastDrop` under `Cascades`; set `Attachment0` to the start attachment and `Attachment1` to the stop attachment.

| Property | Creator Hub value |
|---|---|
| `Texture` | `rbxassetid://16808804567` |
| `Width0` / `Width1` | `5` / `10` studs |
| `CurveSize0` / `CurveSize1` | `10` / `20` studs |
| `TextureSpeed` | `1.3` |
| `TextureLength` | `2` |
| `Color` | `(0, RGB 208,247,255)` → `(0.135, RGB 210,246,255)` → `(0.25, RGB 255,255,255)` → `(0.384, RGB 163,187,202)` → `(0.757, RGB 214,229,248)` → `(1, RGB 255,255,255)` |
| `Transparency` | `(0,1)` → `(0.115,0)` → `(0.835,0)` → `(0.881,0.994)` → `(1,1)` |
| `ZOffset` | `2` |
| `FaceCamera` | `true` |

**Segment resolution (current Beam API, not a tutorial assignment):** FastDrop has six Color keypoints and five Transparency keypoints. The Beam API requires at least `n - 1` segments for an `n`-keypoint sequence, so this recipe needs at least `5` segments for Color and `4` for Transparency; use `Segments >= 5` for both. The current Beam API sample uses `Segments = 10` as its default curve-resolution value, which clears both minimums. The waterfall tutorial does not set this property. `SlowDrop` inherits the same sequences and segment count when duplicated. [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

The tutorial does not assign `TextureMode`. Current Beam documentation says `TextureLength` repeats according to the mode: `Wrap` and `Static` repeat by beam length divided by `TextureLength`, while `Stretch` repeats `TextureLength` times across the beam. Do not assume the tutorial's intended repeat count; inspect the effective mode in the target build and record any deliberate override. [Beams](https://create.roblox.com/docs/effects/beams) [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

## SlowDrop overrides

Duplicate `FastDrop` as `SlowDrop`. It inherits the same attachments, texture, Color and Transparency sequences, curve sizes, `Width0`, and `FaceCamera` unless changed. The tutorial changes only:

| Property | SlowDrop value |
|---|---|
| `Width1` | `20` studs |
| `TextureLength` | `1.5` |
| `TextureSpeed` | `1` |
| `ZOffset` | `0` |

The intended effect is a broader, slower layer. Its appearance depends on the source asset, attachment setup, and target camera; this has not been visually checked. [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls)

## Holder visibility and build order

The tutorial ends this section by telling the builder to set every block Part in `Outflow` to `Transparency = 1`, even though `MainDropStart` and `MainDropStop` are in `Cascades`. This appears to repeat the previous section's folder name. **Likely correction, labeled as an inference:** set `Transparency = 1` on the `Cascades` holder Parts as well, then confirm no geometry shows through either Beam. Do not treat that correction as an explicit Creator Hub value.

1. Place and orient the two holders around the target drop, then add their Attachments. **Done when:** both endpoints follow the map geometry and the attachment visuals face the intended directions without relying on invented coordinates.
2. Configure `FastDrop` with the source values and both attachments. **Done when:** the first Beam spans the drop and every listed property/sequence matches this note and `Segments >= 5` is retained as an API requirement, not a tutorial assignment.
3. Duplicate it as `SlowDrop` and apply only the four overrides. **Done when:** inherited values, including `Segments`, remain equal to `FastDrop` and the four overrides match the table.
4. Inspect the effective `TextureMode`; test the holder transparency correction and make the two Beam sheets readable from the intended camera. **Done when:** the selected mode and any changes are recorded, both holders are invisible, and no claim of visual success relies only on the tutorial text.
5. Review low/high graphics quality and the target gameplay angle. **Done when:** labeled captures and any measured adjustments are saved; untested attachment geometry or texture appearance remains marked as unverified.

## Limits

- `rbxassetid://16808804567` is an uploaded asset ID, not a packaged `rbxasset://` texture path. Ownership, availability, channels, and current appearance were not inspected. [Assets and URI schemes](https://create.roblox.com/docs/projects/assets)
- Attachment positions, holder sizes, collision/anchor flags, the effective `TextureMode`, and target-device appearance need later build evidence.
- The source's “toward from the cliff” attachment phrase and its `Outflow` holder instruction are preserved as ambiguities; the suggested corrections are not source settings.
- No Studio scene, test, or screenshot was made.

**Back:** [[VFX Index]]
