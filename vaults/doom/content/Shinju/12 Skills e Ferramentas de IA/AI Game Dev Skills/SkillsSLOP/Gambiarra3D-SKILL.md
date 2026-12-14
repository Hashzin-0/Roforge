---
name: "Gambiarra3D"
description: "Dedicated Blender MCP 3D modeling skill credited to GambiarraApi for Roblox games. Enforces Blender-first full 3D modeling (reserving native Roblox Parts strictly for minuscule triggers/planes), delivering high-pixel voxel cartoon props and landmarks (cabins, volcanoes, portals, trees, crystals, windmills, arches), raised-stud voxel cartoon characters/pets with expressive pixel faces, and vivid flat-shaded cartoon world props. Includes a fast bmesh VoxelCanvas engine with exposed-face culling, 3D raised studs, nearest-neighbor burning-vivid color palette texturing, separate Neon emissive exports, multi-angle viewport QA verification, and seamless Roblox Studio .glb/.fbx import."
metadata:
  author: "GambiarraApi"
  version: "1.0"
---

# Gambiarra3D — Voxel & Cartoon 3D Modeling System for Roblox (`GambiarraApi`)

> **Credits:** Created and maintained by **GambiarraApi**. Built on top of `ahujasid/mcp-for-blender` (`blender-mcp`) and engineered specifically for high-retention, pixel-rich, burning-vivid cartoon Roblox 3D assets.

---

## MANDATORY LANGUAGE & BLENDER-FIRST LAWS

1. **USER LANGUAGE LAW (NON-NEGOTIABLE):**
   - Although this skill is authored in English for maximum technical precision, **ALWAYS reply to the user in the exact language the user writes in** (if the user writes in Portuguese, reply 100% in natural Brazilian Portuguese!).
   - Keep exported filenames clean ASCII (`LavaVolcano.glb`, `NinjaPanda.fbx`), while naming visible in-game labels/descriptions in the user's language.
2. **STRICT BLENDER-FIRST 3D RULE (ZERO CRUDE ROBLOX BLOCK MODELS!):**
   - **ALWAYS model every visible 3D asset in Blender (`mcp-for-blender`)** and export it to Roblox Studio (`.glb` for static props/landmarks/weapons, `.fbx` for rigged characters/pets/animations).
   - **ONLY build directly in Roblox Studio for minuscule / trivial non-visual utility primitives:**
     - ✅ Allowed in Studio: Invisible collision walls, invisible `ProximityPrompt` / zone trigger boxes, flat baseplate or flat ocean plane, flat `SpawnLocation`, or tiny 1-part floor waypoint markers.
     - ❌ **FORBIDDEN to build out of Roblox Parts when Blender MCP is connected:** Characters, pets, NPCs, meme creatures/brainrots, trees, palms, pines, cabins, houses, windmills, volcanoes, portals, arches, crystal clusters, sandcastles, beach umbrellas, chairs, crabs, host pods, docks, boats, balloons, chests, eggs, swords, bats, katanas, shop booths, or decorative props!
3. **MANDATORY VISUAL QA BEFORE EXPORT (NEVER SHIP UNVERIFIED MODELS!):**
   - You MUST visually inspect **every single model** in Blender using `get_viewport_screenshot` from **multiple angles** (Front 3/4, Back/Side 3/4, and Face/Detail close-up) BEFORE exporting `.glb`/`.fbx`!
   - If the silhouette looks sparse, blocky-lazy, washed out, floating, or has inverted normals — **fix it in Blender immediately and re-verify** until it looks crisp, dense, vibrant, and ready for a front-page Roblox game!

---

## SECTION 0 — THE 3 FAITHFUL VISUAL STYLE PILLARS

Every 3D model created with `Gambiarra3D` follows one of three cohesive, high-saturation **Pixelated / Voxel / Cartoon Roblox** styles derived directly from front-page visual benchmarks:

### Pillar 1 — High-Density Pixelated Voxel Landmarks & Environment Props (Default for Landmarks, Nature, Biomes & Structures)
- **Dense Micro-Voxel Craft:** Model at rich voxel grid density (**`24×24×28` up to `48×48×64` voxels** per landmark — NEVER crude 4-cube low-res blobs!). Every roofline, tree bough, volcano ridge, coral branch, and crystal facet has crisp stepped pixel silhouettes!
- **3-Tone Per-Voxel Dithering (Never Flat Monochrome!):** Adjacent voxels subtly step between **bright / mid / deep saturated tones** of the same vivid hue (e.g., cobblestone mixes warm grey/light stone/deep slate; autumn leaves dither golden yellow + fiery orange + bright red-orange; crystal spikes run electric cyan highlight edges over rich aqua cores).
- **Glowing Emissive Accents (`_Glow` Split Mesh):** Warm golden cabin windows (`#FFE44D`), winding molten volcano lava rivers (`#FF4500` -> `#FFE600`), underwater glowing clam pearls (`#00F0FF`), flame braziers, and neon crystal tips export as a cleanly separated `<Name>_Glow` sub-mesh so Roblox Studio sets `Material = Enum.Material.Neon` for instant bloom & excitement!
- **Self-Contained Grounding Bases:** Standalone landmarks (trees, cabins, crystal clusters, palms, windmills) sit on a crisp stepped voxel base mound (snow disk, sand island with pink/purple coral, dark basalt base, autumn leaf pad) so they seat naturally into any terrain with zero awkward floating seams!

### Pillar 2 — Raised-Stud Voxel Cartoon Characters, Pets & Creatures (Default for NPCs, Pets, Brainrots & Collectible Characters)
- **Authentic 3D Raised Roblox Studs:** Exposed top and vertical body faces carry real **3D raised square Roblox studs** (chunky tactile toy look!) so characters feel unmistakably Roblox-native while looking handcrafted in 3D!
- **Expressive Pixel-Art Cartoon Faces:** Build faces directly from crisp contrasting voxel pixels on the `-Y` front face:
  - Bright pure white eye sclera (`#FFFFFF`) framed by thick pure black pixel outline (`#121218`), bold colored/black pupils (`#00C8FF` or `#121218`), expressive angled pixel eyebrows, protruding stepped voxel noses, and bold open/grinning mouths!
- **Exaggerated Toy Silhouettes & Props:** Chunky oversized feet/sneakers (with crisp white laces & soles!), muscular stepped voxel arms, leafy tufts, curved mug handles, headbands, and held **pixel weapons** (dual voxel katanas, voxel baseball bats, golden tools).

### Pillar 3 — Vivid Flat-Shaded Faceted Cartoon World Props (Ideal for Open Islands, Beaches, Hubs & Interactive Pods)
- **Crisp Faceted Low-Poly Geometry:** Bold flat-shaded geometric silhouettes (`shade_flat()` or sharp `EdgeSplit` facets) for open-world island hubs: layered multi-canopy faceted trees (3–5 stacked tilted bright green clusters), alternating cyan/hot-pink/yellow striped beach umbrellas, chunky domed white-and-sky-blue host pods, bright red turret sandcastles, tiny vivid beach crabs, wooden piers, and rainbow striped hot-air balloons!
- **Zero Muddy Realism:** Clean strong color blocking, bold contrast, and lively toy roughness (`0.38–0.55`) so every prop pops against bright emerald grass (`#3AE824`) and tropical turquoise water (`#0099FF`)!

---

## SECTION 1 — BURNING VIVID COLOR SYSTEM (MATCHING `GambiarraSlopUI`)

**Colors MUST be punchy, hyper-saturated, and immediately eye-catching — matching `GambiarraSlopUI`'s burning vivid palette!** Never settle for washed-out pastels, dull military olive, or muddy grey-browns.

### 1.1 CRITICAL BLENDER LINEAR-RGB GOTCHA!
> **NEVER pass raw hex/255 values straight into Blender's `Principled BSDF` `Base Color`!**
> Blender shader sockets expect **Linear RGB**, whereas hex codes (`#FF2B88`, `#8CFF00`) are **sRGB**. Passing raw `r/255` makes colors look **pale, milky, and washed-out** in Blender and in baked textures!
> ALWAYS convert with exact sRGB -> Linear gamma decoding (`hex_to_linear`) when setting shader sockets, and write exact sRGB bytes (`hex_to_srgb_float` with `colorspace = 'sRGB'`) when generating pixel palette PNGs!

### 1.2 Curated Burning Vivid 3-Tone Voxel Palette (`PALETTE`)
Every surface uses a 3-tone vivid triad `{ light, mid, dark }` for crisp pixel dithering:

