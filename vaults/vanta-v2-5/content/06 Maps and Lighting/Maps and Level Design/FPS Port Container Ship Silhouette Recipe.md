---
tags: [roblox, maps, fps, port, ship, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/environment/terrain
---
# FPS Port Container Ship Silhouette Recipe

Test 004 - FPS Port Map Greybox and Theme records that its v6 pass used a station-lofted hull and cheap LOD containers; v7–v8 added a raked/flared bow, boot-top band, rust streaks, forecastle details, and mooring gear. The test notes do not give the ship's dimensions or exact station coordinates. This recipe provides a separate **proposed fictional silhouette** sized against the port-map and quay context; it is not a reconstruction of the saved Blender ship and has not been built.

## Choose a placement option

| Option | Proposed blockout | Tradeoff |
|---|---|---|
| Distant water landmark | Hull envelope `L × beam × depth = 200 × 24 × 27` studs; parallel to the quay and outside the gameplay boundary, with the nearest hull point at least 24 studs beyond the boundary. | Supports the port read with little playable-space cost; may be hidden by stacks or crane structure, so confirm the spawn view later. |
| Short docked freighter | Hull envelope `160 × 22 × 25` studs, aligned beside an unoccupied quay section. Keep the walking lane open and leave every ship edge outside any intended player route. | Creates a stronger local landmark and close silhouette detail; occupies view space and needs more overlap, sightline, and collision review. |

Use the first option as the low-detail planning baseline. Both dimensions are artistic scale proposals, not real ship specifications. Orient `X` along the ship's length, `Z` across the beam, and `Y` vertical. Place from the actual water surface and map boundary: do not assume a fixed absolute coordinate from the 160 × 160-stud play area. Preserve the crane landmark in both spawn views.

## Hull loft proportions

For the distant 200 × 24 × 27-stud option, place the waterline at local `Y = 0`, keel at `Y = −8`, and deck at `Y = +19`. Use a small, closed shell mesh with these proposed longitudinal stations; the listed beam is full width.

| Station | Local `X` | Full beam | Bow/stern shaping |
|---|---:|---:|---|
| Stern transom | −100 | 18 | Flat stern face at the waterline, narrowing to the keel |
| Stern shoulder | −92 | 22 | Transition into the long side |
| After body | −72 | 24 | Full-width body |
| Midship | 0 | 24 | Full-width, mostly parallel sides |
| Forward body | +62 | 24 | Full-width before the forebody narrows |
| Forward shoulder | +82 | 21 | Begin the raked/flared bow |
| Forefoot | +96 | 13 | Narrow at the waterline; keep the raised sheer above it |
| Stem | +100 | 0 | Close to one forward stem point; retain visible side thickness |

At every station, use the following one-side cross-section profile from keel toward deck edge, then mirror the `Z` signs across the centerline: `(Y=-8, Z=0)`, `(−6, 0.30B)`, `(0, 0.42B)`, `(12, 0.50B)`, `(19, 0.50B)`, where `B` is that station's full beam. Keep the top deck at `Y = 19`; the forward rake comes from the X/beam stations, with a separate forecastle option. For the stem and transom, interpolate beam between neighboring stations rather than abruptly pinching the whole bow in one face. Close the center keel, transom, and top deck; recalculate outward normals. This station table is a modeling proposal inspired by the test's lofted method, not source geometry.

### Hull bands and side detail

| Layer | Proposed recipe |
|---|---|
| Main shell | One smooth but lightly faceted MeshPart group; built-in Metal material; deep port navy `RGB(40,62,96)` from the recorded Test 004 palette. Keep color on the reusable material group if several ships share the same mesh. |
| Boot-top | Continuous 0.7-stud band centered on the waterline, dark rust `RGB(142,58,40)`. Fit the band to the hull stations so it follows the narrowing bow and stern rather than using a straight box that floats across gaps. |
| Upper hull stripe | Optional 0.35-stud warm-cream line centered at `Y = 1.0`; remove it if it competes with quay paint or container stripes. |
| Plate seam cues | Longitudinal seams as shallow geometry lines, `0.04` stud wide and no more than `0.025` stud raised; use 8-stud panel lengths with 0.15-stud gaps only on the near-side silhouette. |
| Rust streaks | Optional 0.05–0.10-stud narrow geometry streaks, 2–5 studs long, sampled sparsely below a few drain/scupper points; keep a shared dark-rust color and avoid noisy repeated decals. |

These are visual authoring values, not material or corrosion measurements. The Test 004 v7–v8 record mentions the boot-top band, plate seams, and rust streaks but supplies no dimensions, colors, or texture map.

## Deck cargo and superstructure

Use the existing 44 × 9 × 9 stud 40-ft container mesh from [[FPS Port Kit Geometry Recipes]]. A low-detail cargo deck uses six containers in one tier: three longitudinal positions at `X = −60, −10, +40`, with two side-by-side rows at `Z = −4.6` and `+4.6`. This gives 6-stud gaps between 44-stud units, about 3-stud side margins on the 24-stud full-width section, and keeps the containers within the broad midship area. Center the container bottoms at deck height; tint by reusing the Test 004 rust/navy/teal/mustard palette. An optional second tier at one or two middle positions adds a stepped skyline but increases visual bulk; compare it against the crane silhouette before using it.

| Feature | Exact proposed values |
|---|---|
| Deck | Top-deck mesh follows the hull station outline at `Y = 19`; keep the cargo area full-width from `X = −72` to `+62`. Do not extend a 200 × 24 rectangle past the tapered bow. |
| Bridge block | `24 × 15 × 16` studs, centered at `X = −70`, `Y = 27`, `Z = 0`; use a dark window band 1.2 studs high, not individual tiny windows. This is an optional aft bridge placeholder, not a required ship feature. |
| Forecastle | `22 × 1 × 22` studs near `X = +80`, `Y = 19.5`; add a 1.2-stud-high V-shaped breakwater with 0.35-stud wall thickness if the bow still reads blunt. |
| Mast/signal pole | `0.35 × 9 × 0.35` studs centered at `X = −84`, `Y = 23.5`; its base meets the `Y = 19` deck. Use a short crossbar 3 × 0.25 × 0.25. Omit it if it visually merges with the quay crane. |

The `200`-stud deck slab and `+19` deck elevation match the proposed hull length and waterline profile; no studio mesh or collision result confirms the junction. Keep bridge/window and breakwater geometry as one small repeatable material group per part category.

## Static decoration and collision choice

For a non-interactive background ship, anchor its visual parts and set `CanCollide = false`, `CanTouch = false`, and `CanQuery = false`. Do not enable climbing, boarding, or combat cover through accidental collisions. If the target later places players on the ship, replace the background model with explicit walkable deck and rail collision proxies and test them separately.

Use separate mesh groups for hull shell, deck, and major superstructure; reuse the same container mesh asset instead of importing a whole ship/map scene as one unique mesh. Current Creator Hub guidance explains that collision fidelity has a performance cost and recommends simpler collision for small/non-interactive objects or custom proxy parts for complex geometry. For the background ship, disabling interactions is simpler than building precision hull collision. [Collisions](https://create.roblox.com/docs/workspace/collisions) · [Performance optimization](https://create.roblox.com/docs/performance-optimization/improve) · [MeshPart](https://create.roblox.com/docs/reference/engine/classes/MeshPart)

The two Test 004 water treatments must remain separate evidence: v2 used a 400 × 200 stud Glass part with its top 3 studs below the dock, while v6 used Terrain water about 55 studs deep. Neither measurement defines the later target water setup. Set the vessel draft against the chosen water surface, and do not use water depth alone as proof that hull geometry or occlusion is correct. Test 004 - FPS Port Map Greybox and Theme [Terrain](https://create.roblox.com/docs/environment/terrain)

## Later map review

- View the port from each spawn at the intended camera height. Confirm the ship, crane, container stacks, and key route all have separate silhouettes; reduce the ship's height or move it farther offshore if it hides the crane.
- Check the ship/water relationship at the actual waterline and confirm there is no visible gap, fully exposed hull underside, or transparent baseplate grid.
- Compare the single-tier and stepped two-tier container silhouette at the same camera and time of day.
- If the ship is meant to be decorative, verify no component changes player collision, weapon query results, or minimap bounds.
- Profile a representative low-graphics client only after the later build is authorized. This recipe contains no performance measurement.

All ship dimensions, colors, bands, and part counts are proposals. No Blender model, Studio scene, map capture, test, or upload was made.

**Back:** [[Maps and Level Design Index]]
