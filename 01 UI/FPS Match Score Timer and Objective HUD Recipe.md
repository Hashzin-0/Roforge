---
tags: [roblox, fps, ui, hud, match-state, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/TextLabel
  - https://create.roblox.com/docs/reference/engine/classes/UIListLayout
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/attributes
---
# FPS Match Score, Timer, and Objective HUD Recipe

This note expands the top-center match strip in [[Dark Minimal FPS UI Style Recipe]] for the [[FPS Port Match Vertical Slice]]. It specifies how to display accepted match state; it does not choose team size, match mode, round timer, overtime, objective scoring, tiebreaks, or score limits. Use the selected mode's server schema and [[FPS Port Target Decision Register]].

## Base strip

Use one compact charcoal group at the top safe-area center. Proposed size: 360×44 px at wide desktop, 8 px padding, 8 px gap, 2 px corner, 1 px `#35414D` outline, and `#151B22` backing at 12% transparency. Let the strip grow to 90% of safe width on phone and wrap secondary context beneath it; never put a text row over the reticle.

| Element | Proposed treatment |
|---|---|
| Team score | Two balanced 80–96 px cells, team emblem plus 22 px score; update both sides from one accepted round snapshot. |
| Timer | 72 px cell, 22 px tabular-style text, format `M:SS`; keep a 14 px `ROUND` label above/adjacent only if space permits. |
| Phase | 72–96 px chip, 14 px uppercase word plus simple icon: `READY`, `LIVE`, `OVERTIME`, `ROUND OVER`, or the actual accepted phase. Use only phases the selected match contract defines. |
| Objective | Optional 84–120 px region for the target mode's accepted objective state/progress; omit entirely when the mode has no objective field. |

Keep text `TextScaled = false`, use 20–22 px for important score/timer values and 14–16 px for supporting labels, and allow the strip to grow with preferred text size. The values and layout are proposed, not engine requirements. Roblox's adaptive-design guidance calls for responsive layouts, input-aware prompts, and legibility across screen sizes; accessibility guidance advises contrast and labels/icons alongside state colors. [TextLabel](https://create.roblox.com/docs/reference/engine/classes/TextLabel) · [UIListLayout](https://create.roblox.com/docs/reference/engine/classes/UIListLayout) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## State presentation

| Server phase/result | Proposed display | Keep unresolved |
|---|---|---|
| Lobby / pre-deploy | Hide the combat score/timer strip or show a compact mode/ready state; match score appears only if a committed match exists. | Whether the target has a lobby score, round countdown, or queue remains a mode choice. |
| Round live | Show both accepted team scores, server-derived remaining time, and one actual mode/objective label. | Score and objective fields follow the selected mode's contract. |
| Low time | Compare amber `#E2B84A` static stripe/clock icon versus label `FINAL 10 SECONDS`; do not pulse the full HUD. The warning threshold is an option (10 s or 15 s). | The chosen timer/threshold is not established by one-pass build scope. |
| Overtime | Show `OVERTIME` only if the selected rules produce it; display the actual timer semantics (count-up, count-down, or none) from the server schema. | Overtime existence and its end rule are open. |
| Round result pending / accepted | Keep the last committed score while pending; change to `ROUND OVER` and the new score only from a matching accepted result snapshot. | Do not decide draw/tiebreak or update the next round early. |
| Match result | Replace the active timer/score strip with a short `MATCH OVER` status; use [[FPS Death and Match Result Screen Visual Recipes]] for the result card. | Score-to-win, result type, reward, and return actions remain target choices. |

The timer is presentation derived from the server's match phase/deadline. If a later contract sends a deadline plus an aligned server-time sample, local interpolation may keep digits smooth between updates; on pause, result, or stale round revision, snap to the current accepted snapshot. Do not let a client countdown end a round. Attribute/property replication order may differ from a RemoteEvent; compare the snapshot's round/revision before replacing visible values. [Attributes and replication order](https://create.roblox.com/docs/scripting/attributes)

Use actual team keys/colors/emblems from the match/team catalog, not a baked red-versus-blue assumption. Pair each side with a label/emblem so grayscale remains readable. Keep the score and timer in stable positions when a result or warning state changes.

## Responsive and review options

On wide landscape, compare the full symmetric strip centered at the top against a left/right split with team score near the side and time centered. The full strip is easier to scan in one glance; the split can free objective-panel space but may cause unequal eye travel. On portrait, reduce the strip to score + timer + short phase, then put the objective in a separate chip below; do not compress every value into 12 px text. Keep all content within safe insets and away from touch aim/fire controls.

1. Capture pre-deploy, live, low-time, overtime if defined, round-end, and match-end. **Done when:** each visible value matches the server state and no unselected phase appears.
2. Compare full-centered and split-score layouts on both map orientations and safe-area profiles. **Done when:** score, time, objective, and the central combat view remain readable.
3. Deliver delayed, duplicate, stale-round, paused, and result snapshots. **Done when:** older score/timer state never rolls back a newer revision and the client cannot end a round.
4. Review enlarged text, grayscale/high contrast, and reduced motion at phone and TV scale. **Done when:** phase, team, and time remain legible from words/symbols without color or animation alone.

These are future HUD/device checks, not completed tests. Use [[FPS Port Test Matrix]] cases `FPS-ROUND-01`/`02`, `FPS-INPUT-01`, and `FPS-UX-01`, plus [[Workflow - Build the FPS Port Match Vertical Slice]]. No match-mode or timer rule has been selected.

**Back:** [[UI Index]]
