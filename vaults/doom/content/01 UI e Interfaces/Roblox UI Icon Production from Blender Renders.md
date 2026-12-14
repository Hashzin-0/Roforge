---
tags: [roblox, ui, icons, blender, assets, production]
updated: 2026-11-01
sources:
  - https://docs.blender.org/manual/en/5.2/render/cameras.html
  - https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html
  - https://docs.blender.org/manual/en/5.2/render/output/properties/output.html
  - https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html
  - https://docs.blender.org/manual/en/5.2/files/media/image_formats.html
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/ui/labels
  - https://create.roblox.com/docs/reference/engine/classes/ImageLabel
  - https://create.roblox.com/docs/reference/engine/classes/ImageButton
  - https://create.roblox.com/docs/reference/engine/enums/ScaleType
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://docs.blender.org/api/5.2/bpy.types.Image.html
---
# Roblox UI Icon Production from Blender Renders

Use a Blender render when the icon should show the actual 3D item, such as a tower, pet, weapon, or collectible. Keep one camera, framing rule, light rig, color workflow, and export format across the icon family. The numeric recipe below is a production starting point for this vault, not a Roblox or Blender requirement. The exact shop/index reference clip is still missing, so these settings do not establish a visual match to that unseen UI. See [[Icons and UI Image Assets]] and [[UI Reference Evidence and Layout Measurement]].

## Reusable catalog camera and light rig

Prepare each model at a named `IconAnchor` or origin with its front facing the shared camera. Use a square orthographic camera, angled about 30° down and 35° around the front from a three-quarter view. Blender's Orthographic Scale sets the apparent projected size without perspective convergence, which makes a repeated catalog view easier to compare. [Blender cameras](https://docs.blender.org/manual/en/5.2/render/cameras.html)

For each object, measure its projected width and height from the selected view. Set Orthographic Scale so the larger projected dimension fills about 78% of the square frame; leave roughly 11% safety margin on each side. In a square orthographic composition this is a practical frame rule: `Ortho Scale ≈ projected maximum dimension / 0.78`. Check tall/long silhouettes by eye so the padding protects their ends and does not shrink them far below other cards. Keep scale consistent for items whose display size should compare as catalog pieces; normalize unusually large or small objects only when their UI function calls for equal icon prominence.

Use one simple three-light setup:

| Light | Placement and relative power | Job |
|---|---|---|
| Key | Large Area light, upper-left/front at about 45°; `1.0` reference power | Read the main toy shape and top planes |
| Fill | Broad front/right Area light at about `0.45` of key power | Keep dark faces legible without flattening the model |
| Rim | Small rear/side Area light at about `0.25` of key power | Separate the far edge from transparent space |

Keep the model's toy paint mostly matte, starting around roughness `0.55`; use a small gloss contrast only where plastic/metal is part of the item identity. Avoid a floor plane, text, price, rarity label, or decorative glow inside the icon render. Build those in Roblox UI so they remain readable, localizable, and separate from catalog identity.

### Catalog camera variants

The `35°` azimuth / `30°` downward general catalog rig above is a reusable baseline, not a universal camera. The toy-room tower art brief now defines a target-specific `45°` azimuth / `29.5°` elevation camera with an exact area-light rig and `11/12/13` orthographic-scale comparisons. The steeper azimuth may show the train's side and front more evenly; the general 35° option shows more of the front face. These are framing hypotheses, not measured wins. Keep each four-icon family on one shared camera and light setup; do not mix the variants in a single target's card row without a same-size comparison. See [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]].

## Render a transparent square PNG

