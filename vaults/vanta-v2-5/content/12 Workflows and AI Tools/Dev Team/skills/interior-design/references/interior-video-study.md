# Video study notes

13 unique videos studied on 2026-10-24 with `/watch-video` (frames + transcripts; the BONES sci-fi corridor and the Fluorlite showcase had no captions and were studied from frames only). ★ marks the most useful. Links: `https://www.youtube.com/watch?v=<id>`.

| # | id | Creator | Title | Length | Use |
|---|---|---|---|---|---|
| 1 | DuIZ7z2yvsg | ToastDevRBLX | Building a Realistic Indoor Environment | 6:18 | liminal garage: trim band, repetition, fake light shafts |
| 2 | 7b6XZhsvcEM | DatBoiEle | Stylized Trees [NEW METHOD] | 16:14 | foliage cards, lighting basics |
| 3 | LrHxzOvF0kc | DatBoiEle | The RIGHT way: Stylized Trees & Plants | 15:12 | plant cards, lights inside foliage |
| 4 | 7kqghm8oqa8 | Ice Guy | 5 Building Tips | 5:46 | ★ prop variety, lights, materials, sightlines, floor/ceiling |
| 5 | 26bcI5_Sfy8 | DatBoiEle | Stylized Terrain [Texture Painting] | 11:08 | hand-painted props |
| 6 | VqyUKv509ok | DatBoiEle | How to make REALISTIC Interiors | 21:00 | ★ assets, sun planning, colour scheme, fake AO |
| 7 | MdyCUSaCDr8 | Coke | How to Build DETAILED Environments | 13:55 | reference + PureRef, build order, PBR, mist |
| 8 | NYVOBYXnTZ4 | Mallard Designs | How to Make Large Maps | 2:16 | planning, folders, reuse |
| 9 | wgRvZ5M8OnA | BONES | Building Tutorial: Sci-Fi Interior | 13:20 | ★ material board, geometric texturing, modular bays |
| 10 | zAoY8pxJM9c | BONES | Building Tutorial: Advanced Lighting | 12:52 | ★ horror/day/sunset recipes, fake GI |
| 11 | j2ZhZv_L38M | Ice Guy | MASTER Roblox Lighting | 34:41 | ★ every property, light types, manual shading, beams |
| 12 | adgCWET34rU | Ice Guy | How to Make Realistic Lighting | 5:18 | 10-minute lighting order |
| 13 | XPgX0YW2YeM | Fluorlite | Verdant Forest Scenic Walkthrough | 0:25 | stylized target look |

(LrHxzOvF0kc was sent twice; it was watched once.)

## V1 DuIZ7z2yvsg — ToastDevRBLX "Building a Realistic Indoor Environment" (6:18, parking garage, ~1h build)
- 0:31–1:20 Blockout: big floor slab, walls, ceiling as parts; PBR concrete textures from Toolbox (MaterialVariant pack "Ultimate Material Pack (PBR 8K)"); lazy but works.
- 0:56–1:15 Painted **trim band** (green stripe ~3 studs) wrapped along the base of every wall and every pillar — one repeated accent colour ties the space together.
- 1:21–2:05 Structure rhythm: pillar grid, ceiling beams, ceiling pipe runs (one PipeModel duplicated in rows), fluorescent fixtures and fire sprinklers on a repeated grid. Repetition = believable infrastructure.
- 2:05 Elevator door set into the wall as focal point/destination at the end of the walk-line.
- 2:12–2:43 Floor markings: thin parts for parking lines, arrow chevrons, yellow curb line along walls; tiny floor details (drain caps).
- 2:56 Signage: "PARKING" text sign over the entrance; later decals from Toolbox (handicap, turn ONLY, EXIT, ELEVATOR wall text) — signs sell the function of a room.
- 3:05–4:00 Lighting "where everything comes together": dark ambient, green ColorCorrection grade; PointLight per fixture (range ~40); SurfaceLight on fixtures (angle 120+, Face Bottom); a **light-ray part** (yellow Neon/Glass part, transparency ~0.85–0.9) under a lamp to fake volumetric shafts; warm orange light spilling from a doorway for contrast against cool green.
- 4:30–5:00 Atmosphere details: ParticleEmitter "Specks" dust floating in light, glowing light glare sprites, fog toward the dark end of the hall (depth).
- 5:20 Showcase through a VHS camera overlay — liminal/horror vibe sells realism.

