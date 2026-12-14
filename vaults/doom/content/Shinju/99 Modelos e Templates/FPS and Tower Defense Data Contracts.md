---
tags: [roblox, template, data-model, fps, tower-defense]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/attributes
---
# FPS and Tower Defense Data Contracts

This note proposes a minimal boundary between durable player profile, server-only match state, and replicated client read models for the two target games. It is a design scaffold, not a Roblox schema or an implemented save format. Keep the server authoritative for valuable and competitive state; replicate only what each client needs. [Client-server model](https://create.roblox.com/docs/projects/client-server) · [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

## FPS data areas

| Data area | Owner | Suggested fields | Lifetime and rules |
|---|---|---|---|
| Player profile | Server persistence service | SchemaVersion, UnlockedWeaponIds, EquippedWeaponId, UnlockedOperatorIds, EquippedOperatorId, owned cosmetic IDs, durable settings | Across sessions; validate every ID against current catalog before applying |
| Match snapshot | Server match service | RoundId, ModeId, Phase, PhaseStartTime, MapId, team roster IDs, score/objective state, result | Current round only; server changes phase, clients render a projection |
| Player life state | Server combat service | PlayerId, CharacterGeneration, health, alive/dead, spawn/life number | Current life only; clear on death, respawn, disconnect, or round cleanup |
| Weapon catalog | Server configuration | WeaponId, fire cadence, range, damage, magazine/reload, allowed mode, animation/effect IDs | Server reads authoritative values; clients receive only fields needed for presentation |
| Operator catalog | Server configuration | OperatorId, presentation mode, allowed mode/team, unlock rule, portrait/model asset IDs, optional AbilityIds | Server validates selection and resolves abilities; client receives presentation-safe data only |
| Shot request/result | Client request plus server validation | RequestId, weapon ID, origin/aim under bounded rules; result accepted/rejected, ammo, hit result | Transient; reject stale, forged, duplicate, out-of-cadence, and out-of-state requests |

Do not let the loadout UI write EquippedWeaponId or match result directly. The UI sends an intent; server validates and returns the accepted projection. Keep transient round score separate from durable career stats and reward grants.

## Tower-defense data areas

| Data area | Owner | Suggested fields | Lifetime and rules |
|---|---|---|---|
| Player profile | Server persistence service | SchemaVersion, unlocked tower IDs, durable cosmetics, tutorial completion, settings | Across sessions; validate version and catalog IDs |
| Round snapshot | Server wave director | RoundId, Phase, WaveNumber, spawn queue state, living enemy count, objective health | Current round only; clients never complete a wave |
| Match economy | Server round service | Starting balance, current run currency, granted rewards, spend ledger | Current round; separate from persistent wallet unless the design explicitly saves a reward |
| Placed tower | Server placement/combat services | TowerInstanceId, TowerId, owner, pad/cell ID, level, target mode, current attack target | Round only; validate pad, cost, level, and target mode on the server |
| Tower/enemy catalog | Server configuration | Stable IDs, cost/health/speed, range/attack cadence/damage, upgrade fields, animation/effect IDs | Static configuration; client receives a presentation-safe subset |
| Placement/upgrade request | Client intent, server result | TowerId, pad ID or bounded transform, selected instance ID, requested level | Transient; reject occupied, out-of-bounds, unaffordable, stale, or duplicated requests |

Run currency and durable wallet must be separate fields. Grant durable rewards only after the server records a completed result, and make the grant idempotent. See [[Player Data Persistence Basics]], [[Session Locking and Shutdown Saves]], [[Tower Defense Placement and Targeting]], and [[Workflow - Implement a Server-Authoritative Shop]].

## Shared validation and migration rules

- Use stable internal IDs from [[Roblox Asset Manifest Template]]; asset IDs and display names are not gameplay authority.
- Store a schema version and validate loaded fields, ranges, types, and catalog references before use.
- Use static durable player-key patterns that contain the user ID, such as `Player_{UserId}`, so supported records can be inventoried and matched by [[Roblox Data Store Right to Be Forgotten Templates]]. Associate the correct user ID with engine writes where supported, and include every key pattern in [[Player Data Inventory and Removal]]; association metadata does not discover arbitrary keys by itself.
- Define an ordered migration and compatibility window for each schema change. A future or corrupt profile must fail closed; follow [[Profile Schema Versioning and Migration for Roblox]] and track the release in [[Roblox Profile Migration Plan Template]].
- Avoid writing every frame; save on meaningful durable transitions and follow the vault's session-lock/shutdown-save workflow.
- Replicate a client read model rather than the entire profile or every server-only configuration.
- Include request IDs or round/life generations where stale or duplicate work could apply twice.
- Record migration behavior and recovery if profile load fails; never silently replace a valid profile with empty defaults after an error.

Use this scaffold with [[Roblox Feature Contract Template]] and the FPS/TD workflows. The final field list must match the selected game mode and tested Studio behavior.

**Back:** [[Templates Index]]
