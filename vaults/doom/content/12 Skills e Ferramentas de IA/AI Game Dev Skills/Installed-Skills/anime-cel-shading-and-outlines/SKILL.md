---
name: anime-cel-shading-and-outlines
description: Configure anime cel-shading, custom face normal transfer, inverted-hull toon outlines, and stylized Roblox lighting/materials in Blender and Roblox Studio. Use whenever a 3D anime model looks too "3D/plastic", has harsh face shadow creases, or needs crisp anime outlines.
---

# Anime Cel-Shading, Custom Face Normals & Outlines (Blender + Roblox)

Fix the three biggest reasons 3D anime models look uncanny or "plastic": ugly face shadow creases, inconsistent outlines, and overly specular PBR lighting.

## 1. Custom Split Normals for Anime Faces (Game-Changer)
Standard auto-calculated normals on a 3D nose/cheek create dark, realistic shadow creases that ruin the 2D anime look.
1. Create a smooth **Proxy Sphere** (or stretched ellipsoid) matching the general volume of the character's head, centered inside the head.
2. Add a **Data Transfer** modifier to the character's face mesh:
   - Source: `Proxy_Head_Sphere`
   - Check **Face Corner Data** -> **Custom Normals**
   - Mapping: `Nearest Face Interpolated` (or `Projected Face Interpolated`)
   - Limit influence using a `Face_SmoothNormals` vertex group (1.0 on cheeks/nose bridge/forehead, 0.0 inside eye sockets/mouth cavity/ears).
3. Apply the modifier (or export FBX with **Smoothing: Face / Normals preserved**).
4. Result: Lighting sweeps across the anime face as one clean, graphic 2D shadow shape instead of harsh nose/cheek crevices.

## 2. Inverted-Hull Toon Outlines (Blender → Roblox)
Creates crisp anime ink lines around silhouettes that work natively in Roblox without custom shaders:
1. Duplicate the mesh (or add a **Solidify** modifier with `Use Even Thickness = ON` and negative thickness, e.g. `-0.008` to `-0.018` scaled to character height).
2. Enable **Flip Normals** on the outline shell so only backfaces render (in Roblox: `MeshPart.DoubleSided = false` so front faces cull automatically and only the outer rim shows).
3. **Vertex Group Thickness Control:** Paint an `Outline_Weight` vertex group (`1.0` on outer body/hair/silhouette, `0.2–0.3` on fingers/jaw, `0.0` on eyes/mouth/inner face) so outlines never blotch delicate facial features.
4. **Color:** Never use pure `#000000` black. Use a **dark saturated tint** matching the local shadow hue (deep navy/indigo for cool palettes, dark maroon/umber for warm palettes).
5. **Bake Rule:** Always **disable** the outline Solidify modifier before baking textures in `textura-pintada-anime`, then re-enable or export the outline shell separately.

## 3. Cel-Shaded Material & Roblox Lighting Calibration
- **In Blender (Preview / Baking):**
  - Use `textura-pintada-anime` to bake hand-painted cel/brush shadows + edge highlights directly into an `Emission` map (`ColorMap`) so the 2D anime shading survives Roblox's lighting engine cleanly.
  - Keep `Roughness` high (`0.75–0.95`, matte) on skin, cloth, and hair so Roblox speculars don't make anime models look like wet plastic; reserve low roughness (`0.2–0.4`) strictly for metal/gems.
- **In Roblox Studio:**
  - Set `MeshPart.Color = Color3.fromRGB(255, 255, 255)` (or subtle cool tint `215, 218, 226` per `textura-pintada-anime`) when using baked `TextureID` / `SurfaceAppearance`.
  - For dynamic gameplay selection/boss outlines without extra geometry, pair with Roblox's `Highlight` instance (`FillTransparency = 1`, `OutlineTransparency = 0`, `DepthMode = Enum.HighlightDepthMode.Occluded`).
  - Calibrate `Lighting`: moderate `Ambient` / `OutdoorAmbient` with a slightly cool shadow tint (never pure gray/black), subtle `ColorCorrectionEffect` (`Saturation = 0.08–0.15`, `Contrast = 0.05–0.10`), and avoid blown-out `BloomEffect` intensity that washes out anime linework.

## 4. Verification Pass
Inspect the model in Roblox Studio under **3 lighting angles** (front-lit, side-lit, back-lit):
- Face shadow transitions smoothly without nose/cheek artifacts.
- Outlines stay clean at gameplay distance without turning fingers/eyes black.
- Zero plastic specular glare on skin or cloth.
