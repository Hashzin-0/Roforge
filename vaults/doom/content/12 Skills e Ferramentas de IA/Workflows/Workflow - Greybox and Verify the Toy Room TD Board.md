---
tags: [roblox, workflow, tower-defense, map, blockout]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/reference/engine/classes/MaterialVariant
  - https://create.roblox.com/docs/reference/engine/classes/SpecialMesh
  - https://create.roblox.com/docs/workspace/collisions
---
# Workflow - Greybox and Verify the Toy Room TD Board

## Goal

Build a measurable blockout of the proposed square playmat, route, build pads, and camera framing, then verify clearance and lane readability. This is a future-use workflow; no Studio scene is changed in the research phase.

## Tools

- [[Toy Room TD Playmat Dimensions and Route Blockout]]
- [[Toy Room Tower Defense Target]], [[Toy Room TD Asset Cutlist]], and [[Toy Room TD Test Matrix]]
- [[Tower Defense Placement and Targeting]] and [[Workflow - Greybox and Validate a Roblox Map]]
- Roblox Studio and device/emulator camera view, used only in a later authorized build pass
- [[Roblox Asset Manifest Template]] and [[Roblox Playtest and Tuning Run Log Template]]

## Steps

1. **Lock a revision and coordinate origin.** Record the playmat revision, center `(0,0,0)`, X/Z map direction, and floor-top reference `F`. **Done when:** every route point, prop, and pad is traceable to one coordinate convention.
2. **Choose one floor treatment.** Compare the SmoothPlastic band, WoodPlanks MaterialVariant, and larger Fabric rug recipes in [[Toy Room TD Floor, Rug, and Plank Recipes]]. Keep the board at `100 × 100` and capture each choice from the same camera. **Done when:** one candidate has a dated screenshot and an explicit tiling/readability decision; no MaterialVariant map is newly uploaded for this comparison.
3. **Block the board bounds.** Create the proposed anchored `100 × 100` stud board and mark the out-of-bounds border. **Done when:** the part bounds match the map note and its collision behavior is recorded.
4. **Draw the route centerline.** Lay the A–F waypoints in order and connect the three runs and two turns with simple parts. **Done when:** the route measures 212 studs centerline and the spawn/goal are unambiguous from the default camera.
5. **Shape lane and turn envelopes.** Set 8-stud straights, 12×12 turn boxes, and the extra 4-stud no-build border. **Done when:** every bend has a visible, collision-safe route and the legal build zone does not overlap the protected route.
6. **Place the pad markers.** Add TDPAD_01 through TDPAD_13 at the listed centers with 8×8 footprints. **Done when:** IDs do not duplicate, centers match the coordinate list, and the 12-tower cap leaves at least one deliberate open pad.
7. **Check range and placement geometry.** Compare each pad's nearest route segment against the current server range and placement rules. **Done when:** the record lists candidate range coverage and any pad/turn overlap without calling it a balance pass.
8. **Add a scale landmark and spawn prop.** Use the proposed bed, shelf, and chest dimensions in [[Toy Room TD Scale Landmark Recipes]]. Test the chest at the A spawn, keep the larger landmark beyond the mat, and preserve route/pad sightlines. **Done when:** the target camera shows one clear room-scale cue without a landmark crossing a protected area.
9. **Compare primitive geometry.** Use [[Toy Room TD Primitive Prop Geometry Recipes]] to compare a part stack, SpecialMesh Sphere, and (only if authorized later) a custom MeshPart. **Done when:** the same-camera capture records shape, collision display, and chosen method; do not claim a cleanest method without that capture.
10. **Set the evaluation camera.** Use a high near-overhead view, the proposed 55° FOV start, and viewport-aware distance. **Done when:** all path bends, pads, spawn, objective, HUD, and controls fit at the same time on landscape and portrait safe areas.
11. **Inspect collision, run cases, and update the record.** Disable collision on decorative trim and room props; capture route traversal, pad placement, floor, landmarks, camera obstruction, and device framing. Replace proposals only after the owner-approved measured run. **Done when:** collision visualization shows no blocker, and each matrix row records build revision, client/server mode, device, camera, measurements, evidence, rejected values, and unrun cases.

## Quality checks

- The route reads chest-to-fort in one pass and has visible corners, lane edges, and a protected objective.
- Every pad has a stable ID and enough space for tower art, range previews, and nearby pads.
- Towers cannot block enemy movement or hide bends; collision geometry remains simpler than the art.
- The complete board stays framed on phone and desktop without hiding the HUD or objective.
- Floor, rug, and landmark captures use the same camera and lighting, and none pulls attention from route edges or pads.
- Decorative SpecialMesh visuals are checked against their parent BasePart collision bounds; do not use the visible mesh as proof of its collider.
- Proposed path timing and range coverage remain estimates until actual server movement and attacks are measured.

## Pitfalls

- Treating an FPS hallway-width example as a rule for a tower-defense board.
- Measuring a route's path length from its bounding box instead of the ordered waypoint segments.
- Putting a pad beside a bend where its model, no-build footprint, or camera silhouette obscures the next lane.
- Using display names or array order as pad identity instead of a stable key.
- Assuming a scaled MeshPart's visible size and collision extents are identical.
- Assuming a MaterialVariant reproduces the built-in WoodPlanks shader exactly; Creator Hub documents different variant shaders and the authored tile scale remains untested.
- Claiming full-board framing from one landscape Studio screenshot without checking portrait and safe-area changes.
- Calling the current dimensions balanced or verified before a full TD playtest.

## Lessons from tests

- **2026-11-01, Test 003 - Toy Room TD Board and Lighting (v1 2/10 → v3 6.5/10):** the dimensions worked first time, but the look failed. Before step 3, pick lane, curb and pad colors: road `#5A5F6B` + `#F5C84C` curb 1 stud wider + white dashes on a mid-value felt mat `#8FCB7A` with an ink border. Extend each run 4 studs past its bend points for clean L corners, and keep the 12×12 turn box invisible as the no-build zone. Pads read as an 8×8 ink rim with a 6.6 cream inset. Surround the mat with a room (floor, walls, oversized toys) before judging the look. Check that no wall shadow crosses the mat from the gameplay camera.

**Back:** [[Workflow Index]]
