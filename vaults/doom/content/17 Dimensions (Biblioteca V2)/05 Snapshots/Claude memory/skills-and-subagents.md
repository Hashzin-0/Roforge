---
name: skills-and-subagents
description: "For big UI/design jobs (redesigns, audits, research), use the project's skills and subagents, not solo work"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-10-25T01:50:24.050Z
---

The developer wants skills and subagents used for big jobs, and said so again on 2026-10-24 for the tutorial redesign
("use skills and sub agents for this to").

**Why:** they've seen the work come out better when it's split: an audit or inventory agent maps the code, a reviewer
agent critiques options against the reference and their rules before they see anything, and the skills in
`.claude/skills/` (roblox-ui, roblox-ui-design, ui-design-review, roblox-vfx, roblox-stud-models ...) carry craft the
solo pass misses.

**How to apply:** on any redesign, new screen, audit or research task, launch subagents in parallel for the mapping and
the critique (keep Studio driving to one agent: two touching Studio at once conflict), load the matching skills, and fold
the review's fixes in before showing options. Small one-file fixes don't need it. Related: [[options-before-building]],
[[vfx-feedback]], [[ui-redesign-feedback]].
