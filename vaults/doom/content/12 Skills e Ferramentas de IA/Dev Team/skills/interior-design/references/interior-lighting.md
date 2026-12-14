> [!tip] Updated guide: [[Lighting Guide (2026)]]

# Interior lighting

"The lighting is where everything comes together" (ToastDev). But "it's more about the assets and how you place objects and lights than the Lighting settings" (DatBoiEle). So light a room that is already well laid out. Numbers below are starting points from the videos. Every scene needs tuning ("don't copy exactly what I did", Ice Guy).

## 1. Order of work

1. **Sky first, then build the lighting around it.** The sky drives ambient and reflections. Use the HDRI Inserter plugin or a Toolbox Sky (Ice Guy ×2, Coke).
2. **Aim the sun.** For a sunlit room, rotate ClockTime and GeographicLatitude so the sun enters the windows at about **45° downward** and hard sun patches land on the floor and furniture (BONES). `InteriorKit.aimSun(InteriorKit.sunDirFor(windowPos, floorPoint, 45))` does it, tested to within 0.2°. You can also rotate `Sky.SkyboxOrientation` so the sun sits in a dramatic spot (Ice Guy).
3. **Set the global Lighting** from a mood recipe (§3), with Technology = Future.
4. **Place fixtures** (§4): named, in Attachments, layered.
5. **Fake what Roblox lacks.** No GI: add bounce lights. Weak AO: add shading decals (`shading-and-detail.md`).
6. **Post effects last, subtle:** ColorCorrection, Bloom, DepthOfField, SunRays.
7. **Check in Play mode at player height**, and on the lowest graphics level. The decal shading still shows there; shadows don't.

## 2. Global properties: what each one does

| Property | Effect | Starting value |
|---|---|---|
| `Ambient` | colour of **all** shadows, indoor and outdoor | slightly blue; low for horror, higher for night gameplay |
| `OutdoorAmbient` | outdoor shadows only | slightly blue |
| `LightingStyle` | Realistic vs Soft | Realistic (Soft only to save perf) |
| `Brightness` | strength of the sun | 3–4.5 for daylight; low at night |
| `ColorShift_Top` | colour where the sun or moon hits | faint warm yellow by day, orange at sunset, blue at night |
| `ColorShift_Bottom` | opposite side | leave dark |
| `EnvironmentDiffuseScale` | sky-derived ambient (a weak bounce) | 0.2–0.3 realistic; 0 horror; 1 cartoon |
| `EnvironmentSpecularScale` | sky reflections on metal and wet surfaces | 0.9 with lots of metal; 0 = flat (horror, stylized) |
| `ShadowSoftness` | blur of shadow edges | 0.1–0.2 |
| `ExposureCompensation` | exposure bias before tone-mapping | change in decimals only: +0.1 punchy, −0.4 dark |
| `ClockTime` / `GeographicLatitude` | sun position | aim through the windows |
| Atmosphere `Density` | distance fog / depth | 0.2–0.3 clear; 0.4+ moody; black Color+Decay for horror |
| Atmosphere `Offset` | horizon silhouette vs blend | low |
| ColorCorrection | the best effect | brightness ≈ 0; **contrast slightly up, always**; saturation −0.05…−0.15 realistic or +0.2 cartoon; tint barely warm or cool |
| Bloom | glow on bright parts | low threshold, big size, very low intensity |
| DepthOfField | distance blur | near 0, InFocusRadius 50, tiny FarIntensity; never Blur |
| SunRays | god rays | tiny: Sky.SunAngularSize 5, low intensity and spread |

## 3. Mood recipes (also in `InteriorKit.Presets`)