1. Set Render dimensions to `512 × 512`, resolution percentage `100%`, and output file format `PNG`.
2. Set output color to `RGBA` so PNG stores red, green, blue, and alpha. Use `8-bit` for the on-screen UI master unless a specific compositing step requires more precision; Blender documents RGBA channels and 8-bit use for on-screen graphics. [Blender output](https://docs.blender.org/manual/en/5.2/render/output/properties/output.html) · [Image formats](https://docs.blender.org/manual/en/5.2/files/media/image_formats.html)
3. Enable transparent film in the render engine so the world background is transparent. Do not use a colored world background as part of the icon. [Eevee Film](https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html)
4. Use the same display, view transform, exposure, and light setup for the whole family. Start with sRGB display and AgX, then compare a saturated red/yellow swatch against the target UI; Blender says AgX rolls off highlights and can desaturate highly exposed colors. Lower exposure/highlight intensity before raising saturation. Save the final PNG with the scene's render color management applied. [Displays and views](https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html) · [PNG color management](https://docs.blender.org/manual/en/5.2/files/media/image_formats.html)
5. Save both the editable `.blend` source and a production PNG with stable names, such as `tower_button_popper_icon_v001.blend` and `TOWER_BUTTON_POPPER_v001.png`. Increment the version when composition, model, or palette changes; do not overwrite the only source.

Before importing, inspect alpha over white, black, light gray, and the actual card background. Roblox's ImageLabel reference warns that transparent pixels become black on upload and recommends alpha blending to avoid a dark fringe when scaled. The documentation does not specify a Blender export toggle or a universal repair recipe, so treat the post-import, scaled preview as required evidence; if a fringe appears, correct the source image/alpha treatment, create a new version, and check it again. Use a clean silhouette edge and avoid tiny semitransparent glows that produce a halo. [ImageLabel](https://create.roblox.com/docs/reference/engine/classes/ImageLabel) · [ImageButton](https://create.roblox.com/docs/reference/engine/classes/ImageButton)

For a repeatable comparison, preview the transparent PNG over `#FFFFFF`, `#000000`, `#808080`, and the actual card background. After the authorized import, use the same four backgrounds in Studio with a square ImageLabel: `BackgroundTransparency = 1`, `ImageColor3 = #FFFFFF`, `ImageTransparency = 0`, and `ScaleType = Fit`. Check at `128 × 128`, `64 × 64`, and `48 × 48` pixels; record `IsLoaded`, scale, background, and whether any dark/light fringe is visible. Blender's `Image.alpha_mode` API documents `STRAIGHT` as the default for Image data blocks and PNG as a common straight-alpha format, while `PREMUL` associates RGB with alpha and is natural for render/OpenEXR data. This API fact does not prove the final render-to-PNG-to-Roblox import path's edge handling. Keep the export's alpha mode as an observed property and compare the imported result; do not claim either setting is a universal fix. [Blender Image API](https://docs.blender.org/api/5.2/bpy.types.Image.html) · [ImageLabel](https://create.roblox.com/docs/reference/engine/classes/ImageLabel)

## Bind the render to the right UI item

Maintain a small asset table keyed by the stable server/catalog ID:

| Field | Example |
|---|---|
| Catalog key | `TOWER_BUTTON_POPPER` |
| Source model / scene | `ButtonPopper.blend`, `IconCameraRig` |
| PNG file | `TOWER_BUTTON_POPPER_v001.png` |
| Uploaded image ID | Set after the approved image import |
| Creator/owner | User or group that owns the asset |
| Revision / background check | `v001`, white/black/card checked |

Do not key the UI by row index, tower display name, or a changing array position. On the render widget, use a square `ImageLabel`/`ImageButton`, `UIAspectRatioConstraint.AspectRatio = 1`, `ScaleType = Enum.ScaleType.Fit`, `BackgroundTransparency = 1`, and neutral white `ImageColor3` so the source colors are not unintentionally tinted. Keep name, price, rarity, owned/locked state, and action text in separate UI objects. [ScaleType](https://create.roblox.com/docs/reference/engine/enums/ScaleType) · [Size modifiers](https://create.roblox.com/docs/ui/size-modifiers)

Roblox Studio's Importer accepts `.png` images for image labels and gives an imported image a unique asset ID. Record that ID in the catalog asset table and verify it loads in the intended experience; an image asset ID is a reference to a Roblox asset, not the local filename. If the image is not loaded or was declined, display a deliberate silhouette/fallback and preserve the card's dimensions and text. `ImageLabel.IsLoaded` and `ImageButton.IsLoaded` expose image load state. [Importer](https://create.roblox.com/docs/studio/importer) · [Text and image labels](https://create.roblox.com/docs/ui/labels) · [ImageButton](https://create.roblox.com/docs/reference/engine/classes/ImageButton)

For the toy-room tower shop, keep the four icon renders consistent and identifiable at small size: button popper's button/nozzle, block lobber's cube/arc, bubble blower's bubbles, and toy train's carriage/aura. These are art briefs based on the target's roles, not existing assets or final approved designs. For the separate reference-guided Shop/Pet Index/Settings target, wait for its video before claiming the images, crop, color, or layout match what was shown.

Use [[Workflow - Produce and Verify a Roblox UI Icon from Blender]] before a later authorized render/import pass. This research guide does not create or upload the icon assets. For Studio's creator, moderation, and publishing requirements, follow the current asset workflow only when the project is authorized to import or publish.

**Back:** [[UI Index]]
