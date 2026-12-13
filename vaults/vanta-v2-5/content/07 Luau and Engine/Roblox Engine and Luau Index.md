---
tags: [index, roblox, engine, luau]
updated: 2026-11-01
sources: []
---
# Roblox Engine and Luau Index

Practical references for the Roblox data model, Luau, client/server logic, persistence, physics, performance, and device support.

## Notes
- [[Roblox Data Model and Core Services]]
- [[Script Types and Execution Locations]]
- [[Client-Server Runtime and Authority]]
- [[Server Authority Model and Prediction]] — optional rollback/prediction simulation model and FPS compatibility notes
- [[Server Authority Camera State and FPS Aim]] — current camera API, replication timing, and server-side aim boundaries
- [[Server Authority Prediction Diagnostics]] — visualizer metrics, input drops, and prediction-radius checks
- [[Replication and Network Ownership]]
- [[Remote Communication Patterns]]
- [[Secure Client-Server Actions]]
- [[Server-Side Cheat Detection Signals]] — server-side heuristics, decoy remotes, and evidence-based response
- [[ModuleScripts and Startup Architecture]]
- [[Player Data Persistence Basics]]
- [[Session Locking and Shutdown Saves]]
- [[Profile Schema Versioning and Migration for Roblox]]
- [[DataStore Version History and Recovery]]
- [[Profile Migration Test Matrix]]
- [[Player Data Inventory and Removal]]
- [[Roblox Data Store Right to Be Forgotten Templates]]
- [[Player Data Removal Test Matrix]]
- [[Performance and Device Coverage]]
- [[Luau Types and Studio Debugging]]
- [[Physics, Assemblies, and Collision Filtering]] — current CanQuery/CanCollide behavior, Workspace collision groups, and raycast filtering
- [[Streaming and Large-World Replication]]

## Related workflows
- [[Workflow - Diagnose a Luau Script]]
- [[Workflow - Test Instance Streaming]]
- [[Workflow - Evaluate Server Authority for a Roblox FPS]]
- [[Workflow - Diagnose a Server Authority Test Run]]
- [[Workflow - Migrate a Roblox Player Profile Safely]]
- [[Workflow - Process a Roblox Player Data Removal Request]]
- [[Workflow - Configure Roblox RTBF Data Store Templates]]

The baseline data model, Luau, networking, persistence, physics, performance, and device topics are indexed above. Target-specific physics/network behavior remains a build-evidence question in the deferred test-build phase; add a new physics recipe when a concrete gap is identified.

**Back:** Home
