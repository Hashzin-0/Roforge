---
tags: [roblox, ui, tower-defense, toy-room, hud, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/reference/engine/classes/UIListLayout
  - https://create.roblox.com/docs/reference/engine/classes/UIGridLayout
  - https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint
  - https://create.roblox.com/docs/reference/engine/classes/UIAspectRatioConstraint
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/production/localization
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Toy Room TD HUD and Tower Panel Layout

This is a target-specific responsive layout proposal for [[Toy Room Tower Defense Target]]. The target gives the required fields and screen states, while [[HUD Layout Recipes]] gives general placements; neither specifies this screen set's exact panel composition. All sizes and positions below are starting proportions, not tested values. The exact asset art, viewport breakpoints, and component states remain unbuilt.

## Screen state and data contract

| UI state | Display | Data owner and transition |
|---|---|---|
| Lobby/ready | Objective preview, one clear start action, brief controls/tower-role guide | Server match state controls whether starting is allowed; onboarding progress uses [[FPS and Toy Room TD First Session Onboarding]] |
| Intermission/build | Wave number and next-wave timer, objective health, currency, four tower cards, start-wave action | Wave phase, timer, objective health, currency, catalog availability, and start permission follow server state |
| Tower selected | Tower identity/icon, current level, range/target mode, next upgrade effect and cost, close/deselect | Local UI stores the selected stable tower ID; displayed level/stat values update from the server-replicated tower state |
| Placement preview | Selected tower card, provisional ghost/range, legal pad and invalid reason, cancel action | Preview is local and provisional. The server accepts/rejects the stable pad/tower request; cost and placed state update only after acceptance |
| Action pending/rejected | Brief pending state; on rejection, a visible reason and a reliable way to retry/cancel | Request ID and server response determine completion; prevent duplicate purchase/placement while pending |
| Active wave | Wave number, base health, currency, progress/optional boss state, speed or fast-forward control if enabled | Enemy count/progress and speed permission come from the server wave state; no UI timer ends the wave |
| Results | Win/loss, final wave, leaks, final objective health/currency, server-calculated reward, one next action | One server terminal snapshot owns each displayed value and action; never stack a wave-clear reward panel over objective failure |

Do not add selling, pause, tower abilities, or other actions unless the target owner adds them to the decision register. Do not put a sound or animation ahead of its accepted state. See [[Toy Room TD Camera and Placement Input]], [[Toy Room TD UI and Wave Feedback Audio]], and [[FPS and Tower Defense Target Feedback Events]].

## Layout by viewport

These layout proportions are proposed for a first greybox. Measure against the usable safe content area, not the raw device resolution. Roblox's adaptive-design guidance recommends responsive layouts, dynamic sizing, and input-aware controls; ScreenGui and ScreenInsets expose safe-area behavior, and UDim2 uses parent-relative scale plus pixel offsets. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [Position and size](https://create.roblox.com/docs/ui/position-and-size) · [ScreenGui](https://create.roblox.com/docs/reference/engine/classes/ScreenGui) · [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets)

| Layout | Starting composition | Keep clear |
|---|---|---|
| Landscape desktop/console | Top status strip about 9–13% of safe height. Bottom four-card tower tray about 17–22%. Selected-tower inspector docks to one side at about 22–27% of safe width; the board camera fits the remaining region. Wave/start controls stay in the status band, not between the cards. | Lane, objective, enemy silhouettes, placement pads, and range edge remain visible. Move the inspector to the side that hides the least route; do not bake in left/right without the map. |
| Portrait phone/tablet | Top status becomes a compact two-row strip about 13–18% of safe height. Keep a central playfield target of roughly 48–58%. A horizontal four-card shop tray uses about 18–23% at the bottom. | When a tower is selected, use a bottom detail sheet in place of the full card tray; retain a compact tower identity/close row and leave enough of the lane visible to inspect the placement. |
| Narrow landscape or split-screen | Collapse secondary counters behind one expandable status chip. Show the tower catalog as a scrollable row and the inspector as a single tabbed pane. | Never shrink the four main actions below the tested touch/controller target; do not show a permanently open modal over the only valid pad. |
| Result | Center a compact result card: win/loss icon plus text, wave/leak/reward summary, and one primary continuation action. Landscape width about 38–52% of safe width; portrait width about 82–92%. | Keep the result stable, readable at preferred text size, and dismissible with the same semantic action on mouse, touch, and gamepad. |

The numbers above are layout hypotheses. Tune them in Studio against the actual board and camera. Use Scale for primary regions, small Offset values for gutters, UISizeConstraint for useful min/max panel size, and UIAspectRatioConstraint for square tower icons. Use UIListLayout/UIGridLayout rather than manually positioning the four cards. Use CoreUISafeInsets as the first ScreenGui candidate for interactive controls, then inspect the actual inset with the target HUD and camera before approval.

## Component and visual rules

- **Status strip:** show wave/phase, objective health as a labeled bar plus number, and currency with an icon plus number. Put start/fast-forward controls in a single grouped area. Disable or relabel controls when the server says the action is unavailable.
- **Objective leak response:** apply HealthAfter only from the accepted leak snapshot and only when its HealthRevision is current. Keep health, leak count, and an optional summed leak delta readable after clustered events; see [[Toy Room TD Leak and Objective Damage Feedback]].
- **Tower card:** square 1:1 icon area; separate text for tower name and cost; show available, selected, locked/unaffordable, pending, and focus states with both shape/border and text/icon cues. Keep the four tower silhouettes distinct at phone scale.
- **Selected panel:** selected tower name and level first, then range/target mode, next upgrade effect and cost, and a primary Upgrade button. Use [[Toy Room TD Tower Upgrade Progression and Data Contract]] for the proposed exact per-level deltas and server response fields, and [[Toy Room TD Targeting Mode and Priority Contract]] for the proposed mode choices. The Toy Train is support-only and has no enemy-target selector. Close/deselect remains visible; on rejection, preserve server state and show a short reason.
- For exact current/next stat rows, changed-fields versus full-comparison options, landscape/portrait/narrow inspector layouts, pending/rejection/max-level states, and the Toy Train support variant, see [[Toy Room TD Selected Tower Inspector Visual Recipes]]. All pixel sizes, transitions, and layout choices remain proposals until captured.
- **Toy Train support state:** replace the enemy-target mode field with aura radius, effective cadence multiplier, affected-tower count/list, and pending/zero-recipient state from [[Toy Room TD Toy Train Aura Membership and Feedback]]. Display only the accepted server membership revision.
- **Placement layer:** keep ghost, range, and invalid reason visually attached to the board. Show that a preview is provisional and provide a large Cancel control; accepted placement updates funds and roster only after server response.
- **Results:** render one terminal win/loss state with server-calculated wave/leak/reward values and one primary next step. Do not make color the only distinction between win and loss.
- **Objective failure:** use one current RoundId/ResultId snapshot with final health, leak count, wave, and currency; do not start a new wave or grant a clear reward after a failed result. See [[Toy Room TD Objective Failure and Result Ordering]].
- **Theme:** carry the toy-room playmat, block/tile shapes, painted-wood panel idea, and bright toy colors through the cards. Use the same color with an icon/label for state; do not invent an unseen reference style.

## Toy-room HUD visual skin

The target note names a toy-room/playmat direction but contains no approved screenshot or final palette. This is an authored art-direction pass for the existing state contract, not a claim about an unseen reference. Preserve the information hierarchy and server-owned values above while making panels feel like painted toy blocks laid on a playmat.

| Token | Proposed value | Use |
|---|---:|---|
| Playmat | `#CDEBC8` | Quiet board-facing background panels only; don't tint the entire 3D board |
| Cream | `#FFF4D8` | Main paper/painted-wood panel |
| Raised cream | `#FFE7B3` | Card wells, inset rows |
| Cocoa | `#563B2C` | Main text and thick outline |
| Soft cocoa | `#8A6547` | Secondary labels, seams, muted border |
| Tomato | `#EE665E` | Main action and danger accents |
| Sky | `#4EAFC6` | Secondary navigation / information |
| Lemon | `#F2C94C` | Currency, upgrade, selected tower accents |
| Leaf | `#68A66B` | Accepted/ready state, paired with check/text |
| Lavender | `#9A86C5` | Optional special/support tower cue |

Use 8 px spacing, 8 px panel corners, a 3 px cocoa outer stroke, and a 1 px light inset line. A raised button starts at 48 px high with a 3 px darker bottom edge; on press it moves down 2 px and hides 2 px of that bottom edge. The selected tower card uses a lemon 3 px outline, a short `Selected` label, and a slightly raised plate. The focused-but-not-selected card uses a light 3 px outline and a dark offset stroke. A locked card uses a lock mark plus a readable reason; greyscale or opacity alone is insufficient. All are proposed values; contrast is not yet measured.

Use a rounded toy slab behind the status strip, small block/tile motifs only in noncritical background areas, and simple stitched/painted edge marks as vector UI shapes. Avoid fine wood grain under text. Tower-card art remains a distinct silhouette above a solid icon well; see [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]]. Keep rarity out of the four tower cards unless the catalog later defines it. Put costs in a stable footer so the selected outline does not move the number.

