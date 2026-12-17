---
tags: [dev-team, world-builder, blender, test]
updated: 2026-10-24
---
# Stylized frozen cathedral ruins (Blender → Studio)

Back to [[world-builder]] · [[Environment Test 2026-10-24]]

Vanta asked for a stylized build made with the Blender MCP, textured and lit so it "doesn't look like Roblox". He then sent a frozen cathedral-ruins reference, said "make it way bigger, create assets then build it in studio", and asked for cinematic screenshots and then to delete all builds but keep `ClashRigs`.

![[12 Workflows and AI Tools/Dev Team/Environment Builds/img/ice_cave/reference.webp]]
![[frozen_01.webp]]
![[frozen_02.webp]]
![[frozen_05.webp]]

All shots are in `img/frozen_ruins/` (frozen_01–06).

## Pipeline (worked end to end, no Import 3D dialog needed)
1. **Blender kit (MCP):** 41 assets, about 16k tris in total.
   - faceted rocks made by bisecting cubes (cliffs, slab, ledge, spire, overhang, boulders);
   - snow caps with drips, snow drifts, a mound;
   - a gothic facade with a pointed-arch window and tracery, a window bay (whole and broken), towers, an arch gate, columns, rubble, floor slabs;
   - ice crystal clusters, a spike, icicles;
   - frozen trees made from branching tubes, a log;
   - glowing window panes.
2. **Stylized procedural materials:**
   - a big noise colour ramp in dark-to-light blue;
   - Voronoi masonry lines on the stone;
   - frost wherever the normal points up plus noise;
   - an ambient-occlusion multiply, and a pale screen blend on sharp edges (pointiness).
3. **Headless bake** (`blender -b … kit_export.py`, GPU, under a minute):
   - Smart UV and a DIFFUSE colour bake per material into 1024² atlases, with a contrast and saturation boost.
   - The meshes are quantised (u16 positions and UVs, i8 normals) and packed into **one PNG data image**.
4. **Upload:** `upload_image` from a local `http.server` (port 8772): 1 data image plus 4 textures.
5. **Studio decode:**
   - `CreateEditableImageAsync` reads the data image back byte-exact (tested with a 64×64 pattern: 0 mismatches).
   - `EditableMesh` rebuilds each asset, and `CreateMeshPartAsync` turns it into a MeshPart (Box collision).
   - **Gotcha:** `SurfaceAppearance.ColorMap` with the fresh asset ids failed to load (PreloadAsync Failure). Loading the textures as EditableImages and setting `ColorMapContent = Content.fromObject(img)` worked.
   - **Gotcha:** the glow-window planes faced backwards and needed a 180° flip.
6. **Build in Studio** at (-600, 0, -600), about 845 MeshParts:
   - a 1,100-stud-long canyon of scaled cliff stamps;
   - an avenue lined with window bays and towers, columns down both sides;
   - the cathedral facade at 2× scale with a glowing window and PointLight;
   - a frozen pool and an entrance platform with icicles;
   - glowing crystal clusters and spikes;
   - frozen trees and rubble;
   - about 400 raycast-placed snow caps, fitted to each column's width and flattened.
7. **Lighting:**
   - pale misty cyan Atmosphere (density 0.44, haze 2.6, glare 0.6);
   - a warm low sun (ColorShift_Top 255,236,204, ClockTime 15.9);
   - ColorCorrection with saturation −0.12 and contrast 0.22;
   - bloom, light depth of field, faint sun rays;
   - six snowfall ParticleEmitters.

## Lessons
- An all-blue palette with high saturation looked flat and toy-like. Desaturating, adding haze and a warm sun against the cool shadows gave it the reference's depth.
- Snow caps need fitting to their support (shrink until 7 of 8 raycasts hit) and flattening; otherwise they float like saucers.
- Fire screen captures one at a time; parallel captures time out.

## Cleanup
- Deleted from Clash Anim: `FrozenRuinsBig`, `NecroTest` and the ServerStorage kits.
- Lighting restored to its original values (ClockTime 14.5, Brightness 3, Atmosphere, Bloom, DOF, SunRays), and `FrozenCC` removed. `ClashRigs` was kept.
- Source kept in `Dev Team/frozen_ruins_src/` (the `.blend` kit and the export script) so it can be rebuilt.
- Methods are 🟡 until Vanta approves.
