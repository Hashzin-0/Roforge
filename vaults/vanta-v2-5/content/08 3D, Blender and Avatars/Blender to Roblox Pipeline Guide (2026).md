---
tags: [guide, blender]
updated: 2026-11-07
sources:
  - https://create.roblox.com/docs/art/blender
  - https://create.roblox.com/docs/art/modeling/export-requirements
  - https://create.roblox.com/docs/art/modeling/specifications
  - https://create.roblox.com/docs/art/modeling/texture-specifications
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/art/characters/specifications
  - https://create.roblox.com/docs/art/accessories/specifications
  - https://create.roblox.com/docs/avatar/layered-accessories/specifications
  - https://create.roblox.com/docs/avatar-setup
  - https://create.roblox.com/docs/reference/engine/classes/SurfaceAppearance
  - https://create.roblox.com/docs/reference/engine/enums/AlphaMode.md
  - https://devforum.roblox.com/t/updating-marketplace-policy-for-heads/4301330
  - https://devforum.roblox.com/t/in-experience-build-a-texture-editableimage-support-for-surfaceappearance/3866947
  - https://devforum.roblox.com/t/client-beta-in-experience-auto-setup/3808484
  - https://devforum.roblox.com/t/increase-the-max-triangle-limit/4650221
  - https://osarch.org/2026/07/15/blender-5-2-lts-released/
  - https://devtalk.blender.org/t/2025-06-19-pipeline-i-o-module-meeting/41136
  - https://app.cinevva.com/guides/blender-5-for-game-artists
  - "[[FBX and glTF Export Settings]]"
  - "[[Characters and Creatures for Roblox]]"
  - "[[Custom Character and Creature Rigs]]"
  - "[[roblox-pipeline]]"
  - "[[blender-modeling]]"
  - "[[character-texturing]]"
  - "[[Topology Triangle Budgets and LOD]]"
  - "[[UV Textures PBR and SurfaceAppearance]]"
  - "[[Pivots Names and Studio Import Validation]]"
---
# Blender to Roblox Pipeline Guide (2026)

This guide takes a model from Blender into Roblox Studio: scene setup, FBX and glTF export, the Studio 3D Importer, mesh and texture limits, PBR with `SurfaceAppearance`, skinned rigs, and avatar bodies and clothing with cages and Avatar Setup. It merges six older vault notes and checks them against the Roblox and Blender docs as of 2026-11-07. Each researched claim links its source. "Unverified" means it was not confirmed this pass.

## 1. Blender version

