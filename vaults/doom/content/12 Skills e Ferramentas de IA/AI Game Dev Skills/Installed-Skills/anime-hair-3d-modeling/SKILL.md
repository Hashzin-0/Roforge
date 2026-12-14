---
name: anime-hair-3d-modeling
description: Model, UV-unwrap, shade, and export stylized anime hair 3D meshes in Blender for Roblox (R6/R15/custom). Use when building anime hairstyles, bangs, ponytails, spikey hair, or hair clumps from reference sheets or concept art. Pairs with textura-pintada-anime and 3d-character-modeling.
---

# Anime Hair 3D Modeling (Blender → Roblox)

Build clean, readable, game-ready anime hair in Blender using layered curve clumps with strand-aligned UVs, ready for hand-painted anime shading (`textura-pintada-anime`) and Roblox Studio import.

## 1. Visual Hierarchy (Never Build From One Blob)
Every anime hairstyle is constructed in **3 distinct layers** on top of the exact head mesh:
1. **Skullcap / Base Volume:** A smooth, closed shell conforming tightly to the cranium so no scalp gaps appear from any camera angle.
2. **Primary Silhouette Clumps (6–14 large strands):** Define the outer silhouette from Front, Side, Back, and 3/4 views (crown volume, main side locks, back mass, ponytail/twin-tails).
3. **Secondary Framing & Accent Strands (8–20 medium/small strands):** Front bangs framing the eyes/brows, cheek-hugging locks, neck wisps, and `ahoge`/crown spikes.

## 2. Blender Curve-to-Mesh Pipeline (`bpy` / Interactive)
1. **Use `BezierCurve` or `NurbsPath` with a Custom Bevel Profile:**
   - Create a custom cross-section profile curve: **crescent/diamond** (flat/slightly concave underside facing the scalp, crisp ridge on the outer face so light catches anime highlights cleanly).
   - Assign a **Taper Object** so every clump starts full at the root and tapers to a sharp anime tip (avoid blunt cylinders).
   - Use **Tilt (`Ctrl+T`)** along control points so the outer ridge always faces outward from the head center.
2. **Keep Resolution Lean:**
   - Curve preview `resolution_u = 6–10` (sufficient for smooth silhouettes without wasting triangles).
   - Bevel profile `resolution_u = 2–3` (5–8 sides per clump).
3. **Convert & Merge Cleanly:**
   - Keep a backup collection `Hair_Curves_Backup` before converting to Mesh.
   - Convert to Mesh, cap open roots buried inside the skullcap, weld overlapping tips, and verify **zero N-gons** and **outward normals** (`Shift+N`).

## 3. Strand-Aligned UVs (Critical for Anime Hair Painting)
- **Do NOT smart-project hair clumps into random angles.**
- Keep UVs aligned **root-to-tip vertically (`V = 0` at tip, `V = 1` at root)** on every clump strip:
  - This allows a single vertical gradient (darker roots -> base color -> lighter tips) and a horizontal **anime "angel ring" highlight band** to flow cleanly across the entire hairstyle.
  - Delete any extra UV layers before export so Roblox reads only the single clean UV map (prevents black gutter artifacts).

## 4. Roblox Budgets, Rigging & Export Gate
- **Triangle budget:**
  - Hard engine cap: `<= 20,000 tris` per `MeshPart`.
  - Recommended game-ready target: **1,500–4,000 tris** for standard anime hair (mandatory `<= 4,000 tris` if targeting rigid UGC Hair Accessories).
- **Skinning / Attachment:**
  - Rigid hair: parent/weld to `Head` (`HairAttachment`), origin at head center `(0,0,0)`, `Ctrl+A -> All Transforms`.
  - Physics/animated long hair or ponytails: max **4 bone influences per vertex** (`Weights -> Limit Total = 4`, `Normalize All`), root bone zero-weighted, `Add Leaf Bones = OFF` on FBX export.
- **Collision & Rendering in Studio:**
  - `CanCollide = false`, `CanQuery = false`, `CanTouch = false`, `Massless = true`.
  - Pair with `textura-pintada-anime` for baked hand-painted anime texture (or `SurfaceAppearance` with OpenGL `+Y` NormalMap).

## 5. Mandatory Visual Verification
Before calling any anime hair finished, render **4 views (Front, Side, Back, 3/4)** with the head mesh visible and verify:
- Zero scalp gaps between clumps.
- Silhouette reads clearly even at small gameplay camera distance.
- Tips are crisp and tapered, never boxy or paper-thin zero-thickness cards.
- Bangs clear the eyes/eyebrows intentionally per reference.
