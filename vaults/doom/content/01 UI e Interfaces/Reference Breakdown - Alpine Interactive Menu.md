---
tags: [ui, menu, intro, team-select, reference, breakdown]
updated: 2026-11-01
sources: [alpineInteractiveMenu_1_1.rbxm (Vanta's Downloads), loaded into Studio by local path and read without running]
---
# Reference Breakdown - Alpine Interactive Menu

A free "intro pack": a main menu shown in 3D before spawning, with team select and a gamepass shop. It has 8 scripts and about 500 instances. Lune can't open this file (a `MaterialVariant` property type mismatch), so it was loaded into Studio by a local `rbxasset://` path, outside the game, and read without running.

## How it's built
- **One settings module** (`IntroPackSettings`) holds everything a dev edits: music id and volume, camera sensitivity (200), auto-spawn time (3 s), a `Teams` table and a `Shop` table.
  - Each team has a name, description, image, and a type: `"Free"`, `"Gamepass"` (with a pass id) or `"Group"` (with a group id and a min/max rank).
  - Each shop item has a pass id, an old price and a "special deal" flag.
  - The UI is built from these tables, so adding a team means one table entry and no UI edits.
- **Scene:** an `IntroCamera` part with a SurfaceGui, a posed `Dummy` rig (R15 and R6 versions with an idle animation), and left/right marker parts for camera framing.
- **Client** (`IntroPackClient`, 37k chars) runs the whole menu. Two BindableEvents, `IntroSetup` and `IntroEnded`, let other scripts reopen or react to the menu. A small `ReturnButton` screen re-enters the menu.
- **Server** (`IntroPackServer`): one RemoteFunction. The client sends a team index; the server checks Free/Group rank/Gamepass ownership, sets `Player.Team`, then calls `LoadCharacter` after 5 s.
- **Motion:** `spr` (a spring animation library, 12k chars) plus a small `fade` module. Hovering the return button springs the colour to `#98C5FF` and the background transparency from 0.8 to 0.7 (`spr.target(obj, damping 1, frequency 3, props)`).

## What this teaches
1. **Data-driven menus:** one settings table builds the team cards and shop cards. Same idea as a pro dev's `ShopData`/`Fixtures` (see a pro dev UI Breakdown - How the Simulator UI Is Built).
2. **Springs for hover feel:** `spr` with damping 1 and frequency 3 gives a quick, settle-free colour ease. It's an alternative to a pro dev's tween profiles; pick one system per game.
3. **The server checks access.** Gamepass ownership and group rank are checked on the server before the team is set. That's the right pattern.

## Problems (don't copy these)
- **Magic remote values:** the server treats team index `42069` as "respawn me" and `69` as "delete my character" (`Character:Remove()`). Any client can call them. They only affect the caller, but it's sloppy: use separate, named remotes.
- **Deprecated APIs:** `delay`, `wait`, and `Remove()` instead of `task.delay`, `task.wait` and `Destroy()`.
- **No error handling:** `UserOwnsGamePassAsync` isn't wrapped in `pcall`, so a Roblox web outage breaks team select.

**Back:** [[UI Index]]
