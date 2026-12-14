---
tags: [roblox, maps, fps, port, quay, seawall, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/parts
  - https://create.roblox.com/docs/reference/engine/classes/TrussPart
  - https://create.roblox.com/docs/characters/pathfinding
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/performance-optimization/improve
---
# FPS Port Seawall Fender and Ladder Recipes

Test 004 v6 records a quay seawall with rubber fenders and ladders; it does not record their dimensions, spacing, waterline height, climb rules, or collision. This note gives two proposed no-upload fender shapes and two separate ladder treatments. They are art/engine options only. Use [[FPS Port Water Surface and Quay Recipe]] for water evidence and [[FPS Port Apron and Quay Surface Recipes]] for the quay deck.

## Reference elevations and limits

Set the quay deck at local `Y = 0` for these recipes. Test 004 v2 placed its Glass water surface about 3 studs below the dock; v6's Terrain water surface height is not recorded, although the water was about 55 studs deep. The `WaterY = −3` value below is therefore an example tied to v2, not a verified v6 seawall measurement. Check the actual water line and wall height before exporting the ladder/fender set.

## Rubber fender — two proposed profiles

Use a repeating vertical fender so the seawall reads as a working quay. Proposed center spacing is `12` studs along the wall, with one fender kept at least `1.5` studs clear of the ladder rails. All sizes and colors are untested.

### Option A: rounded rectangular cushion

- Main rubber cushion: `1.0 × 4.2 × 0.65` studs (`X × Y × Z`), centered at wall-relative `(0,−2.5,0)` when the wall top is at `Y = 0`. This covers `Y = −4.6` to `−0.4`.
- Chamfer the front face edges `0.22` studs with 2 bevel segments. Keep the wall-facing back flat. In Blender, set the bevel width to `0.22`, segments to `2`, and clamp overlap on; the manual describes bevel width and segments as separate controls. [Blender Bevel Edges](https://docs.blender.org/manual/en/4.5/modeling/meshes/editing/edge/bevel.html)
- Use `Enum.Material.Rubber`, `Color = RGB(48,52,52)`, and `Reflectance = 0`. Add two metal mounting shoes `0.25 × 0.65 × 0.28` studs at `Y = −0.9` and `Y = −4.1`, color `RGB(86,91,91)`.
- Default to `Anchored = true`, `CanCollide = false`, `CanTouch = false`. Fenders are decoration until the target decides that they intentionally cushion or block a moving object.

### Option B: vertical rubber cylinder

Use a `0.9`-stud-diameter, `4.2`-stud-tall vertical Rubber cylinder at the same centerline and spacing as Option A. Flatten its wall-facing rear half into a mounting plate; keep the outward face cylindrical. Use dark Rubber `RGB(46,50,50)` and the same two mounting shoes.

**Tradeoff:** the rounded rectangle reads clearly as a compressed wall bumper and is easy to align on a flat seawall. The cylinder has a stronger silhouette from oblique angles but may read as a bollard. Compare both from the two spawn cameras before repeating them; neither is a Test 004 reconstruction.

## Fixed visual ladder — non-climbable option

Choose this for a background seawall ladder when the water edge must remain outside the gameplay route.

- Proposed overall bounds: `1.6` studs wide, `8.0` studs tall, `0.45` studs proud of the seawall. For the v2 example only, place its top at `Y = +1.5` and bottom at `Y = −6.5`, reaching 3.5 studs below the observed `Y = −3` water surface.
- Side rails: two `0.14`-stud-diameter tubes, `1.3` studs apart, from `Y = −6.5` to `+1.5`. Set the seawall offset so the rung front sits `0.38` studs from the wall face.
- Rungs: `0.10`-stud-diameter tubes, `1.3` studs long, centered every `0.5` studs from `Y = −6.0` to `+1.0` (15 rungs). Use Metal `RGB(105,110,111)` with a small `0.18`-stud mounting tab at each rail.
- Form the upper rail ends as a single `0.8`-stud return above the quay lip; round the ends with a `0.12`-stud radius. Keep the handhold return at least `0.5` studs behind any route-facing plane.
- Merge ladder geometry into one metal visual mesh. Set `CanCollide = false`, `CanTouch = false`, and `CanQuery = false`; the wall remains responsible for collision and any later ray policy.

If using v6's unknown water height, keep the `8`-stud ladder height as a proposed shape and adjust the bottom to terminate `2–3` studs below the selected surface. Do not claim the v2's minus-3 offset was retained in v6.

## Climbable TrussPart alternative

Roblox documents `TrussPart` as a truss beam characters can climb like a ladder. The pathfinding option `AgentCanClimb` controls whether a computed agent path can use TrussParts. A TrussPart is a gameplay affordance, unlike a decorative ladder mesh. [Parts](https://create.roblox.com/docs/parts) · [TrussPart API](https://create.roblox.com/docs/reference/engine/classes/TrussPart) · [Pathfinding](https://create.roblox.com/docs/characters/pathfinding)

If a later map revision explicitly chooses a climbable seawall exit:

- Add one centered `TrussPart`, `Size = (2,8,2)`, `Anchored = true`, with its bottom at `Y = −6.5` and top at `Y = +1.5`. The Creator Hub describes TrussPart as using 2-stud sections in two of its dimensions; this proposed size follows those section increments.
- Place the visible ladder rails and rungs as a separate, low-detail mesh `0.08` studs in front of the truss lattice. Keep the visible ladder's rails within the TrussPart width so the character's climb path does not drift away from the wall.
- Set the climb part's `CanCollide = true`; decide `CanQuery` and weapon-ray behavior as a separate rule. Ensure the pathfinding configuration's `AgentCanClimb` matches any NPC route that should use it.
- Do not use an invisible or fully transparent climbable truss as an implied default. Its gameplay effect and boundary exposure must be visible and tested.

**Tradeoff:** a static ladder mesh adds port detail without opening a new player path. A TrussPart offers a real climb route and can change map reachability, escape, and out-of-bounds assumptions. Vanta owns that map rule; this note does not select it.

## Build and waterline checks

1. Place one fender and one visual ladder segment against the seawall. **Done when:** the wall attachment is flush, the fender projects the proposed `0.65` stud, and the ladder is not swallowed by the wall.
2. Set the actual waterline and adjust the ladder lower endpoint. **Done when:** ladder reach is measured relative to the water surface and is not inferred from the v2 Glass part for a v6 Terrain build.
3. Compare both fender profiles and the static ladder from quay height and both spawn cameras. **Done when:** the profiles remain distinguishable, do not cover the quay edge markings, and do not hide the ship/crane landmarks.
4. If climbability is selected, test player and NPC pathfinding separately. **Done when:** the TrussPart's endpoints, climb reach, `AgentCanClimb`, and out-of-bounds behavior match the chosen map rule.
5. Audit collision/query and repetition. **Done when:** only the intentionally climbable TrussPart can be climbed, decorative ladders/fenders do not add collision, and repeated fenders do not create a scene-density hotspot. These checks are unrun.

Use [[FPS Port Kit Geometry Recipes]] for seawall context, [[FPS Port Water Surface and Quay Recipe]] for water implementation alternatives, and [[FPS Port Asset Cutlist]] for the quay-edge dependency. All sizes, offsets, colors, fender spacing, and ladder treatment remain proposals.

**Back:** [[Maps and Level Design Index]]