### HUD component tokens

| Component | Proposed recipe | State rule |
|---|---|---|
| Wave/status slab | 52–60 px high on landscape; cocoa label, large wave number, phase word, timer chip | Phase word plus icon; a color transition alone cannot announce a wave |
| Objective | 8 px bar plus readable current/max value and small base icon | Low health adds `LOW` and an alert shape; preserve server revision contract |
| Currency chip | 40–48 px high, coin icon 24 px, value in separate text | Value changes only on accepted server snapshot; don't animate a speculative payout |
| Tower card | Square icon well 56–72 px, two-line name, separate cost footer | Available, selected, pending, unaffordable, locked, and focused each have distinct shape/text cues |
| Upgrade button | 48 px high, large verb + next cost, no price hidden in tooltip | Pending disables duplicate action; rejection restores accepted values and shows reason |
| Range/target overlay | Cocoa/white dotted boundary with bright pad marker; target mode shown as word plus icon | Train support inspector shows aura fields and member count instead of enemy target selector |
| Result card | Cream slab, large WIN/LOSS word plus different emblem, 3–4 summary rows, one action | Stable terminal snapshot; don't use green/red alone |

For exact proposed result-card dimensions, outcome emblems, final-wave/leak/health/currency tiles, responsive layout options, and one-action pending/rejection behavior, see [[Toy Room TD Result Screen Visual Recipes]]. Keep outcome/reward/action values bound to the terminal server snapshot; no card capture exists.