## V2 7b6XZhsvcEM — DatBoiEle "How to make Stylized Trees [NEW METHOD]" (16:14) — foliage cards (use for house plants, planters, hanging ivy indoors)
- Leaf texture 900×900 in Photopea: leaves scattered radiating from centre, mixed sizes, transparent bg, **white** (so SurfaceAppearance.Color can tint it any green), slight Gaussian blur = soft/fluffy edges.
- Blender: crossed planes with the leaf image, Alpha Clip; duplicate/rotate (Shift+D, R R) into a blob. Normals trick: UV sphere around the bush + Data Transfer modifier (Face Corner Data → Custom Normals) + Auto Smooth → bush shades like a ball (light top, dark bottom). Fix faces with Face Orientation so one side is consistently blue.
- Studio: Import 3D → copy TextureID → SurfaceAppearance.ColorMap, AlphaMode = Transparency, DoubleSided on; white decal as RoughnessMap to kill shininess.
- **PixelFix** (DevForum tool) on any alpha texture to remove black outlines at distance.
- Lighting: lower Brightness/raise Ambient to taste, tint Ambient/OutdoorAmbient toward the sky colour (teal) for coloured shadows, ShadowSoftness up, small ExposureCompensation, ColorCorrection 0.05 each, Bloom.

## V3 LrHxzOvF0kc — DatBoiEle "The RIGHT way in making Stylized Trees & Plants" (15:12)
- Plant cards from a painted/Google "stylized plant transparent PNG"; **fade the bottom of the texture with a soft eraser** so card tips don't show hard edges where they meet the ground/pot.
- Keep all card faces oriented the same way; flatten normals with Data Transfer from a plane (flat, no self-shadow) or a sphere (round shading) — pick per look.
- Keep bush silhouette round/oval overall.
- Trunks: Blender Sapling Tree Gen (Japanese maple preset, levels 1, lower curve resolution) → mesh → project-from-view UVs → texture paint with square brush.
- **Secret step = lights inside foliage**: one PointLight inside the canopy in a cool blue/purple (lifts the shadow), one above in the leaf colour, bright. Same trick works for indoor plants and props in dark corners.

## V4 7kqghm8oqa8 — Ice Guy "5 Building Tips to Transform Your Roblox Games" (5:46, mine/storage room before→after)
1. **Prop variety**: the "before" used only 3–4 props (crate, shelf, floodlight). Add more *kinds* of props; keep an **asset repository** place/folder of reusable kit (shelves, crates, boxes, barrels, tarps) and copy from it. Tweak rotation (a few degrees) and scale (±5–15%) on every placed copy so nothing is uniform. **No empty shelves** — always put a few items on them. Don't spam random free assets (perf + messy): a small reusable set used everywhere.
2. **Lighting with intent**: light fixtures must actually cast light in the direction they face — invisible part in front of the lamp + SurfaceLight, brightness up; make one good light, then copy-paste it. Place lights *for the shadows* they cast (shelves/beams throwing shadows = realism).
3. **Material variety**: everything in one rust material reads dull; mix 2–3 materials (rusted metal, wood, concrete, fabric tarps).
4. **Break sightlines**: a plain square room / open hallway is boring. Add a partition wall or crate stacks so the player can't see the whole room from the door and has to walk around.
5. **Floor and ceiling are not empty**: decals (stains, cracks, papers, grime) on floor; ceiling pipes with little extrusions/brackets; rubble piles in corners.

## V5 26bcI5_Sfy8 — DatBoiEle "How to Make Stylized Terrain [Texture Painting] (Ghibli)" (11:08) — hand-painted props
- Blender: cube → shape → Mesh>Transform>Randomize (small), merge verts (M), loop cut, dissolve (X) for a chunky rock; Shade Smooth + Auto Smooth, keep some edges hard via **Mark Sharp** (rocks have both soft and hard edges).
- Smart UV Project, new big image, paint in **Flat** viewport shading so you paint your own light: sides dark, top bright (fake 3D) → colour variation (greens/pinks/reds in grey) → **fake cavity**: thin white highlight lines on some edges, best between a dark and a light area, then thin them with neighbour colour → grass on top.
- Studio: SurfaceAppearance ColorMap = painted texture, tint via Color, **white image in RoughnessMap** kills sky reflections → flat, stylized look. Works for any hand-painted interior prop (stone hearths, crates).

