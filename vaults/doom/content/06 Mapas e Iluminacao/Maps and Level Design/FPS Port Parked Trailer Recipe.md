---
tags: [roblox, maps, fps, port, vehicle, trailer, blender, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/physics/units
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/performance-optimization/improve
---
# FPS Port Parked Trailer Recipe

Test 004 v7–v8 lists parked trailers on the quay, but the test notes do not record a trailer type, dimensions, colors, load, wheel arrangement, collision behavior, or placement coordinates. This note gives an exact proposed static port trailer silhouette sized to the rounded `44 × 9`-stud 40 ft container blockout in [[FPS Port Kit Geometry Recipes]]. It is not a recreation of the saved Blender trailer and is not a drivable vehicle.

## Coordinate frame and envelope — proposed

Use local X for width, Y for height, and Z for length. The trailer nose and kingpin face positive Z; the tail faces negative Z. The proposed mesh extents are `8.92` studs wide × `1.73` studs high × `44.98` studs long, rounded to a `9.0 × 1.75 × 45.0`-stud blockout envelope including the hitch neck. Put wheel bottoms at `Y = 0` and the pivot at the ground center. These dimensions follow the target's Roblox blockout scale; Roblox documents one stud as approximately 28 cm, but the result is stylized game geometry, not a measured road vehicle. [Roblox units](https://create.roblox.com/docs/physics/units)

## Frame and deck

| Component | Size X × Y × Z | Center |
|---|---:|---:|
| Main deck slab | `44 × 0.18 × 8.8` | `(0,1.64,0)` |
| Long frame rails, pair | `0.24 × 0.42 × 43.4` | `(±3.6,1.35,−0.3)` |
| Neck crossmember | `7.6 × 0.32 × 0.3` | `(0,1.43,20.7)` |
| Kingpin block | `0.8 × 0.25 × 0.8` | `(0,1.18,22.1)` |
| Rear bumper | `8.7 × 0.25 × 0.35` | `(0,0.85,−22.3)` |

The deck top is `Y = 1.73`; the deck bottom is `Y = 1.55`. The frame rails top at `Y = 1.56` and meet the deck underside. The rear bumper ends at `Z = −22.475`; the kingpin block ends at `Z = +22.5`, giving a total Z span of `44.975` studs. Use Metal `RGB(76,82,84)` for the deck/frame. Add crossmembers `0.16 × 0.22 × 8.0` studs at `Y = 1.43`, `Z = −20,−17.5,...,+20` (17 members); merge them into one mesh group instead of creating many independent BaseParts. Join the rails to the kingpin block with two diagonal neck beams, each `0.24 × 0.28 × 3.49` studs. Their centerlines run from `(X = ±3.6, Y = 1.43, Z = 20.7)` to `(X = ±0.4, Y = 1.43, Z = 22.1)`; rotate each beam in the X–Z plane so both endpoints meet the outer rail and kingpin block.

Add four container corner pads, each `0.30 × 0.12 × 0.45` studs, at `(X = ±4.25, Z = ±21.75)`, with centers at `Y = 1.67` so their top faces are flush with the `Y = 1.73` deck. Use Metal `RGB(96,99,98)`. Their centers are proposed and follow the corner-post offsets from the rounded 44 × 9-stud container blockout; verify the exact container door-end and trailer orientation before a future loaded comparison.

## Axles, tires, and support legs

- **Three axle pairs:** place axles at `Z = −13.5, −17, −20.5`, each running across X. Use `0.32`-stud-diameter steel rods with center at `Y = 0.55`; set wheel centers at `X = ±4.25`.
- **Six tires:** each `1.1` studs in diameter and `0.42` studs wide, axis along X. Use Rubber `RGB(36,38,39)`. Outer tire edges reach X `±4.46`, for a total visible width of `8.92` studs. Add a single shallow sidewall ring `0.06` studs proud rather than individual tire-tread blocks at this scale.
- **Mud guards:** two `1.4 × 0.08 × 2.2`-stud curved panels over each side's three tires. Use the frame color, `0.12` studs above the tire radius, with no collision.
- **Landing legs:** use a pair of square `0.22`-stud-section posts, each `0.22 × 1.43 × 0.22` studs, centered at `(X = ±3.0, Y = 0.835, Z = 17.5)`. They extend from the deck underside `Y = 1.55` to `Y = 0.12`, touching the top of their `0.7 × 0.12 × 0.7` foot pads centered at `Y = 0.06`. These are parked supports, not moving jacks.
- **Side reflectors:** place two amber `0.12 × 0.08 × 0.4` blocks on each long rail and two red `0.14 × 0.08 × 0.35` blocks on the rear bumper. Use SmoothPlastic, not Neon; do not add a light source to this static prop.

The six-wheel, three-axle layout and all dimensions are proposals. They are chosen to read as a long freight trailer beside the 40 ft container silhouette; Test 004 does not say that its parked trailer used this configuration.

## Loaded and empty appearance options

- **Empty option:** leave the deck open and add six `0.35 × 0.10 × 0.35` tie-down rings near the side rails. This keeps the deck visually quiet and makes a trailer group easier to place behind pallets.
- **Loaded option:** duplicate the existing `44 × 9 × 9`-stud container MeshPart, orient its 44-stud axis along the trailer's local Z axis, and center it at `(0,6.23,0)`. Its bottom is `Y = 1.73`, level with the trailer deck and corner pads. Reuse its mesh content and change only the approved shell color. This is a visual variant; the trailer's loaded collision is not verified.
- **Choice tradeoff:** empty trailers expose the deck/axles and use a lower silhouette; loaded trailers read at greater distance but can cover a lane, hide the crane, or change the map's cover. The map's route and sightline checks decide placement later, not this recipe.

## Mesh grouping, collision, and import

Use separate material groups for painted frame, steel deck/hardware, and rubber tires. Blender box edges get a proposed `0.05`-stud, 1-segment bevel; keep thin rail, light, and wheel details un-beveled if the bevel would consume their thickness. The [Creator Hub Importer](https://create.roblox.com/docs/studio/importer) documents scene-position and anchored import settings; Test 004's Blender X to Roblox `−X` mapping is specific to that scene and should be rechecked with a known-size cube and a bottom-center pivot.

For static dressing, set all MeshParts `Anchored = true`, `CanCollide = false`, and `CanTouch = false`. Use `CanQuery = false` unless a future target rule needs the trailer to stop weapon or camera rays. If later selected as solid cover, add a dedicated simple proxy for the frame/deck and verify each ray policy independently. Roblox collision fidelity and performance guidance recommend choosing a simple collision shape for simple objects and measuring scene cost rather than assigning precise mesh collision by default. [MeshPart API](https://create.roblox.com/docs/reference/engine/classes/MeshPart) · [Collision guidance](https://create.roblox.com/docs/workspace/collisions) · [Performance optimization](https://create.roblox.com/docs/performance-optimization/improve)

## Build and review checks

1. Block frame, deck, axles, tires, landing legs, and kingpin in one gray material. **Done when:** the pivot rests on the floor, the empty mesh extents stay within `8.92 × 1.73 × 44.975` studs (rounding to `9.0 × 1.75 × 45.0` for placement), and its long side reads beside the 44-stud container.
2. Add corner pads, crossmembers, mud guards, and marker lights. **Done when:** details merge into material groups and none protrudes into the proposed `12/16`-stud route widths without a documented route check.
3. Compare the empty and loaded variants from both spawn cameras. **Done when:** the camera still reads crane, ship, quay, and route landmarks and the trailer does not create an accidental spawn-to-spawn shot or cover.
4. Review collision/query behavior after import. **Done when:** tire/deck visuals do not cause unintended player collision, the trailer's intended weapon-ray response is explicit, and any cover proxy is a separate simple object.
5. Profile the placed prop set on the later target build. **Done when:** repeated meshes use the same content and no wheel/rail detail causes a device rendering hotspot. No profile or import has been run for this recipe.

Use [[FPS Port Cargo Staging Prop Recipes]] for pallet/crate/reel/cage/life-ring dressing, [[FPS Port Forklift Silhouette Recipe]] for the parked handling vehicle, and [[FPS Port Layout and Spawn Sightline Recipes]] for route and camera review. All trailer dimensions, colors, loads, and collision roles remain proposals.

**Back:** [[Maps and Level Design Index]]
