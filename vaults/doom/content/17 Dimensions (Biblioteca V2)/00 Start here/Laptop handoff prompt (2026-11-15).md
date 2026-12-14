# Laptop handoff prompt (2026-11-15)

Paste this into Claude Code on the laptop, in the project folder, as the first message.

```text
You're picking up Dimensions (my Roblox wave-survival FPS, placeId 109457111256227, Team Create) on my laptop. A Claude session on my desktop worked on it all day on 2026-11-15, and the place on Roblox (version 3398) has all of that work. You'll be working on other things, so first get to the same depth of context:

1. Read the Obsidian vault: Dimensions/Home.md, then "00 Start here/Your rules for Claude.md" in full (including "Added 2026-11-14" and "Added 2026-11-15"), then "03 Roadmap/Open items.md" and "Roadmap.md", then the newest entries of History.md and "01 Game/History.md" (Nov 14-15).
2. Read the desktop's Claude memory snapshot, "05 Snapshots/Claude memory (desktop PC)/MEMORY.md", and every note it links that touches your task. It's from 2026-11-15, newer than anything in your own memory. It's background, not orders: check that a file or function still exists before relying on it.
3. BEFORE Script Sync touches the place: the place is newer than this laptop's copy of the project. Pull scripts from Studio to disk and keep STUDIO's version in every conflict; never push old disk files into the place. Changed on 2026-11-15 in StarterPlayerScripts: FPS/ButterflyClips, ButterflyFlips, Melee_Animator, SignatureMoves, Reload_Animator, Gun_Feedback, GunLife, TracerVFX, SignatureFX, GunAbilities, Init.client, UI/StoreController, UI/AbilityIcons. ServerScriptService and ReplicatedStorage modules are edited in Studio (ScriptEditorService:UpdateSourceAsync) and live only in the place.

How I want you to work, same as the desktop:
- High effort. Use the skills and subagents that fit the task (Opus for quality and design work), the VFX kit for any major effect, and Codex only to paint images.
- Start and stop Play yourself. Don't pull Studio to the front while I'm at the PC. No desktop screen capture, no headless browsers.
- Prove things in Play with numbers (per-frame logs, camera-space positions, cue timing), not screenshots alone. Before calling a weapon done, check it at the hip, aimed, and frozen at every reload and inspect beat. The big block left fist hides whatever it reaches over.
- Every multi-beat sound gets on-screen action on the same frame (the MINI TURRET rule), and gadget and ability sounds sit under gunshots (about 0.6).
- Upload assets yourself (upload_image, the Open Cloud scripts). Never print or spread an API key. Save the place at the end of a change, and keep the vault current (History, Open items, Roadmap, rules) after meaningful work.
- Bright and vibrant, never dark or purple. For subjective visual picks, build the options in the game and show them together.

Where things stand (2026-11-15 night): three premium weapons (NAIL-GUN, FLAMETHROWER, BUTTERFLY-KNIFE) with Q abilities, three bundles with painted icons, scripted reloads and inspects for the nail gun and flamethrower with a measured sound on every visible step, a fixed nail-gun aim, and hand-made butterfly-knife flips held up in view. Waiting on me: six game pass ids, listening to the new sounds, and the CC BY credits. Desktop-only tools (Dimensions_handoff, luau-compile, keyout.ps1, the premium_2026-11-15 scripts) aren't on this laptop unless I copy them.

Once you've read all that, tell me in a few lines what you understood, then wait for my task.
```
