# Level design and Roblox environment reference

> To build: `roblox-building` covers the general Studio workflow. `roblox-blocky-builds` covers Vanta's blocky Deepwoken style and the KFKit generators. This file holds the theory and the engine facts.

## Contents
1. Blockout
2. Metrics
3. Wayfinding
4. Composition
5. Playtesting levels
6. Modular kits
7. Lighting
8. Terrain, materials, PBR, textures
9. Streaming-friendly layout
10. Sound zones
11. Hub/lobby recipe
12. Sources

## 1. Blockout (Level Design Book)
1. Sketch the layout.
2. Lay a ground plane, add a **scale figure** (an R6 or R15 dummy), and make walls 150–200% of its height.
3. **Playtest in-engine with gravity.** Flying the editor camera tells you nothing.
4. Diverge, iterate, repeat. "99% of the time, your blockout will not survive a playtest."

Rules of thumb:
- Doorways and halls should be at least **2× the scale figure's width**.
- Use light, gridded, world-aligned textures. Colour walls differently from floors.
- **Scale is the most common mistake.**
- Multiplayer rule of thumb: about **8–12 s from spawn to objective**.

## 2. Metrics
- **Build a "metrics zoo" test map** with jump heights and gaps, step heights, corridor widths, door sizes, cover heights and slope limits.
- **Player metrics** are measured; **building metrics** are decisions you make.
  - Corridors at least 2× the player's width. Doors narrower than halls.
  - Stairs at 30–35°, with a landing every 12–16 steps.
- **Roblox scale:** 1 stud ≈ 28 cm (Beyond the Dark).
  - Default R15 character jump height is about 7.2 studs, with WalkSpeed 16.
  - **Measure your own:** use your game's WalkSpeed, JumpPower and character type.
- **Lock camera height and FOV early.** Everything reads differently if they change later.

## 3. Wayfinding
- **Lynch's mental map:** paths, edges, districts, nodes, landmarks.
- **Aids**, from subtle to direct, with the Level Design Book's rough noticing rates:
  - **Subtle (1–20%):** allegory, unusual detail, sound, typology.
  - **Coarse (35–60%):** sightlines and composition, lighting and colour (~40%), in-world signs, environmental storytelling (~50%), repetition.
  - **Situational (70–93%):** breadcrumbs or "weenies" (~80%), dynamic world UI, active threats.
  - **Direct (95–98%):** barriers, HUD markers.
- **Start subtle, and add stronger aids where playtests show players getting lost.**
  - Kids and mobile players need more situational aids: Beams or trails to the objective, glowing portals, ProximityPrompts.
- **The Half-Life 2 lesson:** players don't look up unless something draws the eye. They look where they move, and notice contrast in colour, shape, light and motion.
- **Signage types:** informational, directional, identification, regulatory.

## 4. Composition
- **Hierarchy comes from contrast:** height, density, orientation, shape, value and saturation.
- **Kinds of view:**
  - **Landmark:** visible from far away. Spawn should face one.
  - **Sightline:** empty space that offers a view.
  - **Vista:** an overview before an arena.
  - **Approach:** a path that reveals the vista.
- **Leading lines** are disputed by the Level Design Book. Treat them as a minor aid, not a rule.
  - For the cinematic camera, rule-of-thirds composition and salience, see Miriam Bellard's GDC 2019 talk.
- **Shape language:** round = friendly, square = stable or safe, triangular = danger. This applies to buildings and props in Vanta's blocky style too.
- **Value contrast:** keep the walkable path a different value (lighter or darker) from the walls.

## 5. Playtesting levels
- **Formats:** self (daily), peer critique, blind/public.
- **During a session:** observe more than you ask. Ask testers to think aloud. Prefer screen + voice recordings over surveys ("avoid evil data").
- **Telemetry:** log death positions, time-to-objective and heatmaps (`LogCustomEvent` with a zone field).
- **Debrief:** ask comprehension questions ("where were you trying to go?"). Suggestions are often wrong, but the problem behind them is real.

## 6. Modular kits (Roblox)
- **Grid:**
  - Pick a grid, e.g. **7.5-stud** (Modern City kit) or **16-stud** (Beyond the Dark).
  - Snap Move to the grid and Rotate to 45°. Turn Collisions off while placing.
- **Pivots:**
  - Keep them consistent (front-bottom corner, or a logical snap point).
  - **Move one piece at a time.** Multi-select averages the pivots.
- **Packages:** make every kit piece a **Package** with auto-update. Beyond the Dark updated 1,000+ wall panels through one package.
- **Textures:**
  - Trim sheets covered about 90% of Beyond the Dark's architecture.
  - Name SurfaceAppearances with an `_SA` suffix. They need UVs, so they don't work on Parts.
- **Variety:** swap MaterialVariant or tint, overlay grunge decals, add props.

## 7. Lighting
- `Lighting.Technology` is being superseded by **`LightingStyle`** and **`PrioritizeLightingQuality`**:
  - `LightingStyle`: **Realistic** (full) or **Soft** (flat or retro).
  - `PrioritizeLightingQuality`: true keeps quality, false keeps view distance.
- **Defaults:**
  - Ambient = 0,0,0. OutdoorAmbient = 127,127,127.
  - ShadowSoftness = 0.2.
  - ExposureCompensation = 0, range −5 to 5.
  - **EnvironmentDiffuseScale and EnvironmentSpecularScale = 0.** Raise them toward 1 for realistic ambient light and metals, and lower Ambient when you do.
