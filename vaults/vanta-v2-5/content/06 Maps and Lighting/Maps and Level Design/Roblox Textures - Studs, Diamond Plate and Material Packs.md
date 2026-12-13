---
tags: [textures, materials, studs, diamond-plate, materialvariant, verified]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/MaterialService
  - https://create.roblox.com/docs/reference/engine/classes/MaterialVariant
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/projects/assets
  - Resurface plugin source (5070921519) and local Fuse Machine rebuild inspection; historical project evidence, not a current availability guarantee
---
# Roblox Textures - Studs, Diamond Plate and Material Packs

The local texture/plugin observations below came from testing during a Fuse Machine rebuild. Those results are specific to that tested place/build and do not guarantee that an ID, permission, or plugin remains available now. Current Roblox material behavior is described in the official links above; recheck uploaded IDs in the target place before reuse.

## Stud surfaces (use these)
These were recorded as Roblox-uploaded surface texture IDs in the tested place. The **Resurface** plugin (asset 5070921519) applied each one as a `MaterialVariant` on Plastic for the visible faces in that local rebuild. Every listed variant loaded in that test; the result is not a guarantee for another experience, account, or client build. A `MaterialVariant` supplies texture maps to a base material; recheck current access before use. [MaterialVariant](https://create.roblox.com/docs/reference/engine/classes/MaterialVariant)

| Surface | ColorMap | NormalMap | StudsPerTile |
|---|---|---|---|
| Studs | `rbxassetid://10509831729` | `rbxassetid://10509831753` | 1 |
| Inlet | `rbxassetid://10509827175` | `rbxassetid://10509827228` | 1 |
| Universal | `rbxassetid://10509840768` | `rbxassetid://10509840812` | 2 |
| Weld | `rbxassetid://10509843977` | `rbxassetid://10509844001` | 2 |
| Glue | `rbxassetid://10509635556` | `rbxassetid://10509645465` | 1 |

- **Raised, chunky studs:** ColorMap and NormalMap together. This is what a fuse/tycoon machine shows on its back, sides and top.
- **Flat outline studs:** the ColorMap with **no** NormalMap. This is what the front faces show.
- **A part can hold only one variant.** To give one face a different stud look, lay a 0.05-thick skin part on that face.
- **Studs tile from the part's edge.** Give studded parts whole-stud sizes (2, 8, 10, never 2.3 or 2.68). Otherwise a cut-off stud row or column shows, and Vanta spots it straight away.
- **UI stud tile** (a pro dev's UI): `rbxassetid://87453408116432`. See a pro dev UI Breakdown - How the Simulator UI Is Built.

## Diamond plate
**Correction (tested 2026-11-01):** the big X/V groove look in the reference fuse machine is **not** Roblox's built-in `DiamondPlate`. With `Use2022Materials` on (it already was in the tested place), the built-in DiamondPlate renders as a fine, realistic tread pattern with a metallic sheen, which turns light grays copper-coloured. The reference game must use its own custom groove texture. None of the options below gives exactly that look:

| Option | Result |
|---|---|
| `MaterialService.Use2022Materials = true` | Selects the built-in material set introduced in 2022. It changes the built-in material appearance used across the place, so compare the full map and existing assets before enabling it. Roblox notes a performance penalty when legacy and user-generated terrain material encodings are mixed. This is one global style option, not a universal recommendation. [MaterialService](https://create.roblox.com/docs/reference/engine/classes/MaterialService) |
| Store "2022 material" variant IDs (DiamondPlate `10237720195` / `9438583222`, Metal `9920574687`, ...) | **Fail to load** (owner-locked). Don't use them. |
| Decal 880831963, image `rbxassetid://880831961` | Loads. A clean classic tread-plate pattern; the best of the decals, but it's realistic, not 2022 style. |
| Decal 7575305650, image `rbxassetid://7575305632` | Loads. Fine, busy, photo-real. |
| Decal 7442133775, image `rbxassetid://7442133698` | Loads. Fine, busy, photo-real. |
| Decal 95581975034161, image `rbxassetid://97751406676041` | Loads. Dark, low contrast. |
| Built-in `DiamondPlate` with `Use2022Materials` on | Fine realistic tread, not big grooves. Not a match. |
| Locally generated tile preview | **Closest match.** The tested tile (big recessed X/V bars on a light base, tinted per part) approximated the reference grooves in that project. Its source is not included in this vault. A local `rbxasset://` file is not a reusable uploaded asset; check the asset URI guide and import through an approved workflow before sharing across experiences. [Asset URIs](https://create.roblox.com/docs/projects/assets) |

## Avoid
- **Asset 85229443676916, "Materials Pack Variant 2022 Service Plastic Stud":** in the inspected copy, the pack included a `Runtime` server script and a large `ScreenBuilder` client script that created an overlay window. This is unexpected for a material-only pack; it was removed from the tested place. Audit scripts and descendants in every third-party package before use. This is a local inspection record, not a claim about the asset's current listing or owner.
- **Asset 105278801373290, "Vortex Texture Pack":** a plugin, not textures. It's a colour/material picker with five unrelated textures (galaxy, anime purple and similar). Its source still starts with a markdown fence, so it doesn't even compile.

## Gotchas
- **Decal ID ≠ image ID.** A `Texture` given a decal ID shows nothing. Resolve it with `InsertService:LoadAsset(decalId)` and read the Decal's `.Texture`, or try `id-1 … id-6` with `ContentProvider:PreloadAsync` until one returns Success.
- **`NormalId.Front` is the −Z face.** A camera on +Z sees `Back`.
- **A MaterialVariant with local `rbxasset://` maps doesn't render on parts.** Use a `Texture` per face for local previews.
- **Neon looks yellower under a warm ColorCorrection grade.** Set the colour cooler/greener than the target.

**Back:** [[Maps and Level Design Index]]
