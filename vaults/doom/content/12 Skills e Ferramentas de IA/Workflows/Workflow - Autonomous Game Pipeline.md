---
tags: [workflow, pipeline, autonomous, overnight, analytics, codex, claude]
updated: 2026-11-01
sources: [a pro dev's description of his workflow (Discord, 2026-11-01), Teshou's workflow diagram (a pro dev - "this is fine, it's a lot more involved"), Roblox Analytics Query API docs (create.roblox.com/docs/cloud/guides/analytics)]
---
# Workflow - Autonomous Game Pipeline

How a whole game gets made end to end:
1. Vanta sets the goal and permissions.
2. Claude leads.
3. Codex researches and makes images.
4. The game is planned in a tracker.
5. It's built overnight, task by task, with playtests.
6. After launch, Roblox analytics decide what changes next.

**Skill:** `roblox-game-pipeline` (in `~/.claude/skills/`). It holds the templates, the overnight runner, the analytics puller and the run rules. This note is the overview.

## Where it comes from
- **a pro dev's workflow, in his words (summarised):**
  1. He or the AI picks a game type.
  2. The AI does a research pass for all the info and references it needs.
  3. It plans the whole game in a document or spreadsheet so it can track development.
  4. It builds from those documents, usually overnight while he sleeps.
  5. After launch, it uses the Roblox API to pull funnel and benchmark data and decide on adjustments.
- **On starting point:** he usually starts from Claude, and Claude prompts Codex for any images. His research started with a master vault-building prompt, plus books and videos. He doesn't use ffmpeg; the AI breaks down videos itself.
- **Teshou's diagram:** a pro dev said "this is fine, I imagine it's a lot more involved". This note is the involved version.

## The loop
```mermaid
flowchart TD
    A["Vanta: Brief — game type, references, scope,<br/>benchmark targets, overnight permissions"] --> B["Claude Code: development lead"]
    B --> R["Phase 1 Research pass<br/>vault + reference teardown + Codex gap research"]
    C["Codex: research, references, images"] --> V["Shared Obsidian vault"]
    R --> V
    V --> B
    B --> P["Phase 2 Plan<br/>Design Doc + Build Tracker (+ analytics plan)"]
    P -->|Vanta approves| O["Phase 3 Overnight build<br/>next ready task → build → playtest → log"]
    O --> T["Studio, Blender, Codex images<br/>and other configured tools"]
    T --> Q["Playtests, screenshots, errors, checks"]
    Q -->|pass: done / fail x2: blocked| O
    O --> M["Morning report<br/>done + evidence, blocked, decisions needed"]
    M --> A2["Vanta: decisions + approvals"]
    A2 --> O
    M -->|launch gates approved| L["Phase 5 Launch"]
    L --> K["Analytics pull (Roblox Analytics Query API)<br/>DAU, D1/D7, session, payer CVR, funnels"]
    K -->|gaps become tracker tasks| P
    C -.->|images on request| B
```

## Roles
| Who | Does | Never does |
|---|---|---|
| **Vanta** | Picks or approves the game type. Writes the brief and the permissions. Approves the plan. Answers design questions. Approves launch, uploads and spend. | — |
| **Claude Code** | Leads development: research pass, design doc, tracker, every build task, playtests, morning report, analytics reading | Make design decisions; act outside the brief's grants |
| **Codex** | Online research into vault notes (`codex_research.sh`). UI images (`codex-ui-image`). Vault building (`Vault Builder Prompt.md`). | Build the game; make design choices |
| **Shared vault** | Memory for everyone: references, studied packs, recipes, project notes, tracker, run logs | — |

## Phase by phase
| Phase | Output (in `V/<Game>/`) | Gate |
|---|---|---|
| 0 Brief | `Brief.md`: pitch, references, scope, benchmark targets, **overnight permissions**, run window, stop rules | Vanta fills it in |
| 1 Research | `research/Research Dossier.md`: loop, economy, what to copy and what to make original, reference board, benchmark targets; plus Codex gap notes | — |
| 2 Plan | `<Game> - Design.md` and `Build Tracker.md`. One row per session-sized task with a dependency list, skill, acceptance check and status. **Analytics events are tasks too.** | Vanta approves the design and tracker |
| 3 Overnight | Tracker rows move `todo` → `doing` → `done` / `blocked` / `needs-owner`. `runs/<date>.md` log. Place saved after each task. | Stops when no ready tasks are left, the window ends, a cap is hit, or 3 tasks in a row end blocked |
| 4 Morning | `runs/<date> Morning Report.md`: done with evidence, blocked with what was tried, decisions as options | Vanta answers |
| 5 Launch + analytics | `analytics/Analytics <date>.md`. New tracker rows for each gap against the targets. | Publish, uploads, ads and pricing need Vanta's OK |

## The tracker is the plan
- It's a markdown table, so it opens in Obsidian and can be edited or reordered by hand.
- The status words are exact, so a script can count them.
- One task = one session (under about 60 minutes) with a check that proves it: a playtest via the real player path, a self-test, a screenshot.
- A fresh session can pick up from the tracker plus the newest run log. That's what makes overnight work: no single chat has to remember the whole game.

## Overnight: how it actually runs
- **Desktop app session (recommended).** Only the Claude desktop app has the Roblox Studio connector. The command-line `claude.exe` doesn't: checked 2026-11-01, its Studio bridges fail to connect.
- **Before bed:**
  1. Open Studio with the MCP plugin on.
  2. Open the Claude app on the project and set keep-awake.
  3. Set the permission mode so it won't stop for approvals. This is Vanta's setting.
  4. Start: "Use roblox-game-pipeline. Run the overnight build for <Game> until a stop rule hits."
- **Command-line runner** (`scripts/overnight.sh`): one fresh session per task. Ready now for tasks that don't need Studio (research, docs, Rojo code, Blender, images). For Studio tasks, register a Studio MCP for the CLI first.
- **Permissions come from the brief.** Ticked items replace "ask first" for that night only. Uploads, publishing, Robux or ad spend and Meshy default to NO.

## Analytics: build it in first
Post-launch data only exists if the game logs it. So the plan always includes tasks for:
- `AnalyticsService:LogOnboardingFunnelStepEvent`, covering the first-session steps;
- `LogFunnelStepEvent`, for shop and progression funnels;
- `LogEconomyEvent`, on every source and sink.

After launch, `analytics_pull.py` queries the **Analytics Query API (Beta)**: `POST apis.roblox.com/analytics-query-api/v1/universes/{universeId}/metrics` with header `x-api-key` and scope `universe.analytics:read`. Vanta makes the key; Claude never handles it. The script pulls DAU (new vs returning), D1/D7 retention, session length, playtime per DAU, payer CVR, ARPDAU, revenue, peak CCU and funnel step completion and churn. Each gap becomes a tracker row with a target for the next pull.

## Starting a game with it
1. Tell Claude the game type, or ask it to propose 2–3 options with tradeoffs.
2. Fill in `Brief.md` together.
3. Claude runs the research pass and writes the design doc and tracker. You approve.
4. Run overnight. Read the morning report. Answer the questions. Repeat.
5. Launch when you approve it. Pull analytics weekly. Adjustments go back into the tracker.

## Related
- [[Workflow - Codex UI Image Generation]]: how Claude gets images from Codex.
- [[Reference Breakdown - TikTok Roblox Dev Clips (Nov 2026)]]: other devs' AI workflows (map and cutscene prompt formulas, model budgets).
- [[Workflow - Analyze Roblox Files Offline with Lune]]: reference teardowns.
- [[Workflow Index]]
