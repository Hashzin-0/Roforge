---
tags: [roblox, maps, fps, port, warehouse, forklift, layout, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/datatypes/CFrame
  - https://create.roblox.com/docs/reference/engine/classes/Model
  - https://create.roblox.com/docs/workspace/collisions
---
# FPS Port Warehouse Forklift Staging Layout Options

Test 004 v6's saved image shows a forklift in the centered warehouse aisle. It does not record the forklift dimensions, root pivot, aisle clearance, collision, or route behavior. This note compares two placements using the proposed 64 × 40-stud shell, 18-stud aisle, side strips, and 5.6 × 7.7 × 11.8-stud forklift from [[FPS Port Warehouse Interior Aisle and Rack Recipe]] and [[FPS Port Forklift Silhouette Recipe]]. These are static dressing layouts, not measured Test 004 positions.

## Shared coordinate frame

Use warehouse-local axes from the interior recipe: X across the 18-stud aisle, Y up from the floor, and Z along the aisle. The shell inside faces are proposed at X = ±30.5 and Z = ±18.5. The central aisle is X = −9…+9. The two rack banks end at X = −14 and +14; their Z runs are −12…+12.

Use the forklift model's proposed ground-center pivot at Y = 0. For a forklift pointing along +Z, use yaw 0°. Its 5.6-stud width gives X extents of center X ±2.8; its 11.8-stud length gives Z extents of center Z ±5.9. Roblox CFrame and Model APIs support the position/orientation and model pivot operations used to author these coordinates. [CFrame](https://create.roblox.com/docs/reference/engine/datatypes/CFrame) · [Model](https://create.roblox.com/docs/reference/engine/classes/Model)

## Option A — visible center-aisle forklift

Place the forklift root at (X = 0, Y = 0, Z = 0) with yaw 0°. The proposed body bounds are X = −2.8…+2.8 and Z = −5.9…+5.9. This leaves 6.2 studs from each side of the vehicle envelope to the proposed aisle faces at X = ±9, and 6.1 studs from each vehicle end to the rack-run ends at Z = ±12.

**Tradeoff:** matches the saved image's centered composition and keeps the vehicle easy to notice. It puts a static set-dressing model in the center of the nominal route, so later character movement, jump clearance, cover, spawn sightline, and vehicle/pallet overlap all need review.

## Option B — side-strip display

Place the forklift root at (X = −20, Y = 0, Z = 0) or the mirrored (X = +20, Y = 0, Z = 0), with yaw 0°. On the left, its proposed bounds are X = −22.8…−17.2 and Z = −5.9…+5.9; the right-side option mirrors those X bounds. Each fits inside the proposed shell. The vehicle is 3.2 studs outside the nearest rack-bank edge at X = ±14 and 7.7 studs inside the corresponding shell wall at X = ±30.5.

**Tradeoff:** preserves the center aisle for a clearer long view and offers a tucked-away set-dressing option. The nearest rack row may hide the forklift from an approach camera, so compare both sides before placing anything.

## Placement checks for a later map review

1. Compare the center-aisle and mirrored side-strip placements from the warehouse entrance and both team approaches. **Done when:** the forklift silhouette is visible from intended views and no choice is called an observed Test 004 position.
2. Measure the character corridor around every placed model. **Done when:** the actual clear path, jump/door clearance, and route timing are recorded rather than inferred from the prop envelope.
3. Check forklift, rack, pallet, floor proxy, and any intentional cover collision independently. **Done when:** no detailed decorative mesh silently changes the selected camera-ray, weapon-ray, touch, or collision behavior.
4. If testing a paired pallet pose, use [[FPS Port Forklift and Pallet Static Fit Options]]; this layout note alone does not imply contact or a carried load.

Use [[FPS Port Warehouse Interior Aisle and Rack Recipe]] for the shell, aisle and rack bounds; use [[FPS Port Layout and Spawn Sightline Recipes]] for the separate route/sightline review. Both positions and all clearance calculations here are derived proposals; no map placement was built, walked, or measured.

**Back:** [[Maps and Level Design Index]]