---
tags: [roblox, ui, icons, assets]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/ui/labels
  - https://create.roblox.com/docs/reference/engine/classes/ImageButton
  - https://create.roblox.com/docs/studio/overview
---
# Icons and UI Image Assets

Make a small consistent icon family. Use a single silhouette language, stroke weight, lighting direction, and crop style. A 512×512 transparent PNG is a useful working canvas for square icons; export other sizes only when the use case needs them. This is a production recommendation, not a platform upload requirement.

## Asset paths

- **Blender render:** model a simple object, use an orthographic camera, soft key/fill/rim light, transparent background, and a tight square crop. Render a clean silhouette that survives small display sizes.
- **Code-drawn/vector art:** use clean shapes and limited colors; rasterize to the needed image format before importing.
- **Image tools:** create original icon art from a written brief, then inspect edges, transparency, and small-size readability before upload.
- **Studio:** import supported image formats through Studio's Importer or manage uploaded images in Asset Manager. `ImageLabel` displays an asset; `ImageButton` adds button behavior. [Importer](https://create.roblox.com/docs/studio/importer) · [Labels](https://create.roblox.com/docs/ui/labels) · [ImageButton](https://create.roblox.com/docs/reference/engine/classes/ImageButton)

## Image checks

1. Preview at intended size and at half size.
2. Test against both light and dark panels.
3. Check transparent edges for halos and unwanted background pixels.
4. Use `UIAspectRatioConstraint` or `ImageButton.ScaleType` so art is not stretched.
5. Add a text label or tooltip for an icon whose action is not obvious; do not rely on hover for touch users.
6. Confirm the uploaded asset loads in a published test and handle missing/moderated images gracefully.

Roblox supports different image scaling modes including fit, crop, tiling, and 9-slice behavior. [ImageButton](https://create.roblox.com/docs/reference/engine/classes/ImageButton) · [Studio Asset Manager](https://create.roblox.com/docs/studio/overview)

For a no-upload icon family built from ViewportFrame primitives and layered UI shapes, use [[Code-Only Cartoon Shop and Pet Icon Kit]] and follow [[Workflow - Build Code-Only Cartoon UI Icons]]. See [[Cartoon Simulator UI Style Recipe]] and [[UI Component Kit]].

For a complete Blender camera/light/alpha export and Roblox catalog-ID workflow, see [[Roblox UI Icon Production from Blender Renders]] and [[Workflow - Produce and Verify a Roblox UI Icon from Blender]].

For a browsable source collection and locally saved, size-limited files, see [[UI Resources Download Index]]. Its manifest preserves source URLs and per-file hashes; item-level reuse rights are not listed by the catalog.

**Back:** [[UI Index]]
