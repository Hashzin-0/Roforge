---
name: dimensions-show-visual-options
description: "User wants visual A/B/C pickers built in Studio for subjective UI choices (fonts, icons, colours) instead of describing options in text"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-14T23:26:38.241Z
---

For any subjective visual choice in Dimensions — a font, an icon, a colour, a layout — **build the options as a real, temporary picker inside Studio, screenshot it, and ask for a letter.** Do not describe the options in prose, and do not silently pick one.

The user said this directly (2026-09-19), unprompted, after a font picker: *"thank you for showing me alot of fonts, you should start doing more examples like that more"*. They had earlier rejected an icon I chose alone, then picked immediately from a 5-option picker.

**Why:** they judge this by eye, at real size, against the real HUD. A written description of a typeface or a hex value tells them nothing, and one option presented alone gets rejected without giving me the information to do better. A picker turns several rounds of guessing into one reply.

**How to apply:**
- Render each option on the **real component** at its **real size** (clone an actual HUD button, not a mock), against the live game view.
- Label them `A`, `B`, `C`… with the option's name, and put the current/previous choice in the set as a baseline so the comparison is honest.
- In Edit mode, parent the picker `ScreenGui` to `StarterGui` (it renders in the viewport). In Play, parent it to `PlayerGui`. Screenshot, then follow with `AskUserQuestion` offering the same letters, recommendation first.
- **Always delete the picker afterwards** and verify `StarterGui` is clean, or the scaffolding gets saved into the place. Name it with a `__` prefix so a leftover is easy to spot.
- Same technique works for state previews, not just choices (the trade window's lobby/review/outcome pages were checked this way).
- **When there are many options (more than one screen's worth), put them all on ONE page before asking.** On 2026-09-26, with 18 popup layouts captured over a long turn, the user rejected the AskUserQuestion because the screenshots were "spread throughout this chat and i dont wanna go and scroll up i wanna see everything". Collect the captures into files (they can be pulled out of the session transcript JSONL as base64 image blocks) and publish a gallery artifact with a Pick button per group and a copyable summary; they answered in one message.

- **Sounds too: pick them IN GAME, not in Explorer.** On 2026-10-14, given a SoundService folder of 12 numbered impact candidates to click through, the user said "instead of making me go in the sound make a UI and make me pick in game". The answer was UI/SoundPicker: a Studio-only RetroKit window (F4 or the chip at top right) with PLAY/USE per sound, a "hear it in context" sequence, WATCH IT (spawns the real thing), and KEEP IT, which prints the pick to the output for me to bake into config. It worked, picks were made from it twice (slams, then boss music), and then the user said "get rid of the picker", so it was deleted. **Treat these pickers as temporary scaffolding:** build one for the choice, bake in the pick, then remove it (the design is in [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_boss_cutscene|dimensions-boss-cutscene]] if it's needed again).

See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification|dimensions-edit-mode-verification]] for the sandbox/patching mechanics this relies on.
