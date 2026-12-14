---
name: feedback-ambiguous-removal
description: "When the user asks to remove/delete \"the X\" and more than one candidate is visible or exists, ask which one (or remove only the obvious duplicate) - never remove the real/working one"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-09T19:13:17.013Z
---

On 2026-10-06 the user showed a screenshot with two Pack-a-Punch machines (the real code-built one and a leftover preview copy) and said "remove the machine its useless rn". I disabled both. The user was angry: "u were not suppose to remove the real one fucking idiot".

**Why:**
- "The machine" next to a duplicate means the duplicate or extra one, not the working feature.
- Removing a working feature they built is a much worse mistake than asking one short question.

**How to apply:**
- When a removal request could match several things, remove only the clear extra or leftover copy, or ask which one in a single line.
- Never disable or delete a working system on an ambiguous request.
- This matters most in Dimensions, where Edit-mode preview copies (`__*Preview*`, `__*Gallery`) sit next to real, code-built features.

**Second time (2026-10-08), about scope:**
- The user complained about their builder's map and wanted the 8 base plates rebuilt. I archived and replaced the WHOLE lobby (the Map folder, the grass and the layout).
- The user said: "why did you replace the whole entire map i just meant the base plates".
- Rule: replace exactly the thing named, nothing around it.
- When unsure what the user's idea is, ask, or analyze the existing system first (the user also said "analyze the map system").
