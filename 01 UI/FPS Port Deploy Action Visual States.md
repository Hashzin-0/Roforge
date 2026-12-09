---
tags: [roblox, fps, ui, deploy, buttons, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/UserInputService
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/reference/engine/classes/UICorner
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# FPS Port Deploy Action Visual States

This note makes the Deploy action in [[FPS Port Match Vertical Slice]] and [[Menu, Lobby, Loadout, and Deploy Screens]] state-specific. It does not choose whether the lobby uses a queue, party-ready check, confirmation dialog, or immediate deploy. The server determines whether the loadout and match allow a spawn; the button only displays that state.

## Shared button recipe

Keep one primary action in the fixed loadout footer. Proposed size: 256×52 px on wide desktop; at narrow widths, fill the available safe width minus 32 px while staying at least 48 px high. Use a flat amber `#E2B84A` face, 2 px corner, 1 px `#35414D` border, 8 px horizontal padding, and 20 px `#0B0E12` label. Add a small current-input glyph plus a 14 px prompt only when there is room; keep the button label itself explicit (`DEPLOY`, `JOIN MATCH`, or the approved action name).

Set `AutoButtonColor = false` if the button uses this custom visual system. Use `Activated` for its input event and the current `UserInputService.PreferredInput` to update the prompt. `GuiButton` documents `Activated`, and `UserInputService` exposes preferred input. These sizes/colors are proposals, while input and server eligibility remain independent. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) · [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

## Button states

| State | Proposed display | Authority boundary |
|---|---|---|
| Ready | Amber face, dark label `DEPLOY`, active focus/input prompt. | Show only when latest server loadout, mode, and match phase say deploy is allowed. |
| Ineligible / blocked | Keep button location fixed; use raised `#202832` face, muted text plus lock/stop glyph, and a 14 px reason row above it (`SELECT A VALID LOADOUT`, `MATCH UNAVAILABLE`, or actual server text). | Reason comes from known catalog/match state; never invent ownership or eligibility. |
| Request pending | Change label to `JOINING…` or `DEPLOYING…` according to the actual server flow; add a 16 px spinner. Disable duplicate submission and retain the accepted loadout summary. | Request is not a completed spawn. |
| Accepted / spawn in progress | Show `SPAWNING…` while the accepted spawn transition is pending; keep the old screen until the server confirms the player entered the round. | Do not display active combat HUD or consume a second deploy request early. |
| Rejected | Restore the ready/blocked appearance using the latest server phase; show a one-line 14 px server reason and a retry path only if the action is again eligible. | Rejection does not change accepted loadout, round, or spawn count. |
| Phase changed / stale request | Replace the old label with the current allowed state (`MATCH STARTED`, `RETURN TO LOBBY`, or the server's phase label); keep it non-activating until a fresh eligibility snapshot arrives. | Compare request, match/round ID, and current server revision. |

For focused state, place a separate 3 px `#F0F3F5` ring outside the amber button with a 2 px dark offset; do not replace the ready/disabled/pending fill with focus color. Keep focus visible after a rejection. Add labels/icons along with colors so a disabled or pending state remains legible in grayscale. `UIStroke` and `UICorner` expose the border/corner properties used by the proposed treatment. [UIStroke](https://create.roblox.com/docs/reference/engine/classes/UIStroke) · [UICorner](https://create.roblox.com/docs/reference/engine/classes/UICorner) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Direct action versus confirmation

Two interaction patterns remain candidates:

| Pattern | Behavior | Tradeoff |
|---|---|---|
| Direct deploy | Activating the eligible primary button immediately submits one deploy request. | Faster loop; requires a clear button label and a strong pending/rejection state. |
| Confirm step | Activating a ready state opens a short map/mode/loadout summary and a second explicit button submits the request. | Adds a review step and can reduce accidental deploy; costs an extra action and screen transition. |

Do not add a confirm step unless the product wants that review. Either pattern sends stable selected catalog IDs and a bounded request ID; the server checks phase, eligibility, and duplicate state. The UI's visual response is not permission to spawn. [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Responsive and review checklist

1. Capture eligible, missing/invalid loadout, unavailable match, pending, accepted spawn, rejected, and stale-phase states. **Done when:** button label/reason reflects the latest server snapshot and each state is distinguishable without color alone.
2. Activate with mouse, touch, keyboard, and gamepad; switch preferred input while the footer has focus. **Done when:** one semantic action remains reachable, prompt glyph matches active input, and focus returns after reject/cancel.
3. Submit duplicate requests and return delayed accept/reject messages after match phase changes. **Done when:** at most one accepted spawn occurs and stale state cannot reopen deploy or clear the accepted loadout.
4. Compare direct deploy and confirm-step patterns at desktop and phone safe widths with larger text. **Done when:** the action's effect is clear before activation and no prompt, reason, or button clips.

These are planned UI/client-server checks, not completed tests. Use [[FPS Port Test Matrix]] cases `FPS-UI-03`, `FPS-ROUND-01`/`02`, and `FPS-INPUT-01`, plus [[Workflow - Build the FPS Port Match Vertical Slice]].

**Back:** [[UI Index]]
