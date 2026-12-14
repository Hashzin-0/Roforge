---
tags: [roblox, blender, fbx, gltf, export]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/art/blender
  - https://create.roblox.com/docs/art/modeling/export-requirements
  - https://create.roblox.com/docs/studio/importer
  - https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html
---
> [!tip] Updated guide: [[Blender to Roblox Pipeline Guide (2026)]]
# FBX and glTF Export Settings

For a new Roblox prop workflow, use the Roblox Blender settings as the starting preset, then validate the imported preview. Roblox recommends FBX for access to the full 3D import feature set, especially rigging and skinning. Studio also accepts `.gltf` and `.glb`. [Roblox Blender guide](https://create.roblox.com/docs/art/blender) · [Export settings](https://create.roblox.com/docs/art/modeling/export-requirements) · [Importer](https://create.roblox.com/docs/studio/importer)

## Blender project setup

- Scene units: `None`; rotation: `Degrees` for Roblox's stud-oriented modeling workflow.
- Keep geometry and object scale intentional. Apply transforms when the asset workflow requires it, then test pivots and animated parts.
- Use consistent forward/up conventions and check the Importer preview before accepting a batch.

## FBX starting settings for Studio

In Blender's FBX export panel:

1. Enable **Selected Objects** so cameras, lights, and references do not leak into the asset.
2. Set **Apply Scalings** to **FBX Unit Scale**.
3. Set **Forward** to **Z Forward** and **Up** to **Y Up** for the Roblox Blender guide's convention.
4. Set Path Mode to **Copy** and embed textures only when that is the chosen texture-delivery path.
5. Disable **Add Leaf Bones** for a Roblox rig. Disable **Bake Animation** for a static prop; enable and validate animation only for an animation export.

The FBX panel's exact labels may shift between Blender versions; compare against the official Roblox export guide. [Export settings](https://create.roblox.com/docs/art/modeling/export-requirements)

## glTF starting settings

Use Blender's glTF 2.0 export when you need a supported glTF interchange file. Choose `.glb` to package geometry and images together, or `.gltf` with its companion resources when a text descriptor and separate files suit the pipeline. Review the export material and image options; not every Blender material node or effect transfers. Import into Studio and inspect the result instead of assuming Blender's viewport equals Roblox's renderer. [Blender glTF manual](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) · [Roblox Importer](https://create.roblox.com/docs/studio/importer)

## Studio import preview

Start with `World Forward = Front`, `World Up = Top`, and `Scale Unit = Studs` for the Roblox Blender workflow. Use the preview to inspect scale, orientation, mesh names, warnings, pivot behavior, and texture assignments. Do not silently compensate for a wrong exporter preset with an arbitrary import scale; fix and document the source setting. [Roblox Blender guide](https://create.roblox.com/docs/art/blender) · [Importer](https://create.roblox.com/docs/studio/importer)

See [[Workflow - Create and Validate a Roblox Blender Asset]].

**Back:** [[Blender for Roblox Index]]
