---
tags: [dev-team, skills, hub]
updated: 2026-10-22
---
# Dev Team

Back to Home · [[Vanta Studio Methods|Vanta Studio Methods]] · Research Log

Fifteen Claude skills, one per game-studio role. Each one was built by researching the role, finding references (official Roblox docs, DevForum staff posts, GDC talks, YouTube tutorials), studying them, taking notes, and turning the notes into a skill. The skills are installed in `~/.claude/skills/`, with a backup copy in `Dev Team/skills/`. Claude loads a skill automatically when a request matches it. You can also name one, e.g. "use the animator skill".

## Roles
| Role | What it owns | Skill files | Builds with (existing skills) |
|---|---|---|---|
| [[game-director]] | Vision, pillars, scope, gates, live ops, cross-role reviews | SKILL · [[director-playbook]] | — |
| [[game-designer]] | Loops, progression, FTUE, combat data, balance math, specs | SKILL · [[design-toolkit]] | — |
| [[luau-engineer]] | Architecture, typed Luau, code review, toolchain | SKILL · [[luau-reference]] | `roblox-scripting-advanced`, `roblox-dev:*` |
| [[ui-ux-designer]] | Flows, hierarchy, devices, input, accessibility | SKILL · [[roblox-ui-reference]] | `roblox-ui-ux`, Figma |
| [[world-builder]] | Level design, wayfinding, lighting, streaming layout | SKILL · [[level-design]] | `roblox-building`, `roblox-blocky-builds` |
| [[interior-design]] | Room layout, furnishing, interior lighting, fake shading, cutaway review | SKILL · [[layout-and-furnishing]] · [[interior-lighting]] · [[shading-and-detail]] · [[interior-video-study]] | `roblox-building`, `roblox-blocky-builds`, `roblox-modeling` |
| [[game-artist]] | 2D art: key art, icons, thumbnails, logos, emblems, loading screens, concept sheets | SKILL · [[art-study]] · [[art-craft]] | `higgsfield-generate`, `higgsfield-brandkit`, `higgsfield-youtube-thumbnail` |
| [[animator]] | Eclipse Animator, craft, blending, locomotion, IK, motion matching | SKILL · [[eclipse-animator]] · [[animation-craft]] · [[animation-tech]] · [[roblox-animation-api]] | `roblox-modeling` (rigs) |
| [[3d-characters]] | Character models from your references: breakdown, Blender build, folds, ropes, hair, texturing, export, welding | SKILL · [[reference-analysis]] · [[blender-modeling]] · [[hair-modeling]] · [[character-texturing]] · [[roblox-pipeline]] · [[3d-characters video-study|video-study]] | `roblox-modeling`, Blender MCP |
| [[movement-system]] | Movement systems (R6 default): every move, anime-RPG poses on real anatomy, physics, camera feel, Eclipse pipeline | SKILL · [[anatomy-and-poses]] · [[physics-and-states]] · [[effects-and-feel]] · [[eclipse-workflow]] | `animator`, `roblox-vfx`, `roblox-scripting-advanced` |
| [[vfx-audio-artist]] | Effect beats, particles, the Audio API, mixing, music | SKILL · [[vfx-engine]] · [[audio]] | `roblox-vfx` |
| [[economy-monetization]] | Currencies, EV, curves, fair monetization, odds policy | SKILL · [[economy]] | `roblox-monetization` |
| [[growth-analyst]] | Analytics events, retention, discovery, A/B tests, ads | SKILL · [[growth]] | — |
| [[security-qa]] | Remote validation, anti-cheat, data safety, test plans, bugs | SKILL · [[security]] · [[qa]] | `roblox-dev:roblox-security`, `roblox-dev:roblox-testing` |
| [[performance-engineer]] | Budgets, profiling, leaks, streaming, rendering | SKILL · [[performance]] | `roblox-dev:roblox-performance` |

The role skills are the **thinking** layer: what to decide and why, checklists, numbers, references. The older `roblox-*` skills are the **building** layer: Studio code and assets. The role skills point to the build skills instead of repeating them.

## Community skills
Third-party skills installed 2026-10-22: the **roblox-skills** plugin (23 current-API reference skills), **roblox-suite-vfx**, and two simulator UI styles, **Stud UI** and **Check-UI**. [[Community Skills]] lists which role uses which skill and where they overlap with ours.

## How the team works on a feature
```mermaid
flowchart LR
  D[game-director<br>vision · scope · gate] --> G[game-designer<br>spec · numbers]
  G --> E[economy-monetization<br>sources/sinks · offers]
  G --> L[luau-engineer<br>systems]
  G --> U[ui-ux-designer<br>screens]
  G --> W[world-builder<br>spaces]
  W --> I[interior-design<br>rooms · lights]
  G --> A[animator<br>moves · markers]
  G --> C3
  C3[3d-characters<br>models · textures] --> A
  A --> V[vfx-audio-artist<br>feel]
  G --> M[movement-system<br>moves · physics · feel]
  M --> A
  L --> S[security-qa<br>abuse · tests]
  L --> P[performance-engineer<br>budget]
  S --> D
  P --> D
  GA[growth-analyst<br>telemetry · experiments] --> D
```
1. The **director** picks the feature for the stage (RICE + MoSCoW) and names the gate criteria.
2. The **designer** writes the spec: tunables, telemetry, abuse cases, acceptance criteria.
3. The **build roles** work in parallel. The animator's markers drive the VFX/SFX beats and the combat code.
4. **Security-QA** and **performance** check the result. They sign off, or they file bugs in the project's Bug Log.
5. The **growth analyst** confirms the telemetry, then the director runs the gate review. Questions go to Vanta in one batch at the end of the stage.

## Shared rules (from [[Vanta Studio Methods|Vanta Studio Methods]])
- Read the project's `CLAUDE.md`, Approved Methods and Work Method first. Log work in the project's Dev Log.
- Use honest status words: designed → implemented → Studio-tested → multi-client-tested → release-ready.
- The server is authoritative. Never invent asset IDs. Original IP only.
- Every method Vanta approves gets recorded (✅ / 🟡 / ❌).

## Not done yet
- **Skill test runs and trigger tuning** (skill-creator evals) haven't been run. Ask Claude to run them for any skill.
- **The Dev Team graph in the screenshot** came from a vault that isn't on this PC: "Fight and Steal an Egg", the egg-games research notes, Rebuild Plan, Catalog. If that vault is copied here, its notes can link into these roles.
