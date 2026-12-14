---
tags: [index, workflows, roblox]
updated: 2026-11-03
sources: []
---
# Workflow Index

Workflows live here. Each completed workflow should include a goal, tools, ordered steps with **Done when** checks, quality checks, pitfalls, and an empty **Lessons from tests** section until a test build supplies evidence.

See Backlog for planned jobs.

## Completed
- [[Workflow - Map Measured UI Motion to Roblox Tweens (Recreation Research)]] — 16 doc-checked measured-shape and curve mappings with explicit TweenInfo fields, counters, SmoothDamp and spring parameters; numeric engine samples remain untested.
- [[Workflow - Map Measured Particles to Roblox Effects (Recreation Research)]] — ParticleEmitter, Beam and Trail measurements, flipbook setup, property mappings and documented device-dependent limits; doc-checked, not Studio-tested.
- [[Workflow - Capture a 30 FPS Roblox Reference Comparison Clip (Recreation Research)]] — untested OBS recipe with matched resolution/30 FPS, Studio screenshot and Roblox capture limits, and render-pacing checks.
- [[Workflow - Match Roblox Sound by Measurement and Synthesis (Recreation Research)]] — tested 624 Hz mono ding synthesis plus doc-checked Creator Store search, import eligibility and asset permission limits; no upload.
- [[Workflow - Match Measured Text Styling to Roblox Fonts (Recreation Research)]] — 8 text looks mapped to doc-checked font, size, stroke, gradient and shadow properties; custom font uploads are not supported by current docs.
- [[Workflow - Estimate Roblox Lighting and Screen Effects from a Frame (Recreation Research)]] — frame-to-property estimation procedure for Lighting, Atmosphere, Sky and post effects; documented bounds and unknown defaults identified, not visually tested.
- [[Workflow - Map and Building from Gameplay Video (Recreation Research)]] — stepwise route, scale-anchor, landmark, building-footprint and kit recipe chained to map measurement and validation notes; no source video tested.
- [[Workflow - Estimate Character Poses from Video for Roblox (Recreation Research)]] — doc-checked MediaPipe install/use and KeyframeSequence route, with an inferred accuracy limit for Roblox footage; no install, video benchmark or Studio test.
- [[Workflow - Compare Reference and Recreation Frames Locally (Recreation Research)]] — measured local package inventory plus SSIM, pHash, LPIPS, color, edge and event-time comparison recipes; LPIPS and ImageHash are absent.
- [[Workflow - Preflight a 1 to 1 Recreation Before Review (Recreation Research)]] — 38-item failure checklist ties visual, motion, capture, blind-test and small-screen corrections to Tests 007–009 and the Christmas shop study.
- Vanta Rules Ledger: Vanta's 30 most-repeated corrections, ranked, with his exact words as sources. The hooks inject them automatically and check what a script can check.
- Workflow - Builder and QA Agents, Audits and Evidence Checks: ten specialist agents (a builder and an aggressive QA for UI, VFX, maps, scripting and workflow), the audit scripts, and the Stop check that wants real evidence before a turn ends
- [[Workflow - Digest]]: the `/digest` skill: fingerprint and dedupe, take each file or link apart with the right tool, security verdict, Reference Breakdown note, registry
- [[Workflow - Game Discovery Table]]: built as the `/game-discovery` skill (not yet run; a pro dev file 01): paste 20 to 30 Discover pages, get a what is working table, young-and-live games, repeat counts and the top 5 genre x theme combinations; never invents numbers
- Workflow - Agent Habits Rules (a pro dev File 03): a pro dev file 03: his 8 agent rules compared with our ledger (5 already covered); option C applied 2026-11-02 as 4 habits in CLAUDE.md and Codex AGENTS.md
- Workflow - Prove It Is Finished (a pro dev Page 04): a pro dev web page 04 (not the downloaded 04 file): done means seen and clicked at player size, else "written, untested"; ask for the 3 biggest problems; mapped to R04 and the supervisor
- Workflow - Video to Build Sheet (a pro dev Page 10): a pro dev web page 10 (measure every frame, 8-frame strip per moment, AI reads, script checks the write-up against pixels) compared with our /digest video pass; the completeness check and whole-clip moments were built 2026-11-02 (`moments.py`, `check_timeline.py`)
- [[Workflow - Recreate a Video 1 to 1]]: the `/recreate` skill (study, spec, build, capture, compare, blind test), what was tested, the 10 Codex research notes and the 31-item preflight checklist; ready to try, not proven
- Workflow - Gameplay Reference Study (Friend's Prompt): saved, NOT yet run. Use when studying another game's loop, menus, rewards or feedback: inspected parts, action → reward → next choice → repeat, UI, feedback with real timestamps, visible vs guessed, what transfers; never infer revenue or retention from looks
- Workflow - Can't Afford It, Buy It With Robux (Friend's Prompt): saved, NOT applied; involves real Robux. For when currency, saving and shop already work, Studio is connected and product IDs are supplied: "can't afford it, buy a pack" flow, receipt-safe saving, monetization audit, a Pass/Fail/Not-run test matrix. Never creates products, sets prices, spends or publishes
- Workflow - Supervisor (Friend's Rundown): built, `/supervisor` skill + agent: a second set of eyes that checks drift, stalls, fake passes and invented facts; tested on planted fakes
- Skills and Agents Index: exact copies (SHA-1 checked) of the `/supervisor`, `/model-sheet` and `/ui-screen-check` files, their agents and scripts; the live files run from `~/.claude/`
- [[ChatGPT Vanta Obsidian Vault Plugin]]: repo-scoped ChatGPT/Codex plugin package with adapted skills and a compatibility inventory for the Claude resources in this vault
- Workflow - Process the Inbox (Friend's Prompt): saved, NOT applied. After he adds ideas, images, recordings or links to an Inbox: inspect each, keep originals, split shows / claims / inferred, mark processed / partly processed / blocked. Note: this vault has no Inbox folder, intake workflow or source register yet
- Workflow - Record Meaningful Learning (Friend's Prompt): saved, NOT applied. After a decision, useful test, failure or build change: record request, reason, evidence, files, test results (failures too), decisions vs suggestions, implemented vs only discussed; no secrets, no chat dump; read back. Tension with R07 noted
- Workflow - Launch Readiness Review (Friend's Prompt): saved, NOT applied. For when he thinks the game is ready to publish: review only (no publishing, ads or spending); blockers vs later; every item labelled code / Studio / live-server / physical-device; untested is never a pass
- Workflow - Thumbnail Reference Study (Friend's Prompt): saved, NOT applied. Before briefing his own game image: study thumbnail references (subject, composition, contrast, small-size readability), keep taste apart from click claims, end in a reusable brief; no invented click rates
- Workflow - Fix Visible Gaps in a Model (Friend's Prompt): saved, NOT applied. For faces that disappear or a model that looks open from some views: check face direction, missing faces and thin surfaces before fixing, recheck from the same views, prevention check; uses the existing `export_check.py`
- Workflow - Creature Reference Study (Friend's Prompt): saved, NOT applied. For when he sends a video or photo of a model style worth returning to: evidence-only study, model specification, animation kept apart, estimates marked, nothing invented; feeds `/model-sheet`
- Workflow - Source Analysis Report (Friend's Video Prompt): saved, NOT applied. A friend's claim-by-claim way to analyze a video or source (real timestamps, creator claims vs evidence vs preferences vs ideas, small tests); options for wiring it in later
- Workflow - Vault Routing and Read Gate — hooks that route every prompt to the right vault notes and block Studio edits until they are read; edit routes in `~/.claude/vault-router/routes.json`
- [[Workflow - Autonomous Game Pipeline]] — the whole-game loop (the source-first way): brief + permissions → research → design doc + Build Tracker → overnight build → morning report → launch → Roblox analytics → new tasks
- [[Workflow - Codex UI Image Generation]] — Claude prompts Codex for UI images; Design mode vs Copy mode (1:1), luna/low + quality medium, auto-crop to transparent 1024; per-crop style line, strips and `match.py` colour matching (Test 008)
- [[Workflow - Build the FPS Port Match Vertical Slice]]
- [[Workflow - Capture Roblox Target Decisions and Evidence]]
- [[Workflow - Build and Tune the Toy Room Tower Defense]]
- [[Workflow - Build the Reference-Guided Shop Pet Index and Settings UI]]
- [[Workflow - Integrate a Roblox Game Vertical Slice]]
- [[Workflow - Analyze Roblox Files Offline with Lune]]
- [[Workflow - Study a User-Provided Video with FFmpeg]]
- [[Workflow - Self-Check a Roblox Build]]
- [[Workflow - Build and Sync a Rojo Project]]
- [[Workflow - Publish a Roblox Asset Safely Through Open Cloud]]
- [[Open Cloud Asset Upload Workflow]]
- [[Workflow - Headless Blender]] — Vanta's rule: run Blender with `-b` from the shell; tested command and checks
- [[Workflow - Reference Sheet to Blender Model]] — one model at a time: fill a model sheet, measure its views, build in headless Blender, compare, export check; skill /model-sheet
- [[Workflow - Model and Verify a Roblox Asset Through Blender MCP]]
- [[Workflow - Inspect and Verify a Roblox Studio Build Through MCP]]
- [[Workflow - Diagnose a Luau Script]]
- [[Workflow - Test Instance Streaming]]
- [[Workflow - Implement a Server-Authoritative Shop]]
- [[Workflow - Build a Personalized Robux Shop Product Card]]
- [[Workflow - Run and Review a Roblox Price Optimization Test]]
- [[Workflow - Build and Verify a Roblox Subscription Offer Card]]
- [[Workflow - Ingest and Reconcile Roblox Subscription Webhooks]]
- [[Workflow - Query Roblox Subscription Status Through Open Cloud]]
- [[Workflow - Deliver Roblox Purchase and Redeem Code Rewards]]
- [[Workflow - Build and Verify a Paid Gift Delivery]]
- [[Workflow - Implement and Verify Roblox Robux Transfers]]
- [[Workflow - Promote Roblox Plus Offers Responsibly]]
- [[Workflow - Reserve and Deliver a Limited Reward Code]]
- [[Workflow - Build and Verify In-Experience Player Trading]]
- [[Workflow - Build a Server-Validated Hitscan Weapon]]
- [[Workflow - Prototype a Tower Defense Round]]
- [[Workflow - Build and Verify a Roblox Tower Defense]]
- [[Workflow - Design a First-Session Tutorial]]
- [[Workflow - Reconstruct UI from a Reference Video]] — lattice period by autocorrelation, header from clip pixels, fair blind-test encode (Test 008)
- [[Workflow - Build Code-Only Cartoon UI Icons]]
- [[Workflow - Use CanvasGroup for Rounded UI Clipping and Fades]]
- [[Workflow - Build a Cartoon Simulator Shop Visual System]]
- [[Workflow - Verify Gamepad UI Navigation]]
- [[Workflow - Check UI on Small Screens]] — small-screen UI check with an emulation audit; labels emulated vs physical-device checks
- [[Workflow - Create and Validate a Roblox Blender Asset]]
- [[Workflow - Build a Layered Roblox VFX Asset]]
- [[Workflow - Generate a No-Upload Roblox VFX Texture]] — glow, ring, crescent, and soft-puff smoke through runtime-generated EditableImage content; each visual and target property still needs verification
- [[Workflow - Build and Verify FPS Port Shot and Impact VFX]]
- [[Workflow - Prepare a Roblox Character Animation Rig]]
- [[Blender to Roblox Animation Workflow]]
- [[Workflow - Import a Blender Animation into Roblox Studio]]
- [[Workflow - Author a Roblox Studio Animation]]
- [[Workflow - Greybox and Validate a Roblox Map]]
- [[Workflow - Generate and Verify a Roblox Map]]
- [[Workflow - Build and Verify a Lighting Preset]]
- [[Workflow - Polish a Gameplay Feedback Event]]
- [[Workflow - Localize and Verify a Roblox UI]]
- [[Workflow - Configure and Verify In-Experience Text Chat]]
- [[Workflow - Filter Player-Authored Text Safely]]
- [[Workflow - Create and Award a Roblox Badge]]
- [[Workflow - Build a Cross-Server Matchmaking Queue]]
- [[Workflow - Publish Cross-Server Events with MessagingService]]
- [[Workflow - Implement a Server-Authorized Ban Flow]]
- [[Workflow - Review a Ban Appeal and Reverse a Restriction]]
- [[Workflow - Build and Verify FPS Camera and Weapon Feel]]
- [[Workflow - Build and Verify an FPS Minimap]]
- [[Workflow - Migrate a Roblox Player Profile Safely]]
- [[Workflow - Process a Roblox Player Data Removal Request]]
- [[Workflow - Configure Roblox RTBF Data Store Templates]]
- [[Workflow - Preflight a Roblox Tower Defense Balance Pass]]
- [[Workflow - Build and Tune Toy Room TD Tower Upgrades]]
- [[Workflow - Configure and Verify Toy Room TD Target Modes]]
- [[Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback]]
- [[Workflow - Build and Verify Toy Room TD Leak Feedback]]
- [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]]
- [[Workflow - Build and Verify Toy Room TD Session Lifecycle]]
- [[Workflow - Design and Verify a Roblox Party Minigame Round]]
- [[Workflow - Build and Verify a Roblox Racing Experience]]
- [[Workflow - Build and Verify a Roblox Survival Expedition]]
- [[Workflow - Build and Verify a Roblox Obby]]
- [[Workflow - Build and Verify a Roblox Tycoon]]
- [[Workflow - Build and Verify a Roblox Battlegrounds Fighter]]
- [[Workflow - Build and Verify a Roblox Horror Experience]]
- [[Workflow - Build and Verify a Roblox RNG Collection Game]]
- [[Workflow - Build and Verify a Roblox Steal-Style Raid]]
- [[Workflow - Build and Verify a Roblox Simulator]]
- [[Workflow - Build and Verify a Roblox Shooter Match]]
- [[Workflow - Profile and Tune Tower Target Acquisition]]
- [[Workflow - Verify Tower Defense Attack Effects]]
- [[Workflow - Release and Roll Back a Roblox Place]]
- [[Workflow - Review Roblox Content Maturity and Release Eligibility]]
- [[Workflow - Evaluate Server Authority for a Roblox FPS]]
- [[Workflow - Diagnose a Server Authority Test Run]]
- [[Workflow - Choose and Test an FPS Hit-Time Policy]]
- [[Workflow - Validate a Client-Proposed Hitscan Ray]]
- [[Workflow - Define and Test a Combat Remote Budget]]
- [[Workflow - Reconcile FPS Shot Feedback]]
- [[Workflow - Build and Verify a Server-Owned Projectile]]
- [[Workflow - Tune a Tower Defense Projectile Arc]]
- [[Workflow - Build and Verify a Roblox Projectile Visual]]
- [[Workflow - Produce and Verify a Roblox UI Icon from Blender]]
- [[Workflow - Build and Verify Toy Room TD Tower Icons]]
- [[Workflow - Match a Toy Room TD Material from Blender to Studio]]
- [[Workflow - Build and Verify Toy Room TD Lighting]]
- [[Workflow - Greybox and Verify the Toy Room TD Board]]
- [[Workflow - Implement and Verify the Toy Room TD Camera]]
- [[Workflow - Build and Verify Toy Room TD Enemy Movement]]
- [[Workflow - Author and Verify Toy Room TD Enemy Animations]]
- [[Workflow - Build and Verify Toy Room TD Enemy Audio]]
- [[Workflow - Build and Verify Toy Room TD Tower Attack Audio]]
- [[Workflow - Build and Verify Toy Room TD UI and Wave Feedback Audio]]
- [[Workflow - Build and Verify Toy Room TD HUD]]
- [[Workflow - Build and Verify FPS and Toy Room TD HUD Visual Systems]]
- [[Workflow - Build and Verify FPS Port Audio]]

For source-driven UI work, pair [[Workflow - Reconstruct UI from a Reference Video]] with [[UI Reference Evidence and Layout Measurement]] and duplicate [[Roblox UI Reference Capture Sheet Template]].

The planned functional and accessibility checks for the shop/index/settings target are in [[Shop Pet Index Settings Test Matrix]]; expand them with observed cases after the reference clip is captured.

For cross-system journey testing, pair [[Workflow - Integrate a Roblox Game Vertical Slice]] with [[Roblox Vertical Slice Integration Test Matrix]] and the applicable target-specific matrix; these plans remain unrun until a test build exists.

**Back:** Home







