---
tags: [roblox, game-systems, leaderboards, data-stores]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/players/leaderboards
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/data-storage/create-leaderboard
---
# Leaderboards and Ordered Data Stores

Use `leaderstats` for session rankings in Roblox's built-in PlayerList. The folder must be named exactly `leaderstats` in lowercase and parented to the `Player`. Persistent Friends/Global rankings use an ordered data store with a numeric score per user. [Leaderboards](https://create.roblox.com/docs/players/leaderboards)

## Pick the right ranking store

- **Session-only:** keep the current round or server ranking in memory and expose it through `leaderstats`.
- **Persistent global/friend ranking:** use `DataStoreService:GetOrderedDataStore()`, with a stable key such as the player's `UserId` string and a numeric score.
- **Rich profile data:** keep it in a standard data store; use an ordered store only for sortable numeric ranking values.

The Creator Hub leaderboard flow registers the ordered store in Creator Hub, enables the leaderboard, then tests Friends and Global views with players who already have entries. Data-store calls can fail and have budgets, so wrap them in `pcall()` and avoid writing every frame. [Leaderboards](https://create.roblox.com/docs/players/leaderboards) · [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

For a custom in-game board, fetch sorted pages on the server at a modest interval and send a small list to clients. Do not let a client choose arbitrary keys or request refreshes without a rate limit. See [[Player Data Persistence Basics]] and [[Remote Communication Patterns]].

**Back:** [[Game Systems Index]]