| Item | Value | Source |
|---|---|---|
| Current LTS | Blender 5.2 LTS, released 15 July 2026, supported until July 2028 | [osarch](https://osarch.org/2026/07/15/blender-5-2-lts-released/) |
| Next release | 5.3 was planned for November 2026. Not confirmed as released. | unverified |
| Roblox's advice | "Download the latest version". No minimum version is given. | [Roblox Blender guide](https://create.roblox.com/docs/art/blender) |

Blender 4.1+ removed the Auto Smooth checkbox. Use Shade Smooth plus Mark Sharp. "Shade Auto Smooth" now adds a Smooth by Angle modifier. Set it to 180° if only marked edges should be hard. (From [[blender-modeling]].)

## 2. Scene setup

| Setting | Value |
|---|---|
| Scene → Units → Unit System | **None** |
| Rotation | **Degrees** |
| Working scale | 1 Blender unit = 1 stud |

Source: [Roblox Blender guide](https://create.roblox.com/docs/art/blender).

Before export: apply modifiers (Mirror, Solidify, Array, Curve, SubD), Ctrl+A all transforms, Shift+N for normals (Face Orientation all blue), Merge by Distance, delete loose geometry. Name pieces `<Limb>_<Piece>` or `Asset_Part` with no duplicate names. Reimport matches by name and path. (From [[blender-modeling]] and [[Pivots Names and Studio Import Validation]].)

## 3. FBX export (recommended for rigs and skinning)

Roblox recommends FBX for the full import feature set, especially rigs and skinning ([export settings](https://create.roblox.com/docs/art/modeling/export-requirements)).

| Panel | Setting | Value |
|---|---|---|
| Include | Limit to | **Selected Objects** |
| Path | Path Mode | **Copy**, plus **Embed Textures** on (the button next to Path Mode) |
| Transform | Apply Scalings | **FBX Unit Scale** |
| Transform | Scale | **1.0** (leave all other scale values at 1.0) |
| Transform | Forward / Up | **Z Forward** / **Y Up** |
| Armature | Add Leaf Bones | **Off** |
| Animation | Bake Animation | **Off**, unless this file carries one animation clip |

Sources: [export settings](https://create.roblox.com/docs/art/modeling/export-requirements), [Roblox Blender guide](https://create.roblox.com/docs/art/blender).

**If the import comes in about 100× too big**, use exactly one of these fixes ([Roblox Blender guide](https://create.roblox.com/docs/art/blender)):

1. Apply Scalings = FBX Unit Scale, all other scale values 1.0. This is the recommended fix and keeps the scale right when you bring the file back into Blender.
2. Export Transform → Scale = **0.01**. Studio gets the right size, but the file is tiny in other tools.
3. Scene Units → Unit Scale = **0.01**. This works with default export settings, but can break the camera and modifiers.

Never stack two fixes. Never fix a wrong export by guessing an import scale.

## 4. glTF / GLB and OBJ

- File → Export → glTF 2.0. Tick **Limit to Selected Objects**. Pick **.glb** to pack meshes and images into one file. glTF needs **no extra scale fix** ([Roblox Blender guide](https://create.roblox.com/docs/art/blender)).
- The importer accepts .fbx, .obj and .gltf/.glb. FBX and glTF both carry multiple meshes, PBR textures, cages, rigs, avatar parts, animation and vertex colours ([Importer](https://create.roblox.com/docs/studio/importer)).
- OBJ: use it for static meshes only.
- Blender 5.2's glTF exporter reportedly added meshopt compression ([cinevva guide](https://app.cinevva.com/guides/blender-5-for-game-artists), secondary source). Whether Studio reads meshopt-compressed files is **unverified**. Leave compression off.

## 5. Studio 3D Importer (File → Import 3D)

Defaults are from the [Importer docs](https://create.roblox.com/docs/studio/importer).

| Group | Setting | Default | Use |
|---|---|---|---|
| File General | Import Only As Model | On | Groups many objects into one Model |
| | Upload to Roblox | On | Gives a reusable asset id |
| | Import as Package | Off | |
| | Add to Workspace | On | |
| | Insert Using Scene Position | **Off** | Turn on when pieces must land where they sat in Blender |
| | Set Pivot to Scene Origin | On | |
| | Keep Zero Influence Bones | Off | |
| | Anchored | Off | Not applied to rigged meshes |
| | Uses Cage | On if cages are found | |
| Rig General | Rig Type | Best guess | R15, Custom or No Rig |
| | Rig Scale (R15 only) | — | Default (Classic), Rthro (Normal), Rthro Narrow (Slender) |
| | Validate UGC Body | — | Opens the result in Avatar Setup |
| File Transform | World Forward / World Up | **Front / Top** | |
| File Geometry | Scale Unit | **Studs** | |
| | Merge Meshes | Off | Joins all MeshParts into one |
| | Invert Negative Faces | Off | |
| Object | Use Imported Pivot | On | |
| | Make Double Sided | Off | Costs more to render |
| | Ignore Vertex Colors | Off | |

You can save presets ("Studio Default" and "Last Imported" ship with Studio). Read every warning in the preview. Check scale, facing, names, pivots and materials before you accept.

After import, on cosmetic pieces: `CanCollide`, `CanTouch` and `CanQuery` = false, `Massless` = true, `CastShadow` off on tiny pieces, CollisionFidelity Box. (From [[roblox-pipeline]], not re-checked.)

## 6. Mesh limits

| Limit | Value | Source |
|---|---|---|
| Triangles per mesh | **20,000** | [Specifications](https://create.roblox.com/docs/art/modeling/specifications) |
| Bone influences per vertex | **4** max | same |
| Bone transforms | scale 1,1,1; rotation 0,0,0; root at 0,0,0 | same |
| Root bone influence | none | [Body specs](https://create.roblox.com/docs/art/characters/specifications) |
| Animation per export | **1** track | [Specifications](https://create.roblox.com/docs/art/modeling/specifications) |
| Geometry | watertight, has volume, quads where possible, no n-gons | same |

The 20k cap is an import ceiling, not a performance target. No raise was announced in 2025–2026. A May 2026 DevForum request for 60k–200k got no official reply ([DevForum](https://devforum.roblox.com/t/increase-the-max-triangle-limit/4650221)). Split bigger meshes. Thin, skinny triangles can render badly, so avoid micro knife cuts. (From [[blender-modeling]].)

## 7. Textures and PBR

| Map | Format | Notes |
|---|---|---|
| Color / albedo | RGB 24-bit | Alpha use depends on `AlphaMode` |
| Normal | RGB 24-bit | **OpenGL** tangent space only |
| Roughness | 8-bit greyscale | |
| Metalness | 8-bit greyscale | |
| Emissive mask | 8-bit greyscale | Use with EmissiveStrength and EmissiveTint |

File types: .png, .jpg, .tga, .bmp. Maximum is **4096×4096**. Sizes by object size: 5×5 studs → 256², 10×10 → 512², 20×20 → 1024². [Texture specs](https://create.roblox.com/docs/art/modeling/texture-specifications). Marketplace bodies and accessories: **2048×2048** max, and bigger maps are downscaled ([Body specs](https://create.roblox.com/docs/art/characters/specifications)). Use one UV set per mesh, inside 0–1. Overlaps are allowed.

`AlphaMode` values ([AlphaMode](https://create.roblox.com/docs/reference/engine/enums/AlphaMode.md)):

| Value | Effect | Use |
|---|---|---|
| Overlay (0) | ColorMap drawn over the part's base colour by alpha | Custom skin tone: leave skin transparent |
| Transparency (1) | Alpha cuts the surface | Hair cards, lace |
| TintMask (2) | Alpha sets how much `SurfaceAppearance.Color` tints | Recolourable items |
| Opaque (3) | Alpha ignored | Solid surfaces |

Runtime: the map properties (ColorMap, NormalMap and the rest) are Plugin Security, so game scripts cannot swap them. `Color`, `AlphaMode`, `EmissiveStrength` and `EmissiveTint` have no security tag, so they look script-writable ([SurfaceAppearance API](https://create.roblox.com/docs/reference/engine/classes/SurfaceAppearance)). That is inferred from the tags, **not tested**. To build a new look at runtime, use `AssetService:CreateSurfaceAppearanceAsync` (see section 11).

Name maps `Name_ALB/_NOR/_RGH/_MTL` so reimport finds them. Painted cel-shading belongs in the colour map. Roblox does no toon lighting. (From [[UV Textures PBR and SurfaceAppearance]] and [[character-texturing]].)

## 8. Rigs for game characters and creatures

Pick one path:

| Path | When | How |
|---|---|---|
| Rigid shells on R6/R15 | TD units, StarterCharacters, blocky styles | One MeshPart per limb piece, `WeldConstraint` to the limb, `Massless`. R6 is about 5.2 studs tall. |
| Motor6D rig | Pose in the Studio Animation Editor | Parts joined by Motor6D. The root becomes `AssemblyRootPart`. `PrimaryPart` does not pick it. |
| Skinned mesh, Custom | Creatures and non-humanoids | Armature + weights, import with Rig Type = **Custom** |
| Skinned mesh, R15 | Must play standard R15 animations | R15 bone names, or Adaptive Animation with at least 15 joints mapped |

R15 skinned hierarchy: Root → HumanoidRootNode → LowerTorso → UpperTorso → Head / arms; LowerTorso → legs. Root and LowerTorso sit at 0,0,0. Advanced R15 adds up to **37 optional bones** (spine, chest, clavicles, HeadBase, fingers, toes). Each one must be skinned. A model with them needs a `HumanoidRigDescription`, plus a `DigitsRigDescription` per hand that has digit bones ([Body specs](https://create.roblox.com/docs/art/characters/specifications)).

## 9. Avatar bodies (Marketplace)

From [Body specs](https://create.roblox.com/docs/art/characters/specifications):

- **15 meshes** named `<Part>_Geo` (`Head_Geo`, `UpperTorso_Geo`, `LeftHand_Geo` …). Facing +Z, standing in +Y. I-, A- or T-pose. Transforms frozen, pivots at 0,0,0. Limbs capped.
- Material Plastic, Transparency 0, VertexColor 1,1,1. No scripts or extra Parts. Fully opaque.
- Attachments come from `_Att` meshes (`Hat_Att`, `Neck_Att`, `Root_Att` at 0,0,0 …). Head attachments must sit on the head surface.
- Bodies need `_OuterCage` only. Never delete cage vertices or change cage UVs.
- Each torso or limb part must fill at least 50% of its bounding box in front, side and back views.

| Asset | Max tris |
|---|---|
| Head (DynamicHead) | 4,000 |
| Torso (Upper + Lower) | 1,750 |
| Each arm (upper, lower, hand) | 1,248 |
| Each leg (upper, lower, foot) | 1,248 |
| **Total** | **10,742** |

| Bounding box (studs, W/L/D) | Min | Max |
|---|---|---|
| Head | 0.05 / 0.5 / 0.05 | 4 / 2 / 4 |
| Arm, leg | 0.05 / 0.5 / 0.05 | 4 / 4.5 / 4 |
| Torso | 0.05 / 0.65 / 0.05 | 4 / 4 / 4 |
| Whole body | 1 / 4 / 0.5 | 8 / 10 / 4 |

**Heads (2026 policy):** new heads need a cage, defined eye and mouth regions that blink and open, and at least **17 FACS controls** that show joy and sadness. Heads that were not updated went off sale on **27 Oct 2026**. Owners keep them ([DevForum](https://devforum.roblox.com/t/updating-marketplace-policy-for-heads/4301330)).

## 10. Accessories and layered clothing

| Type | Max tris | Texture | Cages | Source |
|---|---|---|---|---|
| Rigid accessory | 4,000 | 2048² | none | [Rigid specs](https://create.roblox.com/docs/art/accessories/specifications) |
| Layered accessory or clothing | 4,000 | 2048² | `_InnerCage` + `_OuterCage` | [Layered specs](https://create.roblox.com/docs/avatar/layered-accessories/specifications) |

- Layered clothing is at most **8×8×8 studs**, centred on its attachment. Eyebrows and eyelashes are 1.5×0.5×0.5 and must be bundled with a body or makeup asset.
- The outer cage starts as a copy of the inner cage. Edit only the outer one. Keep every cage vertex and UV.
- Skin to an R15 rig with at most 4 influences per vertex.
- Rigid accessories need at least one named attachment (`HatAttachment`, `HairAttachment`, `BodyBackAttachment` …). For an in-game item, wrap it in an `Accessory` with a `Handle` and call `Humanoid:AddAccessory()`.

## 11. Avatar Setup (auto-setup)

Avatar tab → Avatar Setup. Select a Model of MeshParts. Choose a preset: **Platform Avatar** (Marketplace, strict) or **Development Avatar** (NPCs and starter characters). Set each asset's type (Body, Layered, Rigid, Eye Layered), then press Set Up. It can take several minutes. It adds the R15 rig, skinning, FACS, cages, the 15-part split and attachments. Meshes over budget are decimated unless you turn off "Reduce triangle count" (Development preset). Use SurfaceAppearance, not TextureID. Delete any old `FaceControls` before running. [Avatar Setup](https://create.roblox.com/docs/avatar-setup)

## What changed / what's new in 2025–2026

- **Blender 5.0 (Nov 2025):** the C++ FBX importer (UFBX) became the default and the Python importer became legacy. Collada (.dae) was removed ([Blender I/O meeting](https://devtalk.blender.org/t/2025-06-19-pipeline-i-o-module-meeting/41136); release notes not fetched). The FBX **exporter** settings above did not change.
- **Blender 5.2 LTS (Jul 2026):** this is the version to standardise on. Its glTF meshopt compression is a secondary-source claim and is unverified for Roblox.
- **Runtime PBR (live since 26 Jan 2026):** `AssetService.CreateSurfaceAppearanceAsync` builds Color, Normal, Metalness and Roughness maps from EditableImage. It makes no mipmaps and uses no compression. It can use **up to 12× the GPU memory** of a Studio-made SurfaceAppearance ([DevForum](https://devforum.roblox.com/t/in-experience-build-a-texture-editableimage-support-for-surfaceappearance/3866947)).
- **In-experience auto-setup (client beta, Mar 2026):** `AvatarCreationService:AutoSetupAvatarAsync` rigs, skins and cages models at runtime. A matching accessory auto-setup is also in beta ([DevForum](https://devforum.roblox.com/t/client-beta-in-experience-auto-setup/3808484)).
- **Head policy and Auto-Setup (2026):** a decal-to-face conversion mode shipped 7 May 2026. Roblox began generating 3D heads automatically from 27 Aug 2026. Old heads went off sale 27 Oct 2026 ([DevForum](https://devforum.roblox.com/t/updating-marketplace-policy-for-heads/4301330)).
- **Unchanged:** 20k triangles per mesh, 4 influences per vertex, 4096² upload max, 2048² Marketplace max.
- The importer docs now list Keep Zero Influence Bones, Validate UGC Body and import presets. Their release dates are unknown.

## Where the older notes disagreed

| Topic | Older notes | Right answer |
|---|---|---|
| Max texture size | [[UV Textures PBR and SurfaceAppearance]] says 1024²; [[roblox-pipeline]] says 4096² upload | Both appear on the Roblox page. 4096² is accepted; 1024² is the sensible ceiling for a character or a 20-stud object; Marketplace caps at 2048². Which limit applies to SurfaceAppearance maps in practice is unverified. |
| Rig Type options | [[roblox-pipeline]] lists Default / Rthro / Rthro Narrow as rig types | Those are **Rig Scale** (R15 only). Rig Type is R15, Custom or No Rig, as [[Custom Character and Creature Rigs]] implies. |
| SurfaceAppearance at runtime | [[character-texturing]] says scripts can't change it | Maps can't be swapped. Color, AlphaMode and emissive settings look writable (inferred). Since 2026 you can build a new one at runtime. |
| `AlphaMode.Opaque` | [[character-texturing]] calls it beta | The enum page has no beta note now. |
| Axes | [[roblox-pipeline]] omits them | Z Forward / Y Up (Roblox Blender guide). The export-requirements page doesn't list axes, which is why the gap appeared. |
| Importer checkboxes | [[roblox-pipeline]] ticks Insert Using Scene Position and Anchored | Both are **off** by default. Turn them on per import; it is a choice, not a rule. |

## Go deeper

- [[FBX and glTF Export Settings]]
- [[Characters and Creatures for Roblox]]
- [[Custom Character and Creature Rigs]]
- [[roblox-pipeline]]
- [[blender-modeling]]
- [[character-texturing]]
- [[Topology Triangle Budgets and LOD]]
- [[UV Textures PBR and SurfaceAppearance]]
- [[Pivots Names and Studio Import Validation]]
- [[R6 and R15 Rig Compatibility]]
- [[Workflow - Create and Validate a Roblox Blender Asset]]
- [[Blender for Roblox Index]]
