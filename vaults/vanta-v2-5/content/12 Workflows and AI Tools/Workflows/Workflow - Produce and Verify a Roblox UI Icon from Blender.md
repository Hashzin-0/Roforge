---
tags: [roblox, workflow, ui, icons, blender, asset-pipeline]
updated: 2026-11-01
sources:
  - https://docs.blender.org/manual/en/5.2/render/cameras.html
  - https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html
  - https://docs.blender.org/manual/en/5.2/render/output/properties/output.html
  - https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/ui/labels
  - https://create.roblox.com/docs/reference/engine/classes/ImageLabel
  - https://create.roblox.com/docs/reference/engine/enums/ScaleType
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://docs.blender.org/api/5.2/bpy.types.Image.html
---
# Workflow - Produce and Verify a Roblox UI Icon from Blender

## Goal

Render a consistent transparent icon from a Blender 3D model, map it to a stable Roblox catalog key, and verify small-size presentation. This is a later-use workflow; do not publish or upload during the current research phase.

## Tools

- [[Roblox UI Icon Production from Blender Renders]]
- [[Icons and UI Image Assets]] and [[Roblox Asset Manifest Template]]
- Blender with a shared icon camera/light scene and the final tower/pet/prop source model
- Roblox Studio Importer, ImageLabel/ImageButton preview, and the target UI test matrix
- Target decision register and [[Workflow - Self-Check a Roblox Build]]

## Steps

1. **Confirm the item brief.** Record stable catalog ID, item role, front orientation, recognizable silhouette, and any user/source art constraints. **Done when:** the icon shows the correct item and no unseen reference details have been invented.
2. **Prepare the source.** Save a versioned `.blend`, set the model to the shared `IconAnchor`, and remove unwanted rig, floor, lights, and background objects from the catalog render collection. **Done when:** only the intended item and shared render rig appear in the active camera.
3. **Frame the icon.** Use the chosen catalog-family camera from the icon guide or the target's explicit art brief, then fit projected bounds to the safe-square margin. **Done when:** the active family camera, scale, and framing rule are recorded, and every icon in that family uses the same view with safe padding.
4. **Match the light and material rig.** Reuse the same family-specific key/fill/rim and color-management values from the icon guide or target art brief. **Done when:** the chosen preset is recorded once and silhouettes, top/side faces, toy colors, and edge highlights receive the same treatment without clipped colors.
5. **Render the master.** Set 512×512 at 100%, PNG RGBA, and transparent film. **Done when:** the saved PNG contains alpha, retains the color transform, and has the stable ID/version in its filename.
6. **Inspect the image file.** View the transparent PNG over `#FFFFFF`, `#000000`, `#808080`, and the actual card background; downsample to `128`, `64`, and `48` pixels. Roblox documents a black-transparent-pixel fringe risk and recommends alpha blending but does not prescribe a Blender export setting for it. **Done when:** the source review records the actual PNG alpha handling and no black halo, clipping, accidental background, unreadable detail, or incorrect object; any alpha-edge correction is saved as a new source revision.
7. **Record the asset mapping.** Add source `.blend`, PNG path, stable catalog ID, version, owner, import status, and eventual Roblox image ID to the asset manifest/catalog map. **Done when:** the UI lookup uses the stable ID and the file/asset has provenance.
8. **Import only when authorized.** Use Studio's Importer for the PNG, capture the resulting image asset ID, and associate it with the matching owner/experience. **Done when:** the imported image is available to the correct experience and the ID is recorded. Do not paste API keys into the vault.
9. **Bind the UI view.** Use square `ImageLabel` or `ImageButton`, `UIAspectRatioConstraint` of 1, `ScaleType.Fit`, and a transparent background. **Done when:** the image has no stretch/crop defect and text/price/status remain separate readable controls.
10. **Verify loading and fallback.** After the authorized import, put the icon on `#FFFFFF`, `#000000`, `#808080`, and the real card background with `BackgroundTransparency = 1`, white `ImageColor3`, `ImageTransparency = 0`, and `ScaleType = Fit`. Check at `128`, `64`, and `48` pixels, verify `IsLoaded`, and test missing/declined/slow-loading states. **Done when:** the right icon loads for its stable catalog ID without a dark/light fringe and the fallback preserves card layout when it does not; record each size, backdrop, and load result.
11. **Capture evidence and freeze the version.** Compare the item model to its icon in Studio and preserve screenshots, source revision, imported image ID, and matrix results. **Done when:** the asset manifest and run log identify the approved image revision and any unrun checks.

## Quality checks

- One camera, lighting, color transform, alpha/background handling, and crop rule spans the icon family.
- Each asset maps by stable item key and has a source file, revision, owner, and eventual Roblox image ID.
- ImageLabel/ImageButton is square and uses Fit or another intentional scaling rule; image colors remain untinted.
- Icon is identifiable at the smallest supported card size against actual card backgrounds.
- The correct item, source provenance, and any user's visual reference are distinguished from inferred design choices.
- Upload/import and moderation checks happen only in the later authorized build phase.

## Pitfalls

- Using perspective renders with different camera distances and producing inconsistent item scale across one catalog row.
- Framing each item by world size instead of projected visual bounds, so one tower appears tiny.
- Rendering the world background into the image, then trying to remove it with a UI tint.
- Transparent-edge black halos appearing after Roblox scales the uploaded icon.
- Relying on small baked text, color alone, hover-only cues, or a row index as identity.
- Replacing a missing/declined asset with a blank square or the wrong item's icon.
- Treating a Blender render as proof the 3D model, placement, or in-game icon is verified.

## Lessons from tests

**Back:** [[Workflow Index]]
