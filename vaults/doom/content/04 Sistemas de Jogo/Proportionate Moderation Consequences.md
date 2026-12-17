---
tags: [roblox, game-systems, moderation, security, anti-cheat]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/server-side-detection
  - https://create.roblox.com/docs/scripting/security/access-control
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/reference/engine/classes/Players
---
# Proportionate Moderation Consequences

Moderation should follow server-verified evidence and a written rule. A client report, suspicious statistic, or single noisy detector is an input for review, not automatic proof. Roblox's server-side detection guidance recommends matching consequence severity to the behavior, planning for mistakes, preferring reversible actions when confidence is lower, tracking consequence rates, and versioning detection rules. These are design choices, not fixed Roblox thresholds. [Server-side detection and consequencing](https://create.roblox.com/docs/scripting/security/server-side-detection)

## Choose the smallest effective response

- **Reject or correct the action:** For invalid remote requests or weak signals, validate on the server and deny the requested state change. Do not punish ordinary network or gameplay edge cases without evidence. [Access control](https://create.roblox.com/docs/scripting/security/access-control)
- **Temporary capability restriction:** For an account that needs review, temporarily disable a particular capability such as trading, matchmaking, or leaderboard submission while preserving ordinary access. Roblox cites these as possible temporary restrictions; the experience must implement them. [Server-side detection](https://create.roblox.com/docs/scripting/security/server-side-detection)
- **Kick:** `Player:Kick()` disconnects a player from the current experience session. It does not persistently prevent rejoining. Only trusted users should be able to trigger a kick against someone else. [Player reference](https://create.roblox.com/docs/reference/engine/classes/Player)
- **Temporary or permanent ban:** Use the Ban API for a substantiated rule violation that needs to prevent rejoining. Base duration and scope on the published policy, evidence, severity, and reviewable history. Do not use permanent bans as the default response to uncertain detection. [Players reference](https://create.roblox.com/docs/reference/engine/classes/Players)

## Keep the decision auditable

Keep the event that triggered review, detector/rule version, confidence rationale, selected response, duration/scope, and review outcome. Track false positives and consequence rates so a faulty detector can be rolled back. Limit records to what moderators need; never expose staff-only details in a player message. See [[Server-Side Cheat Detection Signals]], [[Roblox Moderation Case Record Template]], and [[Roblox Moderation Test Matrix]]. [Server-side detection](https://create.roblox.com/docs/scripting/security/server-side-detection)

Player-authored text has a separate content-safety path. Filtering decides what text may be displayed; it does not itself establish a rule violation or authorize a ban. See [[Filter User-Generated Text]] and [[Ban Policy, User Messages, and Appeals]].

**Back:** [[Game Systems Index]]
