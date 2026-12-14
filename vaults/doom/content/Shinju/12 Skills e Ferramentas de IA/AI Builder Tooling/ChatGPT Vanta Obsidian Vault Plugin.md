---
tags: [workflow, ai-tooling, chatgpt, codex, plugin, migration]
updated: 2026-11-02
sources:
  - Skills and Agents Index
  - Workflow - Vault Routing and Read Gate
  - https://developers.openai.com/plugins/concepts/skills
  - https://developers.openai.com/blog/eval-skills?trk=article-ssr-frontend-pulse_little-text-block
  - https://developers.openai.com/plugins/build/plugins
  - https://help.openai.com/en/articles/20001066-skills-in-chatgpt
---
# ChatGPT Vanta Obsidian Vault Plugin

## What is set up

The repo-scoped Codex plugin is at `.agents/plugins/roblox-design-lab/`. The local catalog is `.agents/plugins/marketplace.json`, and `.codex/config.toml` enables `roblox-design-lab@roblox-design-lab-local`. Its install policy is `INSTALLED_BY_DEFAULT`.

The 27 live Claude skill folders were also installed directly for Codex at `~\.agents\skills\` and bundled in the local plugin under `skills/`. Their helper scripts, assets, and references were copied with them. The adapted vault skills keep their Codex versions; each original Claude `SKILL.md` is preserved as `reference/claude-skill.md`. The existing `roblox-mcp` user skill was left untouched, and `vault-guide` remains available as the vault routing skill.

The current Windows host has Git Bash at `C:\Program Files\Git\bin\bash.exe`, but `bash` is not on `PATH`. The digest skill documents this executable as a fallback while preserving the vault's required `frames.sh` command and arguments.

Codex skills are explicitly invoked with `$skill-name` or selected through `/skills`; Claude's custom `/digest` syntax is not imported as a native Codex slash command. Use `$digest`, `$supervisor`, `$expand`, or another installed name. See [OpenAI's Codex skill guidance](https://developers.openai.com/blog/eval-skills?trk=article-ssr-frontend-pulse_little-text-block).

This is a local, skills-only plugin. It is not published to the public directory and carries no MCP server, credentials, API keys, or external connection. The active tool list in the setup session exposed Roblox Studio MCP tools. It did not expose Blender MCP tools.

## ChatGPT skills included

- `vault-guide`: read the vault by routing and preserve Vanta's roles and design authority.
- `supervisor`: evidence-focused, read-only review.
- `model-sheet`: prepare a measured modeling brief and handoff from references.
- `ui-screen-check`: prepare a small-screen review matrix and distinguish plans from real checks.
- `game-discovery`: turn pasted Discover game pages into a what's-working table (young and live games, repeats, top 5 genre x theme combinations), never inventing numbers.
- `blender-to-studio-asset`: prepare a safe asset brief and handoff; actual asset work remains assigned to Claude.
- `digest`: evidence-based source intake with inert-data and security rules.
- `codex-ui-image`: route image tasks to ChatGPT's built-in image generation and the vault's Design/Copy workflow.

The migrated Claude skill names are: `blender-to-studio-asset`, `codex-ui-image`, `digest`, `expand`, `game-bootstrap`, `graphify`, `luau-lint`, `model-sheet`, `game-discovery`, `prd-forge`, `roblox-api`, `roblox-build-stage`, `roblox-cinematic-animation`, `roblox-combat-move`, `roblox-game-pipeline`, `roblox-map-area`, `roblox-new-game`, `roblox-vfx-animation`, `rojo-sync`, `scene-architect`, `script-scaffold`, `studio-debug`, `supervisor`, `ui-builder`, `ui-screen-check`, `vault-memory`, and `world-builder`.

Every migrated skill starts with a Codex role override that makes the current vault `AGENTS.md` and read gate authoritative: Codex researches and builds the vault, Claude makes the games, and Vanta decides design. Game-building workflows are available for research, read-only checks, and Claude handoffs; they do not authorize Codex to build a game. Video workflows require the full current frame-and-sound digest pass.

The original Claude skill snapshots, helper scripts, audit, and agent prompt files are preserved under `.agents/plugins/roblox-design-lab/resources/claude-skill-snapshots/` and each relevant skill's `reference/` directory. Model-sheet helper files, the small-screen audit, the trend calculator, and supervisor claim-check script are included beside their adapted skills.

## Not portable from the vault snapshot

The vault snapshot does not contain the live Claude prompt router, rules ledger, hooks, generated ten-agent set, or the live `/digest` registry. The 27 skill folders were copied from the live `~/.claude/skills/` directory, including `/expand` and available helper resources; this does not transfer Claude's hooks, router, generated agents, registry data, or account-specific runtime. The Claude agent generator is archived at `.agents/plugins/roblox-design-lab/resources/legacy-agent-generator/build_agents.py`; it targets `~/.claude/` and must not be run from Codex. The original Blender skill also points to `3D References/` and personal libraries that are absent from this vault. The migrated skills identify these gaps instead of claiming they were imported.

The original role instruction in `AGENTS.md` remains in effect: Codex researches and builds the vault, Claude makes the games, and Vanta makes design decisions. The game-building workflows are available as research and handoff references; this plugin does not change that role assignment.

## Install state

The skill files are present in the user-level Codex skill root and the local repo plugin package (version `0.2.0`). Their presence was verified on disk; this running chat may need a fresh session to refresh its skill catalog. The local repo marketplace remains configured for installation by default, but the plugin's active state in the desktop UI was not verified.

**Back:** [[AI Builder Tooling Index]] · Home
