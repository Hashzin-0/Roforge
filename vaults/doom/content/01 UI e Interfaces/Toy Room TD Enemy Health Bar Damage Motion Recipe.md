---
tags: [roblox, tower-defense, toy-room, ui, health-bar, motion, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/reference/engine/classes/BillboardGui
---
# Toy Room TD Enemy Health Bar Damage Motion Recipe

This note adds motion and update-order recipes to [[Toy Room TD Enemy Health Bar Recipes]]. It does not select the target's bar visibility, color, or native/custom display policy. Health remains server-owned; every animated width is a client presentation of an accepted current/max-health snapshot.

## Data and update order

For each stable enemy ID, keep `lastHealthRevision`, `lastHealthFraction`, the current-fill tween, and the damage-trail tween. Calculate `fraction = math.clamp(health / maxHealth, 0, 1)` only when `maxHealth > 0`.

1. Ignore a snapshot if its enemy ID is no longer active or its health revision is not newer than the last applied revision. This prevents an older delayed visual update from restoring a larger bar.
2. Save the previous accepted fraction, then update the stored revision and fraction from the accepted snapshot.
3. If the fraction decreased while the enemy remains active, animate the damage recipe below. If it increased because of healing, a max-health change, a new life, or a corrected authoritative snapshot, cancel both motion tweens and set the current and trail widths to the new fraction immediately. Do not display healing as damage.
4. When the server marks the enemy terminal, apply its terminal health/state once and then let the enemy lifecycle remove or hide the display. The bar reaching zero never causes defeat, reward, or leak logic.

## Two-layer ordinary-enemy recipe

Use the existing `64 × 10 px` ordinary `BillboardGui`, rounded track, and colors in [[Toy Room TD Enemy Health Bar Recipes]]. Add one `DamageTrail` Frame behind its `HealthFill` Frame, both clipped by the existing inset.

1. Start the current fill at `Size = UDim2.fromScale(fraction, 1)`, left anchored. Set the rear `DamageTrail` width to the last accepted fraction. Its proposed start color is coral `#F26F5C`; keep the track and border from the shared recipe.
2. For a damage update, tween `HealthFill.Size` to `UDim2.fromScale(newFraction, 1)` with `TweenInfo.new(0.08, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)`. The existing sunflower fill `#F5C84C` remains a candidate; the three-band fill policy in the base note is another unselected option.
3. Hold the trail at the larger of its displayed width and the previous accepted fraction. Then shrink it to `newFraction` using `TweenInfo.new(0.24, Enum.EasingStyle.Quad, Enum.EasingDirection.Out, 0, false, 0.16)`. The `0.16`-second delay gives a short read of the lost segment; the `0.24`-second retreat clears it without leaving a stale value.
4. If another damage revision arrives before the trail finishes, cancel its prior tween, retain the larger current trail width, and retarget the latest fraction. Never add each hit's damage width; compute from the last authoritative fractions so bursts merge instead of growing an incorrect trail.
5. Keep bar motion limited to width. Do not shake the BillboardGui, flash the whole enemy, or pulse the screen for ordinary hits; repeated attacks can make those effects noisy and can obscure the route.

The exact timings and coral trail are proposed, untested values. Compare these variations without changing the server damage rule:

| Variation | Values | Benefit | Tradeoff |
|---|---|---|---|
| **Immediate fill only** | Current fill `0.08 s Quad Out`; no trail | Least clutter and lowest visual work | Closely spaced hits can be hard to count at a glance |
| **Short damage trail** | Current fill `0.08 s`; trail hold `0.16 s`, then retreat `0.24 s` | Makes the latest damage segment visible during rapid tower attacks | Adds a second layer and can overstate old damage if revision handling is wrong |
| **Damage trail plus outline flash** | Same trail; set the 1 px outline to `#FFF6E5` for `0.06 s`, at most once per `0.12 s` damage batch | Adds a brief hit cue while preserving the health-length signal | Dense attacks can still feel busy; omit the flash if it distracts from enemy counting |

For boss bars, start from the existing `128 × 14 px` layout and compare the same motion with a `0.10 s` current-fill tween and a `0.30 s` trail retreat after a `0.18 s` hold. Boss damage is less frequent and the larger bar has room for a longer read. These boss timings are also proposals, not an approved distinction.

The color options are not selection decisions. Review both trail colors and fill variants in grayscale and at portrait size; preserve segment width and health fraction as the information. Roblox recommends that important state is not communicated by color alone. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Tween ownership and reduced motion

Keep one owned tween handle per animated property. Before a newer accepted revision creates a tween for that property, call `Cancel()` on its previous handle and replace it. Use one local controller for each health display, not one unbounded tween listener per damage event. `TweenService:Create()` accepts `TweenInfo`; `TweenInfo` exposes both duration and delay, and the Tween API provides `Cancel()`. [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService) · [TweenInfo](https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo)

If `GuiService.ReducedMotionEnabled` is true, cancel the tweens and set current/trail sizes to the accepted fraction immediately. Keep the static bar and any number/state cue; do not remove health information. Roblox documents `ReducedMotionEnabled` and a zero-time tween as a supported reduced-motion treatment. [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Review checklist

1. Compare immediate fill only with the two-layer trail on ordinary and boss bars. **Done when:** the damage amount is easy to notice, current health remains obvious, and the route and nearby enemies remain readable.
2. Send frequent valid revisions, then an older revision, a health increase, and a max-health change. **Done when:** widths always settle to the newest accepted fraction and no old trail grows the bar or implies damage during a heal.
3. Compare fixed-color and band-color fills, both trail color candidates, and grayscale. **Done when:** health change is still understood from width and shape without relying on red/green.
4. Enable reduced motion during a live update and remove a terminal enemy. **Done when:** the display snaps to authoritative state, no canceled tween later rewrites it, and terminal UI cleanup follows the server state.

These are future review checks, not executed Studio or implementation tests. Test 003 did not contain enemies or health displays. Use [[Toy Room TD Asset Cutlist]] to record the eventual capture and dense-wave result.

**Back:** [[UI Index]]
