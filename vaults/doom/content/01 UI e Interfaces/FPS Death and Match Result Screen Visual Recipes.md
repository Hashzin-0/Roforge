---
tags: [roblox, fps, ui, death, results, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/TextLabel
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# FPS Death and Match Result Screen Visual Recipes

This note adds concrete presentation recipes for the death and results states in [[FPS Port Match Vertical Slice]] and [[Menu, Lobby, Loadout, and Deploy Screens]]. It does not select one-life, respawn, spectating, score, timer, tiebreak, reward, or next-round rules. Read [[FPS One-Shot Match Rules and Death Flow]] and [[FPS Port Target Decision Register]] for the unselected game policies.

## Death-state card

When the server marks the current `LifeId` ended, dim the gameplay view with a proposed `#0B0E12` overlay at 38% transparency. Compare a lower-left status card with a compact center-lower card; keep the central aim region unobstructed until the camera/input mode actually changes.

| Region | Proposed treatment |
|---|---|
| Card | 340×148 px, 8 px internal padding, 4 px corner, 1 px `#35414D` stroke, `#151B22` backing. Let height expand to 220 px for longer localized cause text. |
| Life state | `ELIMINATED` or the server's actual life-state label, 24 px primary text and a 24×24 px broken-shield/knockout glyph. Don't use the word if the selected rules call the state a down, spectator, or temporary respawn. |
| Cause / attacker | 16 px text, shown only when a server-confirmed cause/attacker is present and allowed by the selected mode. Use `UNKNOWN` only if the schema says a cause was evaluated but not resolved; otherwise omit the row. |
| Weapon context | 14 px weapon name/icon only when the result snapshot supplies the resolved weapon identity. Keep the icon's stable ID in data. |
| Action area | One 48 px primary action only when the current server state allows it. Show a short current-input prompt beneath/in the action, not over the reticle. |

Two options remain open. A small lower-left card preserves most of the board and supports spectating, but can compete with the minimap and killfeed. A center-lower card clearly announces the life transition, but can cover the view or spectator target. Do not choose placement until the actual camera, spectator, and mode rules exist. Dimensions and opacity are proposals. [UISizeConstraint](https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

The server decides which follow-up exists. Show `RESPAWN` only when the current match/life policy permits it, `SPECTATE` only when allowed and a valid view exists, or `RETURN` only when authorized. Do not render a disabled button for an option the mode does not offer. A timer may appear only if a server deadline and the rules define one. Do not infer a kill, attacker, respawn, or elimination from the local camera or a client ray.

## Round and match result card

After the server commits a round/match result, transition to a result card using the same dark-FPS panel/stroke tokens. Proposed first pass: 420 px wide by 288 px high, constrained to 90% of the safe width and 520 px maximum; 24 px title with a 40×40 px team/result emblem; 3 rows of 36 px minimum height; one 52 px primary action. Let the summary region grow/scroll before shrinking text. Use the current server result snapshot and keep one result ID/revision per round.

| Row | Content if defined by the result snapshot | Visual treatment |
|---|---|---|
| Outcome | `ROUND WON`, `ROUND LOST`, or the exact mode result label | 24 px title, distinct team/result emblem and word; amber for focus/selection, green for accepted outcome, danger only for failure cues. The icon and text remain decisive. |
| Score | Accepted current and opponent/team score | 20 px tabular-feeling numbers; labels and team emblems identify each side. |
| Summary | Round time, confirmed eliminations, objective progress, or other values only if present in the server schema | 16 px values with 14 px labels; omit absent statistics instead of deriving client totals. |
| Reward | Only a server-confirmed grant/result field | Separate `REWARD` label and amount; do not present the existing profile balance as newly earned. |
| Next action | One approved server/session action, exact mode-dependent label | One 52 px full-width button; no simultaneous `Play Again` and `Return` choices unless the target explicitly provides both as server-authorized actions. |

Do not encode team color from a guessed red/blue mapping. Use the match's actual team identity/icon. A round result may lead to a next round; a match result may lead to a menu or return. The UI shows the accepted phase and available action; it does not decide whether a round ended in a draw, a match continued, or the player can rejoin. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) · [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Pending, rejection, and accessibility

- Accept a death/result snapshot only for the current match/round/life context. Ignore duplicates and older IDs/revisions; do not replay a terminal sound or entry motion when the HUD remounts.
- Keep the previous committed result visible while a return/next-round request is pending. Label the action `WAITING…` and prevent a duplicate request.
- On rejected action, preserve the result, show the server reason in a 14 px line, and keep focus on the action or restore it to the originating control.
- Place gamepad focus on the one enabled primary action; use a separate 3 px high-contrast ring. Mouse, touch, and controller invoke the same semantic action through the UI button.
- Set `TextScaled = false`; allow `TextLabel` rows and card height to grow for preferred text size and localization. Use labels/icons as well as outcome colors. Roblox accessibility guidance calls for readable text, contrast, and non-color cues. [TextLabel](https://create.roblox.com/docs/reference/engine/classes/TextLabel) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)
- Use a 0.16 s fade as an optional entry, with no repeated flash. If reduced motion is enabled, show the card immediately and keep the same result/action visible. This motion is a proposal.

## Review options

1. Capture death states for each selected mode policy: respawnable, spectate, eliminated, and return-only, if those modes are selected. **Done when:** only server-approved actions appear and the card wording matches the actual life state.
2. Capture round result, match result, draw, and continuation states only where the target's result schema supports them. **Done when:** score/reward/next action match the authoritative snapshot and no client-derived result appears.
3. Deliver delayed or duplicate death/results and a rejected follow-up request. **Done when:** state appears once, stale context is ignored, and a rejected action leaves the same result visible.
4. Compare lower-left/center-lower death card and center result card on desktop, phone, and TV-size views with gamepad, large text, grayscale, and reduced motion. **Done when:** HUD controls, result labels, and primary actions remain readable and reachable.

These are future UI/device checks, not executed tests. Use [[FPS Port Test Matrix]] cases `FPS-ROUND-01`, `FPS-ROUND-02`, `FPS-INPUT-01`, and `FPS-UX-01`, plus [[Workflow - Build the FPS Port Match Vertical Slice]] and [[Workflow - Verify Gamepad UI Navigation]]. No game-policy option was selected.

**Back:** [[UI Index]]
