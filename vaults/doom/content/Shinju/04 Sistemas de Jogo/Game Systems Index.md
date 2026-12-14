---
tags: [index, roblox, game-systems]
updated: 2026-11-01
sources: []
---
# Game Systems Index

System design, data flow, economy, progression, combat, AI, rounds, and multiplayer orchestration.

## Economy and progression
- [[Currency and Virtual Economy]]
- [[Shops and Purchase Handling]] — current server receipt patterns, product info, and purchase authority
- [[Personalized Robux Shop Product Cards]] — local-player effective prices, supported discount details, purchase states, and managed-price transfer policy
- [[Robux Shop Price Display Test Matrix]] — planned dynamic-price, receipt, transfer-policy, and responsive-card checks; all 26 unrun
- [[Roblox Purchase Receipt and Redeem Code Reward Delivery]] — PurchaseId-based grant persistence, experience-owned code claims, and gift boundaries
- [[Purchase Receipt and Redeem Code Test Matrix]] — planned receipt replay, datastore failure, code abuse, and gift cases; all unrun
- [[Paid Developer Product Gifts and Recipient Delivery]] — why current receipts cannot directly prove a selected recipient, plus payer-owned rewards and a policy-gated later trade
- [[Paid Gift Delivery Test Matrix]] — planned receipt, recipient-consent, paid-item-policy, and two-profile recovery checks; all unrun
- [[Roblox Platform Robux Transfers]] — Roblox-controlled user-to-user transfers, TransferRequestId, and paired sender/receiver receipts
- [[Robux Transfer Test Matrix]] — planned transfer eligibility, receipt idempotency, and profile-recovery checks; all unrun
- [[Globally Limited Reward Code Claims]] — durable quota reservations, per-profile claim markers, and recovery across independent keys
- [[Global Reward Code Claims Test Matrix]] — planned last-slot concurrency, ambiguous writes, expiry, release, and shard cases; all unrun
- [[Inventory Data Model and Equip Flow]]
- [[In-Experience Player Trading Protocol]] — proposed journaled trade lifecycle, paid-item and managed-price policy checks, and two-profile recovery invariants
- [[Player Trading Test Matrix]] — planned fault, security, paid-item/price-level policy, reconnect, and device checks; all 21 unrun
- [[Pets, Eggs, and Collection Indexes]]
- [[Paid Random Items and RNG Policy]] — odds disclosures, player-specific restrictions, and paid-item trading policy
- [[Upgrades and Rebirth Progression]]
- [[Quests, Dailies, and Season Passes]]
- [[Badges and Achievements]]

## Combat and encounters
- [[Combat, Hitboxes, and Guns]]
- [[Roblox Camera Modes and Field of View]]
- [[FPS Recoil Spread and Shot Contracts]]
- [[Server Authority Camera State and FPS Aim]] — synchronized camera input without transferring hit authority
- [[FPS Hit Timing and Bounded Lag Compensation]] — current-state hitscan, provisional feedback, and custom rewind tradeoffs
- [[Server-Validated Client-Proposed Hitscan Rays]] — optional client result claims with server geometry checks
- [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]] — separate weapon cadence, abuse budgets, bounded payloads, and application shot IDs
- [[FPS Shot Acknowledgments and Feedback Reconciliation]] — correlate provisional firing effects with server hit, ammo, and life state
- [[Minimap Coordinates and Marker Data]]
- [[Enemy AI and Pathfinding]]
- [[Toy Room TD Fixed-Lane Enemy Movement]] — server route distance, status-aware speed, and deterministic First/Last progress
- [[Toy Room TD Enemy Animation and Movement Sync]] — state-driven creature clips, server/client NPC playback, and cosmetic markers
- [[Wave Scheduling and Spawning]]
- [[Tower Defense Balance Math and Wave Budgeting]]
- [[Tower Defense Placement and Targeting]]
- [[Toy Room TD Placement Preview Visual Recipes]] — proposed local ghost, Highlight state colors/labels, pad marker, and server-response boundaries
- [[Toy Room TD Tower Range Visualization Recipes]] — proposed selected-tower range ring values, color/depth alternatives, and their tradeoffs
- [[Toy Room TD Camera and Placement Input]] — perspective/orthographic board-fit estimates, bounded inspection, cross-device actions, and placement-ray alignment
- [[Tower Target Acquisition Cadence and Spatial Query Budgets]] — server candidates, deterministic priority, and measured scan cadence
- [[Tower Defense Attack Effects and Status Rules]] — server damage, splash, slow expiry/stacking, and support auras
- [[Toy Room TD Tower Upgrade Progression and Data Contract]] — proposed per-level target stats, server-owned costs/results, and selected-panel fields
- [[Toy Room TD Targeting Mode and Priority Contract]] — proposed per-tower modes, stable route/health/distance priorities, and inspector outcomes
- [[Toy Room TD Toy Train Aura Membership and Feedback]] — server membership revisions, affected-tower feedback, and selected Train panel state
- [[Toy Room TD Leak and Objective Damage Feedback]] — one server terminal transition per leak and revisioned objective health
- [[Toy Room TD Objective Failure and Result Ordering]] — objective-zero terminal result, wave-reward gate, and same-update ordering
- [[Toy Room TD Lobby, Ready, and Session Lifecycle]] — session start validation, roster phases, departure cleanup, and result return
- [[Server-Owned Projectile Simulation and Client Presentation]] — server collision/impact, client cosmetics, and projectile model tradeoffs
- [[Tower Defense Projectile Arc and Aiming Recipes]] — constant-gravity trajectories, target lead, and curved-path collision sampling
- [[Tools, Abilities, and Cooldowns]]

