---
tags: [roblox, game-feel, rewards, ui, progression]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/animation
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Number Pop-Ups and Reward Reveals

Use a number pop-up to answer three questions: what changed, by how much, and where the value went. A floating `+25` is not enough if the player cannot connect it to a coin pickup, quest, or wallet total. UI animation can transition a label or bar between states; keep the final value readable after the motion ends. [UI animation](https://create.roblox.com/docs/ui/animation)

## Number feedback

- Pair the amount with an icon or short source label when there may be several reward types.
- Anchor the pop-up near the pickup or action, and update the persistent HUD value as well.
- Use a consistent sign and visual treatment for gains, costs, and losses.
- Queue or combine rapid small rewards so labels do not pile into an unreadable cloud.
- Keep the reward text large enough for the target screen; do not communicate value using color alone.

## Reward reveal sequence

1. Confirm the server accepted the reward or inventory change.
2. Identify the reward and its amount.
3. Add a short motion or sound accent proportional to the reward's significance.
4. Update the durable wallet, quest, collection, or progression display.
5. Leave the new state visible long enough to read and provide a clear dismissal for optional detail panels.

Roblox onboarding guidance recommends showing progression and joyful moments such as reward animations to new players. Keep the reward sequence brief enough that it does not block the next action. [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding)

See [[Currency and Virtual Economy]], [[HUD Layout Recipes]], and [[Workflow - Design a First-Session Tutorial]].

**Back:** [[Game Feel and Polish Index]]
