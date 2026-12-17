---
name: dimensions-retro-stud-recipe
description: "How the retro HUD plates/studs are made (vault 02 Retro UI + Reference HUD spec) and the \"retro with depth\" look the user wants for windows (their reference game's Welcome Back window); how to mock it faithfully on a web canvas"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-27T03:42:36.399Z
---

**Source of truth:** vault `C:\Users\<you>\Documents\bui\Dimensions\02 Retro UI\` and `05 Snapshots\Reference HUD spec.md`.

**Plate:**
- A white 9-slice pixel plate (`RetroHudArt.Plate`, 64 px source, slice 12–52, PlateArtPx 4), tinted by a vertical two-stop UIGradient.
- It has a 1 ap black stepped outline and a 1 ap inset line. The tiled stud overlay (`RetroHudArt.Studs`, an L-bevel 2×2 checkerboard) goes on top.
- Luau: `RetroHUD.plate(parent, colour, ap, pitch)`.
- Studs are square rings with 3 px edges in a raised/sunken checkerboard. Pitch ≈ 0.25 × plate height.
- Windows (RetroKit.Shell) use a different stud sheet, `RetroKit.Art.Studs` (75126840153671, 4×4), at STUD_TILE 72 and about 0.3 opacity.

**The look the user wants for windows (2026-10-26):**
- They love their reference game's "Welcome Back!" window: "retro but with depth, not bland".
- A gold studded title bar with an icon breaking out on the left, and a red X plate inside the bar.
- A dark see-through body, and a flat translucent-black inset panel.
- Pixel-stepped ("retrofied") rays behind a big icon, with the gold amount overlapping the icon's bottom.
- Buttons are studded plates: green "Claim!".
- The paid option is a horizontal-rainbow studded plate (animated) with the coin breaking out the top, and "ONLY 29 [robux]" in lime #A8FF24.
- Keep the window's existing LAYOUT ("you're doing too much"). Add depth through materials, not new sections.
- Arcade text with a thin crisp outline about 1/12 em (#0F0C03) plus a drop. Heavy 4 px outlines looked "ass".

**Web mock pipeline (worked; canvas https://claude.ai/artifact/BKkzJSNiWMFAW64QNsvoG3, board Recap.dc.html):**
- The Roblox thumbnails API (`thumbnails.roblox.com/v1/assets?...&size=420x420&format=Png`) gives "Completed" for most RetroKit/RetroHudArt ids. Plate and studs were "Pending" at first, then "Completed" when retried with `returnPolicy=PlaceHolder`.
- Icons are 16×16 art upscaled with blur. Snap them back by sampling a 16×16 grid with PowerShell System.Drawing. There's no Python on this PC.
- Plate in CSS: `border-image: url(plate) 79 fill / 3ap`. Tint with a child that has `mix-blend-mode: multiply` inside `isolation: isolate`, with a stepped clip-path for the corners. Studs are a tiled background inside the padding box.
- To inspect a canvas board up close in the browser pane: set the viewport to 750×500 and use CSS `transform: scale(2.6)` on the top-level iframe.

**Icons (2026-10-26):**
- Emoji renders retrofied at 32 cells (both Noto and especially Fluent) "look AI" to the user, because of the soft gradient shading.
- What works: genuine pixel art. Hand-built shapes on a 16 grid (32 for heroes), flat 3–4 tone shading lit from the top left, a 1-cell #0F0C03 outline.
- Alternatively, re-pixel coarse: retrofy at 16–20 cells with 5–6 colours.
- The tools are in `Downloads\Dimensions_handoff\ui-icons\`:
  - `pix.js`: the hand-icon drawer; it writes PNGs with no dependencies.
  - `retrofy.ps1`: a C#-backed k-means retrofy.
  - `handpix\`: skull, target, flame, crown, bag, watch, coin, crossbones, zombie.
- Display sizes must be whole multiples of the icon grid.
- ui-resources' "5000+ Pixel Icons" is a re-upload of paid Raven Fantasy packs, so never ship it.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_reward_card_style|project-dimensions-reward-card-style]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_obsidian_vault|reference-obsidian-vault]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_vary_vfx|feedback-vary-vfx]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_show_visual_options|dimensions-show-visual-options]].
