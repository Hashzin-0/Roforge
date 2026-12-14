---
tags: [workflow, roblox, maps, building, video, recreation-research]
updated: 2026-11-03
sources:
  - [[Workflow - Digest]]
  - Workflow - Video to Build Sheet (a pro dev Page 10)
  - Roblox Scale, Collision, and Interaction Readability
  - Routes, Landmarks, and Sightlines
  - [[Modular Map Kits and Assembly]]
  - [[Workflow - Greybox and Validate a Roblox Map]]
---
# Workflow - Map and Building from Gameplay Video (Recreation Research)

**Status:** recipe written from the cited vault workflows; not applied to or tested against a source video.

## Procedure
1. Run the required video digest pass. Use the full-clip moments and timeline check to inventory scene changes; use numbered frame sheets for the relevant movement windows. Do not infer unseen geometry from a single frame.
2. Divide footage into camera segments: stable view, player traversal, turn, jump/fall, elevation change, and cut. Record clip time, camera motion, player motion, and which landmarks enter or leave view.
3. Establish scale anchors. Record the avatar's pixel height and pose, plus any visible grid, doorway, stair, vehicle, or repeated module with a known Roblox stud dimension. Prefer stationary, near-camera anchors; label a by-eye anchor as estimated. If there is no known dimension, preserve relative scale and mark stud scale unknown.
4. For every anchor, record timestamp, image width/height in pixels, estimated or known world dimension in studs, camera distance/angle cues, occlusion, and confidence. Compute the pixel-to-stud ratio only for that view; perspective makes it invalid at other depths.
5. Sketch a top-down route graph. Mark start/end points, turns, forks, chokepoints, vertical links, dead ends, doors, ramps, stairs, and walkable boundaries. Record route widths, clear heights, step/ramp heights, gaps, turn radius cues, and elevation changes at the frames that reveal them.
6. Set a provisional world origin at a visible stable landmark. Record each landmark's relative X/Z offset, floor/elevation, and visible approach direction; note which values are measured, estimated, or occluded. Keep vertical height separate from the top-down route map.
7. Make a building schedule: footprint, wall/roof heights, entrance locations and widths, floor levels, repeated bay/module dimensions, openings, and attachment points. Record proportions when the camera angle prevents a reliable stud estimate.
8. Separate world motion from camera motion. Use multiple fixed landmarks across adjacent frames: their relative screen movement indicates camera rotation/parallax, while changes in the player's screen position can indicate movement or camera follow. Mark ambiguous depth/order as unknown.
9. Block out routes and building masses with simple anchored Parts using the provisional origin and dimensions. Compare at matching camera positions and route beats; revise the scale anchors before adding detail if the avatar or doorway fit disagrees.
10. Convert stable repeated geometry into a kit: define grid, axes, module dimensions, pivot rule, and transition pieces, then assemble one test section and inspect gaps, overlaps, and route clearance.
11. Validate with the target avatar and camera: walk every route, doorway, stair, ramp, and platform; inspect collision and sightlines after set dressing. For team/FPS layouts, test both spawn approaches and intended alternate routes.
12. Keep the final sheet auditable: timestamped frame reference, route/map sketch, anchor table, building schedule, coordinate convention, confidence labels, and unresolved measurements.

## Measurement sheet columns
`time | camera segment | landmark/anchor | screen x/y | pixel size | world size (studs or unknown) | relative world position | route/building measurement | measured/estimated/unknown | confidence`

## Chain these vault notes
- Roblox Scale, Collision, and Interaction Readability — validate avatar scale, collision proxies, and interaction fit.
- Routes, Landmarks, and Sightlines — turn traversal into routes, landmarks, and sightline checks.
- [[Modular Map Kits and Assembly]] — convert repeated dimensions into pivots, grid, and reusable modules.
- [[Workflow - Greybox and Validate a Roblox Map]] — blockout, route, collision, and final camera validation.
- Workflow - Video to Build Sheet (a pro dev Page 10) and [[Workflow - Digest]] — frame/moment evidence and completeness checks.

**Limits:** video perspective, camera follow, motion blur, and occlusion can prevent exact world dimensions. Preserve ratios or mark unknowns instead of claiming false precision. No actual video, map, or Roblox Studio scene was tested for this recipe.
