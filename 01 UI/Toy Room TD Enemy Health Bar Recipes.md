---
tags: [roblox, tower-defense, toy-room, ui, health-bar, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/BillboardGui
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/UICorner
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/characters/name-health-display
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Toy Room TD Enemy Health Bar Recipes

The Toy Room TD asset list asks for a readable soldier health bar and a boss bar, but Test 003 did not include enemies and no target health-display style has been selected. This note gives exact starting recipes and keeps the display method and visibility policy open. The bar is a client presentation of server-owned `Health` and `MaxHealth`; it never deals damage, changes targeting, or decides a leak.

## Shared size and data contract

Use a `BillboardGui` attached to a named `HealthAnchor` attachment on the enemy model. BillboardGui offset size units produce screen-space pixels, while scale units produce stud-space dimensions. Start with offset sizing so the bar does not shrink with camera distance; tune the exact sizes in the real high-angle and portrait views. [BillboardGui](https://create.roblox.com/docs/reference/engine/classes/BillboardGui)

| Role | Proposed canvas | Proposed attachment height over bottom pivot |
|---|---:|---:|
| Wind-up beetle | `64 × 10 px` | `2.15` studs |
| Toy race car | `64 × 10 px` | `1.90` studs |
| Tin soldier | `64 × 10 px` | `5.05` studs |
| Jack swarm unit | `64 × 10 px` | `1.85` studs |
| Plush boss | `128 × 14 px` | `5.05` studs |

These positions derive from the proposed model envelopes in [[Toy Room TD Enemy Silhouette and Geometry Recipes]] plus `0.25` studs of air. If a selected model silhouette or animated head is taller, move its attachment to the measured model top; keep the pivot and server route origin unchanged. Parent the attachment to a stable, non-bobbing root if the rig has one, or to the head/body if following body motion is desired. Those attachment policies have different visual stability and are not selected.

For a custom bar, calculate `healthFraction = math.clamp(currentHealth / maxHealth, 0, 1)` after checking `maxHealth > 0`. Drive the fill from the latest server state/revision. A client tween may smooth the presentation, but it must converge to the exact received fraction and must not delay or change a damage, defeat, reward, or leak result.

## Exact custom BillboardGui recipe

For one ordinary enemy:

1. Create `BillboardGui` named `EnemyHealthGui`; set `Adornee = HealthAnchor`, `Size = UDim2.fromOffset(64, 10)`, `SizeOffset = Vector2.zero`, `StudsOffsetWorldSpace = Vector3.zero`, `LightInfluence = 0`, and `MaxDistance = 0` (unlimited). The anchor's proposed height puts the canvas center above the enemy. `AlwaysOnTop` remains an option below. `MaxDistance = 0` follows the documented no-limit default; visibility policy should control clutter rather than arbitrary early pop-in. [BillboardGui](https://create.roblox.com/docs/reference/engine/classes/BillboardGui)
2. Add a full-size track `Frame`: `Size = UDim2.fromScale(1, 1)`, `BackgroundColor3 = #51445E`, `BackgroundTransparency = 0`, and `BorderSizePixel = 0`. Add `UICorner.CornerRadius = UDim.new(0, 5)` and `UIStroke.Thickness = 1`, color `#FFF6E5`, transparency `0.1`.
3. Inside the track, add an inset `Frame` at `Position = UDim2.fromOffset(1, 1)` with `Size = UDim2.new(1, -2, 1, -2)`, `BackgroundColor3 = #35313D`, and `ClipsDescendants = true`. Give it a `UICorner` radius of `4` pixels.
4. Add a left-anchored fill Frame inside the inset: `AnchorPoint = Vector2.new(0, 0)`, `Position = UDim2.fromScale(0, 0)`, `Size = UDim2.fromScale(healthFraction, 1)`, and `BorderSizePixel = 0`. Set its `UICorner` radius to `4` pixels. The clipped inset keeps low health values inside the rounded track. [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [UICorner](https://create.roblox.com/docs/reference/engine/classes/UICorner) · [UIStroke](https://create.roblox.com/docs/reference/engine/classes/UIStroke)

For the plush boss, use the same layout at `128 × 14 px`; increase the inner bar inset to `2 px`, set corner radii to `6 px`, and make the outline `1 px`. A numeric `current / maximum` overlay is an option for boss clarity, but it needs its own text contrast and can clutter the model. Do not bake the number into the enemy mesh.

## Fill and numeric-label options

| Option | Proposed treatment | Benefit | Tradeoff |
|---|---|---|---|
| **Fixed fill color** | Use sunflower `#F5C84C` at every health fraction; the fill shrinks left-to-right | The bar's length is the health signal; color remains stable across values | Players may not get an immediate low-health cue from hue |
| **Three health bands** | `#79C78C` above `0.60`, `#F5C84C` from `0.30` through `0.60`, and `#F26F5C` below `0.30` | Low health stands out without adding a second world object | Red/green meaning can be inaccessible or conflict with enemy/tower palette; retain fill length and an optional number/label |
| **Number for every enemy** | Add a `TextLabel` at `10 px` on the ordinary bar and `12 px` on the boss bar; use ink text on a cream backing | Exposes exact HP for tuning and deliberate attack choices | At `64 × 10 px`, the ordinary number competes with the fill and becomes hard to read at phone scale |
| **Boss number only** | Keep ordinary bars simple; overlay `current / maximum` in a 12 px label on the `128 × 14 px` boss bar | Gives detail where the large HP pool matters while preserving small-enemy clarity | UI policy differs by role and must be explained consistently |

No color/number combination is selected. Roblox recommends not using color alone to communicate important state; bar length and any text/icon cue must remain meaningful in grayscale. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Native Humanoid bar or custom BillboardGui

| Method | Setup | Benefit | Tradeoff |
|---|---|---|---|
| **Native Humanoid display** | The model must contain a `Humanoid` and a `BasePart` named `Head` as direct children of the same Model; set `HealthDisplayType` to `DisplayWhenDamaged`, `AlwaysOn`, or `AlwaysOff`, and set `HealthDisplayDistance` with `DisplayDistanceType` deliberately | Health follows `Humanoid.Health/MaxHealth` and the built-in bar changes from green to yellow to red | The target's car/jack/kinematic options may not use Humanoids; style and bar dimensions are platform-owned and do not match the proposed 64×10/128×14 recipe. The native color change should not be the only low-health signal. [Character name/health display](https://create.roblox.com/docs/characters/name-health-display) · [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid) |
| **Custom BillboardGui** | Use the named anchor, exact offset sizes, frames, and latest server health snapshot above | Works with a non-Humanoid or kinematic model; exact shape, text, and state treatment are editable | More instances and client state/render work; presentation needs explicit update/cleanup and profile review during a dense wave |

These methods remain implementation options. Do not add a Humanoid only to obtain a health bar before comparing its movement/animation costs and the custom UI alternative for the chosen enemy model.

## Visibility and depth options

| Policy | Benefit | Tradeoff |
|---|---|---|
| **Always visible** | Health and count remain available without first targeting the enemy | Many bars overlap in waves 11, 13, and 15; each tiny enemy may become harder to count |
| **Visible only after damage** | Matches Roblox's native `DisplayWhenDamaged` behavior and removes full-health clutter | The player has no health cue before the first hit; repeated hits keep the group visually busy |
| **Selected/targeted enemy only** | Lowest screen clutter and clear context for the selected inspector | Hides enemy health while towers attack automatically; a reliable cross-device selection affordance is required |

For depth, `AlwaysOnTop = false` allows the enemy/props to occlude the billboard; `true` guarantees a visible label but draws through the scene and can overlap other bars. These visibility and occlusion decisions are independent. Keep every option unselected until it is compared at the target camera.

## Later readability checks

1. Capture beetle, car, soldier, jack, and boss at the proposed bar sizes with the camera distances from [[Toy Room TD Camera and Placement Input]]. **Done when:** the smallest enemy can be identified and the boss health is legible at the farthest playable zoom on landscape and portrait viewports.
2. Compare all-visible, damaged-only, and selected-only policies during a dense wave and against the wave HUD. **Done when:** enemies remain countable, bars do not hide turns/range cues, and players can locate the next threat.
3. Compare depth-tested and AlwaysOnTop, with both color recipes and grayscale. **Done when:** an occluded bar never masquerades as another enemy's value and no important state is communicated by color alone.
4. Apply damage until `0`, include damage over the max, and change the max on an accepted upgrade/variant. **Done when:** the fill clamps to `[0, 1]`, the number and server state agree, and a delayed/reordered presentation update cannot restore a terminal enemy.

These are future review steps, not executed tests. No GUI or game scene was created. For the current contracts and evidence fields, use [[Toy Room Tower Defense Target]], [[Toy Room TD Asset Cutlist]], [[Toy Room TD Enemy Animation and Movement Sync]], and [[Toy Room TD Test Matrix]].

For the separate current-fill and delayed damage-trail timing options, see [[Toy Room TD Enemy Health Bar Damage Motion Recipe]]. These are proposed client presentation values, not a health-display policy or test result.

**Back:** [[UI Index]]
