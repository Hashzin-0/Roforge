---
name: codex-coordinator-role
description: Split of work - Codex CLI implements/logic/tests to save Claude usage, but Opus (with subagents + skills) owns all UI design and visual review/polish
metadata:
  type: feedback
---

From 2026-09-27, the user wants **less Claude usage**. My role is to be a lightweight coordinator. The real Codex CLI does implementation, debugging and testing: I give it one bounded task at a time, ask for a short summary (changed paths, test results, blockers), and review only the risky decisions. I don't launch Claude subagents, and I don't redo Codex's work. Only one agent may edit the live Studio place at a time. Don't commit, publish or delete without approval, and don't weaken security settings.

**Exception (user, 2026-09-27): Opus owns the FRONT END / DESIGN.** The user likes how Opus designed all the UIs. So Opus (me, plus Opus subagents with the roblox-ui-design skill) does visual design, mockups, and the Studio visual review and polish of every window. Codex does implementation plumbing, logic, bug fixes and compile checks. Codex may translate an Opus-made mock into a controller, but the visual pass and any design decisions come back to Opus. Keep using subagents and skills for design work.

**Why:** Claude subagents kept hitting the session usage limit (5 window builders died on 2026-09-27 before writing anything).

**Codex setup state (2026-09-27):**
- codex-cli 0.157.1, logged in with ChatGPT.
- The Dimensions folder is not a Git repo, so every run needs `--skip-git-repo-check`.
- FIXED 2026-09-27: "blocked by policy" was because the Codex Windows sandbox had never been set up. The user ran interactive `codex --no-daemon` and picked "Set up default sandbox". UAC is OFF on this PC (EnableLUA=0), so every terminal is admin; plain `codex` then refuses its daemon, so use `--no-daemon`. `codex exec --sandbox workspace-write --skip-git-repo-check [--add-dir X] -` (prompt on stdin) now reads and writes files.
- Roblox_Studio MCP added to Codex 2026-09-27 (`codex mcp add` from PowerShell; Git Bash mangles `/c`). list_roblox_studios works, but execute_luau fails in `codex exec` with "MCP tool call requires approval, but approval policy is never".
- Studio MCP auto-approved for Codex 2026-09-27 at the user's request: `default_tools_approval_mode = "approve"` under `[mcp_servers.Roblox_Studio]` in ~/.codex/config.toml (it must go under that table; appending to the end of the file lands it under [windows]). codex exec can now run execute_luau. Only ONE agent may drive Studio at a time.

The handoff for the unfinished popup work is at `C:\Users\<you>\Downloads\Dimensions_handoff\HANDOFF.md`. See [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/dimensions_popup_redesign|dimensions-popup-redesign]].

**Another agent may be editing at the same time (seen 2026-09-30):** the user also runs the Codex extension inside VS Code directly on Dimensions files, separately from my `codex exec` handoffs. At 19:12-19:14 it rewrote the wave HUD style files plus DownedHUD, Weapon_Movement and SlideController (the DownedDrop/SlideDrop camera attributes).
- Before editing, run `find Dimensions -newermt '-20 min'` to check for other edits, and diff Studio's running copy against disk: serve.js on the Dimensions folder, then HttpGet from execute_luau.
- Re-read a file right before editing it. Only build on another agent's edit once it has been idle for several minutes.
