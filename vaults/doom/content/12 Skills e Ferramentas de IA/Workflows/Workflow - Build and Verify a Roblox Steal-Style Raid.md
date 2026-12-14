---
tags: [roblox, workflow, steal-style, multiplayer, security, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Roblox Steal-Style Raid

## Goal

Build a compact raid in which players understand the target, risk, counterplay, carry, cash-out, and loss before they commit. Threat timing, route values, and rewards remain hypotheses until tested. Start with [[Steal-Style Games]] and [[Steal-Style Test Matrix]].

## Tools

- Roblox Studio server/client, multi-client, device-emulator, network simulation, and controller testing modes
- [[Steal-Style Games]], [[Steal-Style Test Matrix]], [[Secure Client-Server Actions]]
- [[Inventory Data Model and Equip Flow]], [[Player Data Persistence Basics]], [[Lobbies and Matchmaking]]
- [[Workflow - Greybox and Validate a Roblox Map]], [[Workflow - Self-Check a Roblox Build]]
- Versioned map, RaidId/RunId, item/ownership/result IDs, server logs, screenshots, profile/test data, and decision register

## Steps

1. **Choose the raid format.** Select solo, co-op extraction, counter-raid, timed run, or progressive risk; define what value is secured by cashing out. **Done when:** a short loop statement and first-session goal identify the target, return point, loss, and open choices.
2. **Define roles and permissions.** Write owner, visitor, thief, teammate, defender, and spectator permissions for each phase. **Done when:** a role/state table settles target access, protection, late join, disconnect, and rejoin outcomes.
3. **Greybox the route and bases.** Place one readable target, alternate approach/return options, boundary, defender action, safe route, and deposit point. **Done when:** a new player can identify target value, route, counterplay, and escape from the actual camera on supported devices.
4. **Create stable world and run identities.** Assign RaidId, RunId, TargetId, item instance ID, ownership revision, action/request ID, deposit result, and profile revision. **Done when:** replacement/reset/rejoin cannot confuse a stale target or duplicate carried object.
5. **Implement server-authoritative state transitions.** Validate phase, alive status, owner permission, distance, target revision, carry capacity, limits, map generation, and current protection on the server. **Done when:** spoofed remotes, prompts, touches, and repeated actions cannot claim, move, or deposit a reward.
6. **Settle theft and recovery races.** Serialize pickup against other claimants; define owner leave/reset, death/drop, rescue, timeout, target restoration, and deposit persistence behavior. **Done when:** every path resolves to one owner, one carried/dropped state, and one terminal result.
7. **Build the screens and action cues.** Add hub, preparation, target selection, raid HUD, carry state, intercept/recovery, return/deposit, failure, results, and rejoin surfaces. **Done when:** value, risk, next action, return route, and loss/result are visible before and after each commit.
8. **Add accessible input and feedback.** Bind select, interact, defend, retreat, deposit, and menu for touch, desktop, and controller; pair audio alarms with visual cues. **Done when:** text, contrast, color, sound, reduced-motion, safe-area, and focus checks leave the full first run usable.
9. **Run STEAL cases and inspect analytics.** Execute [[Steal-Style Test Matrix]] with build/map revision, client/server mode, party, network conditions, request IDs, and evidence; use custom analytics only in a supported published experience. **Done when:** each case has actual evidence or remains clearly planned/unrun.
10. **Tune protection, risk, and offers.** Compare route choices, carry effects, cash-out versus continue, defense counterplay, losses, and next-run behavior; review product descriptions. **Done when:** each changed value has a measured reason, open defects are recorded, and the next experiment is specific.

## Quality checks

- A target has one authoritative ownership/carry state across bases, raid, rejoin, and cleanup.
- Target selection shows a route, reward range, protection status, and known loss rule.
- The carrier has a readable next choice, counterplay, and accessible way to cash out.
- No client-controlled physics, prompt, touch event, remote, or timer can create an accepted theft/deposit/reward.
- Pickup, drop, rescue, deposit, target reset, player departure, and rejoin use stable revisions and exactly-once results.
- Persistent home ownership is separate from temporary raid state and recovers after a save failure.
- Touch, desktop, and controller can complete the loop with non-audio and non-color cues.
- Pacing, carry penalties, protection, payout, and store effects remain proposals until playtested.
- Every test records build revision and evidence; analytics are checked only on an eligible published experience.

## Pitfalls

- Making a successful theft immediately end in an unexplained second random penalty instead of a player choice.
- Allowing two players to own the same target after a simultaneous pickup or reconnect.
- Trusting the client position, Touched event, or ProximityPrompt settings as proof of range.
- Letting an owner leave or reset a base without invalidating stale target/item IDs.
- Making a carried reward impossible to return or creating a safe zone that erases every meaningful risk.
- Hiding route boundaries, return exits, carry effects, or protection status in decoration.
- Selling a protection or stealing advantage that removes all defender counterplay without testing its effect.
- Calling a raid fair based only on solo desktop play rather than latency and multi-client evidence.

## Lessons from tests

**Back:** [[Workflow Index]]