| Surface / Biome | Light Hex | Mid Hex | Dark Hex | Usage |
|---|---|---|---|---|
| **Electric Grass** | `#8CFF18` | `#3AE824` | `#18B810` | Island turf, vibrant meadow hills, cartoon bushes |
| **Tropical Palm** | `#6BFF20` | `#2EE018` | `#12A60C` | Palm fronds, jungle vines, cartoon leaf tufts |
| **Snowy Pine** | `#2E9652` | `#1E6E3C` | `#124C28` | Pine needles under crisp snow (`#FFFFFF` / `#DCEEFF`) |
| **Autumn Fire** | `#FFE030` | `#FF8C00` | `#E63E00` | Autumn birch canopies, pumpkins, glowing embers |
| **Crystal Cyan** | `#70FFFF` | `#00E5FF` | `#0098D8` | Neon crystal spikes, clam pearl glow, ice edges |
| **Crystal Pink** | `#FF7CE0` | `#FF2B9C` | `#C80E72` | Coral branches, crystal spikes, umbrella stripes, clam shell |
| **Crystal Violet** | `#D478FF` | `#9A30FF` | `#6212C8` | Cosmic crystals, boss portals, mythic pets |
| **Molten Lava** *(Glow)* | `#FFF24D` | `#FF9A00` | `#FF3B00` | Volcano rivers, brazier flames, obsidian arch cracks |
| **Warm Window** *(Glow)* | `#FFF680` | `#FFE030` | `#FFA800` | Cozy cabin windows, lantern cores, windmill lights |
| **Obsidian Rock** | `#4A4660` | `#322E44` | `#1E1B2B` | Volcano cones, lava arches, dark crystal bases |
| **Aqua Reef Stone** | `#38E0F8` | `#14B2D8` | `#0A7EA8` | Underwater coral arches, ocean ruins |
| **Beach Sand** | `#FFF0A8` | `#FFE082` | `#E8BC58` | Sandcastles, palm island mounds, beach shore |
| **Cozy Wood / Bark** | `#B8763C` | `#8E5424` | `#643816` | Cabin logs, palm trunk rings, wooden doors, bat-log body |
| **Birch Bark** | `#FFFFFF` | `#E8ECEF` | `#262A34` | White speckled birch tree trunks |
| **Terracotta Roof** | `#FF5A36` | `#E03418` | `#A61E0C` | Windmill roofs, red sandcastle turrets, crabs, sneakers |
| **Cartoon Gold** | `#FFF04D` | `#FFC400` | `#D87E00` | Crowns, coins, buckles, ninja gloves, chests |
| **Cartoon Red** | `#FF444E` | `#FF1F2A` | `#B80814` | Crabs, flags, sneakers, bows, danger trim |
| **Host Pod White/Blue** | `#FFFFFF` | `#DCE8F8` | `#288CFF` | Domed pods, ninja headband, panda faces, clouds |
| **Carrot Orange** | `#FFB024` | `#FF7A00` | `#CC4C00` | Muscular voxel characters, pumpkins, flames |
| **Pure Ink / Outline** | `#2C303C` | `#1A1D26` | `#0E1016` | Pixel eye frames, eyebrows, pupils, dark boots, obsidian trim |

---

## SECTION 2 — `mcp-for-blender` SETUP, BLENDER 4.1–4.5+ RULES & ROBLOX SCALE CONTRACT

### 2.1 `ahujasid/mcp-for-blender` Tool Playbook
- **`get_scene_info`**: Always check Blender scene state first.
- **`execute_blender_code`**: Primary engine for building procedural high-pixel voxel assets, studded characters, faceted island props, baking/packing textures, framing QA cameras, and exporting `.glb`/`.fbx`.
- **`get_viewport_screenshot`**: Mandatory multi-angle visual QA gate! Call after EVERY model build (Front 3/4, Rear/Side 3/4, Detail Close-Up) to verify silhouette, pixel richness, vibrant colors, and zero flaws!
- **`get_object_info`**: Inspect exact dimensions, vertex/polygon counts, materials, and transforms.
- **External Integrations (PolyHaven / Sketchfab / Hyper3D / Hunyuan3D — Optional Only):** Prefer pure procedural `VoxelCanvas` / `bmesh` modeling for voxel, studded, and vibrant cartoon assets (100% style control, exact stud scale, razor-sharp colors, zero messy topology!). Only use external search/AI mesh generation if the user explicitly requests a complex organic sculpture outside voxel/cartoon style — and ALWAYS sanitize, decimate `<= 9,500` tris, re-origin to `(0,0,0)`, and visually inspect via `get_viewport_screenshot`!

### 2.2 Exact 1:1 Roblox Stud Scale Contract in Blender
Configure `scene.unit_settings.system = 'METRIC'`, `scale_length = 1.0` so **1 Blender meter = 1 Roblox stud**:

| Asset Class | Recommended Roblox Stud Dimensions (`W × D × H`) | Recommended Voxel Size (`vs`) | Target Triangles |
|---|---|---|---|
| **Tiny Collectible / Crab / Pumpkin / Coral** | `1.5–3.0 W × 1.5–3.0 D × 1.2–2.8 H` | `0.12 – 0.18` | `400 – 1,800` |
| **Held Weapon / Tool (Katana, Bat, Wand)** | `0.6–1.2 W × 0.6–1.2 D × 3.2–5.0 L` | `0.10 – 0.14` | `300 – 1,500` |
| **Companion Pet / Egg / Chest** | `2.2–3.4 W × 2.2–3.4 D × 2.2–3.5 H` | `0.14 – 0.20` | `800 – 3,200` |
| **Studded Voxel Character / Brainrot / NPC** | `2.8–4.8 W × 2.2–3.6 D × 5.2–7.5 H` | `0.22 – 0.30` | `1,800 – 6,500` |
| **Beach Umbrella / Sandcastle / Bench / Stall** | `6.0–10.0 W × 6.0–10.0 D × 6.0–9.0 H` | `0.25 – 0.35` | `1,200 – 4,500` |
| **Trees (Pine, Palm, Autumn Birch, Cartoon Tree)** | `7.0–13.0 W × 7.0–13.0 D × 13.0–20.0 H` | `0.30 – 0.45` | `2,000 – 7,500` |
| **Hero Landmark (Cabin, Windmill, Volcano, Crystal Cluster)** | `12.0–22.0 W × 12.0–22.0 D × 14.0–28.0 H` | `0.40 – 0.55` | `3,500 – 9,500` |
| **Boss Arch / Coral Portal / Host Pod** | `14.0–22.0 W × 8.0–14.0 D × 14.0–22.0 H` *(opening `>= 8W × 10H`!)* | `0.38 – 0.50` | `3,000 – 9,200` |

### 2.3 Hard Geometry & Blender 4.1–4.5+ Compatibility Laws
1. **Forward Axis `-Y`:** Always face characters, cabins, portals, and props toward **`-Y`** in Blender (maps cleanly to Roblox front `-Z` on `.glb` export!).
2. **Exact Bottom-Center Origin `(0, 0, 0)`:** Shift vertices so `center_x = 0`, `center_y = 0`, **`min_z = 0.0`**, and apply ALL transforms (`location=True, rotation=True, scale=True`)!
3. **Triangle Cap:** Keep every exported `MeshPart` **`<= 9,500` triangles** (Roblox absolute hard cap is `20,000` tris; staying under `9,500` ensures instant upload and rock-solid 60 FPS on mobile!). If a high-density voxel model exceeds `9,500` tris, increase `voxel_size` slightly OR split logical sub-assemblies (e.g., `Body` + `Glow` + `HeldWeapon`) inside one `.glb` so each `MeshPart` stays well below `9,500` tris!
4. **Blender 4.1–4.5+ Safe Python APIs:**
   - ❌ **NEVER** write `mesh.use_auto_smooth = True` or `mesh.calc_normals_split()` (removed in Blender 4.1+ -> crashes with `AttributeError`!).
   - ✅ For voxel/pixel & crisp faceted cartoon models, keep **flat shading** (`poly.use_smooth = False` — razor-sharp crisp voxel edges!). For smooth beveled cartoon props (pods, balloons, cushions), use `shade_smooth()` + `Bevel` (`clamp_overlap=True`) + `EdgeSplit` (`split_angle=math.radians(38)`).
   - ✅ Use exact Blender 4.x+ `Principled BSDF` socket names: `'Base Color'`, `'Metallic'`, `'Roughness'`, `'Normal'`, `'Emission Color'`, `'Emission Strength'`, `'Specular IOR Level'`.

---

## SECTION 3 — COMPLETE HIGH-SPEED `bmesh` VOXEL & STUDDED CARTOON ENGINE (`VoxelCanvas`)

**CRITICAL ENGINEERING RULE:** NEVER build voxel models in Blender by calling `bpy.ops.mesh.primitive_cube_add()` inside a loop! Calling `primitive_cube_add` 2,000 times hangs Blender for minutes and creates 24,000+ hidden internal triangles!

Instead, load this blazing-fast pure-`bmesh` **`VoxelCanvas`** engine inside `execute_blender_code`. It:
1. Paints thousands of rich dithered voxels in milliseconds (`box`, `dither_box`, `ellipsoid`, `cylinder`, `cone`, `arch`, `curved_tube`, `sprinkle_top`, `carve_vein`, `paint_pixel_art_face`).
2. **Automatically culls 100% of hidden interior faces** (only emitting air-facing quads — reducing triangle count by ~75%!).
3. **Generates true 3D raised square Roblox studs** on faces marked `studs="top"` or `studs="all"` (for Ref 3 studded characters/pets!).
4. **Generates a crisp Nearest-Neighbor (`Closest`) Pixel Palette PNG** (`pixel_palette.png`) with exact texel-center UVs (ZERO blurry interpolation, ZERO UV color bleeding, 1 tiny texture, instant export!).
5. **Splits Solid (`<Name>`) and Emissive (`<Name>_Glow`) meshes cleanly** so glowing cabin windows, volcano lava, pearls, and neon crystals light up automatically as `Enum.Material.Neon` in Roblox Studio!

