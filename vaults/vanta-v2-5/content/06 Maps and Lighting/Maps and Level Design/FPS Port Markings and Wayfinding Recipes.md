---
tags: [roblox, maps, fps, port, signage, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/SurfaceGui
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/TextLabel
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
---
# FPS Port Markings and Wayfinding Recipes

Use these fictional no-upload signs and painted markings to carry the port theme into routes and props. The measurements are proposed visual recipes; they do not come from a built or measured Test 004 scene. Reuse the 22 × 9 × 9 and 44 × 9 × 9 stud container blockouts and the observed Test 004 rust/navy/teal/mustard colors from [[FPS Port Kit Geometry Recipes]]. The earlier note already supplies one warehouse `03` facade sign and exact broad facade bands; this note covers container ID plates, repeated dock codes, and lane/safety paint so those pieces share a small system.

## Port sign kit

Parent one `SurfaceGui` to each sign plate with `SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud`, `PixelsPerStud = 24`, and `AlwaysOnTop = false`. Keep its `Face` aimed outward; on an unrotated plate, `Front` faces `−Z` and `Back` faces `+Z`. Use opaque plate backing and one consistent type/color system. The numeric font values below are `TextLabel.TextSize` canvas offsets, not guaranteed native display pixels.

| Use | Proposed size and construction | Visual content |
|---|---|---|
| Container ID plate | `Part.Size = Vector3.new(7, 2, 0.06)`; parent to the container model at `Y = H - 1.5`. On long sides, place centers at `X = -L/2 + 4.25`, `Z = ±4.53`; mirror the plate for each face. With the part's default orientation, use `SurfaceGui.Face = Enum.NormalId.Back` on `+Z` and `Front` on `−Z`. Use `CanCollide = false`, `CanTouch = false`, and `CanQuery = false`. | Dark charcoal panel `#202832`, a full-width 0.12-stud-high mustard header stripe `#C4962E`, cool-white text `#F0F3F5`, one large code such as `Q-04`, and a smaller second line such as `NORTH QUAY`. Keep both labels fictional; use no shipping-company logo or copied real container ID. |
| Dock bay number | `Part.Size = Vector3.new(5, 2.5, 0.08)` on a warehouse/gantry-facing plate. | One high-contrast code such as `BAY 03`, `TextSize = 28` bold, centered; optional `TextSize = 16` short direction/role line below. |
| Arrow plate | `Part.Size = Vector3.new(3, 1.5, 0.06)`; on its 72 × 36 virtual canvas, center a 20 × 20 px three-bar Frame arrow beside a short `TextSize = 18` `TextLabel` such as `Q2`. Use a 12 × 3 px shaft and two 8 × 3 px head strokes. | Dark plate, cool-white text/arrow, optional mustard accent. Point it along a route confirmed in the later target map. |

The 7 × 2 stud ID plate at 24 pixels per stud yields a 168 × 48 virtual `SurfaceGui` canvas. `TextSize = 26` for the main code and `TextSize = 14` for the second line leave room for a short gap and a few canvas offsets of margin; use one line only if the code does not fit. Keep text left-aligned with 8 canvas-offset inset, `TextScaled = false`, and bold, plain sans-serif type; set the plate background opaque enough for contrast. `PixelsPerStud` makes the canvas density depend on world size; Creator Hub advises choosing it for expected viewing distance and warns that high density on large surfaces can cost performance. Here the surface is deliberately small. `AlwaysOnTop = false` leaves the sign occluded like other scene geometry; it is world signage, not a floating HUD. [SurfaceGui](https://create.roblox.com/docs/reference/engine/classes/SurfaceGui) · [TextLabel](https://create.roblox.com/docs/reference/engine/classes/TextLabel)

At `PixelsPerStud = 24`, the plate uses about 8,064 surface pixels per side (`7 × 2 × 24²`). This arithmetic is not a measured device cost. Reuse one layout and change only the short code/color key per prop; do not add a high-density GUI to every small bollard or decorative crate.

## Warehouse rack bay labels

The saved v6 image shows rack bays but no readable bay labels. Reuse the existing no-upload 5 × 2.5-stud dock-bay plate and 24 PixelsPerStud style from the sign kit. Fit six proposed aisle-facing plates to the rack and roof coordinates in [[FPS Port Warehouse Interior Aisle and Rack Recipe]]:

| Bank | Plate center X | Plate face into aisle | Plate Z centers | Plate Size X × Y × Z |
|---|---:|---|---|---|
| Left | −9.04 | Right (+X) | −8, 0, +8 | 0.08 × 2.5 × 5 |
| Right | +9.04 | Left (−X) | −8, 0, +8 | 0.08 × 2.5 × 5 |

Place every plate center at Y = 18.0. Its bottom is Y = 16.75, 0.70 studs above the proposed top-cargo height of 16.05; its top is Y = 19.25, 0.75 studs below the proposed roof-truss bottom chord at Y = 20.0. Each plate spans 5 studs along Z, leaving 1.5 studs inside each 8-stud bay end. The six fictional single-line labels can use WH-L-01 through WH-L-03 and WH-R-01 through WH-R-03. Center the text, use TextSize 28 bold, and reuse the existing dark panel, cool-white text, and thin mustard header. At 24 PixelsPerStud, each plate has a 120 × 60 virtual canvas.

For a suspended option, add one Metal stem per plate, 0.12 × 0.90 × 0.12 studs, centered at (X = ±9.04, Y = 19.625, Z = the plate center). This aligns the stem with the proposed roof trusses at Z = −8, 0, +8. The stem overlaps the plate top and truss bottom by about 0.075 studs each. These are derived coordinates, not recorded roof or sign properties. Keep SurfaceGui AlwaysOnTop false so labels do not reveal a bay through a rack or other cover.

**Tradeoff:** suspended plates make six rack cells readable at the aisle entrance, but add overhead detail near the lights. Omit the six plates and use the existing warehouse doorway sign if a cleaner roofline is preferred. Neither option is selected. Review whether the label text remains legible from both approaches and whether plates distract from opponent silhouettes.

## Warehouse aisle floor-marking options

The proposed warehouse aisle in [[FPS Port Warehouse Interior Aisle and Rack Recipe]] is X = −9…+9 and Z = −18.5…+18.5, with the rack run between Z = −12 and +12. The saved Test 004 screenshot and notes do not establish an aisle stripe or its meaning. Reuse the existing flat no-upload strip construction: 0.18-stud line width, 0.02-stud thickness, center Y = floor top + 0.012, anchored, with CanCollide, CanTouch, and CanQuery false. The floor recipe places its proposed visual overlay top at Y = 0.04, so an example strip center is Y = 0.052. Each layout below is visual only; none defines movement or vehicle rules.

| Option | Exact proposed layout | Tradeoff |
|---|---|---|
| Centerline | One 0.18-stud-wide line at X = 0. From Z = −12 to +12, place an 8-stud segment from −12 to −4, leave a 4-stud gap from −4 to 0, place an 8-stud segment from 0 to +8, then leave the final 4 studs unpainted. Use cool white #D6D2C8. | Gives a simple route cue with few parts. It bisects the aisle and may run under the proposed center-aisle forklift. |
| Vehicle-envelope pair | Two dashed lines at X = −3.2 and +3.2, using the same Z segments and 0.18-stud width. Use muted mustard #C4962E. The lines bound a 6.4-stud strip; the proposed 5.6-stud forklift centered at X = 0 leaves 0.4 studs from each vehicle edge to a line. | Relates to the static vehicle envelope, but may look like an approved vehicle-only lane. It is not a navigation or collision rule. |
| No added aisle stripe | Keep the proposed floor plain and use the optional bay plates, doorway sign, and existing route numbers for orientation. | Preserves the clean floor and opponent silhouettes; gives less route direction inside the warehouse. |

Keep the same segment sequence if comparing the two painted options. Do not extend a line through the loading threshold or across the warehouse door until the chosen threshold and outside lane are reviewed together. Compare both team approaches and a grayscale view so the stripe does not replace shape, lighting, or sign cues. The values are proposals; no line or floor property was measured in Test 004.

## Safe-lane and loading-zone markings

Place every coordinate relative to the actual floor top. For a Part-based no-upload layout, use anchored `SmoothPlastic` strips with `CanCollide`, `CanTouch`, and `CanQuery` false. Make the marking top sit just above the floor so it does not z-fight: use 0.02 stud thickness and a strip center 0.012 stud above the floor top. These are visual pieces only; they must not change player collision, weapon rays, or cover.

| Marking | Exact proposed pattern | Color/use |
|---|---|---|
| Quay-edge warning line | Continuous 0.25-stud stripe, 0.02 studs thick; place its center 3.0 studs landward of the actual collision/drop boundary. | Muted mustard `#C4962E`, backed by a parallel 0.08-stud charcoal line 0.30 studs inboard if floor contrast is weak. |
| Walk lane | Two 0.18-stud lines, 4 studs apart; repeat 8-stud solid segments with 4-stud gaps only where a dock vehicle/service lane crosses the route. | Cool white `#D6D2C8` on dark concrete; use a small arrow at junctions rather than filling the player path with arrows. |
| Loading hatch | 6 × 8 stud bay. Add 0.20-stud diagonal stripes at 45° with 0.80-stud clear gaps; clip the bars to the bay rectangle. | Alternate mustard and charcoal bars. The hatch is a no-stop staging-zone cue, not a gameplay blocker. |
| Route/dock number tile | 2.5 × 2.5 stud square outside the central reticle path, at route splits only. | Large `Q1`, `Q2`, or `B3` code, `TextSize = 36` bold; repeat the same code on the matching container/warehouse plate. |

For repeated paint strips, calculate center points in a local route frame before placing parts. For a stripe length `L` rotated in plan by angle `θ`, use `X = X₀ + d·cos(θ)` and `Z = Z₀ + d·sin(θ)` for each local offset `d`. A 45° hatch strip that must fit inside a finite rectangle needs its length clipped to the rectangle; do not let decorative bars extend across the walking route. Keep the paint family sparse and reserve team colors for the actual team/objective indicators.

## SurfaceGui sizing alternatives

| Choice | When it fits | Tradeoff |
|---|---|---|
| `PixelsPerStud = 24` on the small plate | Repeated 7 × 2 ID panels where glyph size should stay similar in world space on both 20 ft and 40 ft containers | World-scale text remains consistent; rendered pixel density varies with the physical plate, and the number should be measured at the intended viewing distance. |
| `SizingMode = Enum.SurfaceGuiSizingMode.FixedSize` with `CanvasSize = Vector2.new(512, 128)` | One large warehouse sign or a fixed-layout billboard panel | Fixed virtual resolution is easy to lay out; the same text may appear at different world sizes on differently sized faces. |
| Flat colored Parts only | Floor stripes, edge lines, and simple two-color panels | No text or uploaded art; minimal content complexity, but codes and arrows need separate geometry/text. |

Do not set `AlwaysOnTop = true` on combat-map wayfinding unless the whole target specifically wants labels drawn through walls. A floating sign can reveal routes/objects through cover and can compete with the minimap. The greybox-to-environment workflow keeps sightlines, route readability, and cover visible during the art pass; recheck each sign from both spawn approaches rather than assuming a readable face from one view. [Greybox curriculum](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)

## Later review checklist

- Compare the fictional signs against Test 004's rust, navy, teal, mustard, and warm-light palette; retain the earlier test colors as observations, not as mandatory final art.
- Capture the same container cluster at the expected player view distance. Confirm `Q-04` reads before the text line; remove the second line if it becomes unreadable.
- Check wayfinding from both team spawn routes, at route splits, in the open apron, and near the warehouse entrance. A sign hidden by container stacks does not count as useful navigation.
- Walk the map with collision and query visualization enabled later. Confirm paint strips and sign plates are non-colliding and do not alter weapon/camera ray policy.
- Compare `PixelsPerStud` and fixed-canvas signage on one representative small plate; keep the lower-complexity path if both read the same.
- Inspect grayscale and reduced-text-size captures. Codes, positions, arrows, and shape differences should still distinguish route direction without color alone. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

All marking dimensions, sign copy, colors, and readability remain proposals. No map, sign, or Studio scene was built or captured for this note.

**Back:** [[Maps and Level Design Index]]
