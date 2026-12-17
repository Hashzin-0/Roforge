---
name: reference-claude-discord
description: "Custom Discord remote for Claude Code (Documents\\GitHub\\claude-discord) - hooks in ~/.claude/settings.json, bot.js runs claude -p --resume"
metadata:
  node_type: memory
  type: reference
  originSessionId: a658b5fb-2b4b-497a-9a22-83efb1b33107
  modified: 2026-11-14T05:05:47.961Z
---

2026-11-13: the user asked for JessyTsui/Claude-Code-Remote with Discord. That repo has no Discord channel (only a TODO) and needs tmux/macOS for replies, so I built C:\Users\<you>\Documents\GitHub\claude-discord instead (the cloned original is still in Documents\GitHub\Claude-Code-Remote, unused).
- hook.js = global Stop + Notification hook in ~/.claude/settings.json; posts to the channel and maps message id -> session id/cwd in data/sessions.json; always exits 0; errors go to hook-errors.log
- bot.js (start-bot.cmd) = replies run `claude -p --resume <id> --fork-session --permission-mode auto`; only DISCORD_USER_ID is obeyed; !new/!stop/!status/!mute
- secrets live in .env (gitignored)
- LIVE 2026-11-14: bot "Rift" in the Heal Studios server (the user = taepa, the server owner), channel #claude-remote; autostarts hidden via a Startup-folder shortcut -> start-hidden.vbs -> start-bot.cmd (restart loop); posts "Rift online" when it connects; channel is NOT private (the bot lacks Manage Roles)
