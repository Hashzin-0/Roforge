---
name: feedback-subagent-model
description: "Subagent model choice: since 2026-11-09 the user is on the Claude 20x plan and said 'you are not limited' - Opus subagents are fine for quality work; Sonnet only when a task is pure grunt work"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-11-12T05:14:01.507Z
---

**Standing rule (2026-11-12): "okay new rule to make high quality stuff always use skills, and deploy sub agents when nessecary".**
- Load the matching skills before any substantial work, e.g. the blender-* skills for Blender, roblox-* for Studio work and the VFX kit for effects.
- Spawn subagents for parallel or independent pieces, reviews that shouldn't be anchored on my own read, and research.
- Brief them per the no-headless-browser and privacy rules.
- If a subagent fails on the usage limit, say so and do the work inline.

**Current (2026-11-09):**
- The user upgraded to the Claude 20x plan.
- They said "you are not limited i allow everything you do", "remember to use skills and subagents to make better results", and "only use codex for image generation".
- **How to apply:**
  - Use subagents freely, with model "opus", for anything where quality matters: design, gameplay, animation, VFX, research synthesis.
  - Sonnet is still fine for pure grunt work (bulk search, mechanical edits) when nothing is lost.
  - Codex: image generation only ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_codex_coordinator|feedback-codex-coordinator]]).

**History:** on 2026-10-26 the user asked for Sonnet on general-purpose subagents to save usage ("for general purpose use like sonnet 5.5 if you ever do cause that drains usage"). That was the rule until the 20x plan.
