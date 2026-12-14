---
name: feedback-subagent-model
description: "Spawn general-purpose subagents on Sonnet (model \"sonnet\"), not the default, to save usage"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-26T21:36:45.771Z
---

When spawning a general-purpose (or other non-design) subagent, pass `model: "sonnet"` (Sonnet 5.5).

**Why:** the user said (2026-10-26) "for general purpose use like sonnet 5.5 if you ever do cause that drains usage". They also OK'd using skills and subagents when needed.

**How to apply:** use subagents for research, exploration and plumbing. Set model "sonnet" unless the task is UI or visual design. Visual polish stays on Opus, per [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/feedback_codex_coordinator|feedback-codex-coordinator]].
