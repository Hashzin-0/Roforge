---
tags: [workflow, roblox, onboarding, tutorial]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/game-design/onboarding-techniques
  - https://create.roblox.com/docs/production/analytics/get-started
---
# Workflow - Design a First-Session Tutorial

## Goal

Teach a new player the core loop through short actions, then measure where the onboarding succeeds or loses players.

## Tools

- New-player journey map
- In-game prompts and control icons for mouse, touch, and gamepad
- Tutorial progress saved through the server data layer
- Funnel analytics and playtest observation

## Steps

1. **Name the first fun moment.** Identify the first action that shows the game's value. **Done when:** it can be reached in a few simple steps from spawn.
2. **List only essential actions.** Teach movement, interaction, and the core objective. Move advanced features to contextual hints. **Done when:** every tutorial step is required for the first meaningful play loop.
3. **Write action-first steps.** Prompt one action, wait for the server-confirmed event, then show feedback. **Done when:** the player learns by doing and can skip or recover from a missed hint.
4. **Persist progress.** Save completed step IDs and make tutorial rewards idempotent. **Done when:** rejoin does not repeat completed steps or duplicate rewards.
5. **Observe new players.** Watch where players hesitate, leave, or ask for help; segment by device. **Done when:** each confusing step has a recorded observation.
6. **Measure and iterate.** Track join, first action, first reward, and first completion. Change one step at a time and compare cohorts or experiments. **Done when:** a measured outcome supports keeping or revising the change.

## Quality checks

- The tutorial explains the goal as well as the controls.
- Prompts fit mobile, PC, and console inputs.
- Advanced information appears when relevant, not all at once.
- Tutorial completion does not grant a duplicated reward.

## Pitfalls

- Long dialogue before the player can move or act.
- Treating analytics drop-off as proof of the cause.
- Making a tutorial step depend on an unvalidated client report.
- Showing control labels for the wrong primary input.

## Lessons from tests


**Back:** [[Workflow Index]]
