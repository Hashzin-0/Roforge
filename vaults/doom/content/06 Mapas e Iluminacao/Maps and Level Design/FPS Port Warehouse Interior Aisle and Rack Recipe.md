---
tags: [roblox, maps, fps, port, warehouse, interior, rack, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/SpotLight
  - https://create.roblox.com/docs/reference/engine/classes/PointLight
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/performance-optimization/improve
---
# FPS Port Warehouse Interior Aisle and Rack Recipe

Test 004 v6 has a saved warehouse-interior screenshot with a centered aisle, tall racks on both sides, a forklift in the distance, roof framing, and hanging lights. The image gives visual evidence only. Test 004 records no warehouse interior measurements, rack construction, exact colors, or light properties, and its later reachability note is not a character playtest. See Test 004 - FPS Port Map Greybox and Theme. All dimensions and colors below are proposed blockout values, not measurements recovered from the screenshot.

## Shell frame and main aisle — proposed

Continue the proposed shell in [[FPS Port Kit Geometry Recipes]]: `64 × 40` studs, floor at `Y = 0`, front opening facing negative Z, and inside faces near `X = ±30.5`, `Z = ±18.5`. Keep the door's `20`-stud opening centered on `X = 0`. Set the main aisle to `18` studs wide (`X = −9` to `+9`) and run it along Z. This leaves `1` stud of margin on each side inside the proposed loading opening.

Build two rack banks beside the aisle. Use these exact blockout envelopes:

| Bank | X bounds | Z bounds | Height |
|---|---:|---:|---:|
| Left rack bank | `−14` to `−9` | `−12` to `+12` | `0` to `17.4` |
| Right rack bank | `+9` to `+14` | `−12` to `+12` | `0` to `17.4` |

The `18`-stud aisle stays open between the rack faces. The three proposed bays per side are `8` studs long, centered at `Z = −8, 0, +8`; uprights sit at `Z = −12, −4, +4, +12`. The run ends `6.5` studs short of each shell's inside end wall, leaving a front and rear staging strip. The broad wall-side strips are unassigned by this recipe; keep them empty, use them for storage, or compare a second rack row later without treating it as an approved route.

## Rack frames and load decks — proposed

Use `Metal`, proposed frame color `RGB(68,76,84)`, and a warmer beam color `RGB(196,150,46)`. These are authored colors; they are not sampled from the saved screenshot. The yellow option echoes the Test 004 port palette but may become a strong stripe at first-person height.

The saved v6 image shows a dark blue-black rack frame, orange-red horizontal beams, brown freight, and a pale floor under warm lighting. This is a visual color-role observation only; screenshot lighting means it does not reveal the source Color or Material properties. Keep the existing slate-frame/mustard-beam values above as one unbuilt option. Compare a second Metal colorway: uprights and diagonal braces RGB(42,55,82), horizontal beams RGB(190,77,43), and the existing proposed crate color RGB(123,96,63) from [[FPS Port Cargo Staging Prop Recipes]]. Use the same frame color on all uprights/braces and the accent only on horizontal beams so the rack reads as a repeated structure. Both colorways are proposals; Roblox exposes BasePart.Color and Material as separate properties, and the saved screenshot does not determine either value. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Materials](https://create.roblox.com/docs/parts/materials)

| Piece | Size X × Y × Z | Centers / placement |
|---|---:|---|
| Upright post | `0.24 × 17.4 × 0.24` | Each rack at `X = ±9.12` and `±13.88`; each frame at `Z = −12, −4, +4, +12`; center `Y = 8.7` |
| Frame cross-tie | `4.76 × 0.16 × 0.16` | Between the two posts in each frame, center `Y = 3.5` and `10.5` |
| Longitudinal beam segment | `0.16 × 0.24 × 7.76` | Along Z at each post X; centers `Z = −8, 0, +8`; rail centers `Y = 6.46` and `13.16` |
| Deck panel per bay and level | `4.76 × 0.12 × 7.76` | Center X `−11.5` or `+11.5`, center Z `−8, 0, +8`; center Y `6.64` or `13.34` |

The post centers put their outside faces on the `−14…−9` and `+9…+14` rack bounds. Each deck panel's top is exactly `Y = 6.70` or `13.40`; its bottom meets the corresponding longitudinal beam tops at `Y = 6.58` or `13.28`. For a more open rack look, replace each deck panel with six crossbars at the pallet runners; leave the panel method as the simpler first blockout. Both options need a same-camera readability check.

Reuse the exact pallet recipe in [[FPS Port Cargo Staging Prop Recipes]]: set each pallet base at `Y = 0`, `6.70`, or `13.40`, and the cargo-crate center at base `Y + 1.65`. Put two proposed `4.6 × 0.55 × 3.8` pallets in each `8`-stud bay, at Z offsets `−2` and `+2` from the bay center. Center them at `X = −11.5` or `+11.5`; the `4.6`-stud depth leaves `0.2` stud at the front and back of each `5`-stud rack bank, and the two `3.8`-stud widths leave a `0.2`-stud gap in the bay. Use the existing `4 × 2 × 3.2` crate load option at each pallet; the top load ends at `Y = 16.05`, `1.35` studs below the proposed rack top.

For close structural detail, create one reusable frame mesh and one reusable beam/deck mesh instead of a unique export per bay. For a Roblox-only blockout, the listed parts are the exact primitive layout. Roblox performance guidance recommends reusing identical mesh content and warns about dense part layouts and excessive shadow-casting lights. [Performance optimization](https://create.roblox.com/docs/performance-optimization/improve)

## Roof structure and suspended lights — proposed options

The screenshot shows roof framing and hanging fixtures, but its exact roof pitch, lamp count, and light values are unrecorded. Use the following framing as one fit-under-shell option. Make five dark Metal trusses at `Z = −16, −8, 0, +8, +16`. Each truss has a `60 × 0.3 × 0.3` bottom chord centered at `(0, 20.15, Z)`, two `0.35 × 0.35` rafters from `(X = ±30, Y = 20.3)` to `(0, 23)`, and one `0.25 × 2.7 × 0.25` king post centered at `(0, 21.65, Z)`. Treat the sloped members as mesh beams; their proposed centerline length is `30.12` studs from `sqrt(30² + 2.7²)`. These fit inside the proposed side-wall boundaries and sit below the proposed flat roof slab; they do not reproduce or verify the screenshot's actual roof.

Three fixture locations can be used to compare the dim screenshot with a readable aisle:

| Piece/property | Proposed value |
|---|---:|
| Fixture centerlines | `X = 0`; `Z = −12, 0, +12`; housing center `Y = 18.4` |
| Suspension stem | `0.16 × 1.5 × 0.16`, centered at `(0, 19.25, Z)` |
| Housing | `0.8 × 0.24 × 0.8`, centered at `(0, 18.4, Z)` |
| Visible bulb | `0.28`-stud diameter, Neon, `RGB(255,224,190)`, centered at `(0, 18.16, Z)` |
| Main light on housing | `SpotLight`, `Face = Bottom`, `Angle = 65`, `Range = 24`, `Brightness = 1.2`, `Color = RGB(255,226,202)`, `Shadows = false` |
| Optional bulb glow on visible bulb | `PointLight`, `Range = 3.5`, `Brightness = 0.6`, same color, `Shadows = false` |

## SpotLight aisle coverage — geometric comparison

Assume the SpotLight cone apex is at the bottom face of the proposed housing: center Y = 18.4 with a 0.24-stud height gives a 18.28-stud light-to-floor height. For an ideal cone, floor radius r = height × tan(Angle ÷ 2). With the proposed 65° angle, r = 11.65 studs. At the 18-stud aisle edge (X = ±9), the cone reaches 7.39 studs along Z. With the current 12-stud fixture spacing, half-spacing is 6 studs, leaving 1.39 studs of geometric margin at the aisle edge. The ideal footprints overlap 11.29 studs along the aisle centerline and 2.78 studs at the aisle edge. The farthest modeled aisle-edge point is 21.67 studs from the assumed apex, within the proposed 24-stud Range. This is a geometry check, not a prediction of rendered brightness.

A lower-overlap spacing option keeps three fixtures but moves their Z centers to −16, 0, +16 and changes Angle to 68° while retaining Range 24. Its ideal floor radius is 12.33 studs; edge reach is 8.43 studs against an 8-stud half-spacing, leaving 0.43 studs at the midpoint. Ideal footprint overlap falls to 8.66 studs at centerline and 0.86 at the aisle edge. The farthest modeled corner is 21.89 studs from the assumed apex. The original 65°/12-stud spacing has more aisle-edge margin; the 68°/16-stud spacing has less overlap but a tighter edge margin. Keep both as visual alternatives.

Creator Hub defines a SpotLight as a directional cone, Angle as the cone angle from its apex, Face as its emission axis, and Range as the reach setting. These calculations assume the apex lies on the housing bottom face. Actual light rendering still needs comparison because the calculation does not model obstruction, surfaces, ambient light, shadow settings, or device quality. [SpotLight](https://create.roblox.com/docs/reference/engine/classes/SpotLight) · [Light sources](https://create.roblox.com/docs/effects/light-sources)

Creator Hub describes `SpotLight` as a cone and `PointLight` as a spherical source; `Face`, `Angle`, `Range`, `Brightness`, `Color`, and `Shadows` control the documented behaviors. The values here are proposed. Compare three down-facing SpotLights with and without the short PointLight, and separately compare `Shadows = true` only if the target client keeps the aisle readable. Brightness does not extend a light's range; Roblox also recommends limiting light count, range, and shadow use for performance. [Light sources](https://create.roblox.com/docs/effects/light-sources) · [SpotLight](https://create.roblox.com/docs/reference/engine/classes/SpotLight) · [PointLight](https://create.roblox.com/docs/reference/engine/classes/PointLight) · [Performance](https://create.roblox.com/docs/performance-optimization/improve)

## Collision and layout alternatives

- **Decor-only racks:** anchor the visual geometry and set `CanCollide = false`, `CanTouch = false`, and `CanQuery = false`. Roblox's API notes that `CanQuery = false` only filters spatial queries when `CanCollide` is also false. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Collisions](https://create.roblox.com/docs/workspace/collisions)
- **Solid storage boundary:** keep the visible rack meshes non-colliding and add one simple proxy per bank. Choose its `CanCollide` and ray policy separately. This can prevent players entering the rack while avoiding detailed mesh collision; it may also create cover or block rays, which needs an explicit later rule.
- **Two central rack banks:** preserve the proposed `18`-stud aisle; gives a clear single aisle view and leaves wide staging strips at both walls.
- **Four rack banks:** add an outer pair with bounds `X = −25.5…−20.5` and `+20.5…+25.5`, using the same Z and Y envelope. This fills more of the shell but leaves `6.5`-stud side aisles beside the inner banks and adds visual occlusion. Compare it as a warehouse-density option, not an approved route or gameplay layout.

## Later visual checks

1. Place only the shell, one rack bank on each side, and the `18`-stud aisle. **Done when:** the proposed load bay's `20`-stud opening clears the aisle by `1` stud per side, and the rack faces do not intrude into the aisle.
2. Add one complete rack bay with two loaded pallets on all three levels. **Done when:** pallet bounds stay within the `5 × 8` bay, raised deck tops are `Y = 6.70` and `13.40`, and top cargo is no higher than `Y = 16.05`.
3. Compare the deck panel and crossbar variants from the warehouse entrance and both spawn cameras. **Done when:** the storage reads as racks, not a solid wall, and freight does not erase the central aisle landmark.
4. Compare one light preset with and without the short PointLight, then compare any shadow variant on the target device. **Done when:** the aisle floor, forklift silhouette, and opposing player silhouettes remain distinguishable without roof hotspots; record client quality and exact properties.
5. Decide later whether racks are decor or solid boundaries. **Done when:** route collision, weapon-ray behavior, and any cover rule are recorded separately; this recipe has not been built or tested.

Use [[FPS Port Kit Geometry Recipes]] for the shell and opening, [[FPS Port Cargo Staging Prop Recipes]] for the shared pallet/crate, [[FPS Port Pole Light Fixture Recipe]] for the separate v8 outdoor fixture evidence, [[FPS Port Industrial Lighting Preset]] for the global map profiles, and [[FPS Port Asset Cutlist]] for dependencies. No rack dimension, exact hue, light value, or collision choice in this recipe is a Test 004 measurement.

**Back:** [[Maps and Level Design Index]]
