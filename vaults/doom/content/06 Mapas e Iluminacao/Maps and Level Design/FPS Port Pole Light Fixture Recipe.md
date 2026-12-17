---
tags: [roblox, maps, lighting, fps, port, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/SpotLight
  - https://create.roblox.com/docs/reference/engine/classes/PointLight
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
---
# FPS Port Pole Light Fixture Recipe

Test 004's written v6 notes report a lathe-turned light pole. Its v7–v8 lessons describe a **visible Neon ball bulb under a shade**, with a `SpotLight` set to `Face = Bottom` and `Shadows = true`, plus a short-range `PointLight` around `Range = 3.5`. The same note says a long-range `PointLight` painted hot spots onto the roof above the lamp. It does not record the pole's dimensions, SpotLight angle/range/brightness, or PointLight brightness. Test 004 - FPS Port Map Greybox and Theme

This recipe adds a proposed compact no-upload assembly. Keep the v8 observations separate from the values in [[FPS Port Industrial Lighting Preset]]: that note proposes `SpotLight.Range = 34`, `Angle = 65`, a warm color and `Brightness = 2.1`, with shadows off. Those are different evidence rows, not one tested combined setup.

## No-upload fixture geometry

Use the pole's bottom center as local `(0, 0, 0)`; the top arm points along `+X`. All dimensions are proposed studs.

| Piece | Size X × Y × Z | Center | Visual treatment |
|---|---:|---:|---|
| Square foot | `1.4 × 0.3 × 1.4` | `(0, 0.15, 0)` | Dark cast-metal base; hide the bottom face inside the quay floor. |
| Pole shaft | `0.45 × 12 × 0.45` | `(0, 6.3, 0)` | Metal, slightly lighter than the foot; rounded cylinder or low-poly lathe mesh. |
| Top arm | `2.4 × 0.25 × 0.25` | `(0.8, 12.15, 0)` | Same shaft material; its outer end supports the lamp head. |
| Lamp body | `1.4 × 0.25 × 1.1` | `(1.65, 12.45, 0)` | Dark housing with a shallow underside rim. |
| Shade hood | `1.6 × 0.18 × 1.2` | `(1.65, 12.62, 0)` | Opaque cap, extending 0.1 studs beyond each side of the body. |
| Visible bulb | Ball, `0.35` studs diameter | `(1.65, 12.35, 0)` | `Material = Enum.Material.Neon`; warm white `RGB(255, 224, 190)`. Place below the hood so the bulb remains visible from below. |

For a row of fixtures, reuse the same simple mesh/Part groups rather than adding unique geometry to each lamp. Set decorative pieces anchored and non-colliding/non-touching; set `CanQuery = false` as well only while `CanCollide = false`. The fixture is scenery and must not become a climbable route or block the sightline lane.

## Light-component recipe options

Creator Hub describes `SpotLight` as a cone-shaped source suited to directional lights, while a `PointLight` emits radially and uses `Range` for its spherical extent. [Light sources](https://create.roblox.com/docs/effects/light-sources) · [SpotLight](https://create.roblox.com/docs/reference/engine/classes/SpotLight) · [PointLight](https://create.roblox.com/docs/reference/engine/classes/PointLight)

| Component | Recorded Test 004 v8 observation | Separate proposed starting preset |
|---|---|---|
| `SpotLight` on the bulb part | `Face = Enum.NormalId.Bottom`, `Shadows = true`. The exact angle, range, color, and brightness are not in the written test record. | `Face = Bottom`, `Angle = 65`, `Range = 34`, `Color = RGB(255,199,147)`, `Brightness = 2.1`, `Shadows = false`, matching the port night-lighting proposal. |
| Short `PointLight` on the bulb part | `Range` about `3.5` studs. Its brightness and shadows are not recorded. | `Range = 3.5`, `Color = RGB(255,199,147)`, `Brightness = 0.6`, `Shadows = false`; brightness is a new proposal. |
| Long-range `PointLight` | Rejected by the Test 004 note because it made a hot spot on the roof above the fixture. | Do not add a second long-range point source to this assembly; use the directed SpotLight for the wider downward pool. |

Attach both lights directly to the visible bulb `BasePart`, so their origin matches the light-emitting object. The SpotLight cone points down through the hood opening. The small PointLight makes the nearby bulb/fixture read, rather than trying to light the whole dock. The written v8 shadow setting and the separate night preset conflict; compare them as two options on a later map and do not claim either is a tested port target value. [Light sources](https://create.roblox.com/docs/effects/light-sources)

## Placement and performance choices

- Start with four fixtures on the playable quay: two outside the main walk lane and two near warehouse/yard transitions. A denser pole row is an art option, not a required count.
- Point each downward beam at concrete or a wall/door surface that needs a landmark pool. Avoid aiming directly through container gaps where the light can flatten silhouettes.
- Keep the bulb visible from below and keep the metal shade opaque. If the bulb is hidden, do not compensate by increasing the PointLight range.
- Prefer `SpotLight.Shadows = false` for the proposal until a comparison proves that shadows add enough shape to justify the cost. Test 004's recorded `true` value remains a separate observation.
- Do not infer a safe light count from the Test 004 v9 scene's recorded 25 total light objects and 14 with shadows. That is one unscored scene record, not a platform limit or measured budget.

Roblox performance guidance warns that many nearby shadow-casting lights can cost performance and recommends limiting light count, range, and angle and disabling unneeded light shadows. Keep the cone and point radius small, then measure on the target client rather than treating the proposed four-fixture pass as a budget. [Performance optimization](https://create.roblox.com/docs/performance-optimization/improve)

## Later comparison

Capture one representative pole from the same camera in the two Test 004 shadow variants: v8-style SpotLight shadows on, then the separate proposed shadows-off preset. Record actual property values and visible roof/wall hot spots. Review at the lowest and highest intended graphics quality, with the dusk and night profiles in [[FPS Port Industrial Lighting Preset]]. Count lights by type, range, shadows, and visible role; do not change global Lighting to hide a local-lamp defect.

All geometry and unrecorded light values remain proposals. No Studio/Blender light or part was changed, and no screenshot, performance run, or target test was made.

**Back:** [[Maps and Level Design Index]]
