# Verified platform adapters — 2026-12-09

| Platform | Skill project | Skill user | Agent project | Agent user |
|---|---|---|---|---|
| Codex | .agents/skills/<id>/SKILL.md | ~/.agents/skills/<id>/SKILL.md | Not implemented | Not implemented |
| Claude Code | .claude/skills/<id>/SKILL.md | ~/.claude/skills/<id>/SKILL.md | .claude/agents/<name>.md | ~/.claude/agents/<name>.md |
| VS Code / Copilot | .github/skills/<id>/SKILL.md | ~/.copilot/skills/<id>/SKILL.md | .github/agents/<name>.agent.md | ~/.copilot/agents/<name>.agent.md |
| Gemini CLI | .gemini/skills/<id>/SKILL.md | ~/.gemini/skills/<id>/SKILL.md | Not implemented | Not implemented |
| OpenCode | .opencode/skills/<id>/SKILL.md | ~/.config/opencode/skills/<id>/SKILL.md | Not implemented | Not implemented |

## Skill frontmatter
The enabled Skill adapters use the shared Agent Skills core:
    ---
    name: my-skill
    description: "What it does and when to activate it."
    ---

## VS Code custom agent
The .agent.md format has a separate agent frontmatter. The converter emits name, description and a read/search-only tool allowlist.

## Claude Code subagent
The .claude/agents/<name>.md format is distinct from a Skill. The converter emits name, description and a read-only tools list (Read, Grep, Glob). Add write/network tools only after explicit review.

## Detection
Configuration files and directory markers are hints, not proof of the active IDE. Resolve ties using host metadata or user confirmation. Do not infer local IDE access from a browser session.

## Unsupported
Cursor, Windsurf, Antigravity, Roo Code, Cline, Devin and other targets are not assigned guessed paths. MCP servers require transport/auth/schema/runtime checks. Plugins have host-specific package and lifecycle semantics; no generic plugin adapter is implemented. Codex custom agents and OpenCode agents use separate config mechanisms not emitted by this converter.

Agent conversion currently accepts one self-contained Markdown instruction file. Sidecar resources, MCP declarations, hooks, model preferences and permission modes are not mapped automatically; do not silently omit them.