## V6 VqyUKv509ok — DatBoiEle "How to make REALISTIC Interiors (Tutorial) + SpeedBuild" (21:00, modern apartment) ★ core interior video
- Assets: Toolbox search "interior mesh pack", "realistic furniture pack", "modern paintings"… ("pack" at the end always finds something). Drag everything into an **asset staging area** beside the build, keep only the realistic pieces, delete the rest. Assets + placement matter more than Lighting settings.
- Shell first: floor (wood plank), walls, ceiling, floor-to-ceiling window wall with mullions, raised kitchen platform (one step).
- **Know where your light comes from**: placed the window so sun stripes fall across half the couch (light half / dark half = contrast). Back of room was dull → cut a **skylight hole** in the roof so a light patch lands at the back.
- **Colour scheme**: whites + wood + accent pair gold/yellow & blue (complementary). Pick 1 neutral base + 2 accents; repeat accents in pillows, art, lamps.
- Layout seen in frames (1:51–3:58, 10:03, 19:18): L-sofa facing a wall-mounted TV over a low console; **rug anchors the seating group** with the coffee table centred on it; accent chair + round side table in the window corner; pendant chandelier centred over the coffee table and another over the kitchen island; island with 3 bar stools; wall shelves with books/decor; triptych art; sconces; potted plants in corners; fridge/cabinets on back wall.
- **Fake ambient occlusion (the secret)**: Roblox AO is weak → put a Decal of a **white blurred square** (Toolbox "blurred square"/"glow circle") on a transparent thin part under every object; tint the decal (black, or warm dark for sunset). Circle glows for round objects.
  - Closer to the floor = darker (lower transparency); higher objects (table top far above floor) = lighter/high transparency.
  - **Offset each shadow away from the light source** a little.
  - Custom shapes (ring under a round table, legs) made in Photopea: white shape on transparent, Gaussian blur ~11px, export PNG.
  - Z-fighting / clipping fix: use SurfaceGui + ImageLabel instead of Decal and raise ZOffset.
  - **Gradient shadow strips in every wall corner and wall/floor edge** (dark at the corner, fading out) — "like adding a custom shader", and it still shows on lowest graphics.
- **Fake light pools**: same blurred decal but light yellow under lamps/sconces = glow without extra lights; stretch thin for lens-flare streaks (good in dark scenes).
- Final: new Sky, Future/volumetric lighting, light tweaks. Sun through windows is the hero.

## V7 MdyCUSaCDr8 — Coke "How to Build DETAILED Environments in Roblox" (13:55, old cabin exterior)
- **Reference first**: pick a Pinterest photo, pin it over Studio with **PureRef** (always-on-top board) and build against it.
- Drop a **player rig first** as the scale figure; base floor 25 wide, wall height ~8 above the player, 14 thick-ish blocks.
- Order: base shell → roof → detailed parts (logs, stairs, trim) → windows/doors → textures/colours → terrain → foliage → lighting → particles.
- Textures: Toolbox "PBR" packs (MaterialVariants); **union parts that share a texture so the texture doesn't seam/split** at part joins.
- Terrain from PBR rock meshes (PBR Nature Forest pack), recoloured to match; foliage from a PBR jungle pack; scatter rocks big+small along porch/path, only where the camera sees.
- Lighting: Toolbox Sky (misty yellow), Atmosphere Density up, Brightness ~5, a hanging lantern with light as warm accent, clouds.
- **Dust particle box ("dust storm") at floor level = ground mist** — sells depth in dark/abandoned interiors too.

## V8 NYVOBYXnTZ4 — Mallard Designs "How to Make Large Maps" (2:16, generic tips)
- Plan the layout before building (how players navigate, what features). Grid snapping for alignment.
- **Folders per section** (per room/floor/zone) so parts can be found/edited/removed without touching the rest.
- **Reusable assets** placed many times with slight rotate/scale/colour changes = efficient + varied.
- Optimise as it grows: fewer objects, textures and lights. Playtest regularly at player height.

