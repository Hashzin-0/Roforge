---
name: project-repo-layout
description: "The chicken game's real Script-Sync-live folder is C:\\Users\\<you>\\Downloads\\Chicken Run Game memory scripts\\ (NOT WaveSurvival\\WaveSurvival, which is a stale/abandoned duplicate); git in the nested repo has zero commits"
metadata: 
  node_type: memory
  type: project
  modified: 2026-08-25T02:41:29.560Z
  originSessionId: 13645252-2aa7-4a09-9c16-d75485cb962f
---

**Correction (2026-08-24)**: the chicken game's actual live Script-Sync folder is **`C:\Users\<you>\Downloads\Chicken Run Game memory scripts\`** — containing `ReplicatedStorage/`, `StarterPlayerScripts/`, `ServerScriptService/` (119 files, confirmed intact 2026-08-24). This is a separate, dedicated folder the user set up, distinct from the Claude Code working directory.

`C:\Users\<you>\Downloads\WaveSurvival\WaveSurvival\` (the nested inner folder, git-initialized but zero commits) is a **stale/abandoned duplicate** of the chicken game's ServerScriptService/ReplicatedStorage content, last modified ~2026-08-11. It is NOT the live-synced source — don't treat files found there as current or authoritative; prefer `Chicken Run Game memory scripts` when checking the chicken game's real state. Its `ServerScriptService/Data/` subfolder was removed 2026-08-24 (that was leftover contamination from the separate "Dimensions" game's Script Sync briefly pointing at this same folder — see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_game_concept|project-game-concept]] — not chicken-game content, safe to have removed).

The Claude Code working directory `C:\Users\<you>\Downloads\WaveSurvival\` (outer folder) is still not a git repo itself — `__MACOSX/` zip cruft and a duplicate `.mcp.json` sit alongside the inner `WaveSurvival\WaveSurvival\` folder, which was `git init`'d but has zero commits (all files untracked, no history to consult).

**Lesson**: this project has accumulated multiple similarly-named folders on disk (`WaveSurvival\WaveSurvival`, `Chicken Run Game memory scripts`, and now `Dimensions` for the separate FPS game — see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_game_concept|project-game-concept]]) that aren't obviously connected to each other. Before assuming a folder found via search is "the" project folder for something, check whether it's actually what's live-synced to the relevant Roblox Studio session — file search alone can surface stale duplicates.