| Mood | Global | Fixtures |
|---|---|---|
| **Horror / abandoned** (BONES, Ice Guy) | ClockTime night; Ambient near black; EnvDiffuse 0 and EnvSpecular 0 (flatter, kills sky shine; keep Specular 0.9 if the metal must gleam); Exposure −0.4; Atmosphere Color + Decay black, Glare/Haze 5–10, density ~0.45 | cold teal/green-blue fluorescents at **half brightness or less**; warm works only if heavily toned down; flicker; flashlight for the player |
| **Sunlit day interior** (BONES, DatBoiEle) | Brightness high (~4.5), sun at 45° through big windows, Ambient lifted a little as fake bounce, ColorShift_Top faint warm | few interior lamps on; a **bounce light** at each window (§5); skylight hole for dark back corners |
| **Sunset** (BONES) | sun low (ClockTime ~17.8), ColorShift_Top orange, Ambient/Atmosphere shifted orange–pink–purple to match the skybox | warm lamps just turning on |
| **Cozy night** | ClockTime 21, low Brightness, bluish moonlight via ColorShift_Top, Ambient high enough to see ("too dark = bad gameplay", Ice Guy), denser atmosphere | warm low lamps, candles, fire as hero |
| **Liminal / garage** (ToastDev) | dark ambient, green ColorCorrection grade | fluorescents with PointLight + SurfaceLight, fake light-shaft parts, orange spill from a doorway for contrast, dust specks |
| **Cartoon / stylized** (Ice Guy, DatBoiEle trees) | Ambient high and very blue, Brightness 4.5, ColorShift_Top very yellow, EnvDiffuse/Specular high, Exposure +, cartoony sky, bloom glow, contrast and saturation up | coloured fill lights: blue inside foliage, leaf-coloured above |

One hero colour per zone. BONES tried red and magenta before settling the whole corridor on amber; the scene reads as one mood.

## 4. Fixtures: light objects

- **Put lights in Attachments, not parts.** They're easier to move (Ice Guy). **Name every light** (`Lamp3_PointNear`): BONES had to hunt unnamed duplicates one by one. Group fixtures in a folder.
- **The emitting part is Neon** (bulb, tube, screen) so it glows with Bloom (Ice Guy).
- **PointLight: always stack 2** (or 3 for lamps): short range and brighter + long range and dimmer, to fake a soft falloff. A single PointLight has an ugly hard-edged sphere. Use it for bare bulbs and candles. Sit the point attachment a little *below* a ceiling lamp so it lights the walls, not the ceiling.
- **SpotLight** for anything covered (shades, ceiling lamps, flashlights). **Range = just reaching the floor**, never punching through it, for a nice falloff. Pair a narrow strong spot with a wide soft one.
- **SurfaceLight** (Ice Guy's favourite) for tubes, panels, signs, TVs and windows. It takes the part's size, not its shape. Angle 0 = sharp; higher = softer.
- **Combine types on one fixture** (point + spot from a lamp; point + surface on a fluorescent; ToastDev).
- **Vary the sources across the room.** Don't use only identical ceiling lights. Add a floor lamp, a desk lamp, a flashlight on the back wall, a screen glow. That breaks the homogeneity and makes interesting shadows (Ice Guy).
- **Colour.** Room lights are only *faintly* warm (`255,236,214`). Deep saturated yellow/orange belongs to fire and flames only. Saturated yellow point lights "look terrible" (Ice Guy). `audit` flags them.
- **Shadows.** Hero lights cast shadows. Fill and bounce lights don't (`Shadows = false`): that's cheaper and avoids double shadows. Light is cast **for the shadows**: place lamps so shelves, beams and window frames throw shapes (Ice Guy tip 2).
- **Fixtures must light the way they face.** A floodlight model with no light pointing out of it reads as fake. Add an invisible part in front with a SurfaceLight (Ice Guy).
- `InteriorKit.fixture(part, "bulb" | "ceiling" | "tube" | "candle")` builds these, named and tagged `InteriorLight`.

## 5. Windows, sun and fake global illumination

- Sunlight through a window should brighten the whole room by bounce, but **Roblox has no GI**. Fake it:
  - add a secondary light at the window side (SurfaceLight on the window, or a PointLight/SpotLight pointing in), white or sky-tinted, **dimmer than outside** (BONES diagram);
  - or a few PointLights at the window, angled differently, for varied shadows;
  - raise `Ambient` slightly (Ice Guy).
- **Windows must be big enough** to cast light in. Small windows plus manual lights give messy shadows (Ice Guy).
- **Plan light and dark.** Half the couch in sun and half in shadow = contrast (DatBoiEle). If the back of the room is dead, cut a skylight or add a window.
- Glass: parts above 0.75 transparency stop casting shadows automatically. Below that, turn `CastShadow` off on glass, or the sun won't come in (BONES' "gold star" bug).
- **Light leaking through walls or seams** → thicker walls. If it persists, lower EnvironmentSpecularScale (Ice Guy, BONES).