## V9 wgRvZ5M8OnA — BONES "Building Tutorial | Sci-Fi Interior" (13:20, no captions; on-screen text only) — modular corridor
- 0:30–1:50 **Material test board first**: lay 6–9 floor tiles side by side, each with a different PBR MaterialVariant (diamond plate, hex panel, hazard stripes, grate), and pick the combo before building anything.
- 2:00 caption "**Geometric Texturing** — adding depth through offsets, pillars and deeper portions to add details or shadows": floor is not one slab; centre walkway raised/inset, side gutters, hazard-stripe edge strips at every step in height.
- 1:30 caption: "Changes" captions every time he revises — natural not to like work first time; stay open to change (he redesigned the pillar 3×).
- 3:00 Lighting set dark early (black sky, low ambient) with one PointLight + the rig as scale, so he builds *in* the final mood.
- 4:10 Uses a **reference image** (sci-fi corridor concept) pinned on screen.
- 4:20–7:50 **Modular kit pieces**: pillar (X-brace truss, hazard foot, rivet panels), ceiling arch frame (two pillars + angled knee braces + beam), wall panel bay; each built once, then duplicated along the corridor at fixed spacing → rhythm.
- 8:00–9:10 Wall bays layered: back panel + inset panels + horizontal ribs + small boxes/vents; doors set in bays; ceiling ribs repeat with pillars.
- 9:00–10:00 Light colour tests: one hero colour per zone (tried red, magenta, settled on warm orange/amber) — the whole scene reads as one mood.
- 10:30–11:50 Lights hung in each bay on the ceiling (pairs of small fixtures), light pools on floor create a rhythm of bright/dark along the corridor; an end-of-corridor opening + light draws the eye (depth, focal point).
- 12:00–13:00 Props last: crates/containers against walls, red indicator lights, fog/darkness at ends.

