# Fake shading, detail, materials and assets

The difference between "looks like Roblox" and "doesn't look like Roblox" is mostly contact shadows, corner shading, material variety and small detail. Roblox's ambient occlusion is weak and it has no bounce light, so builders paint those in (DatBoiEle: "like adding a custom shader to your game", and it still shows on the lowest graphics setting).

## 1. Fake ambient occlusion (contact shadows)

**What:** a blurred dark decal on the floor under every object.

**How** (DatBoiEle, Ice Guy). Use `InteriorKit.shadowUnder(model, {lightPos=..., round=...})`:
1. Make a thin transparent part (Transparency 1, CanCollide/CanTouch/CanQuery off, CastShadow off) lying on the floor under the object, about 1.25× its footprint.
2. Put a Decal on its top face with a **white blurred square** (round objects get a **blurred circle**; ring tables get a ring). Use white so `Color3` can tint it: black normally, dark warm brown for sunset scenes.
3. **Transparency by height.** Objects touching the floor get the darkest shadow (≈ 0.35). Raised objects (a table top, a shelf on legs) get fainter ones (up to ≈ 0.9). The kit computes this from the gap.
4. **Offset away from the light** a little ("pushed away from the light, only a little").
5. **Custom shapes:** draw the shape in white on transparent in Photopea, Gaussian blur ≈ 11 px, export PNG. Examples: a ring under a round table, leg shadows connecting to it, the shadow of a railing line.
6. **Z-fighting / clipping between overlapping shadows:** use a SurfaceGui + ImageLabel instead of a Decal and raise `ZOffset`.
7. **Be subtle.** A visible black blob is worse than nothing (Ice Guy). On a huge map, shade the hero rooms and big furniture only.

**Textures:** `assets/shadow_square.png`, `shadow_circle.png`, `shadow_ring.png` and `vignette.png` are white and tintable, made by `scripts/make_shading_textures.py`. They were uploaded on 2026-10-24 and `K.Images` already holds the ids:

| Texture | Asset id |
|---|---|
| shadow_square | `rbxassetid://93482843730494` |
| shadow_circle | `rbxassetid://103147954492976` |
| shadow_ring | `rbxassetid://113624785401783` |
| vignette | `rbxassetid://128629773301432` |

If a place can't load them, re-upload: the Studio MCP `upload_image` needs http URLs, so serve `assets/` on a free local port first. Then replace the ids. Toolbox decals "blurred square", "glow circle" and "vignette" also work.

## 2. Corner and edge shading

- **Gradient strips** where the floor meets the walls and the walls meet the ceiling: dark at the corner, fading out (DatBoiEle "every corner and edge"; Ice Guy black gradient on walls).
- `InteriorKit.edgeShade(floor, walls, {ceiling=..., width=2.5, darkest=0.45})` does this with SurfaceGui Frames + UIGradient, so **no image is needed**. It finds each wall's inner face automatically.
- **Floor/ceiling vignette:** one `vignette.png` decal over the whole floor or ceiling, opaque at the edges and clear in the middle. Use grungy vignettes for dirty or horror rooms (Ice Guy).
- **Fill lights in corners:** small attachments with 2 soft PointLights, placed where light would come from. They lift dead corners (Ice Guy).

## 3. Surface detail ("geometric texturing")

- **Never one flat slab.** BONES: "add depth through offsets, pillars and deeper portions to add details or shadows". Inset or raise the centre floor, add side gutters, add a step. Put baseboards, chair rails, crown mouldings, door and window casings, and pilaster or column bays on walls.
- **Trim bands and edge strips** at every change of height or material: hazard strips, painted bands, metal edging (BONES, ToastDev).
- **Modular kits:** build one wall bay, window bay, pillar, ceiling frame and door bay, then repeat them at fixed spacing (BONES "like Lego"). The rhythm sells the architecture. Break it once (a damaged bay, an open door, a different light) so it isn't procedural.
- **Ceiling:** beams, pipe runs with brackets and little extrusions, vents, sprinklers, cable trays (ToastDev, Ice Guy).
- **Decals** for stains, cracks, papers, grime, scuffs, puddles, signage, parking lines, posters (Ice Guy decal pack, ToastDev signs). Signs sell a room's function (EXIT, ELEVATOR, PARKING, a shop name).
- **Tiny floor details:** drain caps, cables, rubble piles in corners, leaves blown in at a doorway.