## 6. Light shafts, glows and particles

- **Don't use mesh "volumetric beam" models.** They are dozens of stacked planes, heavy and ugly (BONES).
- **Cheap shaft:** one translucent Neon/Glass part under a lamp, transparency ~0.85–0.9 (ToastDev).
- **Beam shaft** (Ice Guy): an Attachment at the lamp and one on the floor; Beam with TextureMode Stretch, TextureLength 1, LightInfluence 1, LightEmission 1; transparency partly transparent at the top, fading to 1 at the floor; Width0 slightly smaller than Width1; the SpotLight angle matches the beam spread.
- **Glow sprite:** Attachment + ParticleEmitter (LightInfluence 1, FacingCamera, Lifetime 2, Rate 2, TimeScale < 1, size and transparency curves that fade in and out so there's no flicker; random rotation for textured flares) + a PointLight.
- **Dust:** a "Specks" ParticleEmitter floating in light beams (ToastDev). A dust-storm emitter at floor height = ground mist (Coke).
- **Fake light pools:** the blurred decal tinted pale yellow on the floor under lamps (`InteriorKit.lightPool`, DatBoiEle). Stretch it thin for lens streaks in dark scenes.

## 7. Performance

- Shadowed local lights are the expensive part. Keep shadows on for the lights that matter and off for fill and bounce lights.
- Fewer, layered fixtures beat many identical ones. Copy one finished fixture model instead of re-tuning each.
- For big maps, do the full lighting pass on hero rooms and a simpler one elsewhere (Ice Guy on manual shading time).
- Interiors under the map (Hoarfang style) get their own lighting via a per-zone ambience LocalScript keyed on an `Indoors` or `Zone` attribute. Snapshot and restore the outdoor values.

## Additions from the 2026-10-24 environment batch
Sources: `world-builder/references/environment-video-study.md` (Ice Guy volumetrics and reflections, DatBoiEle's Ultimate Lighting and Nature Tunnel).
- **Window glass:** Glass material, transparent, **CastShadow off** so the sun still comes through. Tint it the outside light colour (warm yellow) to warm a bland skybox.
- **Window light shaft:** a stack of thin transparent parts (or a Blender plane array, DoubleSided, Transparency ≥ 0.9) whose box lines up exactly with where the sun patch lands, with no wasted volume. Parts catch shadows and PointLight colour; imported meshes don't. Rotate a second copy on another axis so the shaft reads from the side.
- **Mirror and polished floors:** a MaterialVariant with MetalnessMap white and RoughnessMap black. Grey roughness blurs the reflection; lower metalness weakens it. It reflects the skybox outdoors, so use it indoors only.
- **Fake bounce at windows:** a PointLight with Shadows on, slightly warm, just outside the window. It lifts only the shadows near the window.
- **Auto exposure** makes outside openings blow out from inside, which sells tunnels and dark rooms.
- **Colour bleed:** tint walls next to a strongly coloured object slightly toward its colour, and add a small vibrant accent in dark corners and along fake-shadow edges so shadows aren't dull grey.
