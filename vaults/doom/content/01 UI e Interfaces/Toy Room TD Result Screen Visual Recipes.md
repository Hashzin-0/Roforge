---
tags: [roblox, tower-defense, toy-room, ui, results, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint
  - https://create.roblox.com/docs/reference/engine/classes/UIListLayout
  - https://create.roblox.com/docs/reference/engine/classes/TextLabel
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/attributes
---
# Toy Room TD Result Screen Visual Recipes

This note makes the result-card line in [[Toy Room TD HUD and Tower Panel Layout]] more concrete. It describes a readable visual for a server-committed terminal result; it does not choose the reward policy, post-result action, or victory/failure rules. The objective-failure contract defines a proposed `Failed` snapshot; any completed-round result must follow the target's approved result schema. All dimensions and colors here are UI hypotheses, not captured Studio values.

## Shared result card

Use a centered cream `#FFF4D8` slab with an 8 px corner radius, 3 px cocoa `#563B2C` outline, 1 px soft-cocoa inset line, and 24 px internal padding. Use 8 px spacing for small groups and 16 px between title, summary, and action regions. A proposed `UIListLayout` can stack these regions; `UISizeConstraint` can cap the card without hard-coding one display resolution. Roblox documents these layout components, while the values below are project proposals. [UIListLayout](https://create.roblox.com/docs/reference/engine/classes/UIListLayout) · [UISizeConstraint](https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

| Region | Proposed recipe |
|---|---|
| Backdrop | Center a dark overlay at `#201A24` with 35% transparency; keep enough board visible to retain toy-room context while making the card dominant. Remove or soften this overlay under a preferred-transparency setting. |
| Card size | Landscape: 42% of safe width, clamped to 360–520 px. Portrait: 90% of safe width, capped at 520 px. Start at 360 px high; let content grow to 520 px, then scroll only the summary region. |
| Outcome header | 64 px row with a 56×56 px emblem, 28 px uppercase title, and one 16 px subtitle. Use one 6 px outcome stripe on the card edge. |
| Summary | Two-column grid with four 76 px minimum tiles and 12 px gaps; labels 14 px, values 20 px. Stack as a single column only when safe width or preferred text size requires it. |
| Action | One 52 px high primary button at full content width; put the approved action verb in 20 px text and current-input prompt in 14 px text. Keep at least 16 px above the button. |

Keep every field as a `TextLabel` separate from the emblem art. Use `TextScaled = false`, wrap longer names, and allow the result card to grow to fit text instead of shrinking essential values. The proposed sizes need checks at large preferred text settings. [TextLabel](https://create.roblox.com/docs/reference/engine/classes/TextLabel) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Outcome treatment and summary data

Use a different word and emblem silhouette for each accepted result so the state survives grayscale and color-vision differences:

| Accepted result | Proposed visual | Summary rows |
|---|---|---|
| Failed / objective destroyed | Tomato `#EE665E` stripe; cracked-fort or broken-block emblem; title `OBJECTIVE LOST`; subtitle `WAVE N` or the exact server-provided reason. | Final wave, accepted leak count, final objective health, final currency. If the snapshot includes `RewardGranted`, show it as a separate row; under the proposed failed-wave rule, do not imply a wave-clear bonus. |
| Won / target-defined completion | Leaf `#68A66B` stripe; whole-fort or completed-toy emblem; title from the accepted result type. | Completed wave count, final leak count, final objective health, final currency. Show any reward as its own server-provided field. Do not invent a star grade, score, rarity drop, or performance rank. |
| Abandoned session | Keep this as a lifecycle/cleanup state, not an automatic win or loss. If a future target design chooses to show a card, use the server's explicit `Abandoned` state and its approved next action. | Do not calculate or imply a result or payout that is absent from the snapshot. |

The four tiles are a visual arrangement, not a requirement to invent missing fields. If the authoritative snapshot does not define a value, omit the tile and center the remaining tiles. Keep final `Currency` distinct from a wave or completion reward so a prior balance cannot look like a new payout. For the proposed objective-failure fields and reward rule, use [[Toy Room TD Objective Failure and Result Ordering]]; for session `Abandoned` and the unresolved next action, use [[Toy Room TD Lobby, Ready, and Session Lifecycle]].

## Input and terminal-state behavior

The card appears only after a complete accepted snapshot for the current `RoundId` and `ResultId`. Use the exact result state and reason text from that snapshot. Keep the result stable if a duplicate snapshot arrives, and ignore an older round/revision so stale state cannot replace the visible card. If the HUD remounts during Results, rehydrate the same card from the current snapshot without replaying a one-time stinger. The game-system note defines these ID/revision rules; the UI does not decide the outcome.

The action region contains the one target-approved `ResultAction`. Its exact verb remains a target-owner choice (for example, a return action or a replay action). Do not show both as simultaneous buttons or infer action semantics from an icon. While the request is pending, label the button `PLEASE WAIT…` and prevent duplicate activation. After acceptance, transition only when the server sends the accepted next-generation state. After rejection, retain the terminal summary and show the server reason beside the still-readable action. `GuiButton.Activated` supports the input path; focus/press are local presentation and not action acceptance. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) · [Attributes and replication order](https://create.roblox.com/docs/scripting/attributes)

Make mouse, touch, and controller use the same primary action. On open, place controller focus on that action and provide a visible ring plus text prompt. Keep focus on the action after a rejected request. Do not add a timed auto-dismiss or auto-restart; the result remains until the approved action or a new authoritative state. These are proposed presentation behaviors, while the target's exact action remains undecided.

## Motion, alternatives, and review

One restrained entrance option is a 0.18 s fade plus a 6 px rise for the card; the backdrop fades over 0.16 s. Play no looping pulse. With reduced motion, show the complete result immediately and retain the emblem, title, summary, and action. These are unmeasured motion values. Accessibility guidance recommends readable text, contrast, and non-color state cues; verify the actual card on the board and in grayscale. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

Two card presentations can be compared later:

| Option | Strength | Tradeoff |
|---|---|---|
| Fixed centered modal | Keeps one strong terminal focus and behaves consistently across modes. | Covers more of the playmat and can feel heavy on portrait screens. |
| Centered card with unobscured edges | Preserves small views of the route/objective and lets the toy room remain visible. | A smaller backdrop may allow active board motion to compete visually; terminal gameplay must remain frozen/clear under the approved state contract. |

1. Capture Failed and the target-defined completed result on desktop landscape and phone portrait. **Done when:** title, emblem, wave/leaks/health/currency, reward if present, and action all match the server snapshot.
2. Repeat with grayscale/high-contrast, reduced motion, muted audio, larger preferred text, and controller focus. **Done when:** result meanings and the primary action remain readable without color or motion alone.
3. Deliver duplicate, stale-round, and rejected next-action outcomes. **Done when:** the newest result remains stable, no false payout appears, duplicate action is prevented, and the rejection reason is visible.
4. Compare the 42% landscape card and 90% portrait card against the same board camera. **Done when:** safe-area bounds, route/objective visibility, and text clipping are recorded with viewport and build revision.

These are future UI and device checks. No result screen has been implemented or tested. Use [[Toy Room TD Test Matrix]] cases `TD-RESULT-06` through `TD-RESULT-10` and `TD-HUD-10`, plus [[Workflow - Build and Verify Toy Room TD HUD]] and [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]].

**Back:** [[UI Index]]
