---
tags: [workflow, roblox, game-systems, badges, achievements]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/badges
  - https://create.roblox.com/docs/reference/engine/classes/BadgeService
  - https://create.roblox.com/docs/cloud-services/data-stores
---
# Workflow - Create and Award a Roblox Badge

## Goal

Create a platform badge for a real in-game milestone and award it safely from server-owned progress.

## Tools

- Creator Dashboard badge editor (for a future authorized build)
- `BadgeService` and a server Script
- [[Badges and Achievements]], [[Roblox Asset Manifest Template]], and [[Workflow - Self-Check a Roblox Build]]

## Steps

1. **Define the player goal.** Write the milestone, server-observable proof, eligibility, repeat policy, and player-facing description. Decide whether the badge is optional recognition or part of an actual in-game achievement. **Done when:** the trigger cannot be completed solely by a client claim.
2. **Separate profile rewards from platform awards.** Add an internal stable achievement key and idempotent reward grant to the player-data contract. Keep Roblox badge state as a separate platform award. **Done when:** retrying a badge API call cannot duplicate currency, inventory, or progression.
3. **Create the badge.** Use the experience's Creator Dashboard, select a clear title/description, and upload a 512×512 icon composition with its subject inside the circular crop area. **Done when:** the badge is enabled, associated with the correct experience, and its ID is recorded in the asset manifest.
4. **Implement the server trigger.** At the authoritative completion event, verify the player and achievement conditions, atomically save the internal completion/reward state, then call `GetBadgeInfoAsync()` and check `IsEnabled`. **Done when:** invalid, duplicate, and client-only completion requests cannot award the reward.
5. **Award safely.** Call `AwardBadgeAsync()` from a server Script inside `pcall()`. Check both whether the call succeeded and whether its returned boolean is true. Log a bounded error code and retry later without rerunning the reward grant. **Done when:** network failure, disabled badge, and already-owned badge outcomes produce safe and distinct states.
6. **Show truthful feedback.** Tell the client the server-confirmed achievement result; show platform award success only after the API returns true. **Done when:** UI never claims a badge was granted based only on a button press or optimistic animation.
7. **Verify in the published client.** Exercise the real connected-player flow in the correct experience and place, then check the player's badge profile and the internal achievement record. **Done when:** screenshots, Output, build revision, and remaining failure cases are recorded. Studio-only simulation is not proof that the platform badge was awarded.

## Quality checks

- Award code runs on the server and reads the current connected Player.
- Badge is enabled and belongs to a place in the correct experience.
- `pcall()` covers the yielding API calls, and the boolean return is checked.
- In-game rewards have their own persistent idempotency key.
- Icon crop, player-facing description, and completion trigger agree.

## Pitfalls

- Using a client remote argument to prove the player earned a badge.
- Treating a badge API error as a reason to grant the reward again.
- Treating profile badge ownership as permanent in-game progression state.
- Awarding badges to offline users or from a client script.
- Forgetting that the uploaded icon is cropped to a circular shape.

## Lessons from tests


**Back:** [[Workflow Index]]
