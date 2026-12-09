---
tags: [roblox, ui, fps, hud, health, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/ui/create-hud-meters
  - https://create.roblox.com/docs/ui/animation
  - https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/projects/client-server
---
# FPS Health and Damage HUD Visual Recipes

This note extends [[Dark Minimal FPS UI Style Recipe]]'s general lower-left health placement into exact starting layouts and damage-state options. Every dimension, color, threshold, and timing below is a **proposed visual starting value**, not a tested result or a game rule. The official HUD-meter tutorial demonstrates custom health meters and safe-area placement; Creator Hub's UI animation guide and `TweenInfo` reference document the available tween pattern. [Create HUD meters](https://create.roblox.com/docs/tutorials/use-case-tutorials/ui/create-hud-meters) · [UI animation](https://create.roblox.com/docs/ui/animation) · [TweenInfo](https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo)

## Compact lower-left health panel

Use one readable health row and add a separate armor row only if the selected combat contract actually includes server-owned armor. Armor is an optional field here; this recipe does not add armor to the FPS design.

| Element | Proposed wide layout | Proposed compact layout |
|---|---:|---:|
| Panel | 208 × 76 px | 184 × 64 px |
| Background / corner / stroke | `#151B22`, 12% authored background transparency, 2 px corner, 1 px `#35414D` outline | same treatment; only width and padding shrink |
| Padding and row gap | 10 px padding, 6 px between rows | 8 px padding, 4 px between rows |
| Horizontal row gaps | 6 px label-to-meter, 8 px meter-to-number | 6 px at both gaps |
| Each row | 24 px high | 20 px high |
| Label | 34 px column, 16 px semibold (`HP`, optional `ARMOR`) | 30 px column, 14 px semibold |
| Number | 36 px column, 14 px, right-aligned | 34 px column, 14 px, right-aligned |
| Meter | remaining width, 6 px high, centered in row | remaining width, 6 px high |
| Empty track | `#2B343D` | `#2B343D` |
| Health fill | `#58C5A3` | `#58C5A3` |
| Optional armor fill | `#7DA9C9` | `#7DA9C9` |

The wide panel geometry leaves a 104 px health-meter track; the compact geometry leaves 92 px. At narrower screen widths, preserve the 14 px text minimum before shrinking the track below 72 px; after that, use the compact option or a one-row health-only panel. Anchor the panel inside the `ScreenGui` safe area, not under Roblox top-bar controls or a device cutout. `ScreenGui.ScreenInsets` controls the safe-area bounds; check the authored target on both wide and tall viewports. [ScreenGui](https://create.roblox.com/docs/reference/engine/classes/ScreenGui) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

Use `TextScaled = false` for the label and value. Keep the number adjacent to the meter so the player can read the value without estimating its fill length. A one-row health-only variant can use a 208 × 48 px panel with the same row geometry. If armor is absent, remove the row and do not show an empty armor slot or a placeholder that suggests an unimplemented stat.

## State and damage motion options

| State/pattern | Proposed visual | Tradeoff |
|---|---|---|
| Normal health | `HP` label, current numeric value, stable fill, neutral panel outline | Fast scan and little screen noise; requires the numeric value to stay legible over the scene. |
| Display band from server | Add `LOW` or `CRITICAL` word/icon and the matching warning/red fill when the server's health contract supplies a band | Uses the game's configured rule consistently, but requires that rule to exist in the contract. |
| Percent-only display band | Example visual thresholds: amber `#E2B84A` at or below 35%, red `#E75252` at or below 20%; evaluate the critical band first. These are UI-only examples until Vanta chooses or the game config owns them. | Simple to implement and explain, but a hardcoded visual band may disagree with a future mode's danger rules. |
| Numeric-only | Keep the fill color constant; show the exact number and an optional warning symbol | Avoids introducing threshold policy; lower severity is less immediate at a glance. |
| Accepted health decrease | Apply the new numeric value and fill from the latest accepted health snapshot; use `TweenInfo.new(0.10, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)` for one short fill move | Smooth but brief; under repeated damage, cancel/replace the old tween with the newest revision instead of queueing stale values. |
| Optional damage trail | Keep the numeric value and front fill current immediately. A dim trailing segment may hold for 0.18 s, then shrink over 0.22 s with `Quad Out` | Makes the amount lost easier to see, but may imply health that is no longer available; omit when clarity or low motion matters more. |
| Reduced-motion treatment | Set fill immediately, remove the trail and flash, and keep the warning word/icon until the next accepted state changes it | Preserves the same state with less motion. Roblox exposes player accessibility preferences; do not make motion or color the only damage signal. |

Pair an optional warning/critical color with a word or simple symbol; never use a red flash alone to communicate a changed health value. The dark-FPS style note proposes amber `#E2B84A` and danger `#E75252`; no health warning threshold is selected by this recipe. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

### Optional accepted-hit outline cue

If a brief cue helps distinguish a recent accepted loss, use a 2 px panel stroke. Change it from `#35414D` to `#E75252` over 0.08 s, hold for at most 0.08 s, then return it over 0.18 s. Keep the HP label and value readable throughout. This cue is independent of the reticle hit marker and of the directional damage cue in [[FPS Reticle and Shot Feedback]]; it must not claim that the local player's outgoing shot hit an opponent. Skip it for predicted or rejected events. The UI animation guide documents tweening UIStroke color, thickness, and transparency; these times and colors are proposed, not measured. [UI animation](https://create.roblox.com/docs/ui/animation)

## Data boundary and update order

Render from an accepted health snapshot such as `{LifeId, HealthRevision, Health, MaxHealth, Armor?}`. The exact field names are illustrative; connect them to the selected player-health contract. Ignore a snapshot for an old `LifeId` or lower `HealthRevision`. Derive fill as `math.clamp(Health / MaxHealth, 0, 1)` only after confirming `MaxHealth > 0`. Derive an optional armor row from its own accepted value and maximum. Do not locally predict incoming health or armor loss, infer damage from a red screen effect, or change server health from a UI tween. The client-server security boundary requires the server to validate gameplay state; HUD animation is presentation only. [Client-server model](https://create.roblox.com/docs/projects/client-server) · [Security at the client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

```lua
local TweenService = game:GetService("TweenService")

local fillTweenInfo = TweenInfo.new(
	0.10,
	Enum.EasingStyle.Quad,
	Enum.EasingDirection.Out
)

local fraction = math.clamp(health / maxHealth, 0, 1)
TweenService:Create(healthFill, fillTweenInfo, {
	Size = UDim2.new(fraction, 0, 1, 0),
}):Play()
```

The snippet is a visual property update only. A production controller should cancel or supersede the prior fill tween on a newer health revision, update the number from that same revision, and set the fill immediately when reduced motion is enabled. The Creator Hub HUD-meter tutorial demonstrates the core custom-meter pattern; it does not validate these target values or choose the target's health rules. [Create HUD meters](https://create.roblox.com/docs/tutorials/use-case-tutorials/ui/create-hud-meters) · [TweenInfo](https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo)

## Review checklist for a later build

- Capture the same target build at wide landscape, narrow landscape, and tall portrait sizes. Confirm the HP number, label, and remaining meter track are all visible in the safe area.
- Compare the numeric-only, server-band, and UI-threshold options in gameplay footage; keep the one Vanta selects as a presentation decision only after its contract is agreed.
- Verify an older `HealthRevision` and a late update for a previous `LifeId` cannot overwrite the current HUD.
- Deliver two accepted health updates inside one 0.10 s tween. Confirm only the latest value remains and no tween queue delays the displayed number.
- Review armor-present and armor-absent states separately if the target includes armor; the absence path must remove the row cleanly.
- Repeat with reduced motion, larger preferred text, grayscale, and preferred transparency. Keep value, state, and contrast readable without relying on color alone.

No UI has been implemented or tested. All values are proposals until a target capture and input/device review exist.

**Back:** [[UI Index]]
