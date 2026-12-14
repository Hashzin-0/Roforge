---
tags: [roblox, ui, fps, hud, damage, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/datatypes/CFrame
  - https://create.roblox.com/docs/reference/engine/libraries/math
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# FPS Incoming Damage Direction Cue Recipes

[[Dark Minimal FPS UI Style Recipe]] names an optional directional damage cue, but the FPS notes did not give its geometry, timing, or information boundary. These are proposed visual techniques only. The recipe does not require the game to reveal an attack direction. A direction cue may expose tactical information; Vanta chooses whether the target shares exact bearing, coarse sector, vertical/floor direction, or no attacker direction. Never derive the cue from an outgoing shot or confuse it with the server-confirmed hit marker in [[FPS Reticle and Shot Feedback]].

## Data boundary

Only display a direction when an accepted server damage event includes an allowed direction value for the current `LifeId`. A sample event may carry `{LifeId, DamageRevision, DamageDirection}`; the field names and precision are illustrative. The server can send a unit direction or a coarse sector enum without sending the attacker's identity or world position. Ignore duplicates, older revisions, rejected damage, and events from an old life. A local health decrease without a server-provided direction can update the health panel in [[FPS Health and Damage HUD Visual Recipes]], but it cannot safely identify the source angle. The client-server security boundary leaves gameplay acceptance with the server. [Client-server model](https://create.roblox.com/docs/projects/client-server) · [Security at the client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Compare three presentation options

| Option | Exact proposed recipe | Benefits and tradeoffs |
|---|---|---|
| Center-ring sector | Transparent 72 × 72 px container centered on the gameplay-safe viewport. Build eight 14 × 3 px pill ticks at a 28 px radius, one each 45°; brighten the nearest sector with a 2 px `#151B22` under-stroke and `#E75252` face. Keep a 20 px clear radius around the aim point. | Fast glance and simple sector data; can crowd reticle, hit marker, and sights. Prefer the sector value from the server if the game uses coarse directions. |
| Screen-edge chevron | 24 × 24 px glyph with `#E75252` face and a 2 px `#151B22` under-stroke. A no-upload build can compose it from three flat bars: 14 × 3 px shaft and two 8 × 3 px head strokes; rotate the complete glyph toward the accepted source bearing. Place its center so the glyph sits 24 px inside the gameplay-safe rectangle. Show at most three cues at once; merge later same-sector hits into one cue and refresh its 0.65 s lifetime. Fade over the final 0.12 s. | Leaves the center clear and conveys direction strongly; has the greatest tactical information value and can compete with controls near edges. Use coarse buckets or no cue if exact bearing is not part of the design. |
| Neutral health-only feedback | No direction icon. Update the HP row and optional status symbol from the accepted snapshot; use the injury outline option in [[FPS Health and Damage HUD Visual Recipes]] only if that presentation is selected. | Reveals no attacker angle and keeps the reticle clean; provides the least directional combat information. |

Colors never carry the only meaning: keep the indicator's shape and position meaningful in grayscale. These palette values come from the proposed dark-FPS style system and are not measured contrast results. Roblox's accessibility guidance recommends sufficient contrast, non-color state distinctions, and reduced motion support. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Bearing-to-screen recipe

For a world-space direction that the server has already authorized, transform the unit vector into the current camera's object space. Roblox's `CFrame:VectorToObjectSpace()` rotates a direction into local space without applying translation. Luau's `math.atan2(y, x)` returns the quadrant-aware angle. [CFrame](https://create.roblox.com/docs/reference/engine/datatypes/CFrame) · [math.atan2](https://create.roblox.com/docs/reference/engine/libraries/math)

```lua
local localDirection = camera.CFrame:VectorToObjectSpace(directionToAllowedSource.Unit)
local horizontal = Vector2.new(localDirection.X, localDirection.Z)
if horizontal.Magnitude < 1e-4 then
	return nil -- No stable horizontal bearing to display.
end

local yaw = math.atan2(localDirection.X, -localDirection.Z)
local screenDirection = Vector2.new(math.sin(yaw), -math.cos(yaw))
```

This horizontal bearing ignores elevation. If a mode deliberately exposes above/below direction, represent it with a separate optional up/down glyph; do not infer floors or wall penetration. The code is a geometry pattern, not an authority path: the input vector must arrive through a valid accepted damage event.

For an edge cue, calculate against the same safe-area `GuiObject` that parents the cue, rather than mixing coordinate spaces. Let `center = safeRoot.AbsoluteSize / 2`, `half = center - Vector2.new(36, 36)`, and use the `screenDirection` above. Set the travel distance to the smaller of `half.X / abs(direction.X)` and `half.Y / abs(direction.Y)`, ignoring a zero denominator for the non-limiting axis. Place the 24 px cue at `center + direction * travelDistance`. `GuiObject.AbsoluteSize` gives rendered pixel dimensions and `Rotation` is in degrees around the object's center; convert the radian bearing to degrees for rotation, and calibrate the glyph's zero-axis against front/right/back/left directions. `Camera.ViewportSize` describes a different safe-area rectangle and uses UI offset units. Keep the bounds and cue inside one coordinate system. [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [Camera.ViewportSize](https://create.roblox.com/docs/reference/engine/classes/Camera)

## Timing, stacking, and reduced motion

- Use one static cue for an accepted damage event. If several events arrive inside 0.15 s from the same 45° sector, merge them into that cue and restart its 0.65 s lifetime; do not flash once per pellet.
- If a different sector arrives, keep up to three cue objects with the newest revision first. If a fourth arrives, replace the oldest visible cue. Do not queue expired events.
- For the center-sector or edge-chevron option, tween `BackgroundTransparency` from 1.0 to 0.12 over 0.08 s, hold for 0.45 s, then tween it back to 1.0 over 0.12 s. These are authored timing proposals; repeated damage refreshes the active cue without restarting a moving sweep.
- When reduced motion is enabled, skip fade/rotation transitions and set the accepted cue immediately. Keep its static direction and lifetime; a no-direction health update remains a valid selected alternative. Accessibility docs describe the player's reduced-motion preference and suggest removing or snapping UI tweens. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

The minimum display duration, direction precision, sector count, stack cap, and whether damage direction appears at all remain open presentation/game-design choices. No UI, gameplay rule, or target test was changed or run.

**Back:** [[UI Index]]