- **Shadow voxels** are 4×4×4 studs, so very small objects get poor shadows.
- **Light limits:** Point, Spot and Surface lights have a maximum Range of 120.
- **Atmosphere:**
  - Density hides distance.
  - Offset: high gives horizon silhouettes, low blends into the sky.
  - Haze, Color (needs Haze), Glare, Decay.
- **Post-processing:**
  - Effects: Bloom, Blur, ColorCorrection (Brightness, Contrast, Saturation, TintColor), DepthOfField, SunRays, ColorGrading (Retro tonemapper).
  - Parent an effect to Lighting for everyone, or to Camera for one player (e.g. blur while a menu is open).
- **Day/night:** `ClockTime` and `SetMinutesAfterMidnight`.

## 8. Terrain, materials, PBR, textures
- **Terrain:**
  - 4-stud voxels. Heightmaps import at 1 px = 4 studs, up to 4096².
  - Water: colour, reflectance, transparency, wave size and speed.
  - Grass decoration is on the Grass material.
  - Scripting: `Terrain:FillBlock/FillBall/FillCylinder/FillWedge`.
  - Some projects ban Terrain (Nullwave Tundra uses parts only). Check the project's Approved Methods.
- **Materials:**
  - MaterialService holds **MaterialVariants**, set up in the Material Manager or Generator.
  - "Set as Override" is the **only** way to put custom materials on terrain.
  - Parts reference variants **by name**, so swapping MaterialService collections reskins the whole place.
- **SurfaceAppearance (on MeshParts):**
  - Maps: Color, Normal (OpenGL convention), Roughness, Metalness, Emissive.
  - AlphaMode: Overlay, Transparency, TintMask.
  - Colour tint is free, so author albedo near-white.
- **Textures:**
  - Size by object: 5×5 studs → 256², 10×10 → 512², 20×20 → 1024². Maximum 4096².
  - **Most textures should be 512² or less.**
  - Glass refraction is not supported on mobile.

## 9. Streaming-friendly layout
- **Workspace settings:** `StreamingMinRadius` 64 and `StreamingTargetRadius` 1024, `ModelStreamingBehavior = Improved`, `PauseOutsideLoadedArea`, `Opportunistic`.
- **Models:**
  - Group related parts into Models and keep each one's extent small. Set `LevelOfDetail = SLIM` on static models.
  - Make scripted models **Atomic**.
- **Teleports:** call `RequestStreamAroundAsync` before teleporting a player to a portal destination.
- **What stops when content streams out:** sounds, prompts, ClickDetectors and SurfaceGuis on those parts. Put persistent ambience on a non-streamed parent.
- **Testing:** set TargetRadius to 64 and walk every route. The debug overlay is Shift+F3, then the 4th panel.

## 10. Sound zones
- **Volumetric audio:** set `SoundService.VolumetricAudio = Enabled` and put the sound inside an invisible, anchored, non-colliding part that covers the zone.
  - Example: rain on a car with RollOff 15 → 60.
- **"The grass is always greener":** always have a more intriguing sound in the distance to pull exploration.
- **New Audio API:** an `AudioEmitter` with `AudioInteractionGroup` gives a clean zone. Details are in `vfx-audio-artist`.

## 11. Hub/lobby recipe (synthesis)
1. **Spawn faces a landmark:** the main portal or the next goal, lit and high-contrast.
2. **Shops** are grouped by proximity, each with an identification sign. Put the core-loop shop nearest.
3. **Portals** are bright, animated weenies, with Beams or trails for new players.
4. **Break the straight path** so players pass other attractions (Beyond the Dark).
5. **Leave space for social play:** a plaza, a trading spot, somewhere to show off.
6. **Keep it lean for performance:** the hub is where every new player's phone loads first.

## 12. Sources
- book.leveldesignbook.com — process/blockout, /blockout/metrics, /blockout/wayfinding, /blockout/massing/composition, /blockout/playtesting (B/I; free)
- create.roblox.com/docs/en-us/environment/lighting (B), /atmosphere (B), /post-processing-effects (B); reference Lighting (A)
- …/parts/terrain (B), /parts/materials (I), …/art/modeling/surface-appearance (I), /texture-specifications (I)
- …/workspace/streaming (A), /streaming/techniques (A)
- …/tutorials/use-case-tutorials/modeling/assemble-modular-environments (I); …/resources/beyond-the-dark/building-architecture (I); …/resources/the-mystery-of-duvall-drive/design-dark-soundscapes (I)
- Talks:
  - Shaver & Yang "Invisible Intuition: Blockmesh and Lighting Tips" (GDC 2018) youtube.com/watch?v=09r1B9cVEQY (I)
  - Miriam Bellard "Environment Design as Spatial Cinematography" (GDC 2019) youtube.com/watch?v=L27Qb20AYmc (I)
  - Jim Brown "The Importance of Nothing" (GDC 2014) youtube.com/watch?v=GZ99gAb4T0o (I)
  - Burgess & Purkeypile "Modular Level Design of Fallout 4" (GDC 2016) youtube.com/watch?v=QBAM27YbKZg (A)
  - Scott Rogers "Everything I Learned About Level Design I Learned from Disneyland" gdcvault.com/play/1305 (B)
  - Adriaan de Jongh "Playtesting: Avoiding Evil Data" youtube.com/watch?v=6EUeYu0aPn4 (I)
  - Matthew Gallant, Uncharted: The Lost Legacy train blockout youtube.com/watch?v=5Cv30vCgPso (B)
- Books:
  - Christopher Totten, *An Architectural Approach to Level Design* (I)
  - Frederick, *101 Things I Learned in Architecture School* (B)
  - Ching, *Architecture: Form, Space and Order* (I)
