---
name: universal-3d-art-styles
description: Universal multi-style 3D modeling, texturing, lighting, and art-direction router for Blender and Roblox Studio. Covers Realistic PBR, Stylized PBR, Low-Poly, Classic Studded, Voxel, PS1/Retro Horror, and Anime/Cel-Shaded. Use whenever starting a 3D asset, map, or game so the AI matches the project's exact visual style instead of defaulting to one aesthetic.
---

# Universal 3D Art Styles & Direction Router (Blender → Roblox)

Never force one aesthetic (such as anime or low-poly) across unrelated projects. Identify the project's **target art style** first, lock its geometry/material/lighting contract below, and hold every model, texture, VFX, and UI element to that same style.

## 1. Universal Style Matrix

| Style | Poly / Mesh Profile | Materials & Texturing | Roblox Lighting & Post-FX | Pair With |
|---|---|---|---|---|
| **1. Realistic PBR** | High silhouette accuracy, chamfered edges, real-world scale (`1 stud ≈ 0.28 m`), 2k–15k tris hero / 500–3k prop | Full PBR `SurfaceAppearance`: Albedo (no baked shadows), Roughness breakup (fingerprints/wear), Metalness, OpenGL `+Y` NormalMap | Unified Lighting / realistic sun angle, `Atmosphere` + `DepthOfField`, physically plausible `ExposureCompensation`, subtle `Bloom` | Realistic spatial acoustics (`AcousticSimulationEnabled`), foley SFX |
| **2. Stylized PBR / Semi-Realistic** | Bold readable forms, beveled edges, 70/20/10 detail hierarchy, 1.5k–8k tris hero | Hand-sculpted or baked curvature + subtle painted albedo + clean roughness variation (`0.4–0.8`), `TintMask` for variants | Warm key / cool fill `Ambient`, `ColorCorrection` (`Saturation +0.08`, `Contrast +0.05`), crisp shadows | Punchy layered VFX, stylized spatial SFX |
| **3. Anime / Cel-Shaded** | Exaggerated silhouette (+15–35%), tapered hair clumps, custom split face normals | Baked hand-painted `Emission` / matte PBR (`Roughness 0.75–0.95`), crisp edge-catch highlights, optional inverted-hull outlines | Cool tinted `OutdoorAmbient`, clean shadow steps, avoid harsh wet speculars | `textura-pintada-anime`, `anime-hair-3d-modeling`, `anime-3d-props-and-weapons`, `anime-cel-shading-and-outlines` |
| **4. Low-Poly / Flat-Shaded** | Faceted / hard-edged silhouettes, ultra-lean (`100–1,500 tris`), bold primary colors | Shared 16×16–256×256 color palette atlas or vertex colors, matte `SmoothPlastic` / low-detail `SurfaceAppearance` | Bright high-readability lighting, clean fog/skybox, high contrast against ground | Snappy arcade SFX, clean geometric particles |
| **5. Classic Roblox Studded / Retro** | Clean stud-grid alignment (`0.5 / 1 / 2 / 4` stud increments), blocky nostalgic proportions | `Plastic` / `SmoothPlastic` + authentic stud surfaces, crisp decals, zero noisy photoreal normal maps | Bright clear daytime or classic skyboxes, crisp readability | Retro/snappy UI & classic stingers |
| **6. Voxel / Blocky** | Strict integer voxel grid, greedy-meshed coplanar faces, zero diagonal z-fighting | Palette-indexed textures, crisp pixel-aligned UVs, `Roughness` matte (`0.8+`) | Clean directional shadows, strong bounce/ambient so dark crevices stay readable | Voxel particle bursts, crisp block foley |
| **7. PS1 / N64 / Retro Horror Lo-Fi** | Low vertex counts (`150–1,200 tris`), deliberate angular silhouettes, sharp silhouette contrast | Low-res textures (`64×64` to `256×256`), gritty baked ambient/vignette, limited color bit-depth feel | Heavy `Atmosphere` fog / short visibility, moody `PointLight`/`SpotLight` pools, dark desaturated `ColorCorrection` | Lo-fi `AudioDistortion` / `AudioFilter` band-pass, heavy `AudioReverb` |

## 2. Universal Hard Engine Rules (Apply to ALL 7 Styles)
Regardless of art style, every 3D asset going into Roblox MUST pass these non-negotiable checks:
- **Triangle cap:** `<= 20,000 tris` per `MeshPart` (`<= 4,000` for rigid UGC accessories; `<= 60,000 verts / 20,000 tris` for `EditableMesh`).
- **Topology:** Watertight, **zero N-gons** (tris/quads only), outward normals (`Shift+N`), `Ctrl+A -> All Transforms` applied.
- **Rigging:** Max **4 bone influences per vertex** (`Limit Total = 4`, `Normalize All`), root bone at `(0,0,0)` with zero weights, FBX `Add Leaf Bones = OFF`, `FBX Unit Scale`.
- **UVs & PBR:** Single clean UV layer on export (delete unused `UVMap` channels); OpenGL tangent-space NormalMaps (`+Y` green channel); `AlphaMode.Transparency` with `MeshPart.Transparency = 0` for hard cutouts (foliage/fences).
- **Performance:** Reuse `MeshID`s, share texture atlases/`MaterialVariant`s, `CollisionFidelity = Box/Hull` (avoid `PreciseConvexDecomposition` on props), `CastShadow = false` on small clutter (`< 4 studs`).

## 3. Style-Lock Protocol (Run Before Building)
1. Ask or read the project's **Style Bible** (pick 1 primary style from the table above — never mix Realistic PBR props with Flat Low-Poly characters unless intentionally surreal).
2. Lock **texel density**, **scale in studs**, **roughness range**, and **lighting preset** once per project.
3. Only load anime-specific skills (`textura-pintada-anime`, `anime-hair-3d-modeling`, `anime-cel-shading-and-outlines`) when the project's locked style is **Anime / Cel-Shaded**.
