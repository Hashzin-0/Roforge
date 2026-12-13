---
tags: [roblox, tower-defense, maps, scale, toy-room, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/reference/engine/classes/Camera
---
# Toy Room TD Scale Landmark Recipes

These are proposed room-scale landmarks for the 100-stud board in [[Toy Room TD Playmat Dimensions and Route Blockout]]. Test 003 shows that the room needs one large recognizable object beyond its four small props. No bed, shelf, or revised spawn chest has been built or captured. Roblox's greybox guidance recommends testing simple forms for scale and playability, then refining only after the route works. [Greybox a playable area](https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area)

## Coordinate and scale reference

- Board: `100 × 100` studs, centered at `(0, 0)`, from `X/Z = -50..50`.
- Route: proposed `212-stud` centerline; keep all landmarks clear of its 8-stud lanes, 12×12 bend boxes, and the four-stud no-build border.
- Room floor: tested `400 × 400` studs. The room should frame the board; it should not imply that the 100-stud board size changed.
- Use `F` for the room-floor top. Anchor decor relative to `F`, keep it outside the route/pads, and start with `CanCollide = false`. A decorative model's rendered shape may differ from its parent part's collision shape. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Collisions](https://create.roblox.com/docs/workspace/collisions)

All dimensions are visual starting points. A stud is an engine unit; do not infer furniture measurements from the test screenshot. Test size at the target's actual camera and revise only from a recorded capture.

## Bed edge landmark

Show one partial bed edge beyond the north side of the board, as a scale cue rather than a second focal object.

| Piece | Proposed size `(X, Y, Z)` | Proposed placement |
|---|---:|---|
| Low bed frame | `44 × 7 × 70` | Center `(-105, F + 3.5, 105)` |
| Mattress | `42 × 4 × 68` | Center `(-105, F + 9, 105)` |
| Single pillow | `18 × 3 × 12` | Center `(-105, F + 12.5, 79)` |

Use a frame `#B97B4B`, mattress `#E9D9B7`, and pillow `#7DB8D6`. The nearest edge is proposed at `Z = 70`, leaving `20` studs between it and the mat edge at `Z = 50`. Keep the bed non-colliding and crop it if it pulls attention away from the board. The values are derived art direction, not measured bed scale.

## Bookshelf landmark

Build a simple shelf silhouette on the room's far side. Proposed overall bounds are `50 × 68 × 14` studs (half the board width, 68% of its width in height, and 14% in depth). Place its center at `(110, F + 34, 118)`, with the open shelf face turned southwest toward the board. Keep it fully inside the `±200` room bounds. The bed's proposed X span is `-127..-83`; the shelf's is `85..135`, so both landmarks can fit in the room without intersecting one another.

Use two side boards `3 × 68 × 14`, a back `44 × 64 × 1`, and four shelves `44 × 2 × 12`. Set shelf centers at `F + 14`, `F + 28`, `F + 42`, and `F + 56`; the dimensions leave space for boxes and a toy silhouette above them. Use a warm wood base `#B97B4B`, shelf backs `#D9B07C`, and no more than three large accent props. Anchoring and non-collision prevent these background pieces from changing route movement. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Collisions](https://create.roblox.com/docs/workspace/collisions)

## Spawn chest and approach cue

The route starts at A `(-26, -28)` and faces east along `+X`. Keep the chest beside, not over, the lane:

- Body: `12 × 8 × 10` studs; proposed center `(-43, F + 4, -28)`.
- Lid: `14 × 2 × 11` studs; proposed center `(-43, F + 9, -28)`, coral `#F26F5C`.
- Front latch: `2 × 2 × 0.6` studs; yellow `#F5C84C` on the `+X` face.
- Start arrow: a flat anchored `6 × 0.2 × 2` shaft plus a `3 × 0.2 × 3` arrowhead, both mounted on the lid and oriented `+X` toward A.

The chest's nearest edge is at `X = -37`; the lane center starts at `X = -26`, leaving 11 studs from chest to waypoint. The 8-stud lane plus the four-stud outside buffer reaches to `X = -34` at this straight's west side, so the proposed chest edge has a 3-stud clearance. Confirm that the lane mesh and end-cap in the scene match this coordinate model; move the chest farther west if any edge crosses a protected zone. Keep its silhouette visible from the gameplay camera. The spawn arrow is decoration; the server waypoint remains the source of movement truth.

## Camera and collision check

Capture the board with no landmark, bed only, bookshelf only, and chest/arrow. Use the same camera, lighting, and viewport for each frame. Check camera framing in landscape and portrait; the exact camera position is target-dependent. Roblox's camera and collision references define the camera fields and physical part behavior, but they do not validate these proposed dimensions. [Camera](https://create.roblox.com/docs/reference/engine/classes/Camera) · [Collisions](https://create.roblox.com/docs/workspace/collisions)

See [[Toy Room TD Floor, Rug, and Plank Recipes]], [[Toy Room TD Playmat Dimensions and Route Blockout]], [[Toy Room TD Asset Cutlist]], and [[Workflow - Greybox and Verify the Toy Room TD Board]].

**Back:** [[Maps and Level Design Index]]
