---
tags: [roblox, maps, routes, landmarks, sightlines]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art
  - https://create.roblox.com/docs/workspace/camera
---
# Routes, Landmarks, and Sightlines

Design routes so players can tell where they are, where they can go, and what choices are available. Roblox's laser-tag greybox uses primary lanes, cross lanes, spawn areas, and combat pockets as a concrete FPS example; it also uses color on floors and walls to communicate map orientation. [Greybox your environment](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)

## Route map

- Mark the shortest route between spawns/objectives and at least one alternative route.
- Place cross routes where players should be able to change lanes. Use chokepoints only where their risk and reward are intentional.
- For a team FPS, test spawn exits from both sides. Avoid a single blocked route that causes a crowd or forces everyone into one line of fire.
- For a port map, use broad landmarks such as a crane, ship silhouette, warehouse roof, or colored container row. Keep silhouettes distinct from combat cover.
- Use a small repeatable color or shape code for orientation, then verify it remains visible through VFX, lighting, and combat movement.

## Sightline pass

1. Mark every long straight view from spawn, objective, elevated platform, and doorway.
2. Decide which views should allow a long-range shot and which should be broken by walls, cargo stacks, gantries, or terrain.
3. Check cover from player height and the actual camera. Roblox's sample greybox deliberately breaks lines of sight at some pockets and uses exposed transition areas to make crossing risky. [Greybox your environment](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)
4. Test standing, crouched if supported, jump, and respawn approaches. Review both teams for equal route options and timing.

## Landmark checks

- One landmark should be visible from more than one route, but not dominate every view.
- Do not use similar silhouettes for separate objectives or route exits.
- Avoid placing small navigation cues behind the player's character or under the default camera occlusion behavior. [Camera](https://create.roblox.com/docs/workspace/camera)
- Re-test after decoration; tall props can silently create new sightlines or block old ones.

See [[Themed Environment from Brief to Blockout]], [[Roblox Scale Collision and Interaction Readability]], and [[Combat, Hitboxes, and Guns]].

**Back:** [[Maps and Level Design Index]]
