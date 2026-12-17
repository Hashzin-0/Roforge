---
tags: [lessons, project]
genre: open-world anime RPG (world building)
updated: 2026-11-07
---
# Nullwave - Lessons

## What the game is
An anime-inspired open-world RPG made of floating islands, each a themed region (swamp, forest, tundra, mountain city). The player explores between landmarks, climbs to vertical points of interest, finds hidden chests and enters interiors. This project was almost all map building in a blocky "rogue-like" style, done by script through the Studio MCP and headless Blender.

## What worked

### Pipeline
- Fixed order for every area: Study, Blockout, Playtest, Build, Detail, Optimize/Audit, Test Again. Re-run the walker and audits after every batch.
- Batch related changes into one script, test once, give one short report.
- Put all new work for an area in one folder, and back up anything you cut or replace in ServerStorage first. A whole area fill was later reverted by deleting one folder and restoring the backed-up floor blocks; the part count matched the original exactly.
- Make restyles reversible: before recolouring, save each part's old values in attributes (`_origColor`, `_origMat`, `_origVar`).
- Generate from a fixed seed, so lost or broken ground can be rebuilt the same way.

### Parts as terrain (no Roblox Terrain)
- Flat ground: rasterise the island outline to a 32-stud mask, then greedy-merge cells into big slabs. A whole island top took 544 slabs.
- Slopes and mountains: build a heightfield and turn it into triangle facets, two WedgeParts per triangle. Flatten facets along trail corridors and camp discs. Pick snow or rock per facet by slope and height.
- Fill holes between facets with surface-aligned "gap patch" plates. Skip cave mouths and trails.
- Blocky layered terrain: from the heightfield, place rotated full-column slabs. Walkable grass layers at 5, 10, 15, 20; slate cliffs with grass lips from 30 to 100. Keep paths, rivers and landmarks in the low valleys and rise toward the walls.
- Underside of a floating island: yaw-only slate blocks plus hanging spikes (tilted ones poke through the top).
- Stepped terraces plus recoloured ground-cover patches (moss, heather, slate, dead grass, blue-grey snow) stop a snow map from reading as all white.
- Water without Terrain: a surface of non-overlapping wedge triangles (no flicker), ripple Beams laid flat with the secondary axis sideways, falling-water Beams on cascades, and a waist-deep bed so nobody swims.

### Borders
- Chunky modules: back tier 110-160 wide and 120-370 tall, a mid tier, a foot tier, boulders and buttresses. Slate sides with snow, moss or grass caps. Tallest on the far side, lower toward neighbouring areas.
- Cliff facades (tiered slate, 100-250 tall, trees on top) against boundary walls hide where the wall meets the ground.
- Lower one border window where the next region should be visible. Put invisible safety walls behind the visible border, and a "rim floor" safety net below the map.

### Procedural Part trees
- Build species as code (trunk, roots, limbs, pads, caps) and save them as templates with `Family`, `H` and `R` attributes, pivot at the trunk base.
- Canopy depth recipe: dark core block, offset mid blocks, sunlit cap, highlight speckles, dark underside fringe, leaf drips. Use 3 palettes (about 70% main green, plus blue-green and yellow-green).
- Leaves on Plastic. A Grass MaterialVariant in the place tints everything green and kills the colour grading.
- Scale detail with tree size: small about 21 parts, medium about 50, large 90-146. The average stayed near 41 parts per tree.
- Root flares: every root block reaches down to its own ground probe, so nothing floats on slopes.
- Species by landscape logic: willow at rivers, birch in meadows (30% autumn), pine on high ground and cliff tops, dead trees at ruins, glowing mushrooms near caves, oak and pad trees in the main forest. Themed groves near related landmarks.
- Blender meshes for decoration only; the team preferred Part trees for the forest.
- Cheap species (a small spruce at about 30 parts) carry density. Heavy species go only at focal spots.

### Placement rules
- Rejection sampling with a spatial hash for spacing. Region noise picks species weights; distance to a point of interest boosts themed species.
- Accept a spot only if a 5-ray footprint is flat (tolerance max(1.5, 0.12 x width)) and every ray hits a ground folder.
- Clearances used: road 24, trail 26, lake edge +30, reserved plot +40, path 16 + tree width. Trunk and canopy volumes must be free of buildings, walls and existing trees. Box-overlap test against every POI folder.
- Set `ModelStreamingMode = Atomic` on each placed model, with StreamingEnabled on.
- For a second, denser pass: seed the spacing hash with every existing tree and do not ignore existing trees in the free checks.

