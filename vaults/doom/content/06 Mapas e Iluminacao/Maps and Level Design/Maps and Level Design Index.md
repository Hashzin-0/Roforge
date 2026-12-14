---
tags: [index, roblox, maps, level-design]
updated: 2026-11-01
sources: []
---
# Maps and Level Design Index

Blockouts, routes, environment kits, scale, readability, and genre-specific map flow.

## Design and navigation
- [[Themed Environment from Brief to Blockout]]
- [[Procedural Map Generation for Roblox]]
- [[Procedural Map Test Matrix]]
- [[Routes Landmarks and Sightlines]]
- [[Roblox Scale Collision and Interaction Readability]]
- [[Lobby Design and Player Flow]]
- [[Arena and FPS Map Flow]]
- [[FPS Port Kit Geometry Recipes]] — exact container, crane, warehouse, and map-edge part recipes; proposed values remain untested
- [[FPS Port Markings and Wayfinding Recipes]] — no-upload container ID plates, warehouse rack-bay labels, fictional dock codes, warehouse aisle stripe options, and exact lane/safety paint patterns
- [[FPS Port Container Ship Silhouette Recipe]] — proposed station-loft hull envelope, waterline bands, deck cargo layout, and non-interactive background tradeoffs
- [[FPS Port Pole Light Fixture Recipe]] — no-upload pole/head/bulb assembly with separate Test 004 light observations and proposed preset settings
- [[FPS Port Water Surface and Quay Recipe]] — Test 004 v2/v6 water evidence, exact proposed Terrain-water profiles, grid removal, and Glass/mobile tradeoffs
- [[FPS Port Apron and Quay Surface Recipes]] — Test 004 slab-to-continuous-mesh ground revisions, proposed Asphalt/concrete geometry, crown/patch values, paint order, and flat collision proxy
- [[FPS Port Mooring Line Recipes]] — Test 004's sagging ship-to-bollard lines, proposed parabolic static mesh, RopeConstraint option, and route-clearance checks
- [[FPS Port Cargo Staging Prop Recipes]] — exact proposed reusable pallet, crate, cable reel, lashing cage, and life-ring shapes with collision and route rules
- [[FPS Port Forklift Silhouette Recipe]] — proposed Blender dimensions, mast/fork/cage/tank details, grouped materials, and static collision choices based on Test 004's rebuild list
- [[FPS Port Forklift and Pallet Static Fit Options]] — checks fork-to-runner clearance and compares separate props with two unbuilt static-fit variants
- [[FPS Port Warehouse Forklift Staging Layout Options]] — compares exact center-aisle and side-strip forklift positions inside the proposed warehouse shell
- [[FPS Port Parked Trailer Recipe]] — proposed 40-ft-container-matched frame/deck, axles, support legs, cargo options, import, and collision recipes
- [[FPS Port Seawall Fender and Ladder Recipes]] — Test 004 seawall dressing, two exact proposed rubber fenders, decorative ladder, and separate climbable TrussPart option
- [[FPS Port Quay Bollard Recipes]] — observed v2 black cylinders/20-stud interval, exact proposed single-head and T-head geometry, line attachments, and spacing tradeoffs
- [[FPS Port Warehouse Interior Aisle and Rack Recipe]] — v6 screenshot evidence separated from proposed aisle, rack, roof-truss, cargo-fit, collision, two rack colorways, and ideal-cone Spotlight coverage options
- [[FPS Port Warehouse Rack Foot Guard Recipes]] — proposed rack-end guard dimensions, two exact color/plate treatments, aisle-clearance math, and decor-versus-proxy collision options
- [[FPS Port Warehouse Interior Floor and Threshold Recipes]] — v2/v3 exterior material records and v6/v7–v8 interior-evidence limits with proposed flat Concrete, worn Asphalt, and threshold options
- [[FPS Port Layout and Spawn Sightline Recipes]] — proposed lane widths, cover heights, spawn pockets, blocker math, and first-person capture checks
- [[Obby Difficulty Curves and Checkpoint Spacing]]
- [[Genre-Specific Map Flow Patterns]]
- [[Toy Room TD Playmat Dimensions and Route Blockout]] — untested coordinate layout, lane, no-build zone, and tower pads
- [[Toy Room TD Floor, Rug, and Plank Recipes]] — exact proposed room-floor options, including published WoodPlanks maps and tile-scale comparisons
- [[Toy Room TD Scale Landmark Recipes]] — proposed bed, bookshelf, and spawn-chest dimensions relative to the 100-stud board
- [[Toy Room TD Camera and Placement Input]] — proposed camera bounds, zoom, device gestures, and placement-ray contract

## Construction and validation
- [[Modular Map Kits and Assembly]]
- [[Roblox Textures - Studs, Diamond Plate and Material Packs]] — historical Fuse Machine material observations, local tests and current MaterialService caveats
- [[Reference Breakdown - Studded Packs, Map Packs and Props]] — measured from 20 studied packs: Studs/Weld variant recipe, why packs render plain without MaterialService, map-pack skeletons, prop styles, leaked/backdoored packs
- [[Reference Breakdown - Claude and Codex Map Clips (Nov 2026)]] — two TikTok map clips: a radial hub (round plaza, four plank roads, ring river, forest, water edge; sampled greens) and four themed street zones; creator time claims unverified
- [[Reference Breakdown - X Posts (Nov 2026) - Maps and Lighting|Reference Breakdown - X Posts (Nov 2026)]] — three Vanta-picked map image posts; visual descriptions are by eye and do not establish scale, routes, or built/tested status
- [[Reference Breakdown - Brainrot Models, Mutations and Templates]] — mutation colour-slot system (11 hex tables, stud variant swaps), brainrot rig, GFX avatar packs; **Low Poly Textures Pack has a server backdoor**
- [[Terrain Set Dressing and Performance]]
- [[Workflow - Greybox and Validate a Roblox Map]]
- [[Workflow - Generate and Verify a Roblox Map]]
- [[Workflow - Greybox and Verify the Toy Room TD Board]]
- [[Workflow - Implement and Verify the Toy Room TD Camera]]
- [[Reference Breakdown - Themed Room and Zone Showcase TikToks]] — corridor-of-themed-rooms and colour-coded zone hub layouts from two dev showcase TikToks (992K and 176K plays), measured cut pacing and zone hues

The baseline blockout, route, construction, and genre-flow topics are indexed above. The FPS port and toy-room TD maps still need authored-map collision, timing, and device evidence during the deferred builds in the backlog.

**Back:** Home