Use one display font family across labels, with weight/size creating hierarchy rather than decorative letter styles. Proposed text size starts at 28 px title, 20 px tower/wave value, 16 px control or stat label, 14 px secondary detail; the minimum should not carry an essential action. Use `TextScaled = false` and content-driven sizing/wrapping so player text-size preferences are not ignored. Roblox accessibility guidance recommends strong text/background contrast, non-color cues, preferred text-size support, and reduced-motion support. Validate actual contrast on the board backgrounds. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

Respect `GuiService.PreferredTransparency` for important panel fills and keep the outline/icon/text cue visible as background opacity changes. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

For the card's exact available, selected, separate focus, unaffordable, locked, request-pending, rejected, and max-level state treatments, see [[Toy Room TD Tower Card State Visual Recipes]]. It preserves the fixed icon/name/cost layout and keeps card selection, navigation focus, and server acceptance distinct.

For the proposed 244×40 objective chip, 100×8 health meter, `LOW`/warning alternatives, accepted leak delta, and reduced-motion display, see [[Toy Room TD Objective Health Meter and Leak Counter Recipe]]. The health value and `HealthRevision` remain server-owned.

### Input, focus, and motion treatment

Give focused controls the same cocoa offset plus cream 3 px ring in every panel. Use `GuiObject.Selectable`, directional selection links, and a clear return path after panel close/rejection. Show the action glyph for the current `PreferredInput`; avoid rendering keyboard letters in place of the gamepad action. Do not steal focus from the tower tray when an unrelated status counter changes. Use a separate text label and glyph for build/wave/terminal state; never rely only on tomato, leaf, or lemon.

Proposed feedback: card press 0.08 s down, release 0.12 s up; panel open 0.16 s fade/6 px rise; panel close 0.12 s fade; low-health warning one 0.18 s outline pulse, then static warning; no repeating screen pulse. If reduced motion is enabled, snap position changes and keep the warning as a stable icon/text change. These timings and the described motion are design hypotheses, not measured. For authoritative transitions, pending request behavior, and focus order, use the existing wave HUD workflow and target test matrix.

### Screenshot-review pass

Capture the same composition in desktop landscape, phone portrait, and narrow landscape: (1) build phase with all four cards, (2) active wave with an enemy near the route, (3) selected tower with range overlay, (4) rejected upgrade or placement, and (5) win and loss results. Include one high-contrast board crop and one grayscale review. Check that the lane, objective, and enemies remain readable, every essential number remains legible with larger preferred text, and focused/selected/locked states remain distinguishable without color. These are planned capture cases; no Studio screenshot or controller/device run exists.

## Input, accessibility, and text

Use a deliberate focus route: wave controls → four tower cards → selected panel actions → close/back. When a card or panel button gains gamepad selection, show a strong outline and a short label/prompt; restore focus to the originating card or control after closing or a rejected request. Use GuiObject.SelectionGained/SelectionLost and GuiService.SelectedObject only as local focus/presentation signals, not proof that a server action succeeded. Roblox's Gamepad guidance recommends testing the Controller Emulator or a connected device and adapting prompts to the preferred input. [Gamepad input](https://create.roblox.com/docs/input/gamepad) · [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService)

Use text that can grow for longer translated names and larger preferred text settings. Keep labels and costs as text objects separate from the tower image; use strong panel/text contrast and icons or words along with color. Keep essential controls inside the chosen screen insets. Simplify optional panel-slide motion when reduced motion is enabled; keep the same state and controls visible. [Localization](https://create.roblox.com/docs/production/localization) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

For current input bindings and ray-aligned board placement, use [[Toy Room TD Camera and Placement Input]]. For accepted/rejected placement and upgrade audio, use [[Toy Room TD UI and Wave Feedback Audio]]. All measurements, transitions, and UI-HUD cases remain planned and unrun in [[Toy Room TD Test Matrix]].

The target's level-2/3 stat rows are only proposals; use [[Workflow - Build and Tune Toy Room TD Tower Upgrades]] and the planned TD-UPG cases to verify accepted values, rejection, maximum level, and affordable choices before presenting them as live.

**Back:** [[UI Index]]
