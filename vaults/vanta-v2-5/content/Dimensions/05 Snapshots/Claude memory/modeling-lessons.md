---
name: modeling-lessons
description: "The developer is teaching me 3D modelling (stud/brick style in Roblox Studio via MCP); method lives in the roblox-stud-models skill, lessons go to .ai/modeling/"
metadata:
  node_type: memory
  type: project
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-10-18T23:04:51.346Z
---

Started 2026-10-18: the developer is teaching me how to model. The base method is a friend's Polish skill they shared, translated to `.claude/skills/roblox-stud-models/SKILL.md`: stud/brick-style models built through the Roblox_Studio MCP 1:1 from a reference (AI concept image + turnaround sheet, or video), a side-by-side comparison loop, a "nothing floats" union-find test, and client-side BulkMoveTo animation.

The friend's recommended workflow: (1) ChatGPT concept image with a stud-style prompt, (2) turnaround sheet (front/side/back/3/4) in the same chat, (3) have Claude build it in stud style at medium effort or higher, (4) send an animation reference video and ask for animations like it, then save the result as a new skill, (5) keep making models and correcting mistakes until the quality is good.

**Rule (2026-10-18, first model):** build in CHUNKS with the skill's `box()` brick shells per body part plus separate feature pieces (brows, sockets+Neon eyes, gapped teeth, jaw, claws, spikes). NEVER voxelize the reference image into one brick per pixel: that T-rex was called "ass ... building it one block by block". Target look: the friend's scarecrow / three-headed dog / fire wolf (vault `Media/stud-target-look.png`).

**Why:** the VFX lessons were lost once when the chat history disappeared; modelling lessons must survive outside the chat.

**How to apply:** load the roblox-stud-models skill before any modelling work; write each correction the developer gives into `.ai/modeling/` notes (and update the skill when a rule changes) immediately. See [[vfx-feedback]] for the shared quality bar (1:1 fidelity, compare before showing).
