---
tags: [roblox, game-systems, quests, dailies, battle-pass]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/introduction-to-quest-design
  - https://create.roblox.com/docs/production/game-design/season-pass-design
  - https://create.roblox.com/docs/production/game-design/content-updates
  - https://create.roblox.com/docs/resources/feature-packages
---
# Quests, Dailies, and Season Passes

Quests give short, medium, or long-term goals; they can teach systems, add variety, provide rewards, and support narrative. Dailies should be short enough to fit one session/day. A season pass (battle pass) is a time-bounded progression track where missions award XP toward tiers and rewards. Roblox's design guidance recommends missions that connect to the experience's core loop and remain understandable and achievable. [Quest design](https://create.roblox.com/docs/production/game-design/introduction-to-quest-design) · [Season pass design](https://create.roblox.com/docs/production/game-design/season-pass-design)

## Quest record and progress

Define quest IDs, objective type, target count, reward, start/end window, and reset rule in versioned configuration. Save per-player progress and claim state. Gameplay systems should report trusted events to a server-side quest service; the client must not directly submit a completed count or grant its own reward. Make reward claiming idempotent so retries do not duplicate grants. See [[Secure Client-Server Actions]] and [[Player Data Persistence Basics]].

## Daily task mix

- Use tasks that exercise the game's actual systems, not unrelated chores.
- Mix categories and difficulty so different play styles have a reasonable option.
- Keep daily objectives short; put longer goals in weekly or season tracks.
- Communicate reset time, remaining time, progress, and reward clearly.
- Avoid making a daily mission require paid currency.

Roblox's season-pass guidance recommends variety, manageable missions, clear progress, and missions that do not require hard currency. [Season pass design](https://create.roblox.com/docs/production/game-design/season-pass-design)

## Season pass structure

Choose a season goal, duration, tier count, XP thresholds, rewards, free/premium tracks, and end-of-season handling. The official guide suggests one month and ten tiers as useful starting points, not universal requirements. Show progress and remaining time prominently. Make premium rewards match the effort and cost, award already-earned premium rewards when a free player upgrades mid-season, and define what happens to unclaimed rewards at season end. [Season pass design](https://create.roblox.com/docs/production/game-design/season-pass-design)

Roblox provides Missions, Season Passes, and Engagement Rewards feature packages that can be customized. They are implementation starting points; inspect the package and test its data flow before relying on it. [Feature packages](https://create.roblox.com/docs/resources/feature-packages)

**Back:** [[Game Systems Index]]
