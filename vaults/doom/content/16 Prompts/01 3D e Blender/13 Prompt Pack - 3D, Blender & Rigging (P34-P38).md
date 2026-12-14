---
tags: [prompts, 3d, blender, rigging, pbr, optimization, deepwork]
updated: 2026-12-09
---

# Prompt Pack: 3D, Blender, Rigging & Optimization (P34–P38)

DeepWork 2.5–backed prompts aligned with Roblox 2026 specs (`<= 20,000 tris/MeshPart`, max 4 bones/vertex, OpenGL NormalMaps, `SurfaceAppearance.AlphaMode`, `EditableMesh` caps).
References: [[3D Modeling, MeshPart & EditableMesh AI Pipeline (2026)]] · [[Rigging, Skinning, Cage Meshes & Blender FBX Export Deep Dive (2026)]] · [[SurfaceAppearance, Draw Calls & MeshPart Optimization Deep Dive (2026)]]
Skills: `Skills/3d-character-modeling`, `Skills/textura-pintada-anime`, `Skills/SkillsSLOP/Gambiarra3D-SKILL.md`, `Skills/fwjelaa-core/fwjelaa-blender-modeling`.

---

### P34 · Build & Rig a Roblox-Ready Character or Creature (4-Bone Safe)
```
GOAL     Model, weight-paint, audit, and export ONE rigged Roblox-ready character/creature from Blender to Studio.
INPUTS   Character/creature brief: [CHARACTER]
         Rig type (R15 / custom armature): [RIG_TYPE]
         Target height in studs: [HEIGHT_STUDS]
         Art style & palette (hex): [STYLE_AND_COLORS]
         Reference sheet or NONE: [REFERENCE]
STEPS    1. Read References/Rigging, Skinning, Cage Meshes & Blender FBX Export Deep Dive (2026).md and Skills/3d-character-modeling.
         2. Build clean watertight quad/tri topology in Blender (zero N-gons, hard cap <= 20,000 triangles per MeshPart).
         3. Place root bone at world origin (0,0,0) with ZERO vertex weights. Apply All Transforms (Ctrl+A) on mesh and armature.
         4. Weight-paint, then run Weights -> Limit Total (Limit = 4) and Weights -> Normalize All on every skinned mesh.
         5. Run the bpy pre-export audit script (triangle count, N-gons = 0, verts >4 weights = 0, scale = 1,1,1, outward normals).
         6. Export FBX with: Path Mode = Copy (Embed Textures ON), Apply Scalings = FBX Unit Scale, Add Leaf Bones = OFF, Bake Animation = OFF.
         7. Import into Roblox Studio, test rig pose deformation, and capture front/side/3-quarter screenshots.
PROOF    Audit script printout showing all PASS, FBX export settings log, and 3 Studio screenshots (neutral + posed).
NEVER    Leave >4 bone influences per vertex, leave leaf bones enabled, or claim it's rigged without testing joint deformation in Studio.
REPORT   Final tri count, bone count, any seam/weight fixes made, and saved .blend/.fbx paths.
```

### P35 · Hand-Painted Anime / Stylized PBR Texture & OpenGL Normal Bake
```
GOAL     Texture ONE 3D model with stylized hand-painted / PBR SurfaceAppearance maps calibrated for Roblox lighting.
INPUTS   Model (.blend): [MODEL_PATH]
         Style (anime hand-painted / stylized PBR): [STYLE]
         Target texture size (512 / 1024 / 2048): [RES]
         Base palette (hex): [PALETTE]
STEPS    1. Read Skills/textura-pintada-anime and References/SurfaceAppearance, Draw Calls & MeshPart Optimization Deep Dive (2026).md.
         2. Verify non-overlapping UVs with consistent texel density (prioritize face/hero silhouettes).
         3. Paint/bake ColorMap, RoughnessMap, MetalnessMap, and OpenGL tangent-space NormalMap (+Y green channel).
         4. Choose SurfaceAppearance.AlphaMode deliberately (Opaque / Overlay / TintMask / Transparency with MeshPart.Transparency=0 for cutouts).
         5. Test in Roblox Studio under both bright daylight and dark/night lighting presets.
PROOF    UV layout image, baked map list with resolutions, and 2 Studio renders (day + night) showing lighting readability.
NEVER    Export DirectX (-Y) normal maps without flipping green channel, or use 4096px textures on small props.
REPORT   Texture memory footprint, AlphaMode chosen, and any lighting adjustments needed.
```

