---
tags: [roblox, tower-defense, toy-room, ui, health-meter, objective, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/UICorner
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Toy Room TD Objective Health Meter and Leak Counter Recipe

The HUD already requires objective health as a bar and current/max number; the leak contract supplies the accepted `HealthAfter`, `HealthRevision`, and aggregate leak count. This note adds concrete screen values and visual options. Test 003 was map-and-lighting only and did not include the objective counter. No start-health, loss, low-health threshold, color, or result rule is selected here.

## Compact objective chip

Place one stable status chip in the safe-area status strip from [[Toy Room TD HUD and Tower Panel Layout]]. Start from a `244 × 40 px` `Frame`:

1. Set background to cream `#FFF4D8`, `UICorner.CornerRadius = UDim.new(0, 8)`, and `UIStroke.Thickness = 2` in cocoa `#563B2C`. Use `8 px` left/right padding and center the children vertically.
2. Add a custom pillow-fort/heart-shield icon at `20 × 20 px`, a `FORT` label at `12 px`, and `6 px` spacing between them. The icon must remain a distinct shape at small size.
3. Add a `100 × 8 px` health track with dark cocoa `#563B2C`, `UICorner` radius `4 px`, and `ClipsDescendants = true`. Inside it, add a left-anchored fill Frame whose width is `math.clamp(health / maxHealth, 0, 1)` after confirming `maxHealth > 0`; add a `UICorner` radius `4 px` to the fill.
4. Add a separate current/max label at `52 × 20 px`, 14 px semibold, dark cocoa. Display `current / maximum` with readable text; do not make the player infer the number from the fill alone.
5. Keep the chip fixed in the same status-strip cell during normal, warning, and damage-delta states. Do not move wave controls or currency when the value changes.

These are authoring values, not Roblox defaults. Let the 244 px chip shrink or wrap only after measuring the actual safe frame; preserve the number and bar when the portrait HUD switches to its two-row layout. `GuiObject`, `UICorner`, and `UIStroke` provide the size/clipping/rounded-outline properties used by this recipe. [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [UICorner](https://create.roblox.com/docs/reference/engine/classes/UICorner) · [UIStroke](https://create.roblox.com/docs/reference/engine/classes/UIStroke)

## Fill and low-health alternatives

Keep bar length and the number as primary signals. Compare these treatments; none is selected:

| Option | Fill treatment | Low-health treatment | Benefit | Tradeoff |
|---|---|---|---|---|
| **Fixed leaf fill** | `#68A66B` at all health fractions | At one chosen threshold, add a static `LOW` word and warning triangle in tomato `#EE665E` | Stable color reduces unnecessary alarm; explicit text identifies urgent state | Low health needs a chosen threshold, and fill hue itself does not encode urgency |
| **Three fill bands** | Leaf `#68A66B` above `0.60`; lemon `#F2C94C` from `0.25` through `0.60`; tomato `#EE665E` below `0.25` | Keep `LOW` and warning triangle below the selected threshold | Adds a quick glance cue in addition to the shrinking width | Red/green can be inaccessible or compete with tower colors; thresholds are not design decisions |
| **Single warning threshold** | Fixed leaf fill until `health / maxHealth ≤ 0.25`, then tomato | Show `LOW` plus triangle at the same threshold | Simple, one-step warning state | Threshold may be too late/early for the chosen round; needs target review |

For a critical-state marker, compare `< 0.50`, `< 0.25`, and `< 0.10` fraction thresholds as visual candidates. These thresholds change only when the chip changes appearance; they do not set objective failure or alter the server's health. Roblox recommends that important meaning does not depend on color alone and that text/background contrast remain sufficient. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Accepted leak motion and delta count

Update the chip only from a current-round accepted result or a newer server health snapshot. Track `RoundId` and `HealthRevision`; ignore an older revision, then set the number to `HealthAfter`. The leak event's `Loss` may drive a short delta label, but it never decrements a local counter. For duplicate detection, event aggregation, and terminal order, use [[Toy Room TD Leak and Objective Damage Feedback]] and [[Toy Room TD Objective Failure and Result Ordering]].

The proposed normal update is a `0.12 s Quad Out` fill-width tween. For a short damage trail, add a rear fill at the previous authoritative fraction; hold it `0.18 s` and retreat to the current fraction over `0.24 s Quad Out`. On a new accepted leak during that trail, cancel/retarget from the larger shown width to the newest fraction. These are proposed timing values; compare against an immediate snap and keep one current tween per property. `TweenService` and `TweenInfo` provide the creation, duration, delay, and cancellation primitives used here. [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService) · [TweenInfo](https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo)

For the optional clustered loss label:

- Show `−N` beside the current/max text for `0.55 s` after a fresh accepted leak.
- If another fresh event arrives before it clears, add that event's `Loss` to the visible aggregate and restart the `0.55 s` display. Keep the authoritative current/max text visible throughout.
- Coalesce the visual label only; each server event still changes health and leak count once. Do not let the cluster timer determine round failure or next-wave logic.
- For `GuiService.ReducedMotionEnabled`, snap the bar to the accepted value and keep the static number/icon. A delta may appear without sliding or blinking; reduced motion must not hide the health change. [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

If the accepted snapshot reaches zero and the server reports terminal failure, display zero from that state and let the single results panel take priority. Never use a tween reaching zero as the failure trigger. See [[Toy Room TD Objective Failure and Result Ordering]].

## Review checklist

1. Compare fixed-fill, three-band, and single-warning treatments at wide landscape and phone portrait sizes. **Done when:** the number, fill length, warning shape, and LOW text remain legible without red/green-only meaning.
2. Deliver a single accepted leak, two clustered leaks, an older revision, a duplicate event, and a current health snapshot after remount. **Done when:** the final number matches authoritative state, `−N` counts each fresh event once, and stale/duplicate data cannot roll back the meter.
3. Compare immediate fill, the proposed damage trail, and reduced-motion snap. **Done when:** damage is noticeable without covering the board or making the meter imply a loss before acceptance.
4. Trigger terminal zero health and inspect the status chip with the result panel. **Done when:** zero is shown once, the terminal panel owns the outcome, and no late leak animation replaces the result.

These are future capture and integration checks, not executed Studio tests. Record the chosen health policy and visual candidate in the target decision register after review; this note leaves them open.

**Back:** [[UI Index]]
