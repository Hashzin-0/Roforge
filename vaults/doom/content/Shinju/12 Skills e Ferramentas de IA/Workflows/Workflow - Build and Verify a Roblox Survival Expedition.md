---
tags: [roblox, workflow, survival, expedition, inventory, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Roblox Survival Expedition

## Goal

Build one survival loop from preparation through a safe return or loss, then verify authoritative inventory, threats, persistence, co-op, accessibility, and pacing. Use [[Survival]] and [[Survival Test Matrix]]. All durations, loss rules, and resource values are proposals until tested.

## Tools

- Roblox Studio server, client, multi-client, device, and network simulation modes
- [[Survival]], [[Survival Test Matrix]], and [[Workflow - Greybox and Validate a Roblox Map]]
- [[Inventory Data Model and Equip Flow]], [[Secure Client-Server Actions]], [[Enemy AI and Pathfinding]]
- [[Player Data Persistence Basics]], [[Workflow - Migrate a Roblox Player Profile Safely]]
- [[Gamepad and Console UI Navigation]], [[Workflow - Verify Gamepad UI Navigation]]
- Server/client logs, Output, session/reward ledger, screenshots, and target decision register

## Steps

1. **Choose the format.** Select hazard round, extraction trip, persistent world, or shelter defense; record the first-session goal and party size. **Done when:** the core loop and open decisions are in the target register.
2. **Define risk.** List temporary items, banked progression, purchased entitlements, death/abandon behavior, revive, extraction eligibility, loss, and rewards. **Done when:** the player sees what is at risk before leaving camp and every terminal path has one outcome.
3. **Limit resources.** Choose the smallest set for one gather/use/craft/return decision; define capacity, item identity, action, and persistence. **Done when:** every item has a meaningful use and no action trusts a client balance or instance.
4. **Design one route and threat.** Block camp, objective/resource, warning/escape threat, recovery point, and extraction. **Done when:** a first-time player can identify the next action and see a valid return route.
5. **Write session state.** Define SessionId, roster, generation, phase, player status/inventory, pickup identity, extraction, disconnect, rejoin, and result. **Done when:** stale/duplicate requests and each join/departure phase have expected server responses.
6. **Validate server actions.** Check range, phase, item ID, capacity, ingredients, cooldown, damage, revive, extraction, and reward. **Done when:** a client cannot claim loot, craft for free, decide its own outcome, or duplicate a result.
7. **Build the screen path.** Add preparation, expedition HUD, inventory/craft, danger, downed/rescue, extraction, defeat/results, and cleanup. **Done when:** every phase and pending/error state works on phone, desktop, and controller.
8. **Separate session from profile.** Keep live world state server-scoped; save durable unlocks and banked rewards through a versioned server data layer. **Done when:** schema, commit points, retry/error behavior, duplicate-grant prevention, and separate test data are documented.
9. **Run SURVIVAL cases and tune pacing.** Test solo/co-op, devices, first-time route, loss boundary, and shorter/longer timing conditions. **Done when:** each run has build revision, mode, evidence, and result; unrun rows remain planned.
10. **Review fairness and signals.** Inspect offers, progression, loss/revive policy, return behavior, and server-confirmed analytics. **Done when:** paid value is clear, no hidden pay-to-avoid-loss advantage exists, and metrics avoid unnecessary data.

## Quality checks

- The loss rule appears before entry and in Results.
- Session IDs separate active expedition state from persistent profile data.
- Pickups, craft, damage, revive, extraction, loss, reward, and profile commit are server-validated and duplicate-safe.
- Party size, late join, disconnect, downed, last player, and rejoin rules are explicit.
- Threat warning, escape route, consequence, and recovery are visible from the actual camera.
- Touch, mouse/keyboard, and gamepad complete the first loop accessibly.
- Pacing and resource values are measured or labelled proposed.
- Analytics is sparse and reviewed only in a supported published test.

## Pitfalls

- Assuming every survival game needs hunger, thirst, crafting, building, PvP, or permanent loss.
- Adding a meter that only drains and has no readable recovery choice.
- Hiding loss rules until defeat or selling protection from an unclear penalty.
- Letting clients award pickups, use items, damage, revive, extract, or grant currency.
- Saving temporary session state on every update or trusting a rejoin snapshot from the client.
- Leaving extraction ambiguous when teammates leave, are downed, or arrive late.
- Using danger cues that are hard to see on phone or absent when muted.
- Calling the candidate 4–8 minute first trip balanced before measuring completion and return.

## Lessons from tests

**Back:** [[Workflow Index]]