## V10 zAoY8pxJM9c — BONES "Building Tutorial | Advanced Lighting" (12:52, abandoned hospital hallway) ★ interior lighting recipes
- Place the **gameplay rig** for sizing first — R6 is shorter than R15.
- **Modular assets**: small segments (wall bay, window bay, pipe, ceiling panel) snapped together like Lego.
- **Name every light source** (Light_LongDim, Light_ShortBright) — two PointLights per fixture with different range/brightness were impossible to batch-edit later. Group fixtures in a folder.
- Parts with Transparency > 0.75 automatically stop casting shadows and pass light; glass at lower transparency must have CastShadow off manually if light should go through.
- **Dark/horror recipe**: fixture colour matched to walls then brightness halved or more; cold teal/green-blue = fluorescent feel, warm can work if heavily toned down. Atmosphere Color + Decay black (or very dark grey), Glare & Haze 5–10. Lighting: everything as dark as possible, **EnvironmentDiffuseScale & EnvironmentSpecularScale 0** (kills the floaty sky-reflection look, roughness flatter), **ExposureCompensation −0.4** (change in decimals only). Optional flicker + flashlight in-game.
- **Daytime interior recipe**: Lighting.Brightness very high (~4+; he used an "absurd" value) + ClockTime/GeographicLatitude rotated so the **sun enters the windows at ~45° downward** → hard sun patches across floor and benches. If sun won't come in, check CastShadow on window glass.
- **Fake global illumination**: Roblox has no GI → add a secondary white/sky-tinted light (SurfaceLight/PointLight on the window side) that's not as bright as outside, acting as light *bouncing* into the room; reuse the indoor fixtures for it.
- Light leaking through wall seams → make walls thicker; else EnvironmentSpecularScale 0.
- **Sunset recipe**: lower the sun, ColorShift_Top orange (colours the sun's light), shift greys/whites in Ambient/Atmosphere toward orange/pink-purple to match the skybox.
- **Don't use mesh "volumetric light beam" models** (dozens of stacked planes per beam) — heavy, looks bad; real Atmosphere + sun shafts or a single translucent part is enough.

## V11 j2ZhZv_L38M — Ice Guy "MASTER Roblox Lighting With This Video" (34:41) ★ every Lighting property + interior light recipes
Global properties:
- Ambient = colour of ALL shadows (indoor + outdoor) → slightly blue. OutdoorAmbient = outdoor shadows only.
- LightingStyle Realistic (Soft only to save perf). Brightness = sun strength, set fairly high for realism.
- ColorShift_Bottom: leave dark. ColorShift_Top = colour where the sun hits → slight warm yellow (blue at night for moonlight).
- EnvironmentDiffuseScale ~0.2–0.3 for realistic (high for cartoon). EnvironmentSpecularScale ~0.9 if lots of metal (0 = flat, no reflections).
- ShadowSoftness ~0.2. ExposureCompensation: tiny + for contrast (or − to darken).
- Sky: **build the scene around the sky** (it drives the light); HDRI Inserter plugin or Toolbox Sky & Atmosphere.
- Atmosphere density ~0.2 unless foggy, Offset low; Color/Decay/Glare/Haze rarely needed.
- SunRays: subtle; Sky.SunAngularSize 5, low intensity, low spread.
- ColorCorrection = best effect: brightness very subtle, **contrast up a bit always**, saturation slightly down for realistic / up for cartoon, tint very subtle (warm yellow).
- Bloom: low threshold, big size, low intensity = soft glow. Blur: never (UI/cutscene only). DepthOfField: near 0, InFocusRadius 50, FocusDistance 0, small FarIntensity.
- Night: ClockTime > 18, raise Ambient a bit (bluer) so players can still see — **too dark = bad gameplay**; more atmosphere density, maybe less contrast.
- Light bleeding through walls → thicker walls, or lower EnvironmentSpecular/Diffuse.
Light objects:
- **Put lights in Attachments**, not parts (easier to move). Shadows = true on every light. Any part that emits light → Neon material.
- **PointLight: always ≥2 stacked** (one short range brighter, one long range dimmer) to fake a soft gradient falloff; uncovered bulbs, candles. His least favourite — combine with other types.
- **SpotLight**: covered sources (ceiling lamps, lamp shades, flashlights). **Range = just reaching the floor** for a nice falloff, not punching through.
- **SurfaceLight** (favourite): tube lights, panels, signs, TVs; takes the part's size not shape; Angle 0 = sharp, higher = softer.
- Combine types on one fixture (point + spot from a lamp). Point attachment slightly lower than the spot so it doesn't blast the ceiling.
- **Vary light sources across the room** — not only identical ceiling lights; add a lamp, a flashlight on a back wall, etc. to break the homogeneity and create interesting shadows.
- Windows: raise Ambient slightly, add a few point lights at windows angled differently for bounce; windows must be big enough.
- **Light colour: house lights are only faintly yellow — only fire/flame is deep saturated orange.** Saturated yellow point lights look terrible.
Manual shading (same as DatBoiEle): Toolbox decal "vignette" on a transparent flat part with CastShadow off on floor and ceiling; black gradient along walls/corners; blurred square/circle glow under objects. **Be subtle**; on huge maps shade the hero rooms only. Small soft 2-point-light attachments in corners where light would come from to lift dark areas.
Horror interior setup: Ambient low, Brightness any, EnvDiffuse 0.2, EnvSpecular 0.9, Realistic. Per fixture: attachment A = 2 PointLights (low brightness, faint yellow, short/bright + long/dim), attachment B = 2 SpotLights (main light on objects, range touching floor, one soft one direct). Extra odd sources (a lamp with 3 point lights of increasing range, a flashlight spotlight on the back wall).
Particle glows: Attachment + ParticleEmitter (LightInfluence 1, FacingCamera, size start≈end with a bump mid, transparency 1→visible→1, Lifetime 2, Rate 2, TimeScale <1, random rotation for textured flares) + PointLight. Lens flare = flare texture + a background glow emitter.
Beam light shafts for spotlights: Attachment at the lamp + at the floor, Beam TextureMode Stretch, TextureLength 1, LightInfluence 1, LightEmission 1, transparency fades to 1 at the floor and partly transparent at the top, Width0 slightly smaller than Width1, Spot angle matches beam spread.
Cartoon recipe: Ambient high + very blue, Brightness 4.5, ColorShift_Top very yellow, EnvDiffuse/Specular high, Exposure +, cartoony sky, denser atmosphere offset 0, bloom low threshold, CC contrast + saturation up, slightly blue tint, sunrays subtle.

## V12 adgCWET34rU — Ice Guy "How to Make Realistic Lighting" (5:18, free-model city, ~10 min pass)
- Order: **Sky first** (HDRI Inserter plugin) → rotate SkyboxOrientation (e.g. −45) so the sun sits where it gives dramatic light → Atmosphere (density down a lot) → Ambient slight blue → Brightness 4.5 → ColorShift_Top warm → EnvironmentDiffuseScale down a lot → EnvironmentSpecularScale slightly down → Realistic → OutdoorAmbient a bit blue → ColorCorrection (brightness 0, contrast slightly up, saturation slightly down, tint barely warm) → Bloom trick (threshold very low, size small, intensity very low = subtle glow) → DepthOfField (near 0, small far blur; don't overdo, looks smudgy).
- "Every environment is different — don't copy numbers, tweak to fit"; build/textures amplify lighting.

## V13 XPgX0YW2YeM — Fluorlite "Verdant Forest Scenic Walkthrough" (0:25 showcase, no narration)
- Stylized (Ghibli-ish) forest: saturated greens, layered foliage density (grass in front, bushes mid, trees back), soft blue shadows, light grey stylized rocks, a dirt path as the leading line, flowers as colour accents. Reference target for the *stylized* lighting/foliage style (cartoon recipe in V11) — interior use: planters, courtyards, greenhouse rooms, window views.