```python
# Gambiarra3D Core Voxel & Studded Cartoon Engine (Blender 4.1-4.5+ safe)
# Run inside execute_blender_code — credited to GambiarraApi
import bpy
import bmesh
import math
import os
import random
from mathutils import Vector, Matrix

# ============================================================================
# 1. SCENE & COLOR UTILITIES (EXACT sRGB <-> LINEAR HANDLING)
# ============================================================================
def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    for block in (bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.cameras, bpy.data.lights):
        for item in list(block):
            if item.users == 0:
                block.remove(item)
    bpy.context.scene.unit_settings.system = 'METRIC'
    bpy.context.scene.unit_settings.scale_length = 1.0

def hex_to_srgb_floats(hex_str):
    h = hex_str.lstrip('#')
    return (int(h[0:2], 16) / 255.0, int(h[2:4], 16) / 255.0, int(h[4:6], 16) / 255.0)

def srgb_to_linear_channel(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def hex_to_linear(hex_str):
    r, g, b = hex_to_srgb_floats(hex_str)
    return (srgb_to_linear_channel(r), srgb_to_linear_channel(g), srgb_to_linear_channel(b), 1.0)

# Curated Burning Vivid 3-Tone Palette (matches GambiarraSlopUI saturation!)
PAL = {
    "grass":      ("#8CFF18", "#3AE824", "#18B810"),
    "palm":       ("#6BFF20", "#2EE018", "#12A60C"),
    "pine":       ("#2E9652", "#1E6E3C", "#124C28"),
    "snow":       ("#FFFFFF", "#E6F4FF", "#C4DFF8"),
    "autumn":     ("#FFE030", "#FF8C00", "#E63E00"),
    "cyan_crys":  ("#80FFFF", "#00E5FF", "#0098D8"),
    "pink_crys":  ("#FF84E4", "#FF2B9C", "#C80E72"),
    "violet_crys":("#D882FF", "#9A30FF", "#6212C8"),
    "lava":       ("#FFF24D", "#FF9A00", "#FF3B00"),
    "win_glow":   ("#FFF899", "#FFE030", "#FFB000"),
    "obsidian":   ("#4A4660", "#322E44", "#1E1B2B"),
    "reef":       ("#3CE4FA", "#14B2D8", "#0A7EA8"),
    "sand":       ("#FFF0A8", "#FFE082", "#E8BC58"),
    "wood":       ("#B8763C", "#8E5424", "#643816"),
    "stone":      ("#B8BCC8", "#8C92A4", "#62687A"),
    "terracotta": ("#FF5A36", "#E03418", "#A61E0C"),
    "gold":       ("#FFF04D", "#FFC400", "#D87E00"),
    "red":        ("#FF444E", "#FF1F2A", "#B80814"),
    "carrot":     ("#FFB024", "#FF7A00", "#CC4C00"),
    "clay":       ("#C47858", "#9E563B", "#783B24"),
    "skin_peach": ("#FFD6C4", "#F2B6A0", "#D8927A"),
    "white":      ("#FFFFFF", "#F0F4FA", "#D0DAE8"),
    "ink":        ("#2E3240", "#1A1D26", "#0E1016"),
    "sky_blue":   ("#48D2FF", "#1894FF", "#085CD8"),
}

# ============================================================================
# 2. HIGH-SPEED EXPOSED-FACE VOXEL + 3D STUD ENGINE (VoxelCanvas)
# ============================================================================
# 6 cardinal neighbor offsets + unit-cube quad vertex order (outward CCW normals)
_DIRS = [
    (( 1, 0, 0), ((1,0,0), (1,1,0), (1,1,1), (1,0,1)), "side"),  # +X
    ((-1, 0, 0), ((0,1,0), (0,0,0), (0,0,1), (0,1,1)), "side"),  # -X
    (( 0, 1, 0), ((1,1,0), (0,1,0), (0,1,1), (1,1,1)), "side"),  # +Y (Back)
    (( 0,-1, 0), ((0,0,0), (1,0,0), (1,0,1), (0,0,1)), "side"),  # -Y (Front)
    (( 0, 0, 1), ((0,0,1), (1,0,1), (1,1,1), (0,1,1)), "top"),   # +Z (Top)
    (( 0, 0,-1), ((0,1,0), (1,1,0), (1,0,0), (0,0,0)), "bottom"),# -Z (Bottom)
]

class VoxelCanvas:
    def __init__(self, voxel_size=0.35, seed=42):
        self.vs = float(voxel_size)
        self.rng = random.Random(seed)
        # dict[(ix, iy, iz)] = (hex_color, emissive_bool, stud_mode)
        # stud_mode: None | "top" | "all" | "front_back_sides"
        self.voxels = {}

    def _pick(self, color_or_triad):
        if isinstance(color_or_triad, (tuple, list)):
            # Weight mid tone slightly higher while keeping crisp dithered pixels
            w = self.rng.random()
            if w < 0.28:
                return color_or_triad[0]
            elif w < 0.74:
                return color_or_triad[1]
            return color_or_triad[-1]
        return color_or_triad

    def set(self, x, y, z, color, emissive=False, studs=None):
        self.voxels[(int(round(x)), int(round(y)), int(round(z)))] = (
            self._pick(color), bool(emissive), studs
        )

    def clear(self, x, y, z):
        self.voxels.pop((int(round(x)), int(round(y)), int(round(z))), None)

    def has(self, x, y, z):
        return (int(round(x)), int(round(y)), int(round(z))) in self.voxels

    def box(self, x0, y0, z0, x1, y1, z1, color, emissive=False, studs=None, hollow=False):
        ix0, ix1 = int(min(x0, x1)), int(max(x0, x1))
        iy0, iy1 = int(min(y0, y1)), int(max(y0, y1))
        iz0, iz1 = int(min(z0, z1)), int(max(z0, z1))
        for x in range(ix0, ix1 + 1):
            for y in range(iy0, iy1 + 1):
                for z in range(iz0, iz1 + 1):
                    if hollow and (ix0 < x < ix1) and (iy0 < y < iy1) and (iz0 < z < iz1):
                        continue
                    self.set(x, y, z, color, emissive=emissive, studs=studs)

    def carve_box(self, x0, y0, z0, x1, y1, z1):
        for x in range(int(min(x0, x1)), int(max(x0, x1)) + 1):
            for y in range(int(min(y0, y1)), int(max(y0, y1)) + 1):
                for z in range(int(min(z0, z1)), int(max(z0, z1)) + 1):
                    self.clear(x, y, z)

    def ellipsoid(self, cx, cy, cz, rx, ry, rz, color, emissive=False, studs=None, noise=0.0):
        for x in range(int(math.floor(cx - rx - 1)), int(math.ceil(cx + rx + 1)) + 1):
            for y in range(int(math.floor(cy - ry - 1)), int(math.ceil(cy + ry + 1)) + 1):
                for z in range(int(math.floor(cz - rz - 1)), int(math.ceil(cz + rz + 1)) + 1):
                    d = ((x - cx) / max(rx, 0.1)) ** 2 + ((y - cy) / max(ry, 0.1)) ** 2 + ((z - cz) / max(rz, 0.1)) ** 2
                    if d <= 1.0 + (self.rng.uniform(-noise, noise) if noise else 0.0):
                        self.set(x, y, z, color, emissive=emissive, studs=studs)

    def cylinder(self, cx, cy, z0, z1, r_bot, r_top, color, emissive=False, studs=None, noise=0.0):
        iz0, iz1 = int(min(z0, z1)), int(max(z0, z1))
        span = max(1, iz1 - iz0)
        for z in range(iz0, iz1 + 1):
            t = (z - iz0) / span
            r = r_bot + (r_top - r_bot) * t
            ri = int(math.ceil(r + 1))
            for x in range(int(cx - ri), int(cx + ri) + 1):
                for y in range(int(cy - ri), int(cy + ri) + 1):
                    dist = math.hypot(x - cx, y - cy)
                    if dist <= r + (self.rng.uniform(-noise, noise) if noise else 0.0):
                        self.set(x, y, z, color, emissive=emissive, studs=studs)

    def curved_tube(self, points, radius_start, radius_end, color, emissive=False, studs=None, steps=32):
        """Extrude a smooth organic voxel branch, palm trunk, crystal spire, or lava stream along 3D control points."""
        for i in range(steps + 1):
            t = i / max(1, steps)
            # Piecewise linear or quadratic interpolation over points
            seg_f = t * (len(points) - 1)
            idx = min(int(seg_f), len(points) - 2)
            lt = seg_f - idx
            p0, p1 = Vector(points[idx]), Vector(points[idx + 1])
            p = p0.lerp(p1, lt)
            r = radius_start + (radius_end - radius_start) * t
            self.ellipsoid(p.x, p.y, p.z, r, r, r, color, emissive=emissive, studs=studs)

    def arch(self, cx, cy, z0, outer_rx, outer_rz, inner_rx, inner_rz, depth_y, color, emissive=False, studs=None, noise=0.0):
        """Build a stepped voxel gateway / coral arch / boss portal facing -Y."""
        half_d = int(math.floor(depth_y / 2))
        for x in range(int(cx - outer_rx - 1), int(cx + outer_rx + 1) + 1):
            for z in range(int(z0), int(z0 + outer_rz + 2)):
                for y in range(int(cy - half_d), int(cy + half_d) + 1):
                    dx = (x - cx)
                    dz = max(0.0, z - (z0 + outer_rz * 0.32))
                    out_d = (dx / max(outer_rx, 0.1)) ** 2 + (dz / max(outer_rz * 0.68, 0.1)) ** 2
                    in_d  = (dx / max(inner_rx, 0.1)) ** 2 + (dz / max(inner_rz * 0.68, 0.1)) ** 2
                    in_outer = (abs(dx) <= outer_rx and z <= z0 + outer_rz * 0.32) or (out_d <= 1.0 + (self.rng.uniform(-noise, noise) if noise else 0.0))
                    in_hole  = (abs(dx) < inner_rx and z <= z0 + inner_rz * 0.32) or (in_d < 1.0)
                    if in_outer and not in_hole:
                        self.set(x, y, z, color, emissive=emissive, studs=studs)

    def sprinkle_top(self, color, probability=0.75, min_z=-999, emissive=False, add_layer=False):
        """Sprinkle snow, moss, flowers, or highlight pixels strictly onto exposed +Z top voxels."""
        top_coords = [
            (x, y, z) for (x, y, z) in list(self.voxels.keys())
            if z >= min_z and (x, y, z + 1) not in self.voxels
        ]
        for (x, y, z) in top_coords:
            if self.rng.random() <= probability:
                if add_layer:
                    self.set(x, y, z + 1, color, emissive=emissive)
                else:
                    _, em, st = self.voxels[(x, y, z)]
                    self.voxels[(x, y, z)] = (self._pick(color), emissive or em, st)

    def paint_pixel_art_face(self, cx, y_front, z_top, rows, legend, extrude=False):
        """Stamp a crisp 2D ASCII pixel-art cartoon face (eyes, brows, mouth, headband) onto the -Y front face!"""
        h = len(rows)
        w = max(len(r) for r in rows)
        x_start = int(round(cx - w / 2.0))
        for ri, row in enumerate(rows):
            z = z_top - ri
            for ci, ch in enumerate(row):
                if ch == '.' or ch == ' ' or ch not in legend:
                    continue
                spec = legend[ch]
                col = spec[0] if isinstance(spec, tuple) else spec
                em  = spec[1] if isinstance(spec, tuple) and len(spec) > 1 else False
                y_target = (y_front - 1) if extrude else y_front
                self.set(x_start + ci, y_target, z, col, emissive=em, studs=None)

    def _add_stud_on_face(self, bm, uv_layer, base_origin, normal_vec, u_vec, v_vec, uv_coord):
        """Create a crisp raised 3D square Roblox stud on an exposed voxel face (authentic Ref 3 style!)."""
        vs = self.vs
        # Stud occupies central 52% of voxel face and protrudes 16% of voxel size
        m0, m1 = 0.24 * vs, 0.76 * vs
        h = 0.16 * vs
        n = normal_vec * h

        b0 = base_origin + u_vec * m0 + v_vec * m0
        b1 = base_origin + u_vec * m1 + v_vec * m0
        b2 = base_origin + u_vec * m1 + v_vec * m1
        b3 = base_origin + u_vec * m0 + v_vec * m1
        t0, t1, t2, t3 = b0 + n, b1 + n, b2 + n, b3 + n

        verts = [bm.verts.new(p) for p in (b0, b1, b2, b3, t0, t1, t2, t3)]
        quads = [
            (4, 5, 6, 7), # stud top
            (0, 1, 5, 4), # 4 stud walls
            (1, 2, 6, 5),
            (2, 3, 7, 6),
            (3, 0, 4, 7),
        ]
        for q in quads:
            try:
                face = bm.faces.new((verts[q[0]], verts[q[1]], verts[q[2]], verts[q[3]]))
                face.smooth = False
                for loop in face.loops:
                    loop[uv_layer].uv = uv_coord
            except ValueError:
                pass

    def build_meshes(self, name, out_dir, roughness=0.42, metallic=0.0, target_height_studs=None):
        """Compile exposed voxel faces + raised 3D studs into lean, crisp pixel-textured Solid + optional Glow meshes!"""
        os.makedirs(out_dir, exist_ok=True)
        unique_colors = sorted({v[0] for v in self.voxels.values()})
        if not unique_colors:
            raise ValueError("VoxelCanvas is empty!")

        # Build crisp Nearest-Neighbor pixel palette PNG (16x16 or 32x32, exact texel-center UVs!)
        grid_n = 16 if len(unique_colors) <= 256 else 32
        img_name = f"{name}_Palette"
        if img_name in bpy.data.images:
            bpy.data.images.remove(bpy.data.images[img_name])
        img = bpy.data.images.new(img_name, width=grid_n, height=grid_n, alpha=False)
        img.colorspace_settings.name = 'sRGB'
        pixels = [0.0, 0.0, 0.0, 1.0] * (grid_n * grid_n)
        color_uv = {}
        for idx, hx in enumerate(unique_colors):
            gx = idx % grid_n
            gy = idx // grid_n
            r, g, b = hex_to_srgb_floats(hx)
            pi = (gy * grid_n + gx) * 4
            pixels[pi:pi + 4] = [r, g, b, 1.0]
            # Exact texel center prevents ANY edge bleed!
            color_uv[hx] = ((gx + 0.5) / grid_n, (gy + 0.5) / grid_n)
        img.pixels.foreach_set(pixels)
        pal_path = os.path.join(out_dir, f"{name}_Palette.png")
        img.filepath_raw = pal_path
        img.file_format = 'PNG'
        img.save()
        img.pack()

        def _make_mat(mat_name, is_glow):
            mat = bpy.data.materials.new(name=mat_name)
            mat.use_nodes = True
            nt = mat.node_tree
            nt.nodes.clear()
            out = nt.nodes.new('ShaderNodeOutputMaterial')
            bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
            nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
            tex = nt.nodes.new('ShaderNodeTexImage')
            tex.image = img
            tex.interpolation = 'Closest'  # RAZOR-SHARP PIXEL ART — ZERO BLUR!
            nt.links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
            bsdf.inputs['Roughness'].default_value = 0.15 if is_glow else roughness
            bsdf.inputs['Metallic'].default_value = 0.0 if is_glow else metallic
            if is_glow:
                nt.links.new(tex.outputs['Color'], bsdf.inputs['Emission Color'])
                bsdf.inputs['Emission Strength'].default_value = 2.8
            return mat

        def _compile_partition(part_name, want_emissive):
            bm = bmesh.new()
            uv_layer = bm.loops.layers.uv.new("UVMap")
            vs = self.vs
            count_faces = 0
            for (vx, vy, vz), (hx, is_em, stud_mode) in self.voxels.items():
                if is_em != want_emissive:
                    continue
                uv = color_uv[hx]
                base = Vector((vx * vs, vy * vs, vz * vs))
                for (dx, dy, dz), corners, face_kind in _DIRS:
                    # Cull face if neighbor exists with the SAME emissive partition
                    nb = self.voxels.get((vx + dx, vy + dy, vz + dz))
                    if nb is not None and nb[1] == want_emissive:
                        continue
                    pts = [base + Vector((c[0] * vs, c[1] * vs, c[2] * vs)) for c in corners]
                    verts = [bm.verts.new(p) for p in pts]
                    face = bm.faces.new(verts)
                    face.smooth = False
                    for loop in face.loops:
                        loop[uv_layer].uv = uv
                    count_faces += 1

                    # Optional crisp raised 3D Roblox studs (authentic Ref 3 style!)
                    place_stud = (
                        (stud_mode == "top" and face_kind == "top") or
                        (stud_mode == "all" and face_kind in ("top", "side")) or
                        (stud_mode == "sides" and face_kind == "side")
                    )
                    if place_stud:
                        u_vec = (pts[1] - pts[0]).normalized()
                        v_vec = (pts[3] - pts[0]).normalized()
                        n_vec = Vector((dx, dy, dz))
                        self._add_stud_on_face(bm, uv_layer, pts[0], n_vec, u_vec, v_vec, uv)

            if count_faces == 0:
                bm.free()
                return None

            bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            mesh = bpy.data.meshes.new(part_name)
            bm.to_mesh(mesh)
            bm.free()
            obj = bpy.data.objects.new(part_name, mesh)
            bpy.context.collection.objects.link(obj)
            obj.data.materials.append(_make_mat(f"Mat_{part_name}", want_emissive))
            return obj

        solid_obj = _compile_partition(name, False)
        glow_obj  = _compile_partition(f"{name}_Glow", True)
        built = [o for o in (solid_obj, glow_obj) if o is not None]

        # Compute combined world bounding box across Solid + Glow so both share EXACT origin & scale!
        all_pts = [o.matrix_world @ Vector(c) for o in built for c in o.bound_box]
        min_x = min(p.x for p in all_pts); max_x = max(p.x for p in all_pts)
        min_y = min(p.y for p in all_pts); max_y = max(p.y for p in all_pts)
        min_z = min(p.z for p in all_pts); max_z = max(p.z for p in all_pts)
        cx, cy = (min_x + max_x) * 0.5, (min_y + max_y) * 0.5
        cur_h = max(0.001, max_z - min_z)
        scale_f = (target_height_studs / cur_h) if target_height_studs else 1.0

        total_tris = 0
        for o in built:
            for v in o.data.vertices:
                v.co = Vector(((v.co.x - cx) * scale_f, (v.co.y - cy) * scale_f, (v.co.z - min_z) * scale_f))
            o.location = (0.0, 0.0, 0.0)
            o.data.update()
            o.data.calc_loop_triangles()
            total_tris += len(o.data.loop_triangles)

        dims = Vector(((max_x - min_x) * scale_f, (max_y - min_y) * scale_f, cur_h * scale_f))
        print(f"[GAMBIARRA3D_READY] {name}: parts={len(built)}, voxels={len(self.voxels)}, tris={total_tris}, size=({dims.x:.2f}W x {dims.y:.2f}D x {dims.z:.2f}H studs)")
        return built
```

