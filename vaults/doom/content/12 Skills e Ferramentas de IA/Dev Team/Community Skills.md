---
tags: [dev-team, skills, community, plugins]
updated: 2026-10-22
---
# Community Skills

Back to [[Dev Team]] · Home · Skills · Research Log

Skills and plugins written by other people, installed for Claude on 2026-10-22 at Vanta's request. Our own skills ([[Dev Team]] roles and the six `roblox-*` build skills in Skills) stay the default. These add reference material and two ready-made UI styles.

Status: 🟡 installed, not yet used on a project. Nothing here is an approved method until Vanta agrees with it.

## What is installed
| Name | Source | Type and location | Covers | Use it from |
|---|---|---|---|---|
| **roblox-skills** (23 skills) | [EL4CTEO/roblox-skills](https://github.com/EL4CTEO/roblox-skills) · MIT · v1.1.1 | Claude plugin, user scope (`roblox-skills@roblox-skills`) | Modern Luau and Roblox APIs checked against Studio 0.743 (Oct 2026): their CI type-checks every example and flags deprecated APIs | Every role (table below) |
| **roblox-suite-vfx** | [nonlooped/roblox-suite](https://github.com/nonlooped/roblox-suite) → `roblox-vfx` ([skillselion listing](https://skillselion.com/skills/nonlooped/roblox-suite/roblox-vfx)) · MIT | Skill in `~/.claude/skills/roblox-suite-vfx/` | ParticleEmitter, Beam, Trail and Highlight properties; emitter shapes; flipbooks; one-shot bursts; distance culling; fill-rate and overdraw budgets; `EffectBurst.lua` helper | [[vfx-audio-artist]], [[movement-system]] |
| **stud-ui-clean-roblox** | [TemporaryLooker22/Stud-UI-Clean-Roblox](https://github.com/TemporaryLooker22/Stud-UI-Clean-Roblox) · MIT | Skill in `~/.claude/skills/stud-ui-clean-roblox/` | "Stud UI" simulator style: chunky 3D stud buttons, Montserrat/Gotham Heavy text with extruded labels, **translucent dark glass windows** with blur, rarity ladder Common → Cosmic. Tested Luau kit (`StudUI`, `StudMotion`), 1022 icons, 11 reference screenshots | [[ui-ux-designer]] |
| **check-ui-clean-roblox** | [TemporaryLooker22/Check-UI-Clean-Roblox](https://github.com/TemporaryLooker22/Check-UI-Clean-Roblox) | Skill in `~/.claude/skills/check-ui-clean-roblox/` | "Check-UI" cartoon simulator style: GothamBlack everywhere, **solid slate `#3B5866` windows**, 3D bevelled square close button, checkerboard fade, 5 menu archetypes (Shop, Codes, Rebirth, Settings, Daily Rewards), Claim/Claimed/Locked/Skip button states. Luau kit (`CheckUITheme`, `CheckUIComponents`, `CheckUIController`), same 1022 icons | [[ui-ux-designer]] |

The `roblox-vfx` skill from roblox-suite was renamed to `roblox-suite-vfx` because our own `roblox-vfx` skill already uses that name. Only the VFX skill was installed, so its links to the suite's `roblox-animation` and `roblox-user-interfaces` skills don't open. Use our [[animator]] skill and `roblox-ui-ux` for those topics instead.

## roblox-skills plugin: which role uses which skill
Plugin skills have a prefix. Name one to load it by hand, e.g. "use roblox-skills:roblox-networking".

| Role | Plugin skills |
|---|---|
| [[luau-engineer]] | `roblox-luau`, `roblox-architecture`, `roblox-networking`, `roblox-code-review`, `roblox-tooling`, `roblox-data-stores` |
| [[security-qa]] | `roblox-security`, `roblox-testing`, `roblox-code-review` |
| [[performance-engineer]] | `roblox-performance` |
| [[game-designer]] | `roblox-game-systems` (currency, XP, rounds, combat, inventory), `roblox-npc-ai` |
| [[economy-monetization]] | `roblox-monetization` |
| [[growth-analyst]] | `roblox-analytics-liveops` |
| [[ui-ux-designer]] | `roblox-ui`, `roblox-input`, `roblox-text-chat` |
| [[world-builder]] | `roblox-world-building` |
| [[animator]] · [[movement-system]] | `roblox-characters-animation`, `roblox-physics`, `roblox-input` |
| [[vfx-audio-artist]] | `roblox-audio` |
| [[game-director]] (multi-place games) | `roblox-teleport-matchmaking`, `roblox-open-cloud` |
| Studio MCP work | `roblox-studio-mcp` |

## Overlaps to know about
- **Same names as `roblox-dev`:** security, performance, testing, architecture, ui and monetization exist in both plugins. The prefixes keep them apart, but both can load for the same request. If their advice differs, the newer one wins: roblox-skills was checked against Studio 0.743.
- **Two VFX skills:** our `roblox-vfx` handles game feel (effect beats, shake, damage numbers, cutscenes). `roblox-suite-vfx` is the property and performance reference for emitters.
- **The UI styles don't agree with each other.** Stud UI uses see-through glass windows and Montserrat. Check-UI requires solid windows and GothamBlack only, and its "iconless button" rule says *every* text button must follow its recipe. Both triggers are broad ("make a shop menu"). Vanta picks the style for each project (✅ 2026-10-22). Ask him before building simulator UI, even if one of the skills loads on its own.
- **Neither UI kit follows Vanta's "Figma first" rule** in [[Vanta Studio Methods|Vanta Studio Methods]]. They build straight in Studio from Luau code. Using one means either mirroring it in Figma first or making an exception for that project.

## Open questions for Vanta
- ✅ **Keep both UI styles. Ask Vanta which one each time a project needs simulator UI.** *(2026-10-22, also in [[Vanta Studio Methods|Vanta Studio Methods]])*
- 🟡 Should the chosen kit replace "Figma first" for that project, or be mirrored in Figma first? Ask together with the style question.

## Updating and removing
- Plugin: `claude plugin update roblox-skills@roblox-skills` · remove with `claude plugin uninstall roblox-skills@roblox-skills`.
- The three folder skills were copied, not linked. To update one, download the repo again and replace its folder in `~/.claude/skills/`. To remove one, delete its folder.
