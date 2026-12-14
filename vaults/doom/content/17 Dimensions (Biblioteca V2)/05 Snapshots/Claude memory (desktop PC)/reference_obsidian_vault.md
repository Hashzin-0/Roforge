---
name: reference-obsidian-vault
description: "The user's Obsidian vault on THIS PC is C:\\Users\\<you>\\Documents\\bui (hub Dimensions/Home.md) — the Dimensions handoff; read it at session start and keep it current after work"
metadata:
  node_type: memory
  type: reference
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-26T16:46:12.670Z
---

Obsidian's own list (`%APPDATA%\obsidian\obsidian.json`) has one vault: **`C:\Users\<you>\Documents\bui`**. The hub note is `Dimensions/Home.md` (last full update 2026-10-24, made on the laptop, where the vault was "Obsidian Vault").

It's the Dimensions handoff, with a reading order in Home.md:
- `00 Start here`: setup, how Claude works, **Your rules for Claude**, dev commands.
- `01 Game`: What's in the game, History.
- `02 Retro UI`.
- `03 Roadmap`: Roadmap, Open items, Launch checklist.
- `04 Know-how`.
- `05 Snapshots`: copies incl. Claude memory.
- `Kit/Make kit.ps1`: re-zips and re-snapshots.

**How to apply:**
- Read Home.md and "Your rules for Claude" before Dimensions work.
- After meaningful work, update the vault as part of the task: Roadmap, Open items, History (a dated line), Dev commands, Your rules for Claude (new corrections).
- Then run `Kit/Make kit.ps1` (`powershell -ExecutionPolicy Bypass -File ...`) when it should travel.

**Vault rules this session broke** (2026-10-21..23):
- "Playtests save to your real save: never grant cash or weapons to test". The $950 reward-coin test paid and then took it back.
- "Options first, on the canvas" for UI changes.

Follow both from now on.

**Obsidian skills (installed 2026-10-26 from github.com/kepano/obsidian-skills, by Obsidian's CEO):**
- `obsidian-markdown`, `obsidian-bases`, `json-canvas`, `obsidian-cli`, `defuddle`, `knap`, in ~/.claude/skills.
- When writing vault notes, use obsidian-markdown conventions: wikilinks, callouts, properties/frontmatter.
- For dashboards and maps, use Bases (.base) and Canvas.
- defuddle and knap need `npm install -g` before first use. Neither is installed yet.