### P36 · Build a Modular Environment Kit with Draw-Call Batching
```
GOAL     Create a cohesive modular 3D kit (walls, floors, trims, props) engineered for low draw calls in Roblox.
INPUTS   Theme & biome: [THEME]
         Grid snap unit in studs (e.g., 4 / 8 / 12): [GRID_UNIT]
         Piece list (5-12 pieces): [PIECES]
STEPS    1. Read References/SurfaceAppearance, Draw Calls & MeshPart Optimization Deep Dive (2026).md.
         2. Design all pieces on the exact grid snap unit with pivots aligned to bottom-corner or bottom-center snap points.
         3. Share ONE texture atlas or MaterialVariant set across the kit so Roblox batches draw calls efficiently.
         4. Configure CollisionFidelity (Box/Hull), RenderFidelity (Automatic/Performance), and CastShadow = false on small clutter.
         5. Assemble a 20x20 stud test corner in Studio and verify zero z-fighting, zero gaps, and clean collision.
PROOF    Kit lineup screenshot, assembled test corner screenshot, and Studio MeshPart Audit printout.
NEVER    Export duplicate unique MeshIDs for identical repeated pieces or leave PreciseConvexDecomposition on decorative props.
REPORT   Piece list, shared material count, triangle counts per piece, and grid snap rules.
```

### P37 · Build an `EditableMesh` Procedural / Destructible Prop
```
GOAL     Build a runtime-generated or deformable prop using Roblox's EditableMesh API within engine limits.
INPUTS   Prop mechanic (destructible wall / procedural terrain tile / morphing weapon): [MECHANIC]
         Budget (max verts/tris): [BUDGET]
STEPS    1. Read References/3D Modeling, MeshPart & EditableMesh AI Pipeline (2026).md.
         2. Enforce hard runtime caps in code: <= 60,000 vertices and <= 20,000 triangles (quads count as 2 tris).
         3. Use AssetService:CreateEditableMeshAsync() with --!strict Luau and clean lifecycle cleanup when destroyed.
         4. Stress-test 10 runtime updates in Studio and measure frame time impact.
PROOF    Working Luau module, vertex/triangle counter output, and before/after Studio screenshot of the mesh update.
NEVER    Exceed 20k tris or leak EditableMesh instances across rounds.
REPORT   Module path, measured vertex/tri count, and update latency.
```

### P38 · Full Studio Map 3D & Draw-Call Optimization Pass
```
GOAL     Audit and optimize an existing Roblox Studio place to cut draw calls, physics overhead, and VRAM waste.
INPUTS   Target place / Workspace folder: [TARGET]
         Target device floor (low-end mobile / PC): [DEVICE_FLOOR]
STEPS    1. Run the Studio Luau MeshPart Audit script from References/SurfaceAppearance, Draw Calls & MeshPart Optimization Deep Dive (2026).md.
         2. List top offenders: PreciseConvexDecomposition on non-walkable props, RenderFidelity=Precise on background meshes, CastShadow=true on tiny parts (<4 studs), excessive semi-transparent overdraw (Transparency >= 0.02).
         3. Apply safe reversible fixes in batches, keeping a backup list of changed properties.
         4. Re-run the audit and compare MicroProfiler / Stats before vs. after.
PROOF    Before/after audit numbers table and confirmation that player collision/visuals remain intact.
NEVER    Break walkable interior collisions or delete meshes without logging.
REPORT   Exact count of optimized MeshParts by category and remaining bottlenecks.
```

### P49 · Lock Universal Art Style & Visual Bible (Any Style)
```
GOAL     Define a cohesive, locked visual style bible for my Roblox game (Realistic PBR, Stylized PBR, Low-Poly, Studded, Voxel, PS1/Horror, or Anime).
INPUTS   Target style: [STYLE]
         Genre & mood: [GENRE_AND_MOOD]
         Reference games or screenshots (or NONE): [REFS]
         Target device floor (mobile / PC): [DEVICE_FLOOR]
STEPS    1. Read Skills/universal-3d-art-styles/SKILL.md and References/Universal Multi-Style 3D & Art Direction Matrix (2026).md.
         2. Lock exact budgets for this style: tri range per prop/character, texture resolution & texel density, roughness range, SurfaceAppearance AlphaMode rules, and Lighting/Atmosphere/ColorCorrection preset.
         3. Lock audio & VFX direction so particles and SFX match the visual style (no mismatched realism vs cartoon VFX).
         4. Save as Projects/[GAME]/Visual Style Bible.md and link it in Status.md so every future 3D/UI/VFX chat obeys it.
PROOF    Complete style table with concrete numeric parameters (no vague adjectives like "nice" or "clean").
NEVER    Default to anime or low-poly if the user requested another style, or mix clashing material/lighting rules.
REPORT   Saved bible path and the 5 non-negotiable style rules for this game.
```
