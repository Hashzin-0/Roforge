---
tags: [roblox, ui, menus, lobby, loadout]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
---
# Menu, Lobby, Loadout, and Deploy Screens

Treat the menu as a sequence of player decisions, not a stack of unrelated panels. A shooter can use `Main Menu → Lobby → Loadout/Operator → Deploy → Fight → Death/Results`. Keep the primary next action visually obvious and show the player what will happen before they commit.

## Screen responsibilities

- **Main menu:** game identity, Play/Deploy, party status, settings, and essential notices.
- **Lobby:** ready state, party/squad, map/mode, queue status, and a way to cancel.
- **Loadout:** operator/character, primary/secondary, abilities only if the chosen operator model uses them, cosmetic preview, and a clear valid/locked state. Keep operator identity and ability policy explicit with [[FPS Operator Selection and Identity Contract]].
- **Deploy:** final map/mode/team confirmation, loading or matchmaking state, and a return path on failure.
- **Death/results:** cause/score/reward, spectate or respawn action, and round status.

For proposed FPS death-state and round/match result card sizing, source-bound detail rows, pending/rejected action, and responsive options, see [[FPS Death and Match Result Screen Visual Recipes]]. Respawn, spectate, scoring, and return rules remain game decisions.

For ready/blocked/pending/accepted/rejected deploy-button visuals and direct versus confirmation-step tradeoffs, see [[FPS Port Deploy Action Visual States]]. Server phase and loadout eligibility still authorize the action.

This flow is a design recipe. It follows the onboarding principle to teach the core loop quickly and clarify player goals. [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding)

## Implementation

Keep screen navigation and selection state in one client controller. Use a stable back/cancel rule. For gamepad, make each action `Selectable`, define predictable focus order, set an initial `GuiService.SelectedObject`, and visibly style `SelectionGained`. On narrow viewports, collapse secondary detail into tabs or a side panel. [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

The server owns party, loadout eligibility, match state, and deploy acceptance; the UI displays their replicated state. See [[Rounds, Intermissions, and Match State]] and [[Lobbies and Matchmaking]].

**Back:** [[UI Index]]
