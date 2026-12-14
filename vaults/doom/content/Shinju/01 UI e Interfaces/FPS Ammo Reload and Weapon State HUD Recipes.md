---
tags: [roblox, fps, ui, hud, ammo, reload, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/TextLabel
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# FPS Ammo, Reload, and Weapon-State HUD Recipes

This recipe expands the lower-right ammo row in [[Dark Minimal FPS UI Style Recipe]] and [[FPS Reticle and Shot Feedback]]. It does not choose magazine capacity, ammo-per-shot, reserve supply, reload style, or which rejected shot consumes ammo. The authoritative display follows the weapon's latest server `AmmoState`; any local prediction is explicitly provisional.

## Compact weapon chip

Place the chip in the lower-right safe region, outside the center aim area and clear of the touch fire button. Use a proposed 152×72 px raised panel at wide-screen scale, with 4 px corners, 1 px `#35414D` stroke, `#151B22` fill at 12% transparency, and 8 px padding. Collapse or expand by safe width instead of shrinking below legible text. The existing HUD recipe's 36 px minimum chip height and 8 px spacing remain the compact lower bound.

| Element | Proposed treatment |
|---|---|
| Weapon name | 14 px `#A5AFB8`, one line or clipped with a visible shorter catalog display name; keep stable weapon identity in data. |
| Magazine count | 32 px `#F0F3F5`, tabular numerals if available; show `current` as the largest number. If capacity exists, render `current / capacity`; otherwise do not invent a maximum. |
| Reserve count | 16 px `#A5AFB8`, separate icon and number; omit when that weapon has no reserve concept rather than showing false zero. |
| Reload progress | 4 px bar under the counts, with a 14 px `RELOADING` label and 14 px current-input cancel/prompt glyph if cancellation is part of the chosen reload contract. |
| Focus | Separate 3 px `#F0F3F5` outer ring with 2 px dark backing. Focus must not look like low ammo or reload acceptance. |

Set text `TextScaled = false`; allow the chip's row height to grow with `GuiService.PreferredTextSize`. Roblox exposes preferred text size and reduced-motion properties through `GuiService`; these layout measurements are proposals. [TextLabel](https://create.roblox.com/docs/reference/engine/classes/TextLabel) · [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

## State recipes

| State | Proposed treatment | Authority boundary |
|---|---|---|
| Ready | Current magazine number and any defined reserve; no extra animation. | Latest server `AmmoState` for this weapon/life. |
| Low | Keep all digits visible; add amber `#E2B84A` side stripe and `LOW` label plus a small magazine glyph. Compare threshold options: at or below 25% of known capacity, or at/below the last 3 rounds. | Threshold is a target option; never guess capacity if it is not in the catalog. |
| Empty | Keep current count `0` at the same position; add an outlined `EMPTY` word and the currently valid reload prompt. | Do not infer reload eligibility from zero alone; the weapon/server contract determines it. |
| Reload input pending | Preserve the last accepted count; add a 16 px spinner and `REQUESTING RELOAD` in amber. Do not start a fake progress bar yet. | Local input/request only. |
| Reload accepted / in progress | Add a 4 px progress bar only if the authoritative state contains a reload start/deadline or progress value. Add static `RELOADING` text and keep ammo counts stable according to the server's state semantics. | Accepted state and timing only; do not infer reload completion from a local animation marker. |
| Reload rejected | Restore accepted ammo/reload values; show a concise server reason such as `NO RESERVE` or `NOT READY` in a 14 px line for one stable state. | Exact reason comes from bounded server result code; wording is presentation text. |
| Shot pending | Option A: leave the confirmed number unchanged until the response. Option B: show a tiny amber dot/`…` beside the count and a provisional current count, then reconcile on `AmmoState`. Option A avoids flicker; option B feels immediate but may jump back on rejection. | Neither path changes server ammo or implies accepted damage. The display policy remains open until the weapon contract is chosen. |
| Weapon switch / life end | Bind the chip to the active weapon and life; clear old reload progress and pending indicators when the weapon or `LifeId` changes. | Delayed acknowledgments update only their original weapon/life record, never the currently equipped weapon's count. |

Do not use red for every low count; reserve `#E75252` for an actual rejection/damage warning, and pair state with label/icon. Maintain the center 60% clear for aim. Accessibility guidance recommends text readability, contrast, and information cues beyond color. [UIStroke](https://create.roblox.com/docs/reference/engine/classes/UIStroke) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Response reconciliation

The shot request and response use `ShotId`, `LifeId`, round/match ID, `WeaponId`, and server-owned `AmmoState` as described in [[FPS Shot Acknowledgments and Feedback Reconciliation]]. The client applies each result at most once. A valid shot can miss; a confirmed hit marker stays separate from ammo count. If an old response arrives after switching weapons or respawning, it must not overwrite the new chip. A missing response is not proof of a miss or a specific ammo result; reconcile against the next authoritative state snapshot.

This display follows the port's “one-shot” decision as one-pass build scope only. It does not imply a one-round magazine, one-hit kill, no-respawn rule, or firing cadence. See [[FPS Port Target Decision Register]].

## Review checklist

1. Capture ready, low, empty, pending reload, accepted reload, rejected reload, and weapon-switch states over light/dark port views. **Done when:** magazine, reserve, reload, and error meanings remain readable without color alone.
2. Compare 25%-capacity and last-3-round low thresholds after the target weapon data exists. **Done when:** threshold is recorded as a design choice and no weapon displays a threshold without known capacity.
3. Deliver delayed, duplicate, stale-weapon, and stale-life shot/reload responses. **Done when:** current ammo never rolls back to a different weapon/life and rejected shots do not show confirmed hits.
4. Navigate with mouse/keyboard, touch, and controller at phone and TV scale with enlarged text and reduced motion. **Done when:** ammo stays legible, reload prompts follow the current input, and the reticle/fire control remain unobstructed.

These are future HUD/device checks, not completed tests. Use [[FPS Port Test Matrix]] cases `FPS-COMBAT-01` through `FPS-COMBAT-04`, [[FPS Reticle and Shot Feedback]], and [[Workflow - Reconcile FPS Shot Feedback]].

**Back:** [[UI Index]]
