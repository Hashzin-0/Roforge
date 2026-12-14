---
tags: [index, roblox, genres]
updated: 2026-11-01
sources: []
---
# Genres Index

Genre notes map each core loop to its systems, screens, map design, progression, and product needs.

## Complete guides
- [[Tower Defense]]
- [[FPS and Shooters]]
- [[Simulators]]
- [[Tycoons]]
- [[Obbies]]
- [[Horror]]
- [[Steal-Style Games]]
- [[Battlegrounds and Fighting]]
- [[RNG and Collecting]]
- [[Racing]]
- [[Survival]]
- [[Party Games]]

## Target build recipes
- [[FPS Port Match Vertical Slice]]
- [[Dark Minimal FPS UI Style Recipe]]
- [[Toy Room TD HUD and Tower Panel Layout]]
- [[FPS Port Asset Cutlist]]
- [[FPS Port Test Matrix]]
- [[FPS One-Shot Match Rules and Death Flow]]
- [[FPS Operator Selection and Identity Contract]]
- [[FPS Port Target Decision Register]] — confirmed one-pass build meaning and cosmetic-only/ability-bearing operator tradeoffs, with game-design choices kept separate from requirements
- [[FPS Viewmodel and First-Person Visibility]]
- [[ADS Input and FOV Transitions for Roblox FPS]]
- [[FPS Camera and Weapon Feel Test Matrix]]
- [[FPS Minimap Test Matrix]]
- [[Toy Room Tower Defense Target]]
- [[Toy Room TD Asset Cutlist]]
- [[Toy Room TD Test Matrix]]
- [[Toy Room TD Tower Upgrade Progression and Data Contract]]
- [[Toy Room TD Targeting Mode and Priority Contract]]
- [[Toy Room TD Toy Train Aura Membership and Feedback]]
- [[Toy Room TD Leak and Objective Damage Feedback]]
- [[Toy Room TD Objective Failure and Result Ordering]]
- [[Toy Room TD Lobby, Ready, and Session Lifecycle]]
- [[FPS and Toy Room TD First Session Onboarding]]

## Genre verification
- [[Tower Defense Genre Test Matrix]]
- [[Party Games Test Matrix]]
- [[Racing Test Matrix]]
- [[Survival Test Matrix]]
- [[Obby Test Matrix]]
- [[Tycoon Test Matrix]]
- [[Battlegrounds and Fighting Test Matrix]]
- [[Horror Test Matrix]]
- [[RNG Test Matrix]]
- [[Steal-Style Test Matrix]]
- [[Simulators Test Matrix]]
- [[FPS and Shooters Test Matrix]]

Each guide links its loop to systems, UI, maps, and verification.

Public examples in genre notes are snapshots from Roblox detail or spotlight pages. Treat gameplay descriptions as creator/platform claims and do not infer hidden rules, balance, or success causes without independent evidence.

For a reusable tower-defense design/build sequence, use [[Tower Defense]] and [[Workflow - Build and Verify a Roblox Tower Defense]]; verify generic cases with [[Tower Defense Genre Test Matrix]]. The separate Toy Room target and its four-tower/15-wave values remain untested proposals.

For the tower-defense target's untested preflight damage, route-exposure, economy, and spawn-load model, use [[Tower Defense Balance Math and Wave Budgeting]], [[Roblox Tower Defense Balance Worksheet Template]], and [[Workflow - Preflight a Roblox Tower Defense Balance Pass]].

For target-specific tower level 1–3 stats, costs, server result fields, and planned balance cases, use [[Toy Room TD Tower Upgrade Progression and Data Contract]] and [[Workflow - Build and Tune Toy Room TD Tower Upgrades]]. Values are untested proposals.

For the toy-room's proposed target-mode defaults, deterministic tie rules, server request flow, and Train support-only panel, use [[Toy Room TD Targeting Mode and Priority Contract]] and [[Workflow - Configure and Verify Toy Room TD Target Modes]]. All TD-TMODE cases remain planned and unrun.

For the Train's proposed exact membership set, level-scaled ring, affected-tower list, and strongest-source indicator, use [[Toy Room TD Toy Train Aura Membership and Feedback]] and [[Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback]]. All TD-AURAUI cases remain planned and unrun.

