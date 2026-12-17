---
name: dimensions-popup-redesign
description: "2026-09-26 popup-window overhaul: big readable immersive windows in calm colours, picked from rendered layouts; Arsenal = Showcase Stage + Wine; picks Store B, Rebirth B, Rewards B, Trade A, Roll C, Maps unchanged"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-09-26T22:31:31.728Z
---

**The ask (2026-09-26).** The user asked for the popup windows to be "100x better". Their words: "make it more user based so they can actually read it, be immersed inside the UI". The old windows had 10-13px text that shrank further with the window on a laptop, and bright saturated themes that were "blinding".

The user gave standing permissions:
- Offer multiple designs and let them pick.
- Try creative layouts.
- Use the Toolbox, outside assets, and other games as references.
- Use subagents and skills on hard tasks.
- Make assets with Python (not installed on this PC, so Node is the fallback).

**Arsenal (InventoryController.luau), done.**
- The user picked layout **B, "Showcase Stage"**, over A (Armory Split: grid + detail panel) and C (Weapon Rack: class rail + row list).
- Structure: the selected weapon on a big centre stage, the 3 equipped slots on the left, stat cards on the right, and a horizontal strip of weapons along the bottom.
- The Index tab uses the same layout, with the left column showing collection counts by rarity.
- The red was picked from 4 renders; the user chose **Wine**: `PanelTop 6a1d2e, PanelBottom 1d080f, TitleTop b4586a, TitleBottom 7a2336, Glow 8f3a4d, Backdrop 0a0306, Ink 1f0a11, Steel 3f1422, Navy 5e1f31, Slate d19aa5, Silver f3e2e6` (now `RetroKit.Themes.Arsenal`).

Layout rules the Arsenal settled:
- **Fixed design size:** the window stays 1120x700 and scales down to fit (floor 0.7); it never shrinks to fit its content.
- **Gun art:** weapon renders are 512px squares with the gun drawn across the middle, so crop them in a clipping frame to fill the width. Keep the whole weapon in view by coverage: melee 1.0, pistols 0.85, long guns 0.5.
- **Text floors:** 12 for notes, 14-18 for labels/values, 20-24 for buttons, 28-36 for hero names.
- **Responsive modes:** Wide (3 columns), Compact (no left column), Stacked (portrait: stats in 2 columns under the stage).

**How the options were shown:** static mock builders (`scratchpad/guns/fx/*Mocks.luau`) are served by the localhost:8751 node server. In Edit mode, `HttpService:GetAsync` from the MCP thread works, and `loadstring` plus the require-shim sandbox builds them into StarterGui. Capture one design at a time, with a big on-screen label ("A - WINE"), then ask the user to pick. Always delete `StarterGui.__*Mock` afterwards. The shared brief for subagents is `scratchpad/guns/fx/POPUP_BRIEF.md`.

**Picks (2026-09-26), from a published gallery page of all 18 renders** (the user wants every option on one page; screenshots spread through chat were a complaint): **Store B "Shop Window"** (big buy-direct cards + "coming later" row), **Rebirth B "The Climb"** (milestone tower with YOU marker + requirement rows), **Rewards B "The Climb"** (7 rising pillars to the Day 7 chest), **Trade A "Face-Off"** (mirrored offer stages, steps + READY between), **Roll C "Collector Banner"** (low bottom win banner, rarity shelf, SPIN AGAIN/DONE). **Maps: no pick**; the current ShopController carousel stays. Calm themes now live in `RetroKit.Themes` (Store bronze, Rebirth violet, Trade blue, Rewards teal, new Roll amber). Each window was built by its own subagent from `scratchpad/guns/fx/IMPLEMENT_BRIEF.md`, each also writing a `<Window>Preview.luau` Edit-mode harness.

Other sessions (Codex, the user's laptop) sometimes edit the same files: check file mtimes and diff before overwriting ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_codex_coordinator|feedback-codex-coordinator]]).

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_reward_card_style|project-dimensions-reward-card-style]] (RetroKit rules), [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_show_visual_options|dimensions-show-visual-options]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_live_play_hotswap|dimensions-live-play-hotswap]].

**Roll screen rule (user, 2026-09-27, after playtesting):** 2D UI must NOT cover the 3D gacha machine. Before a pull there's only a slim strip along the bottom edge (price, cash, machine switch, SPIN, LEAVE; odds behind a toggle). Nothing is shown during the spin. The result banner pops up only after the spin lands, and DONE closes it. The old full-width console panel was rejected because it hid the reels.

**Status 2026-09-27: all five were built and checked in Studio.** Codex built them, then Opus reviewed and polished them (two Opus subagents handled Trade and Roll). Review page: https://claude.ai/artifact/N1L65Q2ecpE74f1ERxuAaU. Recurring defects to check on any new RetroKit window:
- a black text shadow under dark ink on light chips reads as doubled text, so hide the shadow;
- `RetroKit.shadowedImage` doesn't move its shadow when Position changes;
- a label drawn at z 40 inside a block at z 42 renders behind it;
- a scrolled body can push the main button below the fold on phones, so pin it in a dock.

Still open:
- Trade portrait READY/CANCEL sits one scroll down (not docked).
- Epic/Mythic reel art is missing.
- `TradeConfig.Enabled` is true on disk, which the user hasn't confirmed.

**Text crispness (user, 2026-09-27):** the user said the Roll text "looks faded out / not high quality". The cause was the half-transparent (0.5) 2px body-font shadow, which reads as a ghost, plus 2px drops under 12-14px pixel text. Use SOLID shadows with a 1px drop for body text and for pixel text under 16px. Fixed in MachineController and StoreController. InventoryController (Arsenal) `bodyText` still uses the 0.5 ghost; asked the user before changing the approved Arsenal. Also: weapon art may only break out past a frame for long guns (a pistol or melee drawing fills its square's height).

**Roll screen follow-ups (user, 2026-09-27, from playtests):**
- The machine switches are 3 separate buttons in a column on the right screen edge (a row above the strip on portrait), not chips inside the strip.
- The HUD is hidden at the machine. This reverts a wrong "keep the HUD readable" bug note I gave Codex.
- 2D coins burst over the win banner, because 3D particles always render under UI.
- A camera zoomPunch plus a rarity glow rising behind the banner on reveal.
- The UI wears the current machine's colour: GachaData Presentation.Accent → calm palette via `machinePalette` in MachineController.
- The pistol/melee art no longer breaks out of the stage frame.
- A cash "SYNCING" bug: fall back to HUDController.LatestCash.
