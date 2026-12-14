---
title: Game scripts
date: 2026-10-12
tags: [system, scripts]
---

# Game scripts

| Script | Where | What it does |
|---|---|---|
| StatsService | ServerScriptService | HP, MP, SP as player attributes; sprint speed 26, walk 16; sprint drains 35 SP/s (100 -> 0 in 2.9 s), regen 22/s after 1 s |
| StatsBootstrap | ServerScriptService | starts StatsService, sprint remote, Studio-only test keys G/H/J/K |
| StatsInput | StarterPlayerScripts | Left Shift sprint, test keys |
| SoulsStatsGui | StarterGui | narrow dark-fantasy HP / MP / SP HUD |
| SoulsCamera | StarterPlayerScripts | over-the-shoulder camera, fixed zoom, U toggles mouse lock |
| LocomotionController | StarterPlayerScripts | movement animations, crouch, stop slide, jumps and landing skid, see [[Movement-Animations|Movement animations]] |

Related: [[Movement-Animations|Movement animations]], [[Jump-and-Landing|Jump and landing]]