## 4. Materials

- **Material test board first** (BONES). Lay 6–9 sample tiles side by side, each with a candidate PBR MaterialVariant, and pick the combination before building.
- **Variety:** 2–4 materials per room. One material everywhere reads dull (Ice Guy tip 3). Contrast wood, fabric, metal and stone.
- **PBR sources:** Toolbox searches for "PBR", "PBR pack" and "Ultimate Material Pack (PBR 8K)" (ToastDev, Coke). Better still are downloaded PBR sets imported as MaterialVariants. Follow the project's own MaterialService packs first (Nullwave: Plaster 1, Mixed Moss, Stylized Cliff…).
- **Texture seams:** union parts that share one textured surface so the texture doesn't restart at every part joint (Coke). Or use one larger part and size the variant's StudsPerTile.
- **Stylized / flat look:** put a SurfaceAppearance with a hand-painted ColorMap and a **white image in RoughnessMap**. That kills sky reflections so it reads like a drawing (DatBoiEle rocks and trees).
- Keep textures ≤ 512² unless it's a hero piece (world-builder budget).

## 5. Assets: sourcing and the staging area

- **Asset staging area** next to the build (DatBoiEle, Ice Guy). Pull packs from the Toolbox ("interior mesh pack", "realistic furniture pack", "modern paintings", "kitchen pack": ending a search in **pack** always finds sets). Drag everything in, **keep only what fits the style, delete the rest**, and copy from this repository from then on.
- Scan every free model for scripts before use (security). Prefer meshes with no scripts.
- **Don't spam random assets.** A small reusable kit (crates, boxes, barrels, shelves, books, bottles, plants) used everywhere with variation beats 200 unrelated models: it performs better and stays coherent (Ice Guy, Mallard).
- Project kits come first: Nullwave/Hoarfang use `HoarfangTools.PagodaRooms` / `InteriorRooms` and Blender-generated meshes. Vanta's blocky style uses `roblox-blocky-builds` (KFKit). Use Blender (`roblox-modeling`) for hero props.

## 6. Plants indoors (foliage cards, DatBoiEle)

- Leaf texture about 900²: leaves radiating from the centre, mixed sizes, transparent background, **pure white** (so `SurfaceAppearance.Color` can tint it any green), slight Gaussian blur for soft edges. For plant cards, **fade the bottom of the texture** with a soft eraser so card tips don't show hard edges where they meet the pot.
- Blender: crossed planes → duplicate and rotate into a blob with a round silhouette. Keep all faces oriented the same way (Face Orientation check). Normals: Data Transfer modifier (Face Corner Data → Custom Normals) from a sphere (round shading) or a plane (flat). Export FBX.
- Studio: SurfaceAppearance (ColorMap = texture, AlphaMode = Transparency), DoubleSided on, white RoughnessMap to stop shine. Run the texture through **PixelFix** to remove black outlines at distance.
- Trick: a cool blue PointLight inside the foliage and a leaf-coloured one above lifts it in dark corners.

## 7. Hand-painted props (stylized, DatBoiEle)

Blender: block the shape → Randomize lightly → Mark Sharp on some edges, smooth the rest → Smart UV Project → texture paint in **Flat** shading. Paint the light yourself: dark sides, bright top. Then colour variation (greens or pinks in grey). Then **fake cavity**: thin light lines on some edges, between a dark and a light area. Import with a SurfaceAppearance and a white RoughnessMap.

## 8. Atmosphere details

- Dust specks in light, ground mist from a dust emitter, steam from pipes, flickering lights, a sound bed (hum, rain on windows: see vfx-audio-artist).
- Showcase captures: VHS/camcorder overlays sell liminal or horror builds (ToastDev). Depth of field sells cinematic shots.

## 9. Performance flags on decor

Anchored; CanCollide, CanTouch and CanQuery off on small decor; CastShadow off on tiny props and on all shading parts; CollisionFidelity Box on meshes the player never touches; RenderFidelity Automatic; group each room in a Model for streaming; and keep within the project's part budget (Nullwave: 480k for the whole workspace).
