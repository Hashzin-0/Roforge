---
name: anime-3d-props-and-weapons
description: Build stylized anime 3D weapons, armor, props, and environment assets in Blender for Roblox. Enforces bold anime silhouettes, edge-catch bevels for hand-painted anime shaders, strict Roblox triangle/UV/pivot hygiene, and automated pre-export audits.
---

# Anime 3D Props, Weapons & Stylized Assets (Blender → Roblox)

Design and build stylized anime props, weapons, armor pieces, and world assets in Blender so they read unmistakably at Roblox third-person camera distance and pair seamlessly with `textura-pintada-anime`.

## 1. Anime Proportion & Silhouette Rules
Realistic CAD proportions look thin and invisible in Roblox third-person gameplay. Apply anime exaggeration intentionally:
- **Chunky, Tapered Silhouettes:** Widen weapon blades, guards, hilts, and prop trim by **15%–35%** compared to realistic scale; taper planes slightly (wider tips or flared guards) for dynamic energy.
- **Big-Medium-Small Readability:** 70% clean primary forms (rest space for painted shading), 20% secondary structural bands/guards/straps, 10% crisp focal accents (gems, runes, bolts). Never scatter micro-noise evenly across the whole mesh.
- **Edge-Catch Bevels:** Add intentional subtle bevels (`1–2 segments`, width scaled to asset size) on hard edges so the `Bevel` node in `textura-pintada-anime` catches bright, hand-painted anime edge highlights automatically.

## 2. Part Separation & Material Zones
Separate distinct gameplay/visual parts cleanly before export:
- **Opaque Painted Body:** Main mesh(es) baked with `textura-pintada-anime` (single clean UV layer `PaintUV`; delete default `UVMap` before FBX export so Roblox doesn't read the wrong UV channel).
- **Emissive / Glow Parts:** Separate `MeshPart`s for runes, energy cores, blade edges, or lanterns so Roblox can assign `Enum.Material.Neon` or dynamic `Color` tweens at runtime without re-uploading textures.
- **Optional Toon Outline:** If the game uses inverted-hull outlines, keep outline meshes in a separate non-colliding child or toggleable modifier (never bake outlines into the diffuse texture).

## 3. Pivot, Scale & Roblox Export Hygiene
- **Weapons:** Origin `(0, 0, 0)` at the **exact hand grip center**, blade/barrel pointing forward (`-Z` forward, `+Y` up).
- **Environment Props / Buildings:** Origin `(0, 0, 0)` at **bottom center** (`Z = 0` ground plane) so placement snaps cleanly to terrain/floors.
- **Transforms:** Always `Ctrl+A -> All Transforms` (`Scale = 1,1,1`, `Rotation = 0,0,0`).
- **Geometry Gate:**
  - Watertight (no open holes), **zero N-gons** (tris/quads only), outward normals (`Shift+N`).
  - Hard cap: `<= 20,000 tris` per `MeshPart`. Recommended targets:
    - Small prop / potion / coin: **200–800 tris**
    - Hero weapon / sword / staff: **1,200–4,000 tris**
    - Building / landmark centerpiece: **4,000–12,000 tris** (modular pieces sharing a texture atlas)
- **Export Format:** `.glb` / `.gltf` for static PBR props; `.fbx` (`FBX Unit Scale`, `Add Leaf Bones = OFF`, `Path Mode = Copy` + Embed Textures) for multi-part/rigged weapons or Roblox Open Cloud model upload.

## 4. Studio Optimization Checklist
- `CollisionFidelity`: `Box` or `Hull` for props/weapons (never `PreciseConvexDecomposition` on small items).
- `RenderFidelity`: `Precise` only for hero weapons held by the player; `Automatic` or `Performance` for world props.
- `CastShadow = false` on small clutter (`< 4 studs`) and glow/VFX sub-parts.
- Reuse `MeshID`s and use `SurfaceAppearance.AlphaMode = TintMask` + `SurfaceAppearance.Color` for rarity/element variants instead of duplicating textures.