For the target's exactly-once objective damage, leak event IDs, HUD revision, and pillow-fort feedback, use [[Toy Room TD Leak and Objective Damage Feedback]] and [[Workflow - Build and Verify Toy Room TD Leak Feedback]]. All TD-LEAKFX cases remain planned and unrun.

For objective-zero failure, same-update event precedence, reward suppression, and the terminal result snapshot, use [[Toy Room TD Objective Failure and Result Ordering]] and [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]]. All TD-RESULT cases remain planned and unrun.

For the target's ready/start state, late joining, departure cleanup, and post-result action, use [[Toy Room TD Lobby, Ready, and Session Lifecycle]] and [[Workflow - Build and Verify Toy Room TD Session Lifecycle]]. All TD-SESSION cases remain planned and unrun.

For a short-round party rotation, use [[Party Games]], [[Party Games Test Matrix]], and [[Workflow - Design and Verify a Roblox Party Minigame Round]]. Timing and scoring values remain proposals until measured.

For racing phases, course-gate order, recovery, vehicle authority, cross-device presentation, and planned checks, use [[Racing]], [[Racing Test Matrix]], and [[Workflow - Build and Verify a Roblox Racing Experience]]. Course, tie, and pacing choices remain untested proposals.

For survival session/loss contracts, resource and threat decisions, extraction, persistence, cross-device screens, and planned checks, use [[Survival]], [[Survival Test Matrix]], and [[Workflow - Build and Verify a Roblox Survival Expedition]]. The extraction length and all loss rules remain proposals until tested.

For obby movement progression, checkpoints, retries, fair completion, cross-device screens, and planned checks, use [[Obbies]], [[Obby Difficulty Curves and Checkpoint Spacing]], [[Obby Test Matrix]], and [[Workflow - Build and Verify a Roblox Obby]]. Stage length and checkpoint positions remain playtest decisions.

For tycoon plot ownership, production sources/sinks, purchases, rebirth, persistence, and planned checks, use [[Tycoons]], [[Tycoon Test Matrix]], and [[Workflow - Build and Verify a Roblox Tycoon]]. Rates, costs, offline output, and co-owner rules remain untested choices.

For arena match phases, server-validated moves, spawn and disconnect fairness, cross-device combat HUD, and planned cases, use [[Battlegrounds and Fighting]], [[Battlegrounds and Fighting Test Matrix]], and [[Workflow - Build and Verify a Roblox Battlegrounds Fighter]]. Fighter balance and all BATTLE cases remain untested.

For horror session and threat phases, warning/hiding/recovery rules, accessible cues, content-maturity disclosure, and planned checks, use [[Horror]], [[Horror Test Matrix]], and [[Workflow - Build and Verify a Roblox Horror Experience]]. Threat timing, fear pacing, and all HORROR cases remain untested.

For collection rolls, paid-odds disclosure, per-player policy gates, duplicate and pity behavior, durable results, and planned checks, use [[RNG and Collecting]], [[RNG Test Matrix]], and [[Workflow - Build and Verify a Roblox RNG Collection Game]]. Probabilities, costs, and all RNG cases remain untested.

For steal-style raids, target ownership, carry/intercept risk, cash-out choices, item recovery, and planned checks, use [[Steal-Style Games]], [[Steal-Style Test Matrix]], and [[Workflow - Build and Verify a Roblox Steal-Style Raid]]. Routes, reward values, protection rules, and all STEAL cases remain untested.

For simulator activity loops, resource sources/sinks, capacity, upgrades/rebirths, data recovery, and planned checks, use [[Simulators]], [[Simulators Test Matrix]], and [[Workflow - Build and Verify a Roblox Simulator]]. Rates, prices, reset rules, offline progress, and all SIM cases remain untested.

For general shooter match phases, weapon/server result boundaries, spawn fairness, cross-device combat screens, formats, and planned checks, use [[FPS and Shooters]], [[FPS and Shooters Test Matrix]], and [[Workflow - Build and Verify a Roblox Shooter Match]]. Weapon values, maps, and all SHOOTER cases remain untested. The target port remains separately provisional.

For the FPS minimap, use [[FPS Minimap Layout and Presentation]], [[Minimap Coordinates and Marker Data]], and [[Workflow - Build and Verify an FPS Minimap]].

**Back:** Home