---

## SECTION 4 — COMPLETE READY-TO-RUN REFERENCE BLUEPRINTS (ALL 3 STYLES)

Use these production recipes inside `execute_blender_code` (after loading Section 3's `VoxelCanvas`) to deliver dense, pixel-rich, burning-vivid 3D models matching every reference archetype directly.

### 4.1 Pillar 1 Blueprints — High-Pixel Voxel Landmarks (Reference 2)

```python
# 1) COZY WINTER CABIN + SNOW ROOF + GLOWING WINDOWS + TINY VOXEL SNOWMAN
def build_winter_cabin(out_dir):
    clear_scene()
    vc = VoxelCanvas(voxel_size=0.45, seed=101)
    # Stepped circular snowy base pad
    vc.cylinder(0, 0, 0, 1, 13.5, 13.0, PAL["snow"])
    # Wooden log cabin walls (hollow inside, rich 3-tone dithered wood)
    vc.box(-9, -7, 2, 9, 7, 13, PAL["wood"], hollow=True)
    # Dark corner log overhangs (iconic crisp stepped corners!)
    for sx in (-10, 10):
        for sy in (-8, 8):
            for z in range(2, 14, 2):
                vc.set(sx, sy, z, PAL["wood"][2])
    # Stone foundation rim
    vc.box(-9, -7, 2, 9, 7, 3, PAL["stone"], hollow=True)
    # Wooden front door (-Y face) + warm brass knob
    vc.box(1, -7, 3, 4, -7, 9, PAL["wood"][2])
    vc.set(4, -8, 6, PAL["gold"][1], emissive=False)
    # Warm GLOWING pixel windows (separated automatically into WinterCabin_Glow -> Roblox Neon!)
    vc.box(-6, -7, 5, -2, -7, 8, PAL["win_glow"], emissive=True)   # front left window
    vc.box(-4, -7, 5, -4, -7, 8, PAL["wood"][2], emissive=False)   # window mullion cross
    vc.box(-6, -7, 6, -2, -7, 6, PAL["wood"][2], emissive=False)
    vc.box(-2, -7, 15, 2, -7, 17, PAL["win_glow"], emissive=True)  # cozy attic gable window!
    # Pitched stepped snow-blanketed roof + triangular wooden gable ends
    for layer in range(0, 11):
        z = 13 + layer
        span_x = 11 - layer
        vc.box(-span_x, -9, z, span_x, 9, z, PAL["snow"])
        if layer > 0 and span_x >= 1:
            vc.box(-(span_x - 1), -7, z, (span_x - 1), 7, z, PAL["wood"])
    # Stone chimney rising cleanly through the snow roof
    vc.box(3, 2, 16, 6, 5, 25, PAL["stone"])
    vc.box(3, 2, 25, 6, 5, 25, PAL["snow"])
    # Tiny charismatic voxel snowman standing outside front-right!
    vc.ellipsoid(8, -9, 3.5, 2.2, 2.2, 2.0, PAL["snow"])
    vc.ellipsoid(8, -9, 6.2, 1.6, 1.6, 1.5, PAL["snow"])
    vc.box(7, -10, 5, 9, -8, 5, PAL["red"])          # bright red scarf
    vc.box(7, -10, 8, 9, -8, 9, PAL["ink"])          # tiny top hat
    vc.set(8, -11, 6, PAL["carrot"][1])              # orange carrot nose!
    return vc.build_meshes("WinterCabin", out_dir, roughness=0.52, target_height_studs=16.0)

# 2) ERUPTING LAVA VOLCANO + WINDING MOLTEN RIVERS (Solid Obsidian + Neon Lava Split!)
def build_lava_volcano(out_dir):
    clear_scene()
    vc = VoxelCanvas(voxel_size=0.50, seed=202)
    # Stepped rugged basalt/obsidian volcano cone
    for z in range(0, 32):
        t = z / 31.0
        r = 12.5 * (1.0 - t * 0.56) + math.sin(z * 0.65) * 0.6
        vc.cylinder(0, 0, z, z, r, r, PAL["obsidian"], noise=0.45)
    # Carve glowing volcanic caldera crater at summit + molten lava lake
    vc.carve_box(-4, -4, 29, 4, 4, 33)
    vc.cylinder(0, 0, 29, 30, 4.2, 4.2, PAL["lava"], emissive=True)
    # Winding molten glowing lava rivers carving down front (-Y) and side ridges!
    lava_pts = [(0, -4, 31), (-1, -6, 26), (-3, -8, 20), (-1, -10, 13), (2, -11, 7), (1, -12, 1)]
    vc.curved_tube(lava_pts, 1.15, 0.85, PAL["lava"], emissive=True, steps=42)
    side_pts = [(4, -2, 30), (6, -3, 24), (8, -2, 16), (10, -4, 8)]
    vc.curved_tube(side_pts, 0.9, 0.65, PAL["lava"], emissive=True, steps=28)
    return vc.build_meshes("LavaVolcano", out_dir, roughness=0.72, target_height_studs=22.0)

# 3) GLOWING NEON CRYSTAL BOSS PORTAL ARCH (Cyan + Hot Pink + Violet Spikes!)
def build_crystal_portal(out_dir):
    clear_scene()
    vc = VoxelCanvas(voxel_size=0.42, seed=303)
    # Stepped dark cosmic stone arch (walkable opening >= 8 studs wide x 10 studs tall!)
    vc.arch(0, 0, 0, outer_rx=13, outer_rz=18, inner_rx=7, inner_rz=12, depth_y=6, color=PAL["obsidian"], noise=0.35)
    vc.cylinder(0, 0, 0, 1, 14.5, 13.5, PAL["obsidian"])
    vc.carve_box(-6, -5, 1, 6, 5, 12) # guarantee clean walkable center floor!

    # Radial giant faceted voxel crystal spikes bursting from the arch crown!
    spikes = [
        ((-11, 0, 14), (-16, 0, 22), 2.3, PAL["cyan_crys"]),
        ((-6,  0, 17), (-9,  0, 27), 2.6, PAL["violet_crys"]),
        ((0,   0, 18), (0,   0, 30), 2.9, PAL["pink_crys"]),
        ((6,   0, 17), (9,   0, 27), 2.5, PAL["cyan_crys"]),
        ((11,  0, 14), (16,  0, 22), 2.2, PAL["pink_crys"]),
        ((-12, -2, 3), (-16, -3, 9), 1.8, PAL["violet_crys"]),
        ((12,  -2, 3), (16,  -3, 9), 1.8, PAL["cyan_crys"]),
    ]
    for p0, p1, r_base, pal in spikes:
        # Solid vivid crystal body + bright emissive inner tip for Roblox Neon bloom!
        vc.curved_tube([p0, p1], r_base, 0.45, pal, emissive=False, steps=18)
        tip = Vector(p0).lerp(Vector(p1), 0.78)
        vc.curved_tube([tuple(tip), p1], r_base * 0.48, 0.35, pal[0], emissive=True, steps=8)
    return vc.build_meshes("CrystalPortal", out_dir, roughness=0.22, target_height_studs=20.0)

# 4) TROPICAL PALM TREE ON GOLDEN SAND + PINK/PURPLE/ORANGE CORAL MOUND
def build_tropical_palm(out_dir):
    clear_scene()
    vc = VoxelCanvas(voxel_size=0.36, seed=404)
    # Golden sand mound
    vc.cylinder(0, 0, 0, 2, 7.5, 6.2, PAL["sand"], noise=0.3)
    # Gently curved segmented voxel palm trunk (alternating bark rings!)
    trunk_pts = [(0, 0, 2), (0.6, -0.3, 10), (1.8, -0.6, 18), (2.6, -0.8, 25)]
    for i in range(34):
        t = i / 33.0
        seg = t * 3.0
        idx = min(int(seg), 2)
        p = Vector(trunk_pts[idx]).lerp(Vector(trunk_pts[idx + 1]), seg - idx)
        ring_col = PAL["wood"][0] if (i % 3 == 0) else PAL["wood"][1] if (i % 3 == 1) else PAL["wood"][2]
        vc.ellipsoid(p.x, p.y, p.z, 1.8 - t * 0.45, 1.8 - t * 0.45, 0.85, ring_col)
    # 6 lush drooping bright-green voxel palm fronds
    crown = Vector((2.6, -0.8, 25.5))
    for k in range(6):
        ang = (k / 6.0) * math.pi * 2.0 + 0.3
        dx, dy = math.cos(ang), math.sin(ang)
        frond = [
            tuple(crown),
            (crown.x + dx * 4.5, crown.y + dy * 4.5, crown.z + 2.4),
            (crown.x + dx * 8.5, crown.y + dy * 8.5, crown.z + 0.2),
            (crown.x + dx * 10.8, crown.y + dy * 10.8, crown.z - 3.6),
        ]
        vc.curved_tube(frond, 1.45, 0.45, PAL["palm"], steps=22)
    # Vibrant pink, violet & orange voxel coral clusters at sand base
    vc.curved_tube([(-4, -2, 2), (-5, -3, 6)], 1.0, 0.55, PAL["pink_crys"], steps=8)
    vc.curved_tube([(-2, -4, 2), (-2.5, -5, 7)], 0.9, 0.50, PAL["violet_crys"], steps=8)
    vc.curved_tube([(4, -2, 2), (5, -2.5, 5.5)], 0.9, 0.50, PAL["carrot"], steps=8)
    return vc.build_meshes("TropicalPalm", out_dir, roughness=0.48, target_height_studs=16.5)
```

*(Apply the exact same high-density `VoxelCanvas` approach for **Snowy Pine** (`cone` tiers + `sprinkle_top(PAL["snow"], 0.72, add_layer=True)`), **Underwater Coral Pearl Arch** (`arch(..., PAL["reef"])` + pink clam shell + glowing `PAL["cyan_crys"][0]` pearl), **Autumn Birch Tree** (`PAL["white"]` + `PAL["ink"]` trunk speckles + multi-cluster `PAL["autumn"]` canopy + orange voxel pumpkin), and **Stone Windmill** (`PAL["stone"]` tower + `PAL["terracotta"]` stepped cone roof + tilted X-shaped lattice wooden blades)!)*

---

### 4.2 Pillar 2 Blueprint — Raised-Stud Voxel Cartoon Characters, Pets & Brainrots (Reference 3)

Look closely at Reference 3: blocky chunky voxel silhouettes, **real 3D raised square Roblox studs** on the body blocks, **crisp ASCII pixel-art cartoon faces** (pure white sclera, thick black outline, vivid pupils, angled fierce/funny eyebrows, protruding nose), chunky sneakers/feet, and held pixel weapons!

```python
# STUDDED VOXEL NINJA PANDA / BRAINROT CHARACTER WITH PIXEL FACE & DUAL KATANAS
def build_studded_ninja_character(out_dir):
    clear_scene()
    vc = VoxelCanvas(voxel_size=0.28, seed=505)

    # 1) Chunky black-and-white voxel sneakers + legs (anchored at z=0!)
    for sx in (-4, 3):
        vc.box(sx - 1, -3, 0, sx + 1, 2, 0, PAL["white"])            # crisp white shoe sole
        vc.box(sx - 1, -3, 1, sx + 1, 2, 2, PAL["ink"])              # black sneaker body
        vc.box(sx - 1, -3, 1, sx + 1, -3, 1, PAL["white"])           # white toe cap!
        vc.box(sx, 0, 3, sx, 1, 7, PAL["ink"], studs="all")          # blocky dark leg

    # 2) Chunky studded torso + head block (real 3D raised Roblox studs on top & sides!)
    vc.box(-7, -3, 8, 7, 3, 10, PAL["white"], studs="all")           # lower white tunic trim
    vc.box(-7, -3, 11, 7, 3, 15, PAL["ink"], studs="all")            # bold black ninja chest armor
    vc.box(-7, -3, 16, 7, 3, 22, PAL["white"], studs="all")          # crisp white cartoon head
    # Iconic ninja forehead headband + metallic plate
    vc.box(-7, -4, 23, 7, 4, 24, PAL["ink"], studs="top")
    vc.box(-3, -4, 23, 3, -4, 24, PAL["stone"])
    vc.set(0, -4, 23, PAL["ink"])
    vc.box(-7, -3, 25, 7, 3, 26, PAL["white"], studs="top")          # white crown stripe

    # 3) Expressive Pixel-Art Cartoon Face stamped cleanly onto the -Y front face!
    face_rows = [
        "..KKK.....KKK..",
        "....KK...KK....",
        ".KKKKK...KKKKK.",
        ".KWWWK...KWWWK.",
        ".KWKKK...KKKWK.",
        ".KWKKK...KKKWK.",
        ".KKKKK...KKKKK.",
    ]
    face_legend = {
        "K": PAL["ink"][2],
        "W": PAL["white"][0],
    }
    vc.paint_pixel_art_face(cx=0, y_front=-3, z_top=22, rows=face_rows, legend=face_legend, extrude=False)

    # 4) Outstretched arms + glossy golden gloves + DUAL PIXEL KATANAS!
    # Left arm & katana
    vc.curved_tube([(-8, 0, 14), (-11, -1, 11), (-13, -2, 10)], 0.9, 0.9, PAL["ink"], steps=10)
    vc.box(-14, -3, 9, -12, -1, 11, PAL["gold"])                     # bright yellow hand/glove
    vc.curved_tube([(-13, -3, 10), (-18, -7, 13)], 0.45, 0.35, PAL["white"], steps=14) # katana blade!
    # Right arm & katana
    vc.curved_tube([(8, 0, 14), (11, -1, 11), (13, -2, 10)], 0.9, 0.9, PAL["ink"], steps=10)
    vc.box(12, -3, 9, 14, -1, 11, PAL["gold"])
    vc.curved_tube([(13, -3, 10), (18, -7, 13)], 0.45, 0.35, PAL["white"], steps=14)

    return vc.build_meshes("StuddedNinja", out_dir, roughness=0.38, target_height_studs=6.0)
```

> **CHARACTER RIGGING NOTE (For Animated Walk / Idle Cycles in Roblox):**
> When a character/pet needs skeletal animation in Roblox, build the Body, Head, LeftArm, RightArm, LeftLeg, and RightLeg as separate named `VoxelCanvas` meshes sharing the same palette texture, create a clean `Armature` (`Root -> Torso -> Head / LeftArm / RightArm / LeftLeg / RightLeg`), parent each limb mesh directly to its bone (rigid weight `1.0` — authentic snappy Roblox voxel motion with ZERO rubbery stretching!), and export with `export_roblox_fbx`!

---

### 4.3 Pillar 3 Blueprints — Vivid Faceted Cartoon Island Props (Reference 1)

Use crisp flat-shaded `bmesh` shapes with burning vivid sRGB-decoded materials for open-world island hubs (faceted layered trees, rainbow-striped beach umbrellas, red-turret sandcastles, white-and-blue host pods, hot-air balloons):

```python
def make_vivid_flat_mat(name, hex_str, roughness=0.42, metallic=0.0):
    """Blender 4.1-4.5+ burning vivid cartoon material (exact sRGB -> Linear conversion!)."""
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs['Base Color'].default_value = hex_to_linear(hex_str)
    bsdf.inputs['Roughness'].default_value = roughness
    bsdf.inputs['Metallic'].default_value = metallic
    return mat

def build_faceted_island_tree(out_dir):
    """Reference 1 Iconic Multi-Layer Faceted Cartoon Tree (burning vivid 3-tone bright greens!)."""
    clear_scene()
    parts = []
    # Tapered stylized brown trunk + 2 roots
    bpy.ops.mesh.primitive_cylinder_add(vertices=7, radius=0.9, depth=7.0, location=(0, 0, 3.5))
    trunk = bpy.context.active_object
    bm = bmesh.new(); bm.from_mesh(trunk.data)
    for v in bm.verts:
        t = (v.co.z + 3.5) / 7.0
        scale = 1.25 - t * 0.55
        v.co.x *= scale; v.co.y *= scale
    bm.to_mesh(trunk.data); bm.free()
    trunk.data.materials.append(make_vivid_flat_mat("Mat_Trunk", "#9E5C24", 0.65))
    parts.append(trunk)

    # 3 stacked faceted bright-emerald low-poly canopy tiers (flat-shaded crisp triangles!)
    tiers = [
        ((0.0,  0.0,  7.6), (4.2, 4.0, 2.3), "#18B810"), # rich deep base shade
        ((0.3, -0.2, 10.2), (3.4, 3.3, 2.1), "#3AE824"), # electric mid green
        ((-0.2, 0.1, 12.6), (2.2, 2.2, 1.7), "#8CFF18"), # neon lime sun crown!
    ]
    for idx, (loc, sc, hx) in enumerate(tiers):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1.0, location=loc)
        can = bpy.context.active_object
        can.scale = sc
        can.rotation_euler = (0.08 * idx, -0.06 * idx, idx * 0.85)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        for p in can.data.polygons:
            p.use_smooth = False # crisp Reference 1 flat cartoon facets!
        can.data.materials.append(make_vivid_flat_mat(f"Mat_Leaf_{idx}", hx, 0.45))
        parts.append(can)

    # Join & normalize bottom-center to (0, 0, 0), then bake to 1 clean Roblox PBR material!
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts: o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    tree = bpy.context.active_object
    tree.name = "CartoonIslandTree"
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return [tree]
```

*(For **Striped Beach Umbrellas**, create an 8-wedge flattened faceted cone assigning alternating `#FF2B9C` hot-pink, `#00E5FF` electric cyan, and `#FFE600` sunny yellow materials per radial wedge; for **Domed Host Pods**, use a beveled glossy white `#FFFFFF` cylinder + hemispherical dome with glowing bright sky-blue `#1894FF` recessed porthole rims; for **Red Sandcastles**, build 4 corner golden sand `#FFE082` towers topped with bright crimson `#FF1F2A` and azure `#1894FF` cones!)*

---

## SECTION 5 — CRISP PIXEL & CARTOON TEXTURING PIPELINE

Roblox `MeshPart` + `SurfaceAppearance` ONLY reads **baked/packed 2D image textures** — NEVER procedural Blender nodes! Choose the exact texturing path matching your asset:

### Workflow A — Crisp Nearest-Neighbor Pixel Palette (Default for ALL Voxel & Studded Models — Instant!)
- **Already built into `VoxelCanvas.build_meshes()`!**
- Uses a tiny `16×16` or `32×32` lossless PNG palette (`<Name>_Palette.png`) packed inside the `.glb`, with `ShaderNodeTexImage.interpolation = 'Closest'` and exact texel-center UVs (`(gx + 0.5) / grid_n`).
- **Why this beats normal baking for Voxel/Pixel art:** Zero wait time, zero blurry edges, zero UV seams, razor-sharp pixel color contrast, and **1 GPU draw call**!
- **Emissive Glow Separation:** Every glowing voxel automatically lives in `<Name>_Glow` so Roblox Studio gives it real bloom (`Enum.Material.Neon`) + optional `PointLight`!

### Workflow B — Stylized Cartoon Cycles AO Crevice Bake (For Smooth / Faceted Island Props & Hero Sculptures)
Use this when you built a multi-material smooth/faceted prop (`CartoonIslandTree`, `BeachUmbrella`, `HostPod`, `HotAirBalloon`) and want soft dark crevice shadows baked into a single crisp `1024×1024` Roblox `SurfaceAppearance` texture set:

```python
def bake_cartoon_pbr_for_roblox(obj, out_dir, asset_name, res=1024, ao_strength=0.32):
    """Inject crisp cartoon crevice AO into all material slots, Smart UV unwrap, and bake Color + Roughness + OpenGL Normal into 1 unified export material."""
    os.makedirs(out_dir, exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj

    # 1) Inject Ambient Occlusion multiply into each slot's Base Color so crevices & bevels pop!
    for slot in obj.material_slots:
        mat = slot.material
        if not mat or not mat.use_nodes:
            continue
        nt = mat.node_tree
        bsdf = next((n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not bsdf or bsdf.inputs['Base Color'].is_linked:
            continue
        base_col = tuple(bsdf.inputs['Base Color'].default_value)
        ao = nt.nodes.new('ShaderNodeAmbientOcclusion')
        ao.samples = 8
        ao.inputs['Distance'].default_value = 1.2
        mix = nt.nodes.new('ShaderNodeMix')
        mix.data_type = 'RGBA'
        mix.blend_type = 'MULTIPLY'
        mix.inputs['Factor'].default_value = ao_strength
        mix.inputs[6].default_value = base_col
        nt.links.new(ao.outputs['Color'], mix.inputs[7])
        nt.links.new(mix.outputs[2], bsdf.inputs['Base Color'])

    # 2) Clean non-overlapping Smart UV Project
    if not obj.data.uv_layers:
        obj.data.uv_layers.new(name="UVMap")
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(66.0), island_margin=0.025, correct_aspect=True)
    bpy.ops.object.mode_set(mode='OBJECT')

    # 3) Cycles Bake (Color-only Diffuse + Roughness + OpenGL Tangent Normal)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 16
    scene.cycles.use_denoising = False
    scene.render.bake.margin = 8
    scene.render.bake.use_clear = True

    def _bake(suffix, bake_type, colorspace='sRGB', is_normal=False):
        img = bpy.data.images.new(f"{asset_name}_{suffix}", width=res, height=res, alpha=False)
        img.colorspace_settings.name = colorspace
        temps = []
        for slot in obj.material_slots:
            if slot.material and slot.material.use_nodes:
                nt = slot.material.node_tree
                n = nt.nodes.new('ShaderNodeTexImage')
                n.image = img
                nt.nodes.active = n
                temps.append((nt, n))
        if bake_type == 'DIFFUSE':
            scene.render.bake.use_pass_direct = False
            scene.render.bake.use_pass_indirect = False
            scene.render.bake.use_pass_color = True
        if is_normal:
            scene.render.bake.normal_space = 'TANGENT'
            scene.render.bake.normal_r = 'POS_X'
            scene.render.bake.normal_g = 'POS_Y'  # OpenGL +Y required by Roblox!
            scene.render.bake.normal_b = 'POS_Z'
        bpy.ops.object.bake(type=bake_type)
        p = os.path.join(out_dir, f"{asset_name}_{suffix}.png")
        img.filepath_raw = p; img.file_format = 'PNG'; img.save(); img.pack()
        for nt, n in temps: nt.nodes.remove(n)
        return img

    col_img = _bake("Color", 'DIFFUSE', 'sRGB')
    rgh_img = _bake("Roughness", 'ROUGHNESS', 'Non-Color')
    nrm_img = _bake("Normal", 'NORMAL', 'Non-Color', is_normal=True)

    # 4) Replace all material slots with 1 clean unified Principled BSDF for glTF/GLB export
    exp_mat = bpy.data.materials.new(name=f"Mat_{asset_name}_RobloxPBR")
    exp_mat.use_nodes = True
    nt = exp_mat.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])

    t_col = nt.nodes.new('ShaderNodeTexImage'); t_col.image = col_img
    t_rgh = nt.nodes.new('ShaderNodeTexImage'); t_rgh.image = rgh_img
    t_nrm = nt.nodes.new('ShaderNodeTexImage'); t_nrm.image = nrm_img
    nmap  = nt.nodes.new('ShaderNodeNormalMap')
    nt.links.new(t_col.outputs['Color'], bsdf.inputs['Base Color'])
    nt.links.new(t_rgh.outputs['Color'], bsdf.inputs['Roughness'])
    nt.links.new(t_nrm.outputs['Color'], nmap.inputs['Color'])
    nt.links.new(nmap.outputs['Normal'], bsdf.inputs['Normal'])

    obj.data.materials.clear()
    obj.data.materials.append(exp_mat)
```

---

## SECTION 6 — MANDATORY MULTI-ANGLE BLENDER VISUAL QA GATE (NEVER SHIP BLIND!)

**Every single model MUST pass both geometric assertions AND multi-angle visual inspection via `get_viewport_screenshot` BEFORE you export it!**

### 6.1 Automated Geometry Audit + Multi-Angle Studio QA Framing Script
Run this helper in `execute_blender_code`, calling `get_viewport_screenshot` after switching to `"front_34"`, `"back_34"`, and `"closeup"`:

```python
def qa_frame_and_audit(objs, angle="front_34", max_tris=9500):
    """Audit geometry health + frame neutral studio lighting & camera for get_viewport_screenshot QA!"""
    mesh_objs = [o for o in objs if o.type == 'MESH']
    assert mesh_objs, "No mesh objects to inspect!"

    # 1) Geometry & Budget Audit
    total_tris = 0
    all_pts = []
    for o in mesh_objs:
        o.data.calc_loop_triangles()
        t = len(o.data.loop_triangles)
        total_tris += t
        assert len(o.data.uv_layers) > 0, f"[QA_FAIL] {o.name} has NO UV layer!"
        assert t <= max_tris, f"[QA_FAIL] {o.name} has {t} tris (over {max_tris} Roblox budget!)"
        all_pts.extend([o.matrix_world @ Vector(c) for c in o.bound_box])

    mn = Vector((min(v.x for v in all_pts), min(v.y for v in all_pts), min(v.z for v in all_pts)))
    mx = Vector((max(v.x for v in all_pts), max(v.y for v in all_pts), max(v.z for v in all_pts)))
    center = (mn + mx) * 0.5
    dims = mx - mn
    radius = max(dims.length * 0.5, 1.0)
    assert abs(mn.z) < 0.05, f"[QA_FAIL] Bottom min_z={mn.z:.3f} (must snap to 0.000!)"

    # 2) Crisp 3-Point Studio Lighting (excluded from mesh-only export!)
    lights = [
        ("_QA_Key",  center + Vector(( radius * 2.1, -radius * 2.3, radius * 2.4)), 750.0, (1.0, 0.98, 0.94)),
        ("_QA_Fill", center + Vector((-radius * 2.2, -radius * 1.5, radius * 1.2)), 320.0, (0.85, 0.93, 1.0)),
        ("_QA_Rim",  center + Vector(( 0.0,           radius * 2.4, radius * 1.8)), 450.0, (1.0, 0.95, 0.85)),
    ]
    for name, loc, energy, col in lights:
        if name in bpy.data.objects:
            bpy.data.objects.remove(bpy.data.objects[name], do_unlink=True)
        ld = bpy.data.lights.new(name=name, type='AREA')
        ld.energy, ld.color, ld.size = energy, col, radius * 1.4
        lo = bpy.data.objects.new(name, ld)
        bpy.context.collection.objects.link(lo)
        lo.location = loc
        lo.rotation_euler = (center - loc).to_track_quat('-Z', 'Y').to_euler()

    # 3) Multi-Angle Camera Presets
    offsets = {
        "front_34": Vector(( radius * 1.65, -radius * 2.15, radius * 1.05)),
        "back_34":  Vector((-radius * 1.65,  radius * 2.15, radius * 1.05)),
        "side":     Vector(( radius * 2.40,  0.0,           radius * 0.45)),
        "closeup":  Vector(( radius * 0.55, -radius * 1.35, radius * 0.55)),
    }
    cam_name = "_QA_Cam"
    if cam_name in bpy.data.objects:
        bpy.data.objects.remove(bpy.data.objects[cam_name], do_unlink=True)
    cd = bpy.data.cameras.new(cam_name); cd.lens = 45
    co = bpy.data.objects.new(cam_name, cd)
    bpy.context.collection.objects.link(co)
    target = center + (Vector((0, 0, dims.z * 0.16)) if angle == "closeup" else Vector((0, 0, 0)))
    co.location = target + offsets.get(angle, offsets["front_34"])
    co.rotation_euler = (target - co.location).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = co

    for area in bpy.context.screen.areas:
        if area.type == 'VIEW_3D':
            for space in area.spaces:
                if space.type == 'VIEW_3D':
                    space.shading.type = 'MATERIAL'
                    space.region_3d.view_perspective = 'CAMERA'

    print(f"[QA_PASS:{angle}] meshes={len(mesh_objs)}, total_tris={total_tris}, dims=({dims.x:.2f}W x {dims.y:.2f}D x {dims.z:.2f}H studs), min_z={mn.z:.3f}")
```

### 6.2 Visual Self-Correction Gate (Run After EVERY `get_viewport_screenshot`!)
Inspect the screenshot carefully and reject/fix immediately if ANY of these fail:
1. **Color Pop Check:** Are colors burning-vivid and crisp (like the references), or did they turn pale/milky (forgot `hex_to_linear` or `sRGB`)? -> **Fix immediately!**
2. **Pixel & Silhouette Richness Check:** Does a voxel landmark look densely detailed with stepped pixels, varied 3-tone shading, and charismatic details (snow caps, coral clusters, glowing windows, lava cracks), OR does it look like a lazy 4-block prototype? -> **Add pixel density & secondary props immediately!**
3. **Stud & Face Check (Characters):** Are the raised 3D square Roblox studs clearly readable? Are pixel eyes, eyebrows, nose, and mouth sharp, expressive, symmetrical (or intentionally charismatic), and facing `-Y`? -> **Adjust pixel grid immediately!**
4. **Zero Defects Check:** Check Back 3/4 view too — zero missing back walls, zero floating disconnected voxels, zero inside-out black faces, zero awkward gaps between limbs and torso!

---

## SECTION 7 — CLEAN `.glb` / `.fbx` EXPORT & ROBLOX STUDIO IMPORT PIPELINE

### 7.1 Self-Contained `.glb` (Static + Glow) & `.fbx` (Rigged Characters) Exporters
Always select ONLY the finalized model meshes (and `Armature` for `.fbx`) — NEVER export `_QA_Cam` or `_QA_Key/_QA_Fill/_QA_Rim` lights!

```python
def export_roblox_glb(objs, export_dir, asset_name):
    """Export finalized Solid + optional _Glow meshes into 1 self-contained .glb with packed crisp textures."""
    os.makedirs(export_dir, exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    valid = [o for o in objs if o.type == 'MESH' and not o.name.startswith("_QA_")]
    assert valid, "No valid mesh objects to export!"
    for o in valid:
        o.select_set(True)
    bpy.context.view_layer.objects.active = valid[0]

    glb_path = os.path.join(export_dir, f"{asset_name}.glb")
    bpy.ops.export_scene.gltf(
        filepath=glb_path,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_materials='EXPORT',
        export_texcoords=True,
        export_normals=True,
        export_tangents=True,
        export_yup=True,
    )
    print(f"[EXPORTED_GLB] {glb_path} ({os.path.getsize(glb_path)/1024:.1f} KB)")
    return glb_path

def export_roblox_fbx(objs, export_dir, asset_name):
    """Export rigged studded characters/pets + Armature into self-contained .fbx with embedded textures."""
    os.makedirs(export_dir, exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    valid = [o for o in objs if o.type in ('MESH', 'ARMATURE') and not o.name.startswith("_QA_")]
    for o in valid:
        o.select_set(True)
    bpy.context.view_layer.objects.active = valid[0]

    fbx_path = os.path.join(export_dir, f"{asset_name}.fbx")
    bpy.ops.export_scene.fbx(
        filepath=fbx_path,
        use_selection=True,
        object_types={'MESH', 'ARMATURE'},
        bake_space_transform=True,
        apply_scale_options='FBX_SCALE_UNITS',
        path_mode='COPY',
        embed_textures=True,
        add_leaf_bones=False,
    )
    print(f"[EXPORTED_FBX] {fbx_path} ({os.path.getsize(fbx_path)/1024:.1f} KB)")
    return fbx_path
```

### 7.2 Importing & Auto-Upgrading Into Roblox Studio (4-Tier Automated Import Fix!)
> **CRITICAL FORMAT RULE:** Roblox Open Cloud Assets API v1 (`POST /assets/v1/assets`, `assetType = "Model"`) **ONLY accepts `.fbx` (`fileContent=@<AssetName>.fbx;type=application/octet-stream`), NOT `.glb`!** Always call **BOTH `export_roblox_fbx` (primary for automated upload!) AND `export_roblox_glb` (backup for Studio Import 3D)** into `C:/RobloxExports/<GameName>/`!

- **Tier 1 (Built-in Studio MCP `open_cloud_invoke` / `upload_model` — Zero API Key):** Upload `<AssetName>.fbx` via `open_cloud_invoke` (`POST /assets/v1/assets`, `scopes=["asset:write"]`, `fileContent` -> local `.fbx`), poll `GET /assets/v1/operations/{operationId}` until `"done": true`, then immediately insert into `ReplicatedStorage.BlenderAssets` via `execute_luau` (`Edit` mode): `game:GetObjects("rbxassetid://" .. assetId)[1]` (or `InsertService:LoadAsset(assetId)`).
- **Tier 2 (Python Open Cloud API Key):** If `ROBLOX_OPEN_CLOUD_KEY` exists in env, upload `<AssetName>.fbx` with `requests.post` -> poll -> `game:GetObjects("rbxassetid://" .. assetId)[1]`!
- **Tier 3 (Zero-Cloud `EditableMesh` Bridge):** When unpublished & `Allow Mesh & Image APIs` is enabled, export a compact mesh JSON and reconstruct live via `AssetService:CreateEditableMesh()` + `AssetService:CreateMeshPartAsync()`.
- **Tier 4 (Pre-Wired `GambiarraAutoSwap` + Explicit User Unblock):** If all automated upload scopes are disabled, NEVER silently skip! Tag every anchor with `BlenderAsset = "<AssetName>"`, install `GambiarraAutoSwap`, and give the user the exact 1-step `Home -> Import 3D` folder (`C:/RobloxExports/<GameName>/`) or `Publish to Roblox` instruction!

Run this Studio `Edit`-mode Luau post-processor on EVERY imported Blender model so `_Glow` sub-meshes automatically radiate Roblox `Neon` bloom + soft `PointLight`, collisions never snag players, and bottom-center sits flush on `groundY` with 0.000-stud error:

```luau
--!strict
-- Studio Edit-Mode Post-Processor for Gambiarra3D Blender Imports
local function finalizeImportedBlenderModel(model: Model, targetPos: Vector3, yawDeg: number?, isDecorativeFoliage: boolean?)
	local glowColorFallback = Color3.fromRGB(255, 224, 64)
	for _, desc in ipairs(model:GetDescendants()) do
		if desc:IsA("MeshPart") then
			desc.Anchored = true
			desc.RenderFidelity = Enum.RenderFidelity.Automatic
			if string.find(desc.Name, "_Glow") then
				-- Upgrade emissive voxel partition (windows, lava, pearls, crystal tips) to glowing Roblox Neon!
				local sa = desc:FindFirstChildOfClass("SurfaceAppearance")
				if sa then sa:Destroy() end
				desc.Material = Enum.Material.Neon
				desc.CanCollide = false
				desc.CastShadow = false
				if desc.Color == Color3.fromRGB(163, 162, 165) then
					desc.Color = glowColorFallback
				end
				if not desc:FindFirstChildOfClass("PointLight") then
					local pl = Instance.new("PointLight")
					pl.Color = desc.Color
					pl.Brightness = 1.6
					pl.Range = 18
					pl.Shadows = false
					pl.Parent = desc
				end
			else
				desc.Material = Enum.Material.SmoothPlastic
				desc.CanCollide = not isDecorativeFoliage
				desc.CollisionFidelity = if isDecorativeFoliage
					then Enum.CollisionFidelity.Box
					else Enum.CollisionFidelity.Hull
			end
		end
	end

	-- Snap exact bottom-center bounding box flush onto targetPos.Y!
	model:PivotTo(CFrame.new(targetPos) * CFrame.Angles(0, math.rad(yawDeg or 0), 0))
	local cf, size = model:GetBoundingBox()
	local bottomY = cf.Position.Y - (size.Y * 0.5)
	local dy = targetPos.Y - bottomY
	if math.abs(dy) > 0.001 then
		model:PivotTo(model:GetPivot() + Vector3.new(0, dy, 0))
	end
end
```

---

## FINAL PRE-DELIVERY CHECKLIST (`Gambiarra3D`)
- [ ] **Language Rule:** Reply and visible in-game labels are written in the user's language (Portuguese when user writes in Portuguese).
- [ ] **Blender-First Compliance:** Every hero prop, landmark, tree, portal, character, pet, and weapon was built in full 3D in Blender (`mcp-for-blender`) — native Roblox Studio Parts were used strictly for minuscule triggers/planes!
- [ ] **Style Fidelity:** High pixel/voxel density (`24–56` grid resolution) with 3-tone dithering, burning-vivid `GambiarraSlopUI`-grade saturation, real 3D raised studs + crisp pixel faces on characters, or crisp flat-shaded cartoon facets on island props.
- [ ] **Emissive Polish:** Glowing windows, lava rivers, crystals, and pearls cleanly split into `<Name>_Glow` ready for Roblox `Enum.Material.Neon`.
- [ ] **Multi-Angle Visual QA Passed:** Inspected via `get_viewport_screenshot` from Front 3/4, Back 3/4, and Detail Close-Up (`tris <= 9,500`, `min_z = 0.000`, zero inverted normals, zero floating bits).
- [ ] **Roblox-Ready Export:** Exported cleanly as `.glb` (or `.fbx` for rigged characters) with packed nearest-neighbor or Cycles-baked textures and imported/wired cleanly into Roblox Studio!

---
*Skill `Gambiarra3D` — Credited to **GambiarraApi**. Engineered for pixel-rich, burning-vivid, Roblox-ready 3D modeling with `mcp-for-blender`.*
