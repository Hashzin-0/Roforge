---
tags: [roblox, tower-defense, toy-room, ui, inspector, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/UIListLayout
  - https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint
  - https://create.roblox.com/docs/reference/engine/classes/TextLabel
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/attributes
---
# Toy Room TD Selected Tower Inspector Visual Recipes

This is a proposed visual recipe for the selected-tower inspector in [[Toy Room TD HUD and Tower Panel Layout]]. It shows the current accepted level, the proposed next level, and one upgrade action without deciding the game's upgrade rules or layout choice. The numbers below are starting values for a later UI pass, not Studio measurements.

## Shared inspector structure

Use a cream `#FFF4D8` panel, 8 px corners, 3 px cocoa `#563B2C` outer stroke, and 1 px soft-cocoa `#8A6547` inset line. Keep 8 px internal spacing and use a vertical `UIListLayout` with 8 px padding for the header, body, and action region. Use `UISizeConstraint` for a proposed 280 px minimum and 400 px maximum width; let the layout respond to the safe area rather than assuming a fixed display resolution. Roblox documents the layout and min/max constraint behavior, but does not prescribe these target-specific values. [UIListLayout](https://create.roblox.com/docs/reference/engine/classes/UIListLayout) · [UISizeConstraint](https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

| Region | Proposed size and treatment |
|---|---|
| Identity header | 52 px high; 40 px tower icon; 20 px tower name; a 36×24 px level chip; 40×40 px close button. Keep the close action at the same edge in every layout. |
| Summary | 32 px high; `LEVEL 1` plus the canonical current level, with a short role label if one is already in tower data. |
| Stat comparison | Vertical rows at least 32 px high; 14 px cocoa labels and 16 px values. Give each row 8 px horizontal padding and 8 px between rows. |
| Upgrade footer | Separate from scrolling details; show cost in a fixed location above or beside a 48 px high Upgrade button. Keep the action reachable when the detail list scrolls. |
| Max-level footer | Replace the button and cost with a stable `MAX LEVEL` label and star/stop mark; never present a zero-price or enabled upgrade action. |

Use the HUD's established toy-room palette, type family, outlines, and focus treatment. Set `TextScaled = false`, keep values in separate text labels, and allow long localized tower/stat names to wrap or grow. The exact text sizes, panel colors, and spacing are untested; Roblox's accessibility guidance calls for readable text, sufficient contrast, and cues beyond color. [TextLabel](https://create.roblox.com/docs/reference/engine/classes/TextLabel) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Current and next-level comparison

Keep the current accepted level visually distinct from the next-level proposal. A compact comparison block can use two labeled columns (`CURRENT` and `NEXT`) on wider panels, then stack the same rows on a narrow panel. Use an arrow and text (`6 → 8`) for changed values; do not encode the change with color alone. The current value must come from the latest accepted tower snapshot. The next value and price are read-only projections from the proposed server definition in [[Toy Room TD Tower Upgrade Progression and Data Contract]].

Two detail policies remain available:

| Option | Display | Tradeoff |
|---|---|---|
| Changed-fields summary | Show only stats that change at the next level, with current → next values. Keep range/target mode in a separate detail row if that context is needed. | Short and scannable; a player may need another view to confirm unchanged properties. |
| Full comparison | Show every level-relevant stat, marking unchanged values with `UNCHANGED` or identical current/next values. | Makes tradeoffs easier to compare in one place; uses more vertical space and may require scrolling on portrait screens. |

Examples below are display illustrations drawn from the untested Version A table, not approved balance values:

- Button Popper L1: `Damage 6 → 8`, `Upgrade 70 coins`.
- Block Lobber L1: `Damage 24 → 30`, `Splash radius 5 → 5.5 studs`, `Upgrade 70 coins`.
- Bubble Blower L1: `Damage 3 → 4`, `Slow duration 1.5 → 1.75 s`, `Upgrade 70 coins`.
- Toy Train L1: `Aura 16 → 18 studs`, `Attack-rate multiplier 1.15× → 1.20×`, `Upgrade 70 coins`.

At level 2, use the contract's proposed 120-coin cost and its exact next-level values. At level 3, replace the comparison with `MAX LEVEL`. Do not infer damage, cadence, slow, splash, aura, target, or price values from a card index or client request; the server definition is canonical.

## Tower-specific content

For Button Popper, Block Lobber, and Bubble Blower, keep `Range` and the current target mode in a compact context row above the upgrade comparison. The exact changed fields come from the accepted current level and the server's definition for the next level. If the panel also offers target selection, use the separate mode choices and revision contract in [[Toy Room TD Targeting Mode and Priority Contract]]; do not squeeze the selector into the cost button.

For Toy Train, replace enemy-target fields with support information: aura radius, effective cadence multiplier, affected tower count, and a short list of affected tower names/icons. Include a readable zero-recipient state. Only show accepted server membership; keep a local hover/preview separate from accepted membership. See [[Toy Room TD Toy Train Aura Membership and Feedback]].

## Layout options

The existing HUD proposes a landscape side dock around 22–27% of safe width and a portrait bottom sheet that replaces the tower tray. Keep both as candidates until the board and device captures decide fit:

| Option | Starting composition | Tradeoff |
|---|---|---|
| Landscape side dock | Use 22–27% safe width, constrained to 280–400 px, with the identity header fixed and comparison rows scrollable. | Leaves the tower tray in place and supports a wider comparison; can obscure lane/pads on narrow boards or when docked on the wrong side. |
| Portrait bottom sheet | Use full safe width minus 16 px side margins and about 36–48% of safe height; replace the tower tray while selected. | Leaves a large center board view; temporarily hides catalog choices and can cover nearby route/pads if too tall. |
| Narrow landscape / compact | One column; show identity, changed fields, cost, and primary action first, with unchanged detail behind an explicit expand action. | Preserves board space; comparison context requires an extra input and must remain reachable by touch/controller. |

Keep the chosen inspector inside the active ScreenGui safe insets. On narrow or short screens, allow the stat area to scroll while the close and upgrade actions stay visible. Use scale for the main region and offsets only for small gutters; capture the board behind the inspector before fixing a side or height. These ratios are proposals, not measured final layout.

## Interaction states and authority

| State | Proposed presentation | Data rule |
|---|---|---|
| No tower selected | Hide the inspector or show a compact, non-blocking prompt; do not leave stale stats on screen. | Clear the selected instance identity when selection ends. |
| Selected / focused | Lemon `#F2C94C` 3 px selection marker; separate cream 3 px navigation-focus ring and cocoa offset. Close action remains visible. | Selection and navigation focus are local UI state, not server acceptance. |
| Upgrade available | Keep the cost in a fixed footer; show the canonical next-level delta beside it. | Affordability is a display hint based on the latest currency snapshot. Server checks balance again. |
| Pending | Change button label to `UPGRADING…`, add a sky `#4EAFC6` status chip, and disable duplicate submission for that request. Keep accepted current stats visible. | Correlate with `RequestId` and tower instance; do not spend or advance the displayed level optimistically. |
| Accepted | Update current and next values from the authoritative tower record and its newer `StateRevision`. | Ignore an old response or older replicated state if a newer revision is already shown. |
| Rejected | Restore the accepted panel values and show a short reason beside the action, such as `NOT ENOUGH COINS` or a server-provided reason. Keep focus on the action or return it to the originating tower. | Do not show a speculative level/currency change as accepted. |
| Unaffordable | Keep current/next comparison readable; show `NEED N MORE` beside the fixed cost and a coin icon. | The deficit is a client presentation derived from the latest balance. The server remains authoritative. |
| Max level | Remove the active upgrade action and cost; show `MAX LEVEL` in the same footer region. | Render only from the accepted level and definition. |
| Stale / missing tower | Close the inspector or replace the body with `TOWER NO LONGER AVAILABLE` and a clear close action. | Re-read the replicated record; never retain a removed instance's stats as live. |

Use a `TextButton` or `ImageButton` for Upgrade and Close and handle `Activated` so mouse, touch, and gamepad can invoke them. Keep gamepad focus order from tower card → inspector action → close/back; restore focus when the panel closes. Roblox documents `GuiButton.Activated`, responsive layouts, and input adaptation. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

The displayed value flow follows the target contract: the client submits instance ID and request ID, the server validates owner/phase/level/balance and returns an outcome plus revision, and accepted values refresh from authoritative state. Attribute/property replication may not arrive in a guaranteed order relative to a RemoteEvent, so use the contract's revision/read-current-state rule before replacing visible values. [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Attributes and replication order](https://create.roblox.com/docs/scripting/attributes)

## Motion and review checklist

Candidate open motion: 0.16 s fade plus 6 px rise. Candidate close: 0.12 s fade. Do not animate every stat row. On reduced-motion settings, snap the panel and preserve all state labels. These times reuse the HUD's proposal; none has been captured or user-tested.

1. Capture each tower at levels 1, 2, and 3, with available, pending, rejected, unaffordable, and max-level states. **Done when:** current value, next value, cost, and server outcome can each be identified without color alone.
2. Capture landscape side dock, portrait sheet, and narrow-layout option against the same board/camera crop. **Done when:** route, objective, nearby pads, selected tower, and primary action remain legible and reachable.
3. Change selection, currency, level, and Train membership while requests are in flight. **Done when:** the panel follows only matching request outcomes and the newest authoritative revision, with no stale tower data left visible.
4. Navigate by mouse, touch, and controller, then compare ordinary and enlarged text. **Done when:** close/back and Upgrade remain reachable, focus is visible, and names/reasons do not clip.

These are future UI and Studio/device checks. No inspector was implemented or tested. Use [[Toy Room TD Test Matrix]] and [[Workflow - Build and Verify Toy Room TD HUD]] when the target build is authorized; use [[Workflow - Build and Tune Toy Room TD Tower Upgrades]] to verify the values and server outcomes.

**Back:** [[UI Index]]
