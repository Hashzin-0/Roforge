---
tags: [roblox, tower-defense, maps, blockout, toy-room]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode
  - https://create.roblox.com/docs/workspace/camera
---
# Toy Room TD Playmat Dimensions and Route Blockout

This is a coordinate-based, untested greybox proposal for [[Toy Room Tower Defense Target]]. It makes the written square playmat easier to build and measure later; it is not a blueprint from a user screenshot or an approved Studio layout. Roblox recommends greyboxing simple forms, checking scale and playability with the actual camera, and replacing placeholders only after the route works. [Greybox your environment](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)

## Coordinate system and board bounds

Use world X/Z for the board plan and Y for height. Put the playmat center at `(0, 0, 0)` and its top surface at `Y = 0`. The proposed square footprint is `100 × 100 studs`, from `X = -50..50` and `Z = -50..50`. One Roblox stud is about 28 cm in the Creator Hub greybox tutorial, so this proposal is roughly 28 × 28 meters; keep the stud dimensions as the build source. [Greybox a playable area](https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area)

Build one anchored play surface first. Roblox `BasePart.Size` describes visible dimensions, while `ExtentsSize` reports physical extents; `CanCollide` controls physical interaction. Use simple colliders for the board and keep decorative rug trim, shelf props, and toy clutter non-colliding unless players or enemies are meant to hit them. Verify any MeshPart collider in Studio because rendered form and collision do not always match. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Collisions](https://create.roblox.com/docs/workspace/collisions)

## Proposed lane path

Lane center coordinates below are `(X, Z)` studs. Use one server path order from the chest spawn at A to the pillow fort at F. The three main runs are 52 studs each, and the two connectors are 28 studs each, for a centerline distance of `212 studs`.

| Point | Proposed center coordinate | Meaning | Segment to next |
|---|---|---|---:|
| A | `(-26, -28)` | Spawn at the toy chest; face east | 52 studs |
| B | `(26, -28)` | First bend; turn north | 28 studs |
| C | `(26, 0)` | Second bend; turn west | 52 studs |
| D | `(-26, 0)` | Third bend; turn north | 28 studs |
| E | `(-26, 28)` | Fourth bend; turn east | 52 studs |
| F | `(26, 28)` | Pillow-fort objective | End |

Make straight lane width `8 studs` and widen each 90-degree turn to a `12 × 12 stud` center box so the car/soldier silhouettes do not clip the inner corner. Extend a no-build zone `4 studs` beyond the edge of the lane and each turn box. The no-build strip keeps towers and their bases off the route; it is a gameplay proposal, not a Roblox rule.

With the target's current proposed speeds in [[Toy Room Tower Defense Target]], the unobstructed centerline traverse estimates are 42.4 seconds for the 5-stud/s beetle, 23.6 seconds for the 9-stud/s race car, 70.7 seconds for the 3-stud/s soldier, and 60.6 seconds for the 3.5-stud/s boss. These are derived `distance ÷ speed` values and ignore turns, effects, and collision. They reveal a pacing question to test; they do not prove the path is too long or balanced. The target's enemy speeds are themselves untested.

## Proposed legal tower pads

Use square `8 × 8 stud` build pads with server-stable internal IDs `TDPAD_01` to `TDPAD_13`. The IDs are proposed map/catalog keys, not Roblox asset IDs. Place pad centers `14 studs` from a straight lane centerline where possible; with a 4-stud lane half-width, each pad's nearest edge is 10 studs from center, leaving a 2-stud gap beyond the 4-stud no-build buffer. Keep the server's occupied-pad table keyed by these IDs rather than row order.

| Pad row | Center coordinates `(X, Z)` in studs | Count |
|---|---|---:|
| South of first run | `(-18,-42)`, `(-6,-42)`, `(6,-42)`, `(18,-42)` | 4 |
| North of middle run | `(-12,14)`, `(2,14)`, `(16,14)` | 3 |
| North of final run | `(-18,42)`, `(-6,42)`, `(6,42)`, `(18,42)` | 4 |
| Outside the two vertical connectors | `(40,-14)`, `(-40,14)` | 2 |

The map offers 13 candidate pads for the target's proposed 12-tower cap. Straight-lane pads sit 14 studs from the path centerline, so each current 16–20 stud tower range can geometrically reach the path center at that cross-section. The connector pads are 14 studs from their vertical lanes. These calculations use only centerline distance; validate the actual tower attack origin, target point, obstacle checks, preview range, and corner behavior in Studio before changing the target's ranges.

## Tested look (from Test 003 - Toy Room TD Board and Lighting)

The coordinates above built correctly as written. What they lacked was a look. Tested values:

| Piece | Value |
|---|---|
| Mat | `Fabric`, `#8FCB7A`, inside a 104×104 ink `#51445E` border |
| Road | `#5A5F6B`, 8 wide, each run extended 4 studs past both bend points (clean L corners) |
| Curb | `#F5C84C`, 10 wide, under the road |
| Center dashes | white, 3 × 0.6 studs, every 6 studs |
| Pads | 8×8 ink rim 0.6 tall + 6.6×6.6 `#FFF6E5` inset |
| Room | 400×400 floor, pale-blue and warm walls, white 5-stud baseboards, 14–18 stud toys off the mat |

## Camera and sightline framing

Start with a fixed, high near-overhead camera focused on the board center. `Camera.FieldOfView` is the vertical FOV by default and Roblox documents values from 1 to 120 degrees, with 70 as the default; the visible horizontal range changes with viewport aspect ratio. Use `55°` as an untested framing starting point, then adjust camera distance so the whole board fits inside about 80% of the safe playable viewport on both landscape and portrait clients. The exact camera position is not fixed by this note because it must be fitted to the final HUD, notches, and target device. [Camera](https://create.roblox.com/docs/reference/engine/classes/Camera) · [FieldOfViewMode](https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode) · [Camera customization](https://create.roblox.com/docs/workspace/camera)

Check that the spawn, every bend, all pad centers, objective health, currency, and next-wave control remain visible together. Move the camera target or increase distance before hiding board regions behind the HUD. Record `Camera.CFrame`, FOV mode/value, viewport, and safe insets for each device capture.

Use this path proposal with [[Tower Defense Placement and Targeting]], [[Toy Room TD Camera and Placement Input]], [[Toy Room Tower Defense Target]], [[Toy Room TD Asset Cutlist]], and [[Toy Room TD Test Matrix]]. All dimensions and candidate pad locations remain untested until the route, camera, and tower placement are greyboxed in Studio.

For Test 003's remaining floor-repeat and room-scale gaps, use [[Toy Room TD Floor, Rug, and Plank Recipes]] and [[Toy Room TD Scale Landmark Recipes]]. For the pillow/cap toy primitives, see [[Toy Room TD Primitive Prop Geometry Recipes]]. Proposed dimensions remain unchanged by those presentation options.

**Back:** [[Maps and Level Design Index]]
