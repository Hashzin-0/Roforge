---
tags: [workflow, roblox, maps, level-design, greybox]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/performance-optimization/scene-analysis
---
# Workflow - Greybox and Validate a Roblox Map

## Goal

Turn a game and theme brief into a tested, readable map blockout, then replace it with reusable assets without losing its gameplay routes.

## Tools

- Roblox Studio Parts and terrain tools
- Top-down map sketch
- Target avatar, movement, and camera
- Studio playtest, collision visualization, and Scene Analysis

## Steps

1. Write the game mode, objective, player count, camera, entry/spawn points, theme, and device needs. **Done when:** the map constraints are concrete enough to block out.
2. Draw routes, cover, sightlines, landmarks, chokepoints, and objective locations. **Done when:** every path has a purpose and at least one alternate route is considered.
3. Build the playable space from simple anchored Parts and placeholder colors. **Done when:** the route diagram is visible from a top-down view and distinguishable in-game.
4. Define a map-bounds transform, top-down orientation, and floor identifier for every minimap-supported play space. **Done when:** its four corners and center can be matched to the blockout and a map-art revision ID is recorded.
5. Run a playtest from every spawn and objective using the intended avatar and camera mode. For an FPS, set `Player.CameraMode` to `LockFirstPerson`, capture the initial view from both team spawns before moving, then capture each exit and a central route view. **Done when:** travel time, camera clearance, route options, each spawn-view image, camera position/LookVector/FieldOfView, avatar scale, and map revision are recorded.
6. Inspect collision fidelity and interaction positions. **Done when:** players can pass intended paths, stand on walkable surfaces, and see prompts at the correct objects.
7. Revise fairness, sightlines, dead ends, and orientation cues. **Done when:** no unintended bypass or unavoidable spawn trap remains in the tested map.
8. Replace greybox pieces with reusable modules and theme assets. **Done when:** pivots snap, asset IDs are reused, and collision remains clear.
9. Profile the busiest camera views on target devices. **Done when:** geometry, draw calls, and terrain cost are within project budgets or have a documented follow-up.

## Quality checks

- Test both teams/spawns and multiple route choices.
- Check the map from the actual player camera and height.
- For FPS maps, capture a settled first-person spawn view from both teams before route movement; verify the saved image is the real scene and not a blank viewport.
- Re-test collision after decorative props are placed.
- Landmarks remain visible and distinct in the final lighting.
- Use Scene Analysis or Render Stats after—not before—asset replacement.

## Pitfalls

- Polishing art before checking route and scale makes fixes expensive.
- A three-lane map is a useful FPS example, not a required layout for other genres.
- A concept drawing does not provide verified Studio dimensions.
- Detailed collision can be more expensive and less playable than simple proxy shapes.
- Client-visible prompt settings do not replace server validation.

## Lessons from tests


**Back:** [[Workflow Index]]