## Multiplayer and score
- [[Leaderboards and Ordered Data Stores]]
- [[Vehicles and Network Ownership]]
- [[Rounds, Intermissions, and Match State]]
- [[Lobbies and Matchmaking]]
- [[MemoryStore for Matchmaking and Temporary State]]
- [[Cross-Server Messaging]]
- [[Matchmaking and Cross-Server Test Matrix]]
- [[Tutorials and Onboarding]]

## Player communication and safety
- [[TextChatService Architecture]]
- [[TextChatService Channels Commands and Delivery]]
- [[Filter User-Generated Text]]
- [[Roblox Ban API and Moderation Lifecycle]]
- [[Ban Policy, User Messages, and Appeals]]
- [[Proportionate Moderation Consequences]]
- [[Server-Side Cheat Detection Signals]] — server heuristics, honeypots, confidence, and response sequencing
- [[Open Cloud User Restrictions for Roblox Moderation]]
- [[Roblox Moderation Test Matrix]]

## Studied packs
- [[Reference Breakdown - Movement, Flight, Water, Fishing and Ability Packs]] — flight spring recipe, dash/slide/wall-run, ocean buoyancy, fishing loop; **WaterSystemV5 and TraversalSystemV1 contain server backdoors**
- [[Reference Breakdown - Gun Kits, Movement and Vehicle Systems]] — ACS/AGS/TA gun tuning, slide, parkour, Wind Breathing, A-Chassis tunes; **ACSM has a friend-gated server backdoor + Discord beacon**
- [[Reference Breakdown - TikTok Roblox Dev Clips (Nov 2026)]] — combat test panel, moveset state list, directional duel indicator, genre trends (food-fight FPS, raft escape), AI map/cutscene prompt formulas
- [[Reference Breakdown - Smash Eggs for Animals Game]] — full simulator economy (x10 per rarity, hammer curve, weight multiplier), runtime mutation tint, server-checked hits; hardcoded strangers as admins
- [[Reference Breakdown - Social, Admin, Tag and Chat Systems]] — 14 admin/team/tag/chat packs: name-based admins, unfiltered broadcasts, tag-on-server pattern, safe chat-tag script

## Related workflows
- [[Roblox Vertical Slice Integration Test Matrix]]
- [[Workflow - Preflight a Roblox Tower Defense Balance Pass]]
- [[Workflow - Profile and Tune Tower Target Acquisition]]
- [[Workflow - Verify Tower Defense Attack Effects]]
- [[Workflow - Build and Tune Toy Room TD Tower Upgrades]]
- [[Workflow - Configure and Verify Toy Room TD Target Modes]]
- [[Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback]]
- [[Workflow - Build and Verify Toy Room TD Leak Feedback]]
- [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]]
- [[Workflow - Build and Verify Toy Room TD Session Lifecycle]]
- [[Workflow - Build and Verify a Server-Owned Projectile]]
- [[Workflow - Tune a Tower Defense Projectile Arc]]
- [[Workflow - Implement and Verify the Toy Room TD Camera]]
- [[Workflow - Build and Verify Toy Room TD Enemy Movement]]
- [[Workflow - Author and Verify Toy Room TD Enemy Animations]]
- [[Workflow - Implement a Server-Authoritative Shop]]
- [[Workflow - Configure and Verify In-Experience Text Chat]]
- [[Workflow - Filter Player-Authored Text Safely]]
- [[Workflow - Implement a Server-Authorized Ban Flow]]
- [[Workflow - Review a Ban Appeal and Reverse a Restriction]]
- [[Workflow - Evaluate Server Authority for a Roblox FPS]]
- [[Workflow - Diagnose a Server Authority Test Run]]
- [[Workflow - Choose and Test an FPS Hit-Time Policy]]
- [[Workflow - Validate a Client-Proposed Hitscan Ray]]
- [[Workflow - Create and Award a Roblox Badge]]
- [[Workflow - Build a Cross-Server Matchmaking Queue]]
- [[Workflow - Publish Cross-Server Events with MessagingService]]

The baseline system recipes are indexed above. Target-specific integration and measured client/server evidence remain deferred in the backlog. Add new system research when a concrete gap is identified by a target review or test result.


## Game teardowns (2026-11-02, ripped places studied via /digest; slideshows in `Game Teardowns/<Game>/`)
- [[Reference Breakdown - BOSS Huss Valley]] - Implementation + Replication slideshows
- [[Reference Breakdown - Steal An Egg]] - Implementation + Replication slideshows
- [[Reference Breakdown - Catch an egg]] - Implementation + Replication slideshows
- [[Reference Breakdown - Steal a Brainrot]] - Implementation + Replication slideshows
- [[Reference Breakdown - Grow a Garden New Players]] - Implementation + Replication slideshows
- [[Reference Breakdown - Trick or Treat]] - Implementation + Replication slideshows
- [[Reference Breakdown - STEAL PRESENTS]] - Implementation + Replication slideshows

**Back:** Home
