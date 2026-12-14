---
tags: [roblox, maps, fps, port, vehicle, prop, blender, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/physics/units
  - https://docs.blender.org/manual/en/4.5/modeling/meshes/editing/edge/bevel.html
---
# FPS Port Forklift Silhouette Recipe

Test 004 v7–v8 records a forklift rebuild with mast channels, chains, lift and tilt cylinders, a backrest grille, LPG tank, rims, and a guard with lights. It does not record the forklift dimensions, colors, part count, collision role, or target-camera result. This is a separate **proposed static set-dressing silhouette**; it is not a reconstruction of the Blender file and does not make the forklift drivable or interactive.

## Coordinate frame and overall envelope — proposed

Use local Roblox-style axes: X is vehicle width, Y is up, and Z runs from counterweight toward fork tips. Put the wheel bottoms at `Y = 0` and the vehicle centerline at `X = 0`. Proposed envelope is `5.6` studs wide × `7.7` studs high × `11.8` studs long, including the mast and forks. Keep the asset pivot at the ground center `(0,0,0)`. Test 004 records Blender X mapping to Roblox `−X`; reconfirm axis direction and pivot with a known-size cube on any future import because the recorded transform belongs to that test setup. Roblox documents studs as approximately 28 cm, which provides a scale reference, not a real forklift measurement. [Roblox units](https://create.roblox.com/docs/physics/units) · [Studio Importer](https://create.roblox.com/docs/studio/importer)

Coordinates below are proposed Roblox-local positions. Resolve the intended axis mapping at import; do not rely on Blender's scene up-axis matching Roblox automatically.

## Main chassis, counterweight, and wheels

| Component | Proposed size or profile | Center/placement |
|---|---|---|
| Chassis | `4.4 × 1.1 × 7.4` | `(0,0.9,−0.3)` |
| Rear counterweight | `4.4 × 2.2 × 2.5`, with a `0.12`-stud rounded rear edge | `(0,1.55,−2.75)` |
| Engine hood | `3.4 × 1.2 × 3.0` | `(0,1.8,0.7)` |
| Front tires, pair | `2.3`-stud diameter × `0.55`-stud width; 12-sided tire profile | `X = ±2.50`, `Y = 1.15`, `Z = 2.2`; tire axis along X |
| Rear tires, pair | `1.8`-stud diameter × `0.50`-stud width; 12-sided tire profile | `X = ±2.25`, `Y = 0.90`, `Z = −2.7`; tire axis along X |

Use Rubber `RGB(38,40,40)` for tires, main body SmoothPlastic or Metal `RGB(210,151,36)`, counterweight `RGB(65,69,72)`, and visible steel `RGB(108,114,116)`. Those RGB values and material selections are proposals, not Test 004 colors. Add eight shallow tread blocks per tire around the circumference, each `0.12` studs high; omit them in the low-detail view if they shimmer or add noise.

Bevel box-like mesh edges with a `0.06`-stud, 1-segment chamfer. Use a `0.12`-stud, 1-segment bevel only on the exposed rear counterweight corners. Blender's Bevel tool supports a numeric width and segment count; bevels add face geometry, so keep the values small relative to chassis thickness. [Blender Bevel Edges](https://docs.blender.org/manual/en/4.5/modeling/meshes/editing/edge/bevel.html)

## Mast, fork carriage, and tines

The mast is the forklift's main read at a distance. Use two visible upright channel rails `0.28 × 6.4 × 0.38` studs, centered at `(X = ±1.8, Y = 4.45, Z = 3.2)`. Their bases sit at `Y = 1.25` and their tops reach `Y = 7.65`. Add a top bridge `3.8 × 0.28 × 0.38` at `(0,7.5,3.2)`.

Place the proposed fork carriage at `(0,2.0,3.4)`, size `4.0 × 1.6 × 0.25`. Add a `0.18`-stud top and bottom rail and five vertical grille bars `0.12` studs wide across its rear face, spaced `0.72` studs apart. Use Metal `RGB(108,114,116)` for the carriage and rails; keep the bars dark gray if the grille merges with the mast.

Add two forks of size `0.50 × 0.18 × 4.5` studs. Their centers are `(X = ±1.15, Y = 1.28, Z = 5.50)`, so each fork runs from `Z = 3.25` to `Z = 7.75`. Narrow the final `0.6` studs to a blunt tapered nose; leave the top face broad and flat. The forks reach beyond the nominal `Z = 7.8` front envelope by less than 0.1 stud. Fork and mast geometry are proposals; the test only records the existence of a rebuilt fork mechanism.

For a static close-view chain treatment, use two dark `0.08`-stud-radius vertical tubes along the inner mast rails from `Y = 2.0` to `Y = 6.8`, plus six short cross links per tube at `0.8`-stud spacing. Keep links joined to the mast visually and non-colliding. Do not build a dynamic lift chain for a background prop.

## Operator guard, seat, LPG tank, and cylinders

- **Overhead guard:** four `0.18`-stud square posts at `X = ±1.75`, `Z = −1.7` and `Z = 1.1`, from `Y = 2.5` to `Y = 6.1`. Add a roof frame `3.8 × 0.18 × 4.8` at `Y = 6.15`. Keep the mast above the guard, as its 7.65-stud top is taller than the 6.24-stud roof.
- **Seat and controls:** seat base `1.15 × 0.35 × 1.1` at `(0,2.55,−0.45)`, back `1.15 × 0.9 × 0.25` at `(0,3.0,−0.95)`, and one `0.42`-stud steering-wheel ring centered at `(0,3.35,0.25)`. Connect it to the dash with a `0.08`-stud-radius column from `(0,2.75,0.1)` to `(0,3.30,0.25)`. Use dark gray/black `RGB(46,49,50)`. No character or animation is implied.
- **LPG tank:** horizontal cylinder `2.6` studs long × `1.1` studs diameter, axis X, center `(0,3.25,−2.75)`. Add two `0.10`-stud straps around the tank at `X = ±0.65`. Use muted steel gray and a single small dark valve block. The tank is the proposed visual feature called out in Test 004; its recorded size is absent.
- **Lift cylinders:** two `0.20`-stud-radius barrels and `0.08`-stud-radius rods, one on each side of center. Use a visible `0.8`-stud overlap between barrel and rod so the joint still reads as a telescoping pair.
- **Tilt cylinders:** each side uses a barrel from `A = (±1.45,1.6,1.4)` to `B = (±1.45,2.3,2.8)`. The centerline length is `sqrt(0.7² + 1.4²) = 1.57` studs. Add a `0.07`-stud rod inside a `0.14`-stud barrel, ending at the mast foot. The lengths and joint positions are newly proposed.
- **Lights:** two `0.18`-stud warm-white lens blocks `RGB(242,208,143)` on the front hood corners and two small amber rear blocks `RGB(224,154,42)`. Keep them non-Neon by default so the static prop does not add scene light or bright hotspots.

## Mesh groups, collision, and placement

Make one mesh group per material/color family: painted body, metal mast/forks, dark tire/rubber, and dark operator compartment. Use separate mesh groups for the forks and moving-looking carriage details only if recoloring or later animation requires it. The asset is still static; moving-looking details are part of the same pose.

For a parked decor prop, set every MeshPart `Anchored = true`, `CanCollide = false`, and `CanTouch = false`. Set `CanQuery = false` if no future ray needs to hit the forklift; otherwise define whether weapon rays hit the visible mesh or a dedicated proxy. If a later map version intentionally uses it as cover, add one simple `4.4 × 2.4 × 7.4`-stud box proxy over the chassis/counterweight only and leave the mast/forks separate. Roblox documents MeshPart collision fidelity as a collision-shape choice; detailed visual forks do not require detailed physics when the asset is decoration. [MeshPart API](https://create.roblox.com/docs/reference/engine/classes/MeshPart) · [BasePart API](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Collision guidance](https://create.roblox.com/docs/workspace/collisions)

Place one forklift beside the cargo-staging cluster, facing an open service area. Keep it outside the target's proposed 12/16-stud travel lanes until route walking shows that it does not create a new sightline or cover problem. Don't place it in front of the spawn crane landmark.

## Build order and checks

1. Block the chassis, wheels, mast, and forks in flat colors. **Done when:** the asset stays inside the proposed `5.6 × 7.7 × 11.8`-stud envelope and reads as a forklift from the target's spawn cameras.
2. Add the counterweight, operator guard, seat, tank, cylinders, and grille. **Done when:** each added group has a clear silhouette and does not hide the mast rails or tine spacing.
3. Bevel exposed edges, assign the four material/color groups, and export with the pivot at the ground center. **Done when:** bevels do not overlap thin parts, import scale is one known stud per intended unit, and a known-size cube confirms axis orientation.
4. Set the decor collision/query policy and place the model by the cargo set. **Done when:** the forklift is not an accidental obstruction or climb route and weapon-ray behavior matches the chosen target policy.
5. Capture from both spawns and at close range on the later build. **Done when:** the yellow/metal silhouette stays distinct from containers and crane, the wheels sit on the surface, and the forklift does not block the map route or landmark. These checks are unrun.

For the rest of the quay kit, see [[FPS Port Cargo Staging Prop Recipes]], [[FPS Port Apron and Quay Surface Recipes]], [[FPS Port Container Ship Silhouette Recipe]], and [[FPS Port Match Vertical Slice]]. All forklift sizes, colors, part groups, and placement remain proposals pending an authorized import and map review.

**Back:** [[Maps and Level Design Index]]
