---
name: icons-retrofy
description: "Every HUD/UI icon must be retrofied before use; studio-grade sources = Noto Emoji 3D renders (best after retrofy), not Creator Store rips"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-10-23T17:19:18.045Z
---

The developer (2026-10-23): "i wanna use better studio grade icons and always retrofy them". Every icon that goes into
the retro HUD/UI is run through `ui/hud-remake/tools/retrofy.ps1` first (`-Grid 44 -Colors 10 -Scale 11` for the left
grid's tiles), never shown as a smooth source image.

**Why:** the HUD copies a reference game whose icons are chunky pixel art made from glossy 3D renders; a smooth or flat
icon breaks that look, and the developer wants the polish of big studios' icons underneath the pixels.

**How to apply:**
- Source: Google's Noto Emoji 3D PNGs (`googlefonts/noto-emoji`, `3D/png/512/emoji_u<codepoint>.png`; licence lets the
  game use them). They keep their shapes at 44 px. Microsoft's Fluent Emoji 3D (MIT) is a backup, but its soft shading
  lost a handshake's fingers and a chick's eyes. Creator Store "icons" are mostly rips of other games (the pink/blue
  rebirth arrows are Pet Simulator's) - avoid them.
- Compare candidates retrofied, on the tile's colour, before picking; keep sources in `ui/hud-remake/icons-src-noto/`.
- If retrofy averages a small feature away (eyes, a beak, creases), `tools/keepfeatures.ps1` repaints those cells.
- No icon the game already shows elsewhere (see [[hud-remake-plan]]); after an icon change re-run the bake (it now
  refreshes RetroHudArt itself) and put it on the canvas ([[canvas-sync]]).
