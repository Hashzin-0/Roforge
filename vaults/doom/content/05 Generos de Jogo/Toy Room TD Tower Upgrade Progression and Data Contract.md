---
tags: [roblox, tower-defense, toy-room, target-build, upgrades, balance, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
---
# Toy Room TD Tower Upgrade Progression and Data Contract

This is a proposed Version A upgrade table for [[Toy Room Tower Defense Target]]. The target already proposes a three-level cap and upgrade prices of 70 coins and 120 coins. The per-level stats and effect rules below fill in missing inspector data; they are not approved, balanced, or tested. Keep [[Tower Defense Balance Math and Wave Budgeting]] and the actual [[Toy Room TD Test Matrix]] results as the release gate.

## Version A level table (proposal)

Level 1 repeats the current target roster. L1→L2 costs 70 coins, and L2→L3 costs 120 coins, matching the target's proposed two-step price list. A level-3 tower has no further upgrade price. Placement costs, initial currency, kill rewards, clear rewards, and 12-tower limit remain as in the target; no refund or selling mechanic is added.

| Tower / stable ID | Level | Build cost | Damage and attack interval | Range / effect | Nominal single-target DPS | Display the next-level change |
|---|---:|---:|---|---|---:|---|
| Button Popper / `TOWER_BUTTON_POPPER` | 1 | 50 | 6 damage / 0.45 s | 18 studs | 13.33 | To L2: damage 6→8; interval and range stay the same |
|  | 2 | — | 8 / 0.45 s | 18 studs | 17.78 | To L3: damage 8→11; interval and range stay the same |
|  | 3 | — | 11 / 0.45 s | 18 studs | 24.44 | Max level |
| Block Lobber / `TOWER_BLOCK_LOBBER` | 1 | 80 | 24 damage per target / 1.5 s | 20-stud range; 5-stud radius | 16.00 | To L2: damage 24→30 and radius 5→5.5 studs |
|  | 2 | — | 30 / 1.5 s | 20-stud range; 5.5-stud radius | 20.00 | To L3: damage 30→38 and radius 5.5→6 studs |
|  | 3 | — | 38 / 1.5 s | 20-stud range; 6-stud radius | 25.33 | Max level |
| Bubble Blower / `TOWER_BUBBLE_BLOWER` | 1 | 65 | 3 damage / 0.8 s | 18 studs; 20% slow for 1.5 s | 3.75 | To L2: damage 3→4 and slow duration 1.5→1.75 s |
|  | 2 | — | 4 / 0.8 s | 18 studs; 20% slow for 1.75 s | 5.00 | To L3: damage 4→5, slow 20→25%, duration 1.75→2 s |
|  | 3 | — | 5 / 0.8 s | 18 studs; 25% slow for 2 s | 6.25 | Max level |
| Toy Train / `TOWER_TOY_TRAIN` | 1 | 110 | No damage | 16-stud aura; 1.15 attack-rate multiplier | 0 | To L2: aura 16→18 studs and multiplier 1.15→1.20 |
|  | 2 | — | No damage | 18-stud aura; 1.20 attack-rate multiplier | 0 | To L3: aura 18→20 studs and multiplier 1.20→1.25 |
|  | 3 | — | No damage | 20-stud aura; 1.25 attack-rate multiplier | 0 | Max level |

The DPS column is the arithmetic `damage ÷ interval` for one target only. It omits Block Lobber's actual number of splash targets, Bubble Blower's extra route exposure, Toy Train's supported towers, range uptime, retarget delay, and discrete attack timing. Those omissions mean the table cannot establish balance. Rounding is for display only; preserve numeric values in server data.

## Effect and formula rules to test

- **Damage:** the server reads the current level's damage from the tower definition. No client-supplied damage is accepted. The attack-effects note remains authoritative for attack IDs, target validation, damage timing, and exactly-once resolution.
- **Attack interval:** define the Train field as a rate multiplier, not a percent interval reduction. Proposed calculation: `EffectiveInterval = BaseInterval / MaxApplicableRateMultiplier`. Thus 1.15 rate means about `0.8696 ×` the base interval, not `0.85 ×`. Record the final chosen formula in the target decision register.
- **Train eligibility and overlap:** proposed recipient set is Popper, Lobber, and Bubble Blower; the Train does not buff itself. When multiple Trains overlap, use the highest active multiplier and never add or multiply two Train values. Recompute from base stats and the current aura set when a tower is placed, upgraded, removed, or changes membership. The general attack-effects guide lists these as decisions; this target rule is still untested.
- **Block Lobber:** proposed radius is level-specific; each eligible enemy within the server-selected impact radius receives the current level's flat per-target damage once per attack ID. Keep projectile travel, target snapshot, falloff, and any maximum-target cap as explicit decisions in [[Tower Defense Attack Effects and Status Rules]] before implementation; this table does not silently settle them.
- **Bubble slow:** store slow fraction and expiry separately from base movement speed. Proposed same-source reapplication refreshes that source's expiry; concurrent sources do not stack, and movement uses the strongest active slow. Derive `EffectiveSpeed = BaseSpeed × (1 - AppliedSlow)` from base speed, then recompute when a source is applied or expires. This is one test candidate among the policies in [[Tower Defense Attack Effects and Status Rules]], not a Roblox default.
- **Upgrade atomicity:** determine the current tower level, canonical next cost, owner, round phase, balance, and maximum level on the server. Debit currency and increment level as one protected decision; a failed or duplicate request must not charge or level twice.

## Server and client data contract

Keep configuration and live placed-tower state separate. A definition is keyed by stable tower ID and contains `BuildCost`, `MaxLevel = 3`, `StatsByLevel[1..3]`, and `UpgradeCostFromLevel[1] = 70`, `[2] = 120`. A placed tower keeps server-owned `TowerInstanceId`, `TowerId`, `OwnerUserId`, `PadId`, `Level`, and a monotonically increasing `StateRevision`. Derived attack interval, slow state, aura membership, and damage always come from server definitions and current server state. Save these values in a manifest/decision record; do not bind to catalog row order.

The client may send only the placed `TowerInstanceId`, a unique bounded `RequestId`, and optionally the level it believes it is upgrading from. It must not send a price, damage, interval, range, radius, slow amount, aura multiplier, owner, or replacement tower state. On every request, validate the type/shape and size of the payload, then independently check that the tower exists, belongs to the requesting player under the chosen ownership rule, can be upgraded in the current round phase, has the expected current level, is below level 3, and has enough server currency. Rate-limit repeated input. Roblox security guidance requires validating client-triggered game-state changes, while RemoteEvents support one-way request and server-to-client response messages. [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Remote events](https://create.roblox.com/docs/scripting/events/remote)

Send a result with `RequestId`, `TowerInstanceId`, `Outcome`, `ReasonCode` when rejected, the authoritative `Level`, `StateRevision`, and current `UpgradeCost` or a `MaxLevel` flag. The selected panel shows current stats, the next level's exact changed fields and price, pending state, and a readable rejection reason. Use [[Toy Room TD Selected Tower Inspector Visual Recipes]] for current/next comparison layout, the full-versus-changed-fields display options, and responsive inspector states. After acceptance, update the panel only from authoritative state. Roblox does not guarantee the order of attribute/property replication relative to a RemoteEvent; use a revision or re-read the authoritative replicated tower record so an older response cannot roll back a newer panel state. [Attributes and replication order](https://create.roblox.com/docs/scripting/attributes) · [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton)

## Balance and unresolved choices

The proposed progression raises tower output by different amounts to preserve distinct jobs: Popper raises direct damage, Lobber raises per-target damage and radius, Bubble improves damage/slow uptime, and Train improves coverage/support rate. These are design intentions only. Run the full 15-wave economy and combat matrix with the existing 160 starting coins, purchase prices, kill/clear rewards, 12-tower cap, and upgrade costs. Record which level each tower reaches, what players give up to afford an upgrade, enemy leaks, clear time, and any crowd-control or aura uptime. Do not tune one tower in isolation from the other three.

Still unresolved until a decision or test: whether only a tower's owner may upgrade it in cooperative rounds; whether upgrades are available during active waves; whether Bubble Blower's weaker application refreshes a stronger active slow; the final Train recipient and overlap policy; Block Lobber splash target cap/falloff/snapshot; and whether the Version A price schedule creates meaningful purchase choices on each wave. Link resolutions to [[Roblox Target Decision Register Template]].

All values and effect policies here are proposals. The current target's base stats and prices are copied as-is; all level-2/3 values, formulas, and UI states need owner review and later balance/device testing. Use [[Workflow - Build and Tune Toy Room TD Tower Upgrades]], [[Toy Room TD Test Matrix]], [[Toy Room TD Asset Cutlist]], and [[Toy Room TD HUD and Tower Panel Layout]]. No combat code or Studio data has been changed.

**Back:** [[Genres Index]]