### Part budget
- Check the workspace part count before any mass placement. Studio froze and dropped the MCP connection at about 535k parts. Keep under about 480k; one area finished at about 468k with almost no headroom.
- Give each fill pass a part cap, and run it region by region so the cap does not leave one side empty.

### Blender to Studio
- Model procedurally in headless Blender with bmesh and vertex colours (`Col`). 1 unit = 1 stud, pivot at bottom centre, front faces Roblox -Z.
- Axis mapping: `x_R = -x_B`, `y_R = z_B`, `z_R = y_B`. Export FBX with `axis_up='Y'`, `axis_forward='-Z'`.
- Import 3D with "Insert Using Scene Position" and "Anchored". Expect a -90 degree X rotation; fix it with an auto-orient pass in code.
- Import 3D rescales each batch differently (25x to 100x seen). Put a tiny 0.3 cube `<Asset>_Pivot` at each asset origin and derive the true scale from that marker's imported size.
- At most about 40 meshes per FBX. 113 in one file crashed Studio.
- About 20k triangles per mesh. Split bigger meshes into chunks named `<Mat>X` and strip the X when looking up the material.
- Set MeshPart colour to white so vertex colours show, and pick the Roblox material from the object-name suffix: Snow, Ice, Fabric (fur, cloth), SmoothPlastic (bone, foliage), Neon (ember, glow), Slate (ash). Untinted meshes came in white until a tint-by-suffix step ran.

### Buildings and kits
- Mesh visuals with simple colliders: MeshParts set non-colliding, plus invisible box `Collider` parts generated from the Blender metadata (body, roof slopes, balconies, stairs). Rooftops become walkable and collision stays predictable.
- Walls from abutting bricks with per-brick face depth, so no faces are coplanar. Cut bricks exactly at door and window edges.
- Pull facade meshes 0.6 studs proud of the wall; glow details were hidden inside it.
- Style swap without re-placing: build the new kit with the old footprints, clone each new template onto the old model's pivot, copy its attributes, and re-parent the existing door part onto the new `DoorSpot`. Prompts, links and interiors survive.
- Place houses from designer outline markers: take the convex hull of the marker segments, scan candidate points, test each house rectangle inside the hull and against the others (separating-axis test), then check ground and clearance.

### Stairs, routes and interiors
- Every flight's last tread ends flush with the landing edge. The landing sits at top-tread height. Openings above leave at least 6.5 studs of headroom. Long stairs become several flights, each meeting a terrace edge.
- Character WalkSpeed 12, JumpHeight 7.2. Jump steps set to 5.2, a deliberate gap jump about 8.
- Raised boardwalks need plank ramps at every junction, or spurs dead-end under them.
- Navigation aids: red-cloth snow poles about every 110 studs, junction signposts, three landmark scales (far peak, mid camps and gates, close braziers and signs).
- Interiors live far under the map (y = 3000) with `Arrival` and `ExitDoor` parts. A tagged ProximityPrompt; the server checks distance, calls `RequestStreamAroundAsync`, then `PivotTo`. The client closes a black iris (a UIStroke circle with a black backup frame) while easing the camera to the door, with controls off.
- Set an `Indoors` player attribute so zone title cards, snowfall and the zone ambience pause inside.
- Climbable ladders are a TrussPart behind the art. Two-way shortcut gates link terrace tiers.
- Interior layout: zone every room, keep a clear line from the door to the focal point (hearth or throne), furniture against walls with breathing room, clutter in corner clusters of 2-3 items, props scaled to R6, stair wells open over the whole flight.

### Fire, VFX and lighting
- Fire from layered emitters, not the legacy `Fire` object: an 8x8 flame flipbook, a glow halo, square embers, a 4x4 smoke flipbook, and a PointLight tagged for flicker. Draw the sheets in Python (numpy and PIL) and upload them.
- Many lights, no shadows: 186 PointLights with shadows off, flickered client-side only near the camera.
- Per-zone ambience LocalScript keyed on the player's `Zone` attribute: colour grade, mist, particles around the camera, and an Ambient/OutdoorAmbient lift that is snapshotted and restored on exit. This fixes deep shadow from very tall walls.
- Forest atmosphere: Density 0.31, Haze 2.6, greenish colour, ClockTime 13.2. Blue-green mist: Color (170,198,190), Decay (104,128,118), Offset 0.24.
- Snow palette: cool off-white snow, pale blue-grey shadow, slate-blue rock, near-black trunks, icy blue canopies, one warm amber accent used only at camps. Snow on tops and ledges only.

### Studio MCP mechanics
- Build in chunks with `task.wait()` every 10-80 items. Run long jobs in `task.spawn` with `_G` progress counters and poll in separate calls under 60 s each.
- Preview with a screen capture from a set camera. Build test previews on a temporary floor far from the map and delete them.
- When a game's spawn menu blocks scripted play tests, use static raycast walkability checks: sample each route every 4 studs and flag steps over 3 (or over the jump height) and blocked headroom.

