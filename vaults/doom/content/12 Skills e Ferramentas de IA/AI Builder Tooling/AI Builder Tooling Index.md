---
tags: [index, roblox, ai-tooling]
updated: 2026-11-02
sources:
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
  - https://developers.openai.com/plugins/build/plugins
---
# AI Builder Tooling Index

Tools and evidence-driven workflows for AI-assisted Roblox development.

## Required AI quality rules
- [[AI Art Direction and Craftsmanship Rules]] — mandatory pre-build art direction, reference fidelity, craftsmanship and evidence-based quality gate for AI-assisted game development.

## ChatGPT and Codex setup
- [[ChatGPT Vanta Obsidian Vault Plugin]] — repo-scoped local plugin with adapted vault skills, preserved Claude snapshots, install instructions, and migration gaps

## Project and Studio workflows
- [[Rojo Project Format and Live Sync]] — project files, instance mapping, and build/live-sync limits
- [[Workflow - Build and Sync a Rojo Project]] — build artifact, target guard, sync validation, and playtest
## Offline scripting and video inspection
- [[Lune Scripting and Runtime Limits]] — standalone Luau, partial Roblox file APIs, and runtime boundaries
- [[Workflow - Analyze Roblox Files Offline with Lune]] — read-only place/model inspection with copy and evidence checks
- [[FFmpeg for Muted Video Study]] — local video metadata and video-only frame extraction
- [[Workflow - Study a User-Provided Video with FFmpeg]] — timestamped visual study; playback always muted
- [[AI Builder Evidence and Self-Check]] — match claims to build, test mode, and evidence level
- [[Workflow - Self-Check a Roblox Build]] — acceptance criteria, Studio tests, screenshots, Output, and handoff log
## Studio and verification
- [[Open Cloud API Capabilities and Asset Publishing]] — API scope, supported asset types, authentication boundaries, and endpoint distinctions
- [[Roblox Subscription Open Cloud Lookup and Reconciliation]] — Beta subscription lookup and server-side credential boundary
- [[Workflow - Publish a Roblox Asset Safely Through Open Cloud]] — authorized upload, operation polling, and owner/moderation verification
- [[Roblox Place Releases and Rollback]] — distinguish place versions, experience configs, saved player data, and asset recovery
- [[Workflow - Release and Roll Back a Roblox Place]] — stage, test, publish, migrate servers, monitor, and recover a place release
- [[Workflow - Model and Verify a Roblox Asset Through Blender MCP]] — provider-aware Blender scene editing, saving, rendering, and verification
- [[Workflow - Inspect and Verify a Roblox Studio Build Through MCP]] — target selection, narrow reads, client/server testing, logs, captures, and evidence limits
- [[Workflow - Diagnose a Luau Script]] — script diagnosis
- [[Workflow - Test Instance Streaming]] — replication and streaming checks

Tool names and parameters in an MCP connection are integration-specific. Read the active tool schemas before operating Studio. Roblox Studio's own testing modes and client/server simulations are documented in [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes); use the workflow above to separate those engine modes from MCP controls.

The baseline AI-builder tools and workflows are indexed above. Reading a workflow is not evidence that it ran; preserve actual tool, test-mode, output, and screenshot evidence during the deferred target builds in the backlog.

- Reference Breakdown - a pro dev Starter Files: five licensed starter files (game discovery, 50 ideas, agent habits, Obsidian layout, voice dictation) summarised and compared with our rules; watermarked, never copy verbatim

- Reference Breakdown - a pro dev Website Pages 07-09: which model and effort, the two-level vault with a DONE / PROVEN / TOLD request ledger, voice dictation numbers

**Back:** Home