# Canvas and options

## The canvas
https://claude.ai/artifact/TaSKqxRoHSzwmaE2SYHYCo is a Claude design artifact holding every screen of the remake: the
reference, the options, your picks and in-game captures. It's private until shared from its Share menu, and only the
claude.ai account that made it ([email removed], the second PC's) can publish to it.

> [!note] Moved on 2026-10-24
> The original canvas (https://claude.ai/artifact/SGqMMupr6bAAiYHKcxwg5y) belongs to the laptop's claude.ai account,
> which is in another organization, so the second PC couldn't publish to it even as an invited editor. Every board,
> the layout and all 110 images were copied into the new canvas. The old one is now read-only history; the Retro
> modules' header comments still link it.

![[ui-canvas-cover.png]]

### Its layout (keep it this way)
- **One canvas, no pages.** Splitting it into pages hid every board behind a page switcher, and you saw "one image".
  Everything stays on one canvas, in sections stacked top to bottom, each under a large title note.
- **The sections, top to bottom:**
  1. The cover: title, legend, and the Built and Next checklists (tick items off there)
  2. Lobby HUD, then During a wave
  3. The Roll button, Roll screen options, the Roll screen in game
  4. Downed and prompts
  5. The Maps screen
  6. Grid icons, then map-buff icons
  7. Store icon options, then Store A brighter

  A new screen gets a new section at the bottom.
- **Badges on every board** (a retro plate with a pixel icon, in Press Start 2P):
  - Picked: gold, with a gold frame round the board
  - Not picked: grey, with the board dimmed
  - Built in game: blue
  - Mock: purple
  - Reference: orange
  - Kept as it was: teal
  - Before: red
  - Assets: green
- **Board titles carry symbols:** ★ picked, ✕ not picked, ◆ built, ✎ mock, ◉ reference, ⟲ before.
- **In-game captures go in as cards** (1600×1380): the lobby sky blurred behind, a title, the Built badge, the capture
  in a white-rimmed frame, and a one-line caption in VT323.

### How to change it
1. **Get the current files.** The board sources were copied into the project on 2026-10-24:
   `ui/hud-remake/canvas/project/` holds one `<Name>.dc.html` per board, plus `canvas.json`, which places the boards
   and the title notes. If the canvas changed since, read it again with the Artifact tool first: list its files, then
   read them. Always read a board before overwriting it.
2. **Make or edit boards.** The scripts that made the recent boards are in `ui/hud-remake/canvas/scripts/`:
   `maps_canvas.js` adds a section at the bottom, and `icons_canvas_store.js` builds an options board. They're
   templates to copy, not tools to re-run blindly. One older script, `organize.js`, rebuilt pages; it was left out on
   purpose, so never recreate that behaviour.
3. **Add images:** upload each image as an asset of the canvas (the Artifact tool with `asset: true` and the canvas's
   url). It returns a `/_blob/<id>` path for the boards to use.
4. **Publish:** use the Artifact tool's publish with `url` = the canvas, `root` = the `ui/hud-remake/canvas` folder,
   `file_path` = `project/canvas.json`, and `files` = the boards you changed (`[{"path": "project/<Board>.dc.html"}]`).

## Options before building
For any visual change:
1. Make three real options, A, B and C, rendered the way they'll look in game (retrofied icons on their own tile,
   Studio captures where possible).
2. Letter every item separately (each tile, each screen), because mixing across sets is normal.
3. Put them on the canvas as a new section, and ask which you want.
4. Build only the pick. On the canvas, mark it Picked and the others Not picked.

How it went before:
- the Roll screen: A and B, and you picked A
- the ROLL plate: three options, and you took 1's plate with 2's sparks
- the grid icons: three sets, and you picked B with C's Mobs

When I swapped icons in without options, you asked for A/B/C instead.