### Automated audits
- Overlap and clipping: `GetPartBoundsInBox` / `GetPartsInPart` with slightly shrunk probes.
- Floating props: downward raycasts, then drop them to the ground.
- Z-fighting: bucket faces by normal and plane, then test rectangle overlap and offset.
- Runaway duplicates: count instances by name.

## What failed and the fix
- Players fell at a gate: no floor at the threshold. Added a threshold floor and a safety net under the map. If players fall at a transition, check for a floor gap and a net below.
- Tile seams and terrain facets blocked walking. Replaced tiles with a seamless facet mesh, continuous road beds, and deleted blocking facets. If walking snags on flat ground, check seams between tiles.
- Trees, plants and props blocked paths or overlapped buildings. Added clearance volumes and pushed props off the trail corridor. If a fill blocks routes, check that clearances run before placement.
- A big shell collider intruded into a spiral ramp. Rebuilt the collider in 8-stud bands. If a ramp inside a mesh snags, check the collider shape, not the mesh.
- A script shifted the whole Workspace by a few studs. Measured the offset and shifted everything back. If everything is slightly off, check a known anchor position and diff it.
- About 64k runaway copies of one fence piece spread across thousands of studs. Deleted all but the real ones. If performance drops suddenly, check instance counts by name.
- 1,491 coplanar faces flickered. Offset them over three passes and unified road-bed colour so leftover overlaps do not show. If surfaces flicker, check for same-plane faces.
- Spurs dead-ended under a raised boardwalk, and a 22-stud root crest was unclimbable. Added ramps and a stair. If a route looks connected on the map, check that each junction is walkable in height.
- Moving one group of props moved an unrelated cave mouth. Shifted it back by the computed delta. If a batch move touches nearby objects, check that it is scoped to one folder.
- Jump steps of 8-10 were over the 7.2 jump. Set to 5.2. If players cannot climb, check step height against JumpHeight.
- Ground cells and a crypt went missing in a shared Team Create place. Rebuilt them. If parts vanish, check whether a collaborator edited the area before rebuilding.
- Studio froze at about 535k parts and dropped the connection. Keep a 480k budget. If Studio hangs during a fill, check the part count first.
- A grand stair was one long ramp buried in terraces, and a bed sat inside a staircase. Rebuilt as flights flush with each landing. If a stair feels wrong, check the top tread against the landing.
- Legacy `Fire`, flat yellow brazier slabs and green-tinted coloured leaves (a Grass MaterialVariant) read as cheap. Flipbook fire models and Plastic leaves. If a look is off, check for legacy effects and material variant overrides.
- Trees looked like small lollipops and floated over steps. Per-root ground probes and a flat footprint. If trees float, check each root, not only the trunk centre.
- An understory pass hit its part cap before reaching one side. Thinned and ran a capped pass for that region. If a capped fill is uneven, check the iteration order.
- The first full pass was rejected for weak buildings, wrong stairs and generic VFX. A style study of the target references came first on the second pass. If a pass is rejected on looks, check the reference style before building more.

## Build order that worked
1. Study the references and map the space with raycast height maps. Write scale, landmarks, routes and palette down.
2. Blockout landforms and terrain first. Snow, grass and paint are surface treatments added after the shape.
3. Walk-test routes (scripted walker or static raycasts) before detailing, so fixes are cheap.
4. Build buildings and landmarks from a kit, with colliders, doors and stairs that already pass the stair rule.
5. Fill trees and decor last, because their clearance checks need the final roads, buildings and POIs to exist.
6. Run the floating, overlap, z-fight and duplicate audits, then lighting and ambience.
7. Re-run the walker and audits, and check the part budget after each batch.

## Related
- [[Terrain Set Dressing and Performance]]
- [[Modular Map Kits and Assembly]]
- [[Routes Landmarks and Sightlines]]
- [[Procedural Map Generation for Roblox]]
- [[Workflow - Greybox and Validate a Roblox Map]]
- [[Themed Environment from Brief to Blockout]]
- [[Roblox Scale Collision and Interaction Readability]]
- [[Streaming and Large-World Replication]]
- [[FBX and glTF Export Settings]]
- [[Pivots Names and Studio Import Validation]]
- [[Topology Triangle Budgets and LOD]]
- [[Buildings Weapons Pivots and Collision]]
- [[Workflow - Headless Blender]]
- [[Particle Flipbooks and Sheet Animation]]
- [[Atmosphere Sky and Post-Processing]]
