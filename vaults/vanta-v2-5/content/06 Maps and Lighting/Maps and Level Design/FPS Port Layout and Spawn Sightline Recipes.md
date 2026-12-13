---
tags: [roblox, maps, fps, layout, spawn, sightlines, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/avatar/character-bodies/specifications
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastParams
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
---
# FPS Port Layout and Spawn Sightline Recipes

Numeric layout proposals for the fictional map in [[FPS Port Match Vertical Slice]]. The source map is a `160 × 160` stud blockout made from `16`-stud modules. Use the module grid for placement, but keep all lane, cover, and spawn values below labeled as **proposals** until they are walked and captured in Studio.

## What the sources and Test 004 establish

Test 004's v1 port plan used a 10-by-10 grid of 16-stud modules, three routes around a quay, and spawn pockets behind hard cover. Its v2 open cargo apron allowed a spawn-to-spawn view; v3 blocked that view with a two-high container stack and offset container, but the stack hid the crane landmark. Later v9 adds perimeter walls, hidden team spawns, selected pathfinding checks, and outside-boundary `NoPath` checks. The recorded v3 visual score is `6/10` (Vanta later rated it `4/10`); v9 is unscored. No character playtest measured alley widths, jumps, camera height, door collision, or live route traversal. See Test 004 - FPS Port Map Greybox and Theme.

Creator Hub's FPS greybox lesson demonstrates `10`-stud hallways and walls in its own laser-tag sample. That is a useful starting reference, not a universal minimum. [Greybox your environment](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)

The default camera's subject is usually the local Humanoid; its scripts follow that Humanoid and account for the current state and `Humanoid.CameraOffset`. `Player.CameraMode = Enum.CameraMode.LockFirstPerson` locks to first person. The current Creator Hub references reviewed here do not publish one world-space eye height for all R15 avatars. Roblox's avatar body specs support Normal, Slender, and Classic body scales, and the sample Humanoid API constructs a `HumanoidRootPart` at `2 × 2 × 1` studs; neither defines the camera's fixed height. Measure the live camera instead of treating those examples as a standard. [Camera API](https://create.roblox.com/docs/reference/engine/classes/Camera) · [Player API](https://create.roblox.com/docs/reference/engine/classes/Player) · [Humanoid API](https://create.roblox.com/docs/reference/engine/classes/Humanoid) · [Character body specifications](https://create.roblox.com/docs/avatar/character-bodies/specifications)

## Route widths and spacing

Measure width as the **clear floor gap between colliding faces**, not center-to-center distance. The table is a proposed first pass for an R15 FPS with the default movement system.

| Route space | Proposed clear size | Use |
|---|---:|---|
| Container alley | `12` studs wide | Tight flank between solid container collision bodies; no loose props in the gap |
| Warehouse/service route | `16` studs wide | Standard route and a clean rotation around the building |
| Main combat cross-lane | `16` studs wide | Cross the route grid without forcing a one-player choke |
| Combat pocket | `24 × 24` studs clear | Room for two approach angles and lateral movement around cover |
| Spawn pocket | `32 × 32` studs clear floor | Two 16-stud modules across and two deep before cover/exit shaping |
| Straight fire lane | Up to `48` studs before a designed turn or blocker | Break longer views with a tested container, offset wall, or lane bend |

The `12`-stud alley leaves more clearance than the curriculum's 10-stud sample hallway and supports side-stepping around cover, but its comfort is not measured. If a test avatar clips the wall or a Tool cannot pass without camera collision, increase the clear gap by `2` studs and repeat both sides. Do not narrow a route by placing bollards, wall trim, or a door leaf inside its measured clear width.

Keep important intersections on `16`-stud module boundaries. Let the main route and warehouse route cross or rejoin in a `24 × 24` combat pocket instead of using a single `12`-stud bottleneck. Keep exposed apron segments no longer than `48` studs without checking the spawn view and each end of the route.

## Cover prototypes relative to the actual camera

These are exact **proposed prototypes**, with X as width, Y as height, and Z as thickness. Use anchored, colliding Parts for the cover body and non-colliding visual trim. These heights are not published Roblox camera heights.

| Prototype | Part size | First-person purpose to check |
|---|---:|---|
| Low | `16 × 3 × 1.5` studs | Breaks the view of feet and movement at the lane floor; do not count it as standing cover until the camera/raycast check passes |
| Mid | `16 × 5 × 1.5` studs | Tests a near-eye-line barrier; compare the top edge against the spawn camera's position and reticle ray |
| Full | `16 × 9 × 1.5` studs | Tall blockout wall or single container-height barrier; test for landmark occlusion before stacking it |

Record the actual standing `CurrentCamera.CFrame.Position.Y`, the floor Y, and the `HumanoidRootPart` Y for the target avatar after the camera settles. Then capture the line toward the route at neutral mouse pitch. A cover top is below the eye point if `TopY < CameraY`; it is above that point if `TopY > CameraY`. That comparison is only a quick check: use the camera-to-target ray at the blocker distance to decide what the player can really see. If the game supports crouch, jump, or tall avatar scales, repeat for each supported stance/scale.

A low or mid prototype may be visually useful without being safe combat cover. Verify both character collision and the weapon raycast; Roblox separates collision behavior from raycast/query behavior. [Collision guidance](https://create.roblox.com/docs/workspace/collisions)

## Block a spawn shot and preserve the crane

Use one measurement at the height of each first-person camera, not an overhead sketch alone. A single high blocker should interrupt the direct spawn view while leaving a higher landmark ray clear. Test 004's two-high stack already proves the first goal can hide the crane, so start with one container-height blocker and move it off the crane's sightline before adding a second tier.

For a blocker at point `B` on the line between spawn camera `A` and target point `T`, compute:

```text
f = dot(B - A, T - A) / dot(T - A, T - A)
RayAtBlocker = A + f * (T - A)
```

Use the Y component of `RayAtBlocker`. This same interpolation works for the opposing spawn camera and for the crane-top landmark point.

1. For each spawn, set one client at neutral standing aim and record camera position `A` and the opposing camera target `T`.
2. At the blocker plane, compute the opposing-spawn ray height for both directions. Set the blocker top at least `0.5` studs above those measured ray heights to break the direct view.
3. Compute the ray from each spawn camera to the visible crane top at the same blocker plane. Keep the blocker top at least `1.5` studs below each crane ray height.
4. If these limits leave no valid blocker height, move the blocker sideways, use one lower container instead of a stack, or move the crane landmark. Do not force a taller stack; it repeats Test 004's landmark failure.
5. Repeat at a second camera angle, a jump, and each side of the route. If the opponent or crane reappears in normal play, adjust the route geometry rather than calling the neutral screenshot sufficient.

A proposed first placement is one `22 × 9 × 9` 20 ft container on the apron, rotated so its 22-stud side crosses the direct line, with its center offset `8` studs from the lane centerline. Test its Y position and exact offset in the map; that offset is a starting placement, not a measured best angle. Keep a second route at least `12` studs clear around one end.

## Spawn-pocket shape

For a reproducible coordinate sketch, put the map center at `(0,0,0)`, X across the map, and Z from the south spawn toward the north spawn. The map edges are `X = ±80` and `Z = ±80`.

| Piece | South spawn proposal | North spawn proposal |
|---|---|---|
| Pocket footprint | `32 × 32` studs, centered at `(0,0,64)` | `32 × 32` studs, centered at `(0,0,-64)` |
| Spawn pad | `4 × 1 × 4` studs, centered at `(0,0.5,72)` | `4 × 1 × 4` studs, centered at `(0,0.5,-72)` |
| Single blocking container | `22 × 9 × 9`, rotated 90° around Y, centered at `(0,4.5,55)` | Mirror at `(0,4.5,-55)` |
| Side egress gaps | About `11.5` studs each side of the rotated 9-stud container inside the 32-stud pocket | Same, mirrored |
| First merge point | At least `16` studs beyond the container end before the two routes merge | Same, mirrored |

The pocket floor footprint is `32 × 32` studs; reserve an `8 × 8` collision-free patch around the spawn pad before placing cover. The rotated 20 ft container spans 22 studs along Z and 9 along X, leaving two `11.5`-stud gaps across the pocket width. Keep the `4 × 4` spawn pad clear, offset the two egress paths around opposite ends of the container, and do not aim either exit directly at the enemy spawn. Shape the routes so the left and right exits remain separate for at least `16` studs before they merge into the main route. These positions are a symmetry seed, not Test 004's actual spawn coordinates; adjust them to the objective and three-route map.

## First-person spawn capture and route check

1. Use the intended R15 character and movement settings. Set `Player.CameraMode` to `LockFirstPerson` and use the normal Humanoid camera subject; do not add an unrecorded `CameraOffset`. **Done when:** the camera is settled at each spawn and the avatar/scale, mode, and map revision are noted.
2. At the south spawn, capture the initial view before moving, aimed at the map center. Capture one more image looking through each proposed egress. Repeat for the north spawn. **Done when:** there are six named captures, three per team, documenting whether the crane, blocker, and exit choices are visible.
3. Repeat the central view while strafing left/right and jumping; add a crouch capture only if crouch is an implemented movement. **Done when:** cover does not reveal a direct spawn shot or hide every major landmark during the supported movement states.
4. Walk both routes from each side. Record measured clear lane widths, first-contact distance/time, minimum jump clearance, any collision snag, and whether the two exits merge after the planned 16 studs. **Done when:** both teams have comparable route options and no unintended spawn trap.
5. Record each camera's `CFrame.Position`, `LookVector`, `FieldOfView`, `CameraMode`, avatar scale, spawn coordinate, and map revision next to its image. **Done when:** another person can reproduce the view without guessing the camera height or route angle.

Test 004's Studio capture occasionally returned a blank viewport. Its saved lesson says to take captures one at a time and confirm the result contains the real scene view before comparing it. This note did not open Studio or produce new images; all geometry and thresholds remain untested proposals.

## Keep boundary collision separate from camera and weapon rays

Test 004 v9 records boundary walls with `CanCollide = true` and `CanQuery = false`, but the current [BasePart API](https://create.roblox.com/docs/reference/engine/classes/BasePart) says `CanQuery` filtering only takes effect when `CanCollide` is disabled. A collidable wall can still be returned by spatial queries. Choose query behavior separately from player blocking; don't infer it from the v9 property pair.

| Policy option | Camera ray | Weapon ray | Tradeoff |
|---|---|---|---|
| Keep the boundary queryable | Stops at the wall if the camera uses a collision ray | Stops at the wall | Simple hard boundary; an invisible wall may be noticeable as camera or shot obstruction |
| Exclude boundary for camera only | Camera can pass the wall when probing/occlusion-checking | Wall remains a valid ray hit and blocks shots | Separates camera motion from hit detection; camera may reveal or look outside the playable map |
| Exclude boundary for both | Camera ignores the wall | Weapon ray can continue beyond the boundary | Requires a separate map-bounds clamp or explicit outside-world rejection so shots cannot hit targets beyond the arena |

For separate ray behavior, create distinct `RaycastParams` objects. The current API supports `ExcludeInstances`, which filters an instance and its descendants; the older `FilterDescendantsInstances`/`FilterType` pair is documented as superseded. Example setup for a camera probe that ignores the wall while a weapon ray keeps it queryable:

```lua
local cameraParams = RaycastParams.new()
cameraParams.ExcludeInstances = {character, boundaryFolder}

local weaponParams = RaycastParams.new()
weaponParams.ExcludeInstances = {shooterCharacter}
```

Use these only as filtering examples; the game must still choose its camera and weapon policies. If both rays should ignore the boundary, cap the weapon segment at the playable bounds and reject an out-of-map endpoint before applying damage. In the future build, separately confirm that the avatar cannot cross the wall, the camera behaves as intended at each spawn, and a weapon ray cannot damage an out-of-bounds target. [Raycasting guide](https://create.roblox.com/docs/workspace/raycasting) · [RaycastParams](https://create.roblox.com/docs/reference/engine/datatypes/RaycastParams)

Use [[FPS Port Kit Geometry Recipes]], [[FPS Port Match Vertical Slice]], [[FPS Port Test Matrix]], [[Routes Landmarks and Sightlines]], [[Roblox Scale Collision and Interaction Readability]], and [[Workflow - Greybox and Validate a Roblox Map]].

**Back:** [[Maps and Level Design Index]]
