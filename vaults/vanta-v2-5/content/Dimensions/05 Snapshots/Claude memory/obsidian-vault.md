---
name: obsidian-vault
description: "The developer's Obsidian vault is the Dimensions handoff for any PC — read Dimensions/Home.md at session start; keep its roadmap, notes, snapshots and kit current"
metadata:
  node_type: memory
  type: reference
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-10-24T04:09:22.787Z
---

Vault: `C:\Users\james\Documents\bui` on this PC (it was `Documents\Obsidian Vault` on the original laptop), hub note `Dimensions/Home.md`. Since 2026-10-24 it is a **handoff**: the developer asked for "every step and everything" (how the retro UI was made, the roadmap, everything in the game) so another PC can "pick up with ease ... with the same efficiency and skill".

Layout: `00 Start here` (1. Set up a new PC, 2. How Claude works on Dimensions, Your rules for Claude, Dev commands), `01 Game` (What's in the game, History), `02 Retro UI` (Retro UI, Step by step, Art and icons, Screens and modules, Scaling and crispness, Canvas and options, Testing and captures, Asset ids), `03 Roadmap` (Roadmap, Open items, Launch checklist), `04 Know-how` (VFX notes, Modeling notes, Skill - stud models, How to model), `05 Snapshots` (copies of CLAUDE.md, REFERENCE_SPEC, HUD inventory, MONETIZATION_SETUP, PROGRESS.md, and this memory folder), `Kit` (`Dimensions project <date>.zip` + `Make kit.ps1`), `Media`. No folder links any more: they don't survive a move to another PC.

**How to apply:**
- Read `Dimensions/Home.md` when a session starts or the developer refers to past work; follow its reading order.
- After meaningful work, update the vault as part of the task: `Roadmap.md` (tick / add items), `Open items.md`, `History.md` (a dated line), `Dev commands.md`, `Your rules for Claude.md` (new corrections), the Retro UI notes (a new phase in `Step by step.md`, new ids in `Asset ids.md`), screenshots into `Media/`.
- After every piece of meaningful work, unprompted, update every vault note it touches (not just a History line) and then run `Kit/Make kit.ps1` (`powershell -ExecutionPolicy Bypass -File ...`): it re-zips the project (no .git, .ai\captures, .ai\backup_*) and re-copies every snapshot, this memory included. The developer's standing rule, 2026-11-03: "you always need to be updating the obsidian vault, run the kit".
- Log each feature in the vault as soon as it's done, not at the session's end: the laptop's 2026-10-26 work (tutorial v2, the admin panel, the Quests lock) went unlogged for three days because the session ran out of usage first.
- `Make kit.ps1`'s `-Project` default is the old laptop's path: pass `-Project`. Its snapshot step overwrites the vault's VFX/Modeling/skill notes with the project's copies, so first check the vault's aren't newer (another PC may have edited them).
- Snapshot folders are real copies: edit the originals in the project, then re-run the kit. To remove a folder link anywhere, use `cmd /c rmdir "<link>"` (PowerShell 5.1 `Remove-Item -Recurse` can follow it into the project).

Related: [[hud-remake-plan]], [[canvas-sync]], [[modeling-lessons]], [[vfx-feedback]].

