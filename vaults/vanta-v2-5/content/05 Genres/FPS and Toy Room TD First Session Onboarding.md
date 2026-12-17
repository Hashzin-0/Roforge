---
tags: [roblox, onboarding, tutorial, fps, tower-defense]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# FPS and Toy Room TD First Session Onboarding

Roblox's onboarding guidance frames the first few minutes as the place to teach controls and the core loop, get to fun quickly, and leave players with a next goal. The target sequences below are proposed for the unbuilt FPS and tower-defense targets; they are not measured tutorials. [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding) · [Core loops](https://create.roblox.com/docs/production/game-design/core-loops)

## FPS first-session path

| Step | Player action | Teach | Advance when |
|---:|---|---|---|
| 1 | Enter menu and see primary Play action | One clear next action and the selected starter loadout | Player opens loadout or selects Play |
| 2 | Choose one available weapon/operator | Weapon role, ownership state, and how to equip | Server accepts valid catalog IDs |
| 3 | Use a safe practice target if the target mode supports it | Move, aim, fire, reload, and a server-confirmed hit | One accepted hit and reload state are observed |
| 4 | Deploy to the port match | Objective, route landmarks, minimap policy, and teammate cues | Server accepts deploy and HUD appears |
| 5 | Complete one combat decision | Cover, route choice, confirmed hit, and objective | Player has performed one meaningful match action |
| 6 | See death/respawn or elimination and the result/return path | What happens after a life ends and how to rejoin the loop | Server state reaches the correct post-death/result screen |

Keep practice optional if it delays a live match or the chosen mode does not support a safe target. Give one short contextual hint at the moment the control matters; show a dismiss/skip path and remember completion only after the player actually performs the action.

## Toy-room tower-defense first-session path

| Step | Player action | Teach | Advance when |
|---:|---|---|---|
| 1 | Enter the board and view chest, play-mat lane, and pillow-fort objective | Enemies follow the visible path toward the goal | Player starts or moves the camera to inspect the route |
| 2 | Open the placement shop and select Button Popper | Tower price, pad validity, and cancel action | Server accepts the first valid placement |
| 3 | Inspect range and target | Attack radius, target rule, and upgrade preview | Player closes or confirms the inspector |
| 4 | Start Wave 1 | Wave count, objective health, and the start control | Server transitions to Spawning |
| 5 | Watch one tower attack and an enemy defeat/leak | Towers act automatically; leaks harm the objective | First clear or leak event has a visible result |
| 6 | Spend an earned reward on an upgrade or second tower | Currency, upgrade effect, and the next wave choice | Server accepts one purchase or player skips |
| 7 | Start Wave 2 and reveal the next goal | The loop repeats and difficulty adds pressure gradually | Server records Wave 2 start |

Never advance a tutorial from a client-only click if the lesson is meant to teach a server-accepted placement, upgrade, reward, or wave transition. Let the player resume after interruption and provide a skip/replay entry point.

## Authoring and verification rules

- Trigger each prompt from a game state, not a fixed timer; do not cover the reticle, path, objective, or active controls.
- Keep instructions short and use the current input device's button image/text.
- Store only durable tutorial completion flags in the profile; keep the active tutorial step in round/session state.
- Test new and returning profiles, skip/resume, death/disconnect, touch, controller, reduced motion, and text readability.
- Measure completion and drop-off only after the relevant action is server-confirmed; compare funnel changes rather than assuming the tutorial helps retention.

Use [[Tutorials and Onboarding]], [[FPS Port Test Matrix]], [[Toy Room TD Test Matrix]], and [[Workflow - Self-Check a Roblox Build]].

**Back:** [[Genres Index]]
