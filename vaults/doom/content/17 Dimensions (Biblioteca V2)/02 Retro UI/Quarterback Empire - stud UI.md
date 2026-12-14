# Quarterback Empire: stud UI

The new look for every Quarterback Empire screen (started 2026-11-29). The user sent stud-style simulator shops as style
references and a list of 24 screens. We practise on one screen first, the **Packs shop**, until the look is approved;
then the other 23 follow the same kit. The 2026-11-28 Daily Rewards (`ui/daily_rewards/`, dark purple glass, no studs)
gets rebuilt in this look.

Textures come from ui-resources.com: [[Texture Picks]], [[UI Resources Guide]], [[Effects and Textures]].

## Where things are (in `OneDrive/Desktop/First Game/Quarterback Empire/ui/stud/`)
| Thing | Where |
|---|---|
| Current pages | `packs_A.html`, `packs_B.html`, `packs_C.html` (round 3, on `kit.css`); `packs.html` = v2, `packs_v1.html` = v1 |
| Renders | `shots/` (`packs_v2.png`, `cmp_v2.png` = side-by-side with the references, `options_ABC.png` = the v1 options) |
| References | `refs/`: round 1 `ref_store`, `ref_dragon`, `ref_halloween`; round 2 `ref_shop_block` (Exclusive Block), `ref_shop_luck` (Sever Luck), `ref_index_*` (pixel-art zone index: for the Team / Collection screen) |
| Textures | `tex/`: `stud_tile.png` (ui-resources Stud texture, 4×4 studs), `stud_tex3`, `stud_one`, `sunburst` (light sunburst), `star4` (4-point star), `sparkle3`, `shine`, `halftone` |
| Art (Codex) | `art/` plus `generation_log.jsonl`; the prompts are `art/gen/*.txt` |
| Render | `bash shot.sh "packs.html" shots/x.png [scale]` (Edge headless, throwaway profile; run `python -m http.server 8870` in `ui/stud` first) |

## Decisions
- **Header: green** (the user, 2026-11-29). It's the lime-to-green gradient `#e2ff8c` → `#6fd52e` → `#3aa61a`, with no
  diagonal bands and no yard lines.
- The **Exclusive Block shop** is the model for the window and the featured card. The **Sever Luck shop** is the model
  for the luck card.

## The recipe (v2)
- **Window:** a near-black `#05080a` frame about 6 px wide with 14 px corners. Slate body `#335b6e` → `#2d566a` with faint
  footballs as its own motif. No section bands; the cards stack straight in the body.
- **Header:** the ui-resources stud tile at 120 px (about 30 px per stud, big and raised like the reference), then a
  20 px lip under it (dark green, a light `#9df06a` line, darker). The icon sits in the top-left corner. Luck and cash
  pills are dark green insets; the "+" is yellow, because green would vanish on the green header.
- **Studs:** on cards and buttons they are faint (stud tile at 30% on cards, 45% on buttons). The first pass at 55–95%
  was much stronger than the reference.
- **Featured card:** a blue-to-cyan gradient, the light sunburst (screen blend) behind the pack, and faint diagonal
  stripes.
  - Title: **Nunito Black Italic**, with a white-to-light-blue fill and a navy outline.
  - Top-right: a gold italic tag where the reference has "Limited Time!". On the Rookie pack it shows pity
    ("Legendary in 37" / "Mythic in 213").
  - "?" Odds button in the corner.
- **Odds tiles:** a **rarity-coloured border** (Common silver, Rare blue, Epic purple, Legendary gold, Mythic rainbow)
  around a dark see-through navy inside. The rarity name is small at the top and the % at the bottom; Legendary and
  Mythic percentages are gold.
- **Buy buttons:** **green / purple / yellow** (1 / 3 / 10 packs), as in the reference. Each is one shared brick (dark
  outline, darker lip, 3-stop face, faint studs, diagonal shine, white top rim), with 4-point stars on the yellow
  one's corners.
- **Luck card:** a lime gradient with strong diagonal streaks (pale yellow and white), the clover drawn faintly 4 times
  as a floating motif, and the gold pack on the left. Centred lines: title, "x1.15 > x2.3" in gold, "+15 Minutes".
  The R$ button is lime-to-cyan.
- **Text:** Fredoka 700 (Roblox FredokaOne) for the window title, numbers and labels; Nunito 900 Italic for card titles
  and gold tags. Every label has a thick dark outline in its card's own dark colour and a hard drop, with a white face
  fading into a colour (`.ot` with an `::after` fill).
- **Robux:** Roblox's own `robux@3x.png` (white) with a dark outline from drop-shadows. Never drawn, never "R$".

## Art (Codex only, voxel style)
Six images, each right on the first try (about 97k tokens), all in the voxel-block style of the Halloween chest crop:
`pack_rookie`, `receiver` (one bust reused on every rarity tile), `football` (header icon), `clover`, `pack_super`,
`cash`. The prompts open with "chunky voxel / pixel-block look built from small visible cubes" and an outline of
`#120a06`.

## Real data shown (from the game's Config, never invented)
- Rookie Pack: $500, odds Common 70 / Rare 22 / Epic 6.5 / Legendary 1.4 / Mythic 0.1 (`Config/Packs`).
- Luck = 1 + 0.05 per rebirth, x2 with Super Lucky Packs. Every rarity above Common is multiplied by luck, then all
  are re-normalised. The mock shows x1.15 (3 rebirths): 67 / 24 / 7.2 / 1.5 / 0.1%.
- Pity: Legendary by 50 opens, Mythic by 250.
- Robux (`Config/Products`): 3 Packs 49, 10 Packs 149, Super Lucky Packs 99 (a 15-minute x2 luck boost, not a pack).
- There is only one pack, so there are no pack tabs. The invented Pro / All-Pro / Elite / Legend tabs from the first
  draft were removed.

## Lessons
- **Don't invent content.** Read the game's Config before laying out a screen: products, prices and how many items
  exist set the layout (one pack means no tabs; Super Lucky Packs is a timed boost, so it gets its own card).
- **Studs in these references are faint** except on the header. Judge them in a close side-by-side
  (`shots/cmp_v2.png`), not the full-screen render.
- **Italic card titles = Nunito Black Italic,** a rounded italic that Roblox ships. Montserrat 900 Italic read too
  blocky next to the reference. Check in Studio that the Nunito family has the 900 italic face before building.
- A colour that matches the header disappears on it: the cash pill's "+" turned yellow on the green header.

## Round 3 (2026-11-29): the user didn't like v2's buttons, their placement, the layout or the font
What changed and why:
- **Buttons are flat now, measured on the Exclusive Block shop:** a thin dark outline (about 3 px), 6–8 px corners, a
  2 px light inner rim, a 2-stop face, studs at about 20%, no lip. Recipe: `kit.css` `.btn` with `.b-green`,
  `.b-purple`, `.b-yellow`, `.b-cyan`, `.b-red` and `.b-blue`. The chunky 3D "brick" with a dark lip came from the
  roblox-ui-maker stud preset, not from any of his references.
- **Font: Montserrat Black, with Black Italic for card titles.** Chosen on a font board (`fonts.html`,
  `shots/fonts.png`) that sets the real Roblox font files (copied from the Roblox install into `ui/stud/fonts/`) under
  crops of the references' titles. Exclusive Block, Store and Dragon Egg match Montserrat Black (the Gotham look);
  only Sever Luck and Halloween are Fredoka. Fredoka One was disliked here too, as it was on Dimensions.
- **Layout: one reference per option, copied 1:1,** instead of a blend:
  - **A** (`packs_A.html`): the Exclusive Block layout. Header with icon, title and X only; featured card with a title,
    a luck line under it, a gold pity tag, 5 odds tiles and green / purple / yellow buttons; a "VIP + Potions" style
    card for Super Lucky Packs.
  - **B** (`packs_B.html`): the Sever Luck layout. A short header with floating footballs; full-width banner cards (art
    left, three centred lines, a wide lime-to-cyan button right); 3 Packs and 10 Packs as two half cards.
  - **C** (`packs_C.html`): the Dragon Egg layout. "FEATURED" and "BOOSTS" strips, rarity names on top of the tiles
    with an italic % bottom-right, and green / green / yellow buttons.
  - All three: `shots/layouts_ABC.png`. The pick is waiting on the user.
- The cash and luck pills left the header (none of the shop references has them). Luck now shows inside the cards.

### Lessons
- **Copy one reference's layout per option. Never blend several references into a layout of my own.** v2 mixed the
  Store header pills, the Block card and the Sever Luck card, and the result read as nobody's layout.
- **Measure the reference's buttons before reusing a kit's button.** The skill's stud preset (thick lip, 12 px
  corners) isn't what these shops use.
- **Pick the font on a board of real Roblox font files under crops of the reference titles,** not by eye from memory.
- CSS trap: a modifier like `.c1 .q` loses to a later `.c1 .btn` rule of equal weight, so the Odds button took the
  buy buttons' size and position. Write it as `.c1 .btn.q`.

## Status
- 2026-11-29 round 1: header options A / B / C. The user picked **green**, added the ui-resources textures to the vault,
  and sent the Exclusive Block, Sever Luck and pixel-art index references.
- 2026-11-29 round 2: v2 built on those. The user disliked the buttons, their placement, the layout and the font (round 3 above).
- 2026-11-29 round 3: layouts A / B / C, flat buttons, Montserrat Black. Waiting for the pick. Nothing is in Studio yet; it goes in through
  roblox-ui-maker's export after approval.
- 2026-11-29 round 3 (`shots/layouts_ABC.png`: A Exclusive Block, B Sever Luck, C Dragon Egg layouts): **all
  rejected** ("I don't like these, to be honest"). What's wrong, in his picks: **the art** (the voxel football, packs
  and receiver busts) and **the layout**. He did not pick the stud look or busyness as the problem, so the green stud
  header and the colours stay for now. No reference game to copy: new layouts and a new art style go to him as
  options.
- 2026-11-29: the user sent a **Summer Pass** UI (pass + quests windows) and said **"i love this one"**. Saved as
  `refs/ref_summer_pass_LOVED.webp`. It's now the style reference to copy 1:1, with our own content and art. What it
  shows, by eye (measure before building):
  - a cyan-to-green studded header with a faint theme motif (palm trees, surfboards), a big white blocky title with a
    dark outline, and a timer under it;
  - a square red X that sticks out past the window's top-right corner;
  - a dark navy frame, and a body tinted to the theme with the same faint motif;
  - orange-gradient cards for premium and blue-gradient cards for free, plain square reward tiles with a small
    label;
  - a green progress bar with numbered round nodes;
  - a row of small blue tab pills, yellow section bars, green CLAIM ALL and blue UNLOCK ALL buttons;
  - big blue / yellow tab buttons under the window, outside it.
- The pixel-art index references (Forest, Jungle, Desert, Savanna, Ocean: a scene banner with "???" silhouette tiles
  framed in rarity colours, and an "X 0/8 - 0%" bar) are kept for the Team / Collection screen (#12).

## Round 5 (2026-11-29): the Packs shop as a 1:1 copy of the Summer Pass window
Page: `packs_S.html` (`?ref=1` puts the window at the reference's exact place and size for overlay checks; without it
the window is centred at 1.45x). Side-by-side: `shots/S_sbs.png`; full screen: `shots/S_full.png`.

**Measured from `refs/ref_summer.png`** (pass window at x18 y140, 922 x 531; boxes relative to its top-left):
- Window: 3 px near-black line `#001019`, 3 px pale rim `#b0f6ea`, radius 12. Header y6-97 (91 tall), then a 1 px blue
  line `#0a6e9c` and an 8 px navy band `#001d35`, body from y106.
- Header gradient left to right: green `#34d43c` → `#26d9a6` → cyan `#38e4f6`, a pale `#b3fff1` top highlight,
  studs about 13 px apart (the 4x4 stud tile at 54 px, overlay blend), the motif faint on the right half.
- Title: **Montserrat Black** 43 px, white fill fading to `#dde8ee`, 6 px stroke `#001019`, 3 px drop. The subline,
  buttons, tabs, bars and tags are **Sarpanch Black** (Roblox has the Black face; local copy `fonts/Sarpanch-Black.ttf`).
  Card and tile labels are **Fredoka One** with a brown (orange cards) or navy (blue cards) outline.
- X: 58 px square at (877, -13), so it sticks out past the corner; outline `#431227`, face `#ff9b59` → `#fd8205` →
  `#ff1003`, white X 26 px.
- Premium column: (9, 113) 184 x 410, outline `#602e00`, orange radial `#ffd94a` → `#ff941e`, sunburst rays, studs.
- Track panel (194, 107) 718 x 362 with a pale `#a2e5df` rim. Row cards 134 x 148 at x210 (y121 and y315). Tiles 118 x
  133, 129 px apart from x359 (rows at y129 and y324), the 5th cut off by the panel edge (it reads as a scroll).
  Orange tiles `#ffe23a` → `#faa80b` → `#d66a00`, blue tiles `#6efcff` → `#09dcf2` → `#0080cb`, both with studs.
- Pity row y282: a navy box 136 x 25 and a bar 543 x 23 (`#0c3e4d` track, lime `#8ffd19` fill), round 32 px navy nodes
  with a `#bfeaff` rim centred under the tiles.
- Footer (200, 474) 712 x 44: navy text field 424 x 30, blue button (`#5cb4e4` → `#1367b8`, rim `#56e8eb`) and lime
  button (`#a6f25a` → `#4ec104`), 2 px dark line, lighter top half.
- Tabs under the window: (280, 543) 327 x 54 black frame, blue `#05cffc` → `#03a1fe` and yellow `#fbee06` → `#fcba04`
  tabs 153 x 42.

**Content mapping** (all from Config): premium column = Super Lucky Packs (x2 luck, 15 min, R$99); row 1 = the Rookie
Pack and its odds at x1.15 luck, best first (Mythic 0.1, Legendary 1.5, Epic 7.2, Rare 24, Common 67 under the cut);
the pass's level bar = Legendary pity 13/50; row 2 = luck card, 1 Pack $500, 3 Packs R$49, 10 Packs R$149, Odds;
footer = "Legendary in 37 · Mythic in 213", INDEX, OPEN $500; tabs = PACKS / SHOP. Rarity shows as a small tag on the
tile (the quest window's DAILY / WEEKLY tag) and a coloured glow behind the receiver.

**Art** (Codex, `artS/`, prompts in `artS/gen/`): `pack.png` copies the reference's gold ticket rendering (gold
gradient, thick dark red-brown extruded edge, flat red emblem, white glint), `clover.png` the same in green,
`motif.png` pale goalposts and footballs in place of the palms (FIT=0, 2022 x 778). `pack_w.png` is the pack recoloured
white for the header icon, like the reference's white ticket. The receiver is round 4's glossy `art3/recA.png`.
3 images generated this round (pack, clover, motif), all first tries. Round 4's six images (packA-C, recA-C) had finished before that run was stopped; only recA is reused.

**Lessons**
- When one reference is loved, copy its box geometry in its own pixels and build the window at that size first;
  render it at the reference's position and stack the two. Scale up only after the overlay matches.
- Don't trust a font board's first pick for every line: the title and the small text can be different families
  (here Montserrat Black for the title, Sarpanch Black for the rest). Compare a zoom of each line.
- Load fonts from local files, not Google Fonts: headless Edge sometimes renders before the web font arrives.
- Keep `data-t` exactly equal to the visible text. `&nbsp;` in the text and plain spaces in `data-t` made the fill
  slide off the outline.

## Status (round 5)
- 2026-11-29: `packs_S.html` shown to the user with the side-by-side. Waiting for his verdict. Not in Studio.
- 2026-11-29: after round 5 (`packs_S.html`, the Summer Pass copy), the user: "ill just make the ui and send it to u later". Claude's UI design work is paused; he builds the screens himself, and Claude wires them in when he sends them.
- 2026-11-29 (later): the user: "All right, let's start to design the GUI." The design work restarts in the Football empire game UI design session, from round 5 (`packs_S.html`, the Summer Pass copy), which he hasn't judged yet.
- 2026-11-30: the user on `packs_S.html` (the Summer Pass copy): "I don't really like this that much, not gonna lie." He sent a UI template, `Downloads/1 1 STORE KALB (2).rbxm` (a simulator Store: server luck, starter/insane packs, VIP, x2 passes, gifting), and said: "I like this UI actually. Go ahead and make all of the GUI with this one, and I'll criticize you from there." The template replaces the Summer Pass look for every screen.
- 2026-11-30 batch 1 built in Studio from the template (workbench `ui/kalb/QBE UI workbench.rbxl`, sheet `ui/kalb/batch1_sheet.png`): Packs (Lucky Block card = Rookie Pack with odds slots and 1/3/10 buys; Server Luck card = Super Lucky Packs; VIP card = Pity), Store (Starter Pack, VIP, pass tiles, cash tiles), Upgrades (4 tiles), Rebirth. Placeholder art: football/receiver/cash/clover from `ui/stud/art`, the rest is the template's own.
- 2026-11-30 batch 2 built from the template (sheet `ui/kalb/batch2_sheet.png`): Next Game (Server Luck card = league + stage + PLAY; VIP card = NEXT UP opponent + PRACTICE; STAGES grid of 12 off-brand Rookie teams, WON / PLAY / LOCKED, locked tiles tinted grey 110,110,120), Result (green Server Luck = CASH EARNED + boost + NEXT GAME; VIP = YOU WON details + REPLAY; row of Next Game / Practice / Upgrades), Team (LINEUP 3 tiles; COLLECTION grid of receiver tiles, rarity + OVR on two lines), Locker (TRAILS / BALL SKINS / TOUCHDOWN EFFECTS / EMOTES from Config/Cosmetics, 4 tiles per row). UI audit clean (inspected=711, all counts 0).

**Lessons (KALB template)**
- Coin tiles (CoinPacks.Row1.PackN) sit 3 per row in the kit; for long item lists use 4 per row at width 0.245 and the row frame's height x0.39 (half for the removed Row2, x0.78 for the narrower tile). 3 per row left a lone tile and big gaps.
- Re-packing tiles: move them out of a row *before* destroying that row. Destroying the row destroys the tiles, and a destroyed instance's Parent is locked ("Parent property ... is locked, current parent: NULL").
- The Server Luck card's Timer is anchored at its bottom right next to the Header row; with a long header ("CASH EARNED") move the Timer down to y 0.53 so it sits just above the buy button.
- TextScaled description lines shrink unevenly when one line is longer; keep the three Details lines about the same length, and split "Rarity | OVR" onto two lines.
- The KALB template's buttons have AutoButtonColor on; set it off on every GuiButton after each build (the UI audit flags it).
- 2026-11-30 (after batch 2): the user: "just give me a list of what needs to be on the GUI and the GUIs HUDs and stuff. I'll make it myself, honestly." Claude stopped building screens; the full list is `ui/GUI list.md` in the project. Batches 1-2 stay in the workbench as a starting point. Claude wires in his screens when he sends them (Task 13).
- 2026-11-30: the user sent a HUD template, `Downloads/gui (1) (2).rbxm` (ScreenGui `HUD`: left Rebirth / Settings / Store column, top Buy / Home / Sell, a 25K$ money counter; Montserrat-style text, gradient image buttons; 0 scripts), and asked to use **only the top buttons**, middle = Play, left = Lobby, right = League. Built in the open `QBE UI.rbxl` as `StarterGui.TopHUD`: `Canvas.Buttons` and `Canvas.Money` deleted; `TopButtons` keeps its UIListLayout (LayoutOrder 0/1/2) with `LobbyButton` (green, was BuyButton), `PlayButton` (bigger blue, was HomeButton), `LeagueButton` (orange, was SellButton). Text and DropShadow labels relabelled; AutoButtonColor off. No scripts wired yet. Capture: `ui/kalb/tophud_lobby_play_league.jpg`. UI audit: the three ImageButtons came up as emptyImage (Image "" but ImageTransparency 0; their art is the child `Background` ImageLabel), so their ImageTransparency was set to 1 (no visible change). Re-run: inspected=740, every count 0.
- 2026-11-30 (later): the user: "get rid of that shop GUI" (the Next Game window on screen) and the top buttons "look boring ... new font and somehow enhance the look". `QBE_NextGame` moved to `ServerStorage.QBE_OldScreens` (not deleted). Options built in Studio as `StarterGui.TopHUD_Options` (TopHUD disabled while it shows), rows Now / A / B / C on clones of the real buttons, all fonts from Roblox's own `content/fonts/families`:
  - **A Luckiest Guy**, upper case, cream-gold text gradient, top gloss, darker outer outline, gold ring on PLAY.
  - **B Bangers**, upper case, faint diagonal stripes over the face, PLAY tilted -3°.
  - **C Builder Extended ExtraBold Italic**, upper case, thin white inner rim, light gloss.
  - Captures: `ui/kalb/tophud_options_ABC.jpg` and `_zoom.png`. UI audit inspected=765, all counts 0. Waiting for the pick (letters can mix: font from one, button look from another). Icons per button (house / football / trophy) would need Codex art: offered as the next step.
- 2026-11-30: **the user picked A (Luckiest Guy).** Applied to `StarterGui.TopHUD.Canvas` (Row_A's styled clone, TopButtons back at its original position 0.4998 / 0.0194). Kept in `ServerStorage.QBE_OldScreens`: the before canvas (`TopHUD_Canvas_Before_2026-11-30`) and the options board (`TopHUD_Options`). Captures `ui/kalb/tophud_A_built.jpg` and `_zoom.png`. UI audit inspected=627, all counts 0. Labels keep their instance names (`Lobby`, `Play`, `League`); only their Text is upper case. Not saved to disk yet; no click scripts yet; icons still open.
- 2026-11-30 (later): the user sent a screenshot of the source game's top bar (purple Items / blue Home / orange Sell; saved as `ui/kalb/ref_top_buttons.png`): "remove and make it like this, just Play make green, idk abt the other 2 colors". Luckiest Guy removed (kept as `ServerStorage.QBE_OldScreens.TopHUD_Canvas_LuckiestGuy_2026-11-30`). Rebuilt from the original template canvas, copying the reference 1:1:
  - each button: `Face` Frame (vertical UIGradient, corner 0.05, `Outline` UIStroke ScaledSize 0.075 in the colour's near-black), `Rim` (inner light UIStroke 0.025 at 55% see-through), `Studs` ImageLabel (Tile, pitch = height / 4.3, 40% see-through), template's Stroke / DropShadow / Background images removed.
  - Colours sampled from the reference: Lobby = its purple `#E522FA` → `#C031FB` → `#8114F7` (outline `#2A0836`), League = its orange `#FDE625` → `#FCC62B` → `#F78213` (outline `#3E1C04`), PLAY = new green `#A8FA32` → `#6EDC2A` → `#2EB21E` (outline `#0C2E08`). The user wasn't sure about the side colours, so they're the reference's own.
  - Text: Montserrat Heavy (Roblox's 900; `Enum.FontWeight.Black` doesn't exist), white, black UIStroke ScaledSize 0.1, black drop at 8%, centred, text frame 0.54 of the button.
  - The stud texture is **the user's own file** (`ui/stud/tex/stud_ref_user.png`, 230 px, 4×4 studs: L corners and filled squares in a checkerboard). It's already transparent (black shadows and white highlights at 25–50% alpha), so it goes on as is, white ImageColor3. Studio loads it locally as `rbxasset://qbe/ui/stud_ref.png` (not uploaded; upload before publishing).
  - Side-by-side with the reference: `ui/kalb/tophud_ref_vs_built.png`; capture `tophud_ref_built.jpg`. UI audit inspected=624, all counts 0.
- 2026-11-30 (later): the user sent the whole source pack, `Downloads/Studs UI Pack 4.rbxl` ("heres the ui btw just get this set and change the letter for the top only"). It's a full simulator UI: `StarterGui.GameUI` with `HUD` (Top bar Items / Home / Sell, Left grid Store / Gifts / Index / Pass / Settings / Rebirth, money line, Inventory hotbar, BottomLeft cash, BottomRight boosts, Right Auto Sell / Auto Train / offers) and `Main` windows (Items, Pass, Sell, Index, Rebirth, Settings, Shop, Daily, Gifts; all hidden), font GothamSSm, buttons = TextButton + OuterStroke + Container (Stud texture, Effect, InnerStroke, gradient) + UIShadow. Scripts: `StarterPlayerScripts.Animations` (hover 1.05 / click 0.95 UIScale tweens, Hover / Click sounds, "SunRotate" tag spins, a HUD button opens the `Main` frame **with its own name**) with `OpenManager` (slide up from 0.5, 1.5) and `ClientSoundsManager` (plays `SoundService.SFX.<name>`). All three read and safe.
  - Moved in with Lune (`deserializePlace` → `serializeModel` of GameUI, Animations, SFX) + a localhost server + `SerializationService`. GameUI → StarterGui, Animations → StarterPlayerScripts, SFX → SoundService.
  - Only change: the top buttons. Items → **Lobby**, Home → **Play**, Sell → **League**: both `Container.Text` and `InnerText`, and the button **names** too, because Animations opens the `Main` frame named like the button (left as Items / Sell, LOBBY would open the Items window and LEAGUE the Sell window). LayoutOrder 5 / 10 / 15 unchanged; colours still the pack's purple / blue / orange.
  - Out of the way in `ServerStorage.QBE_OldScreens`: our reference copy (`TopHUD_ReferenceCopy_2026-11-30`) and the pack's mock backdrop (`Background (Delete)` → `StudsPack4_Background`).
  - Capture `ui/kalb/studs_pack4_in_workbench.jpg`. UI audit inspected=1831: autoColor=114 (the pack ships AutoButtonColor on; 91 of those have a visible background, so it's part of its hover feel; left as shipped), emptyImage=6 (the empty hotbar slots 3-8, correct), everything else 0.
- 2026-11-30 (later): from a playtest the user flagged the pack's hotbar ("this thing at the bottom", it sat over the game's Bullet / Touch / Lob throw buttons) and asked for the Index "by all, and then the positions". Studio was in Play; stopped it to edit.
  - `GameUI.HUD.Inventory` (hotbar + inventory list) → `ServerStorage.QBE_OldScreens.StudsPack4_Inventory`.
  - Index tabs (`Main.Index.Buttons`): Common → **All** (green), Rare → **Receivers** (`WR`, blue), Epic → **Tight Ends** (`TE`, purple); text on `Rarity` and its `InnerText`, button names All / WR / TE. Legendary and Secret tabs → `QBE_OldScreens.StudsPack4_IndexTab_*`.
  - Positions come from `Config/Receivers`: 26 wide receivers and 4 tight ends (Kelsey, Bowman, Kettle, McBryde; marked only by a comment, there is no `position` field yet). Wiring the tabs needs one.
  - The cards and the "35/100" count are still the pack's sample content (the game has 30 players). Capture `ui/kalb/studs_pack4_index_positions.jpg`. UI audit inspected=1724: autoColor=90 (the pack's own setting, left as shipped), everything else 0 (the 6 empty hotbar icons left with the hotbar).
- 2026-11-30 (later): the user sent Roblox's top bar (chat / mic / backpack / gear) and asked for the settings gear "in the top left ... right where the inventory one is". Built:
  - The pack's `HUD.Left.Settings` tile → `QBE_OldScreens.StudsPack4_SettingsTile` (Rebirth now sits alone, centred, on the grid's last row).
  - `StarterGui.TopbarGear` (ScreenGui, `ScreenInsets = TopbarSafeInsets`, ResetOnSpawn off, DisplayOrder 10) with ImageButton `Settings`: black at 0.3 see-through, round (UICorner 1), Size (1, 0.76) squared by a UIAspectRatioConstraint (DominantAxis Height), icon = Roblox's own `rbxasset://textures/ui/Settings/MenuBarIcons/GameSettingsTab@2x.png` at 0.72 (ships with every client, nothing uploaded).
  - `StarterPlayerScripts.TopbarGear` LocalScript: turns Roblox's Backpack off (retried with pcall; the game has no tools), hover darkens to 0.15, click → the pack's `OpenManager.Open(Main.Settings)` (required from `PlayerScripts.Animations.OpenManager`, the same module instance, so open / close state is shared).
  - Playtest: backpack off, gear at x 164 (the TopbarInset's left edge, just after Roblox's own buttons), 44 px, click opens Settings. Captures `ui/kalb/topbar_gear_play.jpg`, `topbar_gear_opens_settings.jpg`. Studio's capture doesn't draw Roblox's CoreGui top bar, so the line-up with the unibar is checked by numbers, not by eye. UI audit: nothing in TopbarGear; the pack's AutoButtonColor 89 as before.
  - Seen on the way: the game's old `QBE_CollectionMenu` (LINEUP / PACKS text) shows through behind the pack's left grid.
- 2026-11-30 (later): the user: "add line man to the index too and make the settings gear solid color and the settings isnt centered ... test it before u show me".
  - Index: the pack's Legendary tab (yellow) came back from storage as **Linemen** (`OL`, LayoutOrder 20). Tabs now All / Receivers / Tight Ends / Linemen. The roster has no linemen yet.
  - Gear look, sampled from his screenshot of Roblox's top bar: a solid white gear with a round hole on a solid near-black circle. Roblox's player-side gear icons are all outlines, so `GameSettingsTab@2x.png` was filled in (flood-fill outside + hole, everything else white), cropped and centred on a square: `ui/kalb/gear_solid.png`, local as `rbxasset://qbe/ui/gear_solid.png` (**upload before publishing**). Roblox's own icon is drawn about 4% high in its square, part of why the gear looked off-centre.
  - Position, measured off Roblox's CoreGui `TopBarApp` in a playtest (readable from the Client datamodel): Roblox's buttons are 44 px, at y -46 (12 px from the top of the 58 px bar), menu x16, Unibar x68 w96, 8 px gaps, colour `#121215` at 0.08. The gear was 5 px too high and touching the Unibar. Now Position (0, 8, 12/58, 0), Size (1, 44/58) squared, `#121215` solid, icon 0.52: measured gear x172 y-46 44×44, gap 8, icon offset 0,0. Hover lightens to `#2A2A33`.
  - Playtest checks: backpack off, hover colour, click opens Settings (centred: 957 × 376.5 on 1914 × 753), Index shows the four tabs. Captures `ui/kalb/topbar_gear_v2_index_linemen.jpg`, `topbar_gear_v2_zoom.png`. UI audit: nothing new (the Index tabs' AutoButtonColor is the pack's own).
  - A `StarterGui.ZZ_CosmeticsPreview` appeared that this session didn't make; left alone.
- 2026-11-30 (later): the user, with a screenshot of the row (Roblox logo, Unibar with menu + chat, our gear): "it doesn't fit in with the other ones". Measured on his screenshot: Roblox's circles render `#1A1F24` (= `#121215` at 0.08 over the sky; ours at 0 came out blacker), and their icons are thin 1 px white line drawings about half the button wide; the filled gear was a chunky blob beside them. So "solid color" had meant the circle, not a filled gear.
  - Now: circle `#121215` at **0.08** (Roblox's exact value, read off `TopBarApp.IconHitArea`), icon = Roblox's own **line** gear, `ui/kalb/gear_line.png` (`rbxasset://qbe/ui/gear_line.png`; **upload before publishing**). The source file carries a dark drop shadow at low alpha, which a white tint turns into a glow, so alpha × luminance keeps only the white line. Cropped to the line and centred (the original sits 4 px high in its 90 px square). Icon 0.55 = 24 px.
  - Playtest: gear 172, -46, 44 × 44, gap 8, icon offset 0,0, backpack off, click opens Settings. A capture that included Roblox's CoreGui row (`ui/kalb/topbar_gear_v3_row.png`) shows it matching. `gear_solid.png` is no longer used.
- 2026-11-30 (later): the user: "don't just say linemen, do the lineman positions. The 4 of them." From the project's `Offense players.md` (the offense is 1 QB + 3 receivers + 4 linemen; the proposed lineman roster uses four spots): **Left Tackle (`LT`), Guard (`G`), Center (`C`), Right Tackle (`RT`)**, LayoutOrder 20-23, left to right as they line up. All four are clones of the yellow tab, so the linemen read as one group; the single `OL` Linemen tab is gone.
  - Seven tabs: each 0.12 of the column, list padding 0.025 (7 × 0.12 + 6 × 0.025 = 0.99; last tab ends at 334 of 337 px). "Right Tackle" label widened to 0.96 so every tab's TextScaled text lands at the same 26 px.
  - Playtest: Index opened from the left grid, all seven tabs readable and even (`ui/kalb/index_lineman_positions.jpg`, `_zoom.png`). Audit: nothing new.
  - Linemen aren't in `Config` yet (`Offense players.md` lists 10 proposed, with spots), and the tabs don't filter yet.
- 2026-12-01: the user: "Remove all the other GUIs in the background and also open up this Roblox studio. I forgot where it went."
  - **Where the place lives now:** `Quarterback Empire/ui/kalb/QBE UI.rbxl`. It had been in an older session's temp scratch folder (`…\Temp\claude\…\53e1afde…\scratchpad\qbe-ui\QBE UI.rbxl`, saved 2026-11-30 20:56 with all that day's work), which can be wiped; copied (byte-identical) into the project and opened from there. Studio had been minimised with no place open; Windows has no `.rbxl` association here, so open it with `RobloxStudioBeta.exe "<path>"`. Studio's recent files are in the registry under `HKCU\Software\Roblox\RobloxStudio\…rbxRecentFiles_v03`.
  - **Studio updated overnight** (version-8d7a… → version-7f4fdf…) and the updater deleted the old version folder with `content/qbe/ui`. Rebuilt it in the new version from the project copies (`ui/stud/art`, `ui/stud/tex`, `ui/kalb`). Studio only sees local content files that existed when it started, so a file added mid-session doesn't load until a restart. Keep anything that must always show off `rbxasset://qbe/…`.
  - Background GUIs removed (workbench place only; the game's source on disk is untouched): the 7 old `QBE_*` screens → `ServerStorage.QBE_OldScreens`; `StarterPlayerScripts.QBE.Cash` (the placeholder "$0" bar) disabled; `QBE.Collection`'s placeholder PACKS / LINEUP / UPGRADES / INDEX column hidden (`menu.Enabled = false` before `menu.Parent = PlayerGui`; the script keeps running for its pack / lineup controllers, whose own screens start hidden). StarterGui is now `GameUI` + `TopbarGear`. Gameplay HUDs kept: ThrowHUD (Bullet / Touch / Lob), HikeHUD, PlayCallHUD, ReplayHUD, QBE_Challenge, QBE_Tutorial, Freecam.
  - Gear icon now points straight at Roblox's built-in `rbxasset://textures/ui/Settings/MenuBarIcons/GameSettingsTab@2x.png` (ships with every client: **no upload needed**). Its dark shadow vanishes on the dark circle; placed by numbers: Size 0.6875 (line 24.2 px of the 30.25 px image), Position (0.5, 0.5306) to undo the drawing's 4/90 upward offset. Measured line-centre offset 0, 0.
  - Playtest: only the pack UI, the gear and the gameplay HUDs show (`ui/kalb/clean_background_2026-12-01.jpg`). Audit inspected=1142, all 0 apart from the pack's own AutoButtonColor (93).
- 2026-12-01: the user: the bottom-right boost icons (the "2:00" boost timer, `BoostTemplate`, and the "X1.3" `RebirthBoost`): "get rid of these for now, we might use them later". The pack's whole `HUD.BottomRight` → `ServerStorage.QBE_OldScreens.StudsPack4_BottomRight_Boosts` (no script references it). Playtest clean (`ui/kalb/no_bottomright_boosts.jpg`); audit inspected=1133, all 0 apart from the pack's AutoButtonColor (91). To bring it back: move it into `StarterGui.GameUI.HUD` and rename it `BottomRight`.
- 2026-12-01: the user: remove "You make $133.7T per minute!" and Friend Boost ("we wont be using that"), "then realine the money and rebirth symbol thing". `HUD.MoneyInformation` → `QBE_OldScreens.StudsPack4_MoneyInformation`; `HUD.BottomLeft.Boost` → `QBE_OldScreens.StudsPack4_FriendBoost` (no scripts use either). HUD is now Top, Left, BottomLeft, Right.
  - Realign: `BottomLeft` (a bottom-aligned stack: RebirthFrame above CashFrame) moved to Position (0.0911, 0.9199) so the cash row's centre sits on the throw buttons' row (Bullet / Touch / Lob, centre 651 px at 1157 × 753) and its "$" lines up with the left grid's edge (8.8 px); before, it sat 9 px off the bottom edge. The rebirth icon's art has ~4.5 px of empty space on its left, so `RebirthFrame` got a UIPadding PaddingLeft of -0.0233 to start the icon on the same line as the "$".
  - Checked in a playtest after saving (numbers above); captures `ui/kalb/money_realigned.jpg`, `_zoom.png`. Audit inspected=1130, all 0 apart from the pack's AutoButtonColor (91). The throw-row line-up is exact at that window size; ThrowHUD is the game's own layout, so at other sizes it's close, not exact.
- 2026-12-01: HUD button icons. The user pasted his own prompt for ONE sheet of 6 icons in a 2×3 grid (Packs, Store / Team, Upgrades / Locker, Rebirth: glossy cartoon 3D, thick #1A1A1A outline, top-left light, ~15° 3/4 tilt, transparent, no text). Run through `codex-ui-image` with **`FIT=0`** (a sheet must not be square-fitted), quality medium, prompt verbatim plus the OUTPUT line: `ui/kalb/icons/hud_sheet_prompt.txt` → `hud_sheet.png` (1024 × 1536, real alpha, max 254, no magenta). 1 image generated, 1 opened, 19,353 tokens; budget left: 1 correction.
  - Accepted on the first try: right order, six separate objects with empty gutters at x≈480-544 and y≈496-528 / 992-1040, no text, frames or grid lines; all six read at 64 px.
  - Sliced **by grid cell, not by connected component** (the Packs sparkles are a separate blob and would be lost): each cell trimmed to alpha > 8, fitted to 512 × 512 with an 8% margin → `ui/kalb/icons/packs.png`, `store.png`, `team.png`, `upgrades.png`, `locker.png`, `rebirth.png`. Not wired into the HUD and not uploaded yet (uploads are the user's click).
- 2026-12-01: the icons go in the pack's left tiles. The user sent the pack's own left grid (Store, Gifts, Index, Pass, Rebirth): "they should look like this", and "the rebirth one keep it the same, same with the shop one". `HUD.Left` is now his sheet's grid: **Packs, Store / Team, Upgrades / Locker, Rebirth** (LayoutOrder 1-6). Store (`Shop`) and Rebirth keep the pack's own icons; the sheet's store and rebirth cut-outs are unused.
  - Packs, Team, Upgrades and Locker are clones of the pack's `Gifts` tile (solid InnerStroke, black→colour UIGradient at 90°, GothamSSm label with its strokes). Colours: Packs AA00FF / stroke E2A8FF, Team 0055FF / 9DBBFF, Upgrades 22DD00 / B6FF9A, Locker 00D5C8 / 9AFFF7. Icon Size (1, 1), image `rbxasset://qbe/ui/hud_<name>.png` (local preview, **needs uploading before publishing**).
  - Gifts, Index and Pass tiles → `ServerStorage.QBE_OldScreens.StudsPack4_HUD_Gifts / _Index / _Pass`. The `Main.Index` screen (with the position tabs) is untouched but has no button now. The new tiles open nothing yet: `Animations` only wires a HUD button to a `Main` frame of the same name, so they are safe until screens named Packs / Team / Upgrades / Locker exist.
  - "Upgrades" is a longer word, so TextScaled set it at 17 px against 22-24 for the others; its label is 1.1 wide → 22 px (same as the pack's "Rebirth").
  - Playtest at 1157 × 753: all six icons IsLoaded, labels 22-24 px, captures `ui/kalb/hud_tiles_v1.jpg`, `hud_tiles_v2.jpg`. Audit inspected=1134, all 0 apart from the pack's AutoButtonColor (92).
- Lesson: images newly copied into Studio's `content/qbe/ui/` **did** load mid-session this time (2026-12-01, new file names never requested before). The earlier "no mid-session pickup" was likely a name Studio had already cached as missing: use a new file name rather than overwriting one.
- 2026-12-01: the user: the first icons "do not look like the ones that I just sent you", regenerate them; keep Store and Rebirth as they are; "fix the order". Order picked (asked): **Store, Packs / Team, Upgrades / Locker, Rebirth** (LayoutOrder 1-6; `Shop` = 1).
  - Style reference: the pack's 5 icons (`rbxassetid` 120193355846545 basket, 102676513430236 gift, 129030873600192 book, 112856256743878 ticket, 121755902488154 rebirth arrows), drawn at 360 px on magenta in a playtest ScreenGui, captured, keyed and cropped → `ui/kalb/icons/pack_refs/*.png` + `pack_style_ref.png` (collage on white).
  - What the first sheet got wrong vs the pack: a **thick outline in a dark shade of the object's own colour** (maroon / navy / brown, not black), **clean vector shading with 2-3 tone gradients** (not a soft 3D render), and **small white 4-point twinkles**. Those three went into `hud_sheet_v2_prompt.txt` (2×2: Packs, Team / Upgrades, Locker), with the collage attached. `hud_sheet_v2.png` (1254², real alpha): 1 image, 27,623 tokens. **The hud_sheet budget (2) is now used up.**
  - Cut per cell → `packs_v2.png`, `team_v2.png`, `upgrades_v2.png`, `locker_v2.png`; in Studio as `rbxasset://qbe/ui/hud2_<name>.png` (new names). The first sheet's cut-outs stay as rejects for reference.
  - Playtest: all six IsLoaded, order checked by position, labels 22-24 px; `ui/kalb/hud_tiles_v3.jpg`, `_zoom.png`. Audit inspected=1134, all 0 apart from the pack's AutoButtonColor (92).
- Lesson: "they should look like this" with a screenshot of existing icons means **regenerate to match that style**, not "put them in these tiles". When new icons join an existing set, attach the set's own icons as the style reference from the start and name the outline colour, shading type and sparkles.
- 2026-12-01: **new pack `Downloads/UI.rbxm`** (a stud-style kit: `ScreenGui Imported` → `UI` (16:9 UIAspectRatioConstraint) → `HUD` + `Menus` CanvasGroup, one LocalScript that opens a menu named like the HUD wrapper, slides the HUD away and blurs). The user's 18-point spec to match every change made on the old template. Now `StarterGui.QBE_HUD`; untouched copy `ServerStorage.UnusedHUD.NewPack_Original`. Everything removed is in `ServerStorage.UnusedHUD` (old pack HUD = `OldPack_HUD`, old menus = `OldPack_Menus`; the old `GameUI` stays only for its Settings window, which the top-bar gear opens through the old `Animations.OpenManager`).
  - Top: Shop/Base/Upgrades → **Lobby (purple) / Play (blue) / League (yellow-orange)**. The pack's level bar → `HUD.LeagueBar` under them ("Rookie League · Stage 3 / 12", fill = stage/12); its +10/+50/+100 Levels buttons out.
  - Top left: `TopbarGear.Rewards` = clone of the gear (44 px, #121215 @ 0.08, x = gear + 52 px), white line gift by Codex (`ui/kalb/icons/rewards_gift.png`, 1 image, 14,119 tokens → `rbxasset://qbe/ui/rewards_gift.png`), red "!" `Badge` shown while its `RewardReady` attribute is true (nothing sets it yet). Opens the pack's **Daily** menu via `QBE_HUD.OpenMenu` (BindableEvent added to the pack script).
  - Left: 2×3 **Store, Packs / Team, Upgrades / Locker, Rebirth**, all clones of the pack's Shop tile (frame height 0.371 → 0.5506, rows 0.1738 / 0.5 / 0.8262). Store and Rebirth keep this pack's icons; the others use `hud2_*`. The pack's "!" badge moved from Rebirth to Store; Rebirth got a "%" label (cash ÷ rebirth cost). A wrapper's `Menu` attribute names its menu: Store → Shop, Team → Index (the collection), Upgrades → Upgrades, Rebirth → Rebirth; Packs and Locker have no menu yet. Index and Daily tiles out (Index via Team, Daily via Rewards).
  - Index menu: rarity tabs → **All / Receivers / Tight Ends / Left Tackle / Guard / Center / Right Tackle** (7 tabs in the old 5-tab column, h 0.0973, gap 0.0205; text 20 px, all fit; originals in `UnusedHUD.Index_RarityTabs`). Not filtering yet.
  - Right: **Starter Pack!** R$5 (`IconAssetId` attribute empty: our icon still to come) and **x2 Money** R$49 (`Tiers` = x2:49, x4:129, x8:299, x16:599; the label follows the player's `CashMultTier` attribute; no purchase wired). x2 Luck and the bottom-right Events out. `Right` has a UIListLayout (centre/centre) at P(0.911, 0.5).
  - Bottom left: Friend Boost out; a rebirths line ("3 · x1.5" + the rebirth icon) above the cash; "+" has `Menu = Shop`.
  - `StarterPlayerScripts.QBE_HUDBind` fills cash, rebirths, league bar and Rebirth % from the server's State "Profile" view (cash, leagueName, stage, rebirths, moneyMult, rebirthCost). `DriveHUDGate` keeps HikeHUD / PlayCallHUD off and ThrowHUD's Bullet/Touch/Lob hidden until a State "Game" event, until phase "End". `MenuBlur` makes `Lighting.MenuBlur`, 18 over 0.2 s while any window in `QBE_HUD.UI.Menus` or `GameUI.Main` is visible; the pack script's own blur was removed.
  - Menus: body `Background` → RGB(42,44,49) @ 0.06, its stroke black 0.016 (ScaledSize), `InsideStroke` hidden; inner `Background` boxes black @ 0.5 (43); non-button stud cards (Shop cards, Daily days, Rebirth To/From; 12) → Main black @ 0.5, gradient + inner stroke off, lip shadow off; bar tracks black @ 0.5. Buttons untouched. Old Settings: InnerStroke off.
  - Button feel: AutoButtonColor off everywhere (74); the pack script presses to 0.95 in 0.08 s on MouseButton1Down/Up (no hover size); the old Animations script hover 1, 0.08 s; gear and Rewards use a UIScale press.
  - Playtest (1141 × 745): every menu opened → body 2a2c31 @ 0.06, blur 18; real clicks: X closes and blur 0, Rewards → Daily, Team → Index, gear → Settings and back to 0. Lobby: HikeHUD / PlayCallHUD off, Bullet/Touch/Lob hidden. Rewards (224, −46) level with the gear (172, −46), both 44 px. Right pair share centre x 1039.5. Captures `ui/kalb/newpack_lobby.jpg`, `_settings`, `_daily`, `_index_tabs`. Audit inspected=1385, **all 0** (autoColor too).
  - Known: the pack lays out inside a 16:9 box pinned to the top, so the right pair is centred on that box (exact on a 16:9 screen; in Studio's 1141 × 745 window its centre is 314 px against the screen's 372).
- Lesson: in this pack a HUD button is a wrapper Frame (Stroke, Shadow, Color{Main, Studs, Mask, Icon, Title}) with a full-size `Button` TextButton; the script finds the menu by the wrapper's name, so renaming a wrapper silently unhooks it — use a `Menu` attribute instead. Click Studio UI by `instance_path`; the capture's pixel coordinates are not the click coordinates.
- 2026-12-01 (evening): the user's notes on the new pack + "do the every device check ... all of the GUIs".
  - **Outlines:** each pack button's outline is a UIGradient on `Color.Main`'s UIStroke = the fill colours mixed toward white (top ~85%, bottom ~50%); recoloured clones kept their source's outline (League had a green outline on orange). Now one rule on all 62 coloured buttons: stroke = fill:Lerp(white, 0.85 / 0.5). **Bottoms:** the `Shadow` lip was fill bottom × ~0.33; now × 0.55 (multi-colour/rainbow and dark insets left alone).
  - Starter Pack sunburst 1 → 0.72. Right pair moved up (centre 0.38 of the screen). Rebirths + cash moved down (frame bottom at 0.99).
  - Index tabs: a `Tabs` ScrollingFrame in the old 5-tab column; 7 slots (aspect-locked, ~4.9 visible); canvas = `UIListLayout.AbsoluteContentSize` + padding, set by `HUDLayout` (AutomaticCanvasSize and a scale CanvasSize both got the aspect-locked rows wrong). Scrolls to Right Tackle with a 4 px gap.
  - **Every-device fix:** the pack's `UI` box was 16:9 with width = screen width (`ScaleWithParentSize`, DominantAxis Width), so on phones (wider than 16:9) it was taller than the screen (top row and cash cut off) and on 4:3 / short windows everything sat high. Now `UI` is full screen; each HUD group has a `ShapeLock` UIAspectRatioConstraint (FitWithinMaxSize, its 1920×1080 shape) and is anchored to its edge (Top A(0.5,0) y 0.015, LeagueBar A(0.5,0) y 0.122 cut to its visible height, Left A(0,0.5) x 0.0103, Right A(1,0.5) x 0.9964 y 0.38, Label A(0,1) y 0.99). Menus: the aspect constraint moved onto the `Menus` CanvasGroup (16:9, FitWithinMaxSize) inside the area under the 58 px top bar.
  - `StarterPlayerScripts.HUDLayout`: moves Top + LeagueBar under the top bar when they would hit Roblox's buttons + our gear/gift (phones); scales the game's fixed-pixel HUDs (ThrowHUD, HikeHUD, PlayCallHUD, QBE_Challenge, QBE_Tutorial, ReplayHUD) by clamp((H−58)/582, 0.65, 1) per top-level piece; grows menus on short screens (usable height < 520) as far as they fit, max 1.6× (phone text 6-7 px → 10-17 px; smallest left: Shop Lucky Roll odds 8 px); sizes the Index tab canvas. The pack script re-reads panel homes before sliding the HUD away (so HUDLayout's moves stick).
  - `DriveHUDGate` also hides the league bar and the left grid during a drive (they sit where the play-call scoreboard and the HIKE strip go), and the league bar while the ring-challenge label shows.
  - `QBE_HUDBind` asks `Request:InvokeServer("Profile")` once at start (the first State "Profile" goes out before it connects; it showed the pack's "$100,000" / "3 · x1.5").
  - The pack's Click sound (70918698908416) is private to its maker ("User is not authorized"); now the old pack's click 5852470908 (original kept as the `OriginalSoundId` attribute).
  - **Device check method** (Studio can't drive its device emulator from a script): in a playtest, clone `QBE_HUD.UI`, `GameUI.Main` and the game HUDs into frames sized to each device's safe area (landscape): iPhone SE 667×375, iPhone 14 750×369, Pro Max 838×409, Android 800×360 and 640×360, iPad 1080×810, iPad Pro 1366×1024, laptop 1366×768, desktop/TV 1920×1080, ultrawide 2560×1080, the user's Studio window; apply HUDLayout's rules; measure off-screen, under-top-bar, group overlaps (lobby HUDs vs everything, drive HUDs vs Top/Right/Label), smallest text. Result: **all 11 OK**; HUD text ≥ 10 px on phones; menus all inside and below the top bar. Contact sheets `ui/kalb/devices_lobby_hud.jpg`, `devices_menus.jpg`; live `hud_after_fixes.jpg`, `index_tabs_scroll.jpg`. Audit inspected=1393, all 0.
  - Not covered: Roblox's own touch controls (the thumbstick lives bottom-left, under the cash on phones; display only, the "+" is the one tap target there); the game's placeholder screens (Packs, PackOpen, Lineup, Upgrades, Index, QBE_CollectionMenu) are disabled and get replaced, so they weren't checked.
  - Correction after the screenshot check (the numbers alone passed): the first phone menu sheet showed the Index tabs cut off at 1.49x. Two causes: the tab column sticks out past the Index frame (fit now measures the window's children, not its frame), and `Menus` is a **CanvasGroup, which clips to its own 16:9 box** (narrower than a phone screen), so the fit must stay inside that box. Now: Shop 1.38x, Index 1.19x, Daily 1.52x, Upgrades 1.44x, Season Pass and Rebirth 1.6x, all inside the box, phone text 10-16 px (Shop Lucky Roll odds 8 px). Sheet `ui/kalb/devices_menus.jpg`; before/after vs the user's four screenshots `ui/kalb/compare_the user_notes.png`.
- 2026-12-01 (night): "more vfx", "the + needs to come next to the number", "improve the league bar", "fix the big buttons when I don't start".
  - **Starter Pack effects:** extra layers in the slot (all inside it, at most 0.78 of its size): `PinkRays` (76286590540512, FF5FAE, IT 0.05, size 0.62, turns -360°/11 s) under the pack's `Sunburst` (0.72, turns 360°/16 s, breathes x1.08); `Glow` (star flash 18118762332, FFD6EA, IT 0.12) pulses to 0.5 and tilts 25°; the heart bobs and tilts, and a `Beat` UIScale beats to 1.08 every ~2.4 s; each beat throws a pink `Pulse` (Glow clone 0.3→0.76, fades in 0.6 s). `Sparkles` frame: 4-point stars (14221498728, 7216849325, 7216849075; white / FFF2B3 / FFC2E0) pop in a ring of radius 0.22-0.4, peak size 0.13-0.22, every ~0.15 s, live 0.85 s, plus small white/pink specks that drift up and fade (1.1-1.6 s). All driven by `StarterPlayerScripts.StarterPackFX`. Round 1 (rays IT 0.25, sparkles 0.09-0.16 every 0.28 s) was still too faint against the sky; the side-by-side showed it.
  - **Cash "+":** `QBE_HUDBind` places `CashAdd` 0.35 of its width after the cash text's right edge (TextBounds), on TextBounds and AbsoluteSize changes; the limit is now 0.97 of the label (the pack's spot as the limit made the + overlap "$10,000,000"). Measured gap 11 px at $0, $10,000,000 and $1,234,567,890.
  - **League bar:** "ROOKIE LEAGUE" title above in gold gradient (FFF4B0→FFB300), "Stage 1 / 12" inside the bar, darker track (1C1D22) with a black outline, 11 tick marks at each twelfth (stages), a gloss strip; `QBE_HUDBind` fills `Fill`, `FillStuds` and `Gloss` together.
  - **Giant gear/gift in Edit view:** the `TopbarGear` buttons were sized by scale + UIAspectRatioConstraint, which is right in Play (the TopbarSafeInsets strip) but huge in the Edit viewport (the strip there is the whole screen). Now fixed 44×44 px at (8,12) and (60,12), constraints removed; same spot in Play.
  - Checks: playtest captures + side-by-side with the user's four screenshots (`ui/kalb/compare_starter_fx.png`, `ui/kalb/compare_round3.png`); audit inspected=1409, all 0.
- 2026-12-01 (late): "make the backgrounds of these more transparent and the tabs stretch across more" (Rebirth window + its header).
  - All 8 menus (Upgrades, Shop, Rebirth, Index, Daily, TradeSelectPlayer, Trade, SeasonPass): `Body.Background` 0.06 → **0.3** (inner black boxes stay 0.5); `Header` width = **1.05 × the window** (was 1.0, so the body's black outline made the body look wider than its header; now the header overhangs like a banner). Originals kept as attributes `BaseTransparency` (Background) and `BaseWidth` (Header). Every header still inside the `Menus` clip box (playtest numbers). Compare `ui/kalb/compare_menus.png`. Audit inspected=1409, all 0.
  - Known: the tutorial's "Skip tutorial" label (QBE_Tutorial, DisplayOrder 0, under the menus) shows through the see-through body while the tutorial runs. Hiding it by toggling ScreenGui.Enabled was tried and reverted: the Tutorial script and DriveHUDGate use Enabled as their own state.
- 2026-12-01 (late, 2): the user: "these backgrounds shouldn't have changed" (HUD grid, top buttons, Lucky Roll buttons, Shop header); asked, he chose **undo the outline/lip change**. Button fills, studs and pattern art had never changed (diffed against `NewPack_Original`); the paler look was the lightened outline (fill → white 0.85/0.5) and lip (fill × 0.55) from the earlier round. Now every pack button's `Color.Main` UIStroke gradient and `Shadow` colour are the pack's own again: 61 matched by path, 9 by same fill, the 7 recoloured ones by nearest original colour (Packs/Lobby ← Buy3 purple, Team/Play/Locker ← Index cyan, Upgrades ← CashAdd yellow-green, League ← Daily yellow-orange). Menu bodies stay 0.3 and headers 1.05. Compare `ui/kalb/compare_restored_outlines.png`.
- Lesson: don't "fix" a pack's button outlines with a formula; its light, saturated per-colour outline and dark lip are part of the look. When a recoloured clone needs an outline, take it from the pack button nearest its new colour.
- 2026-12-01 (late, 3): the user sent two crops: a button edge ("fix this, it kinda happens on all buttons") and a window body ("nothing should be transparent but that material"), then "this background on all ui".
  - Button edge: the pack draws `Color.Main`'s UIStroke **Inner** and insets Mask/Studs by exactly its width, so at screen pixels a 1 px line of the flat fill shows between outline and art. Tried (a) Mask/Studs +2 px (exposed the art's own bottom row as a light line) and (b) outline x1.35 inward (closed the gap but the light band read wider). **The user: "revert this"**: all 69 outlines back to the pack's width; images back to size. The 1 px line is the pack's own look; leave it unless he asks again.
  - Backgrounds: the see-through window body (2A2C31 @ 0.3) is now on **all** windows: the 8 pack menus and `GameUI.Main.Settings` (was 0.06). Nothing else in a window is see-through: the 86 inner boxes (black @ 0.5 Background/Main/Bar/Progress, Settings Template rows, avatar 282828 @ 0.5) are solid in the colour they showed over the body (151619 ×79, 292a2d ×4, 050506 ×2, 0b0b0c ×1); originals in each box's `BaseBG` attribute ("hex@transparency"). HUD overlays (league-bar ticks and gloss, Settings texture effects) unchanged.
  - Draw order: QBE_HUD and the game HUDs were all DisplayOrder 0, so the tutorial label sometimes drew **over** a menu header. QBE_HUD and GameUI are now DisplayOrder 5 (game HUDs 0, ReplayHUD / TopbarGear 10).
  - Compare `ui/kalb/compare_bg_all.png`. Audit inspected=1409, all 0.
- Lesson: ScreenGuis with equal DisplayOrder have no fixed stacking; give menus their own higher DisplayOrder.
- Lesson: when only the window body should be see-through, bake each inner box's look over the body into a solid colour; nested 0.5 boxes otherwise let the world through at 15%.
- 2026-12-01 (night): Settings: "remove high quality and add a codes to redeem codes", then "the codes just look squeezed in ... make it longer, add join the Discord (no group yet)" with a reference (Codes window: title, two-line subtitle, wide "Code Here..." box, Submit below).
  - High Quality row → `ServerStorage.UnusedHUD.Settings_HighQuality`. Nothing scripted the Settings rows (static pack art; Music/SFX sliders not wired yet).
  - `Scrolling.Codes`: a block 2.6 rows tall built from the pack's own pieces: title "Codes", RichText subtitle "Join our <Discord> for more codes!" (blue 8EA1FF; text in the block's `Subtitle` attribute; add the group when it exists), the Music bar's dark track as `Field` with a TextBox `Input` ("Code here..."), VFX's green button as `Button` "Redeem" (Active = true). Its strokes ÷2.6 (the pack's ScaledSize strokes grow with the box's short side).
  - `StarterPlayerScripts.SettingsCodes`: Redeem or Enter → `Request:InvokeServer("Redeem", code)` (the game's own `ServerScriptService.QBE.Codes`, codes in `Config.Codes`; LAUNCH = $500). Result shows in the box: "+$500!" green, or "Invalid code" / "Code expired" / "Already redeemed" red, back to the placeholder after 2.5 s. Tested only with a made-up code (a real code would write the save).
  - Settings window made 27% taller at the same width: rows, header and close button got `ShapeLock` aspect constraints (rows 8.048:1) so they keep their size; list padding scaled; canvas = the view (no empty scrolling). Moved to y 0.55 so it clears the league bar. Originals kept as `Base*` attributes. Compare `ui/kalb/compare_codes.png`.
- Lesson: a pack GuiButton with `Active = false` never fires `Activated` (it does fire MouseButton1Click). Set Active = true on buttons you wire.
- Lesson: Studio's mouse tool x/y lands 58 px lower than GUI coordinates (inset) and it can't focus a TextBox; click by `instance_path`, set TextBox text from code for tests.
- Lesson: in a ScrollingFrame, child Y scale is relative to the frame's view height; growing the window grows the rows. Lock row shapes with aspect constraints before resizing a window.
- 2026-12-01 (night, 2): the user pasted a full HUD + menus spec. Asked about conflicts: **keep** the see-through bodies (not the spec's solid 0.06); Starter Pack "stop spin, remove sparkles"; "everything in one go".
  - Rebirth `Percentage` → UnusedHUD. Starter Pack: Sunburst / PinkRays / Glow Rotation 0, no turning tweens; `Sparkles` → UnusedHUD; `StarterPackFX` keeps the sunburst breathe, glow fade, heart bob + beat and the beat's pink pulse (no rotation).
  - Cash pill tiers: `Tiers` = "x2:25,x4:49,x8:99,x16:199"; `QBE_HUDBind` shows the next tier from `CashMultTier` (0..4): x2 green (the pack's), x4 GOLD FFC83D→E08A00 (outline/lip from the pack's yellow-orange button), x8 DIAMOND 6FF3FF→2FA8FF (pack's cyan), x16 RAINBOW (horizontal), then "MAX x16" rainbow, price hidden, `Maxed` = true. Checked all five states in a playtest (client-only attribute).
  - Kept the user's later position for the right pair (y 0.38), not the spec's vertical middle.
  - The server has only a single x2 `DoubleCash` pass (R$99); no x4-x16 ladder, and `Config.Products` prices differ from the spec. The workbench shows the spec's prices; the real game's Config/server is not changed here.
- 2026-12-01 (night, 3): the 8 spec menus, built by three ui-builder agents in turn (one Studio, so never two at once), each from cloned pack windows, with real Config data, in `StarterGui.QBE_HUD.UI.Menus`: **League** (SeasonPass clone; tabs Rookie..Legend with locks; winding 12-node path in `Body.Path.Scroll` with a gold/grey track, big rainbow BOSS node, Next Up card, footer), **Store** (old Shop; tabs Passes / Cash / Offers, Gift buttons + player picker), **Packs** (Rookie Pack, Open 1/3/10, odds, luck, pity, Index of 30, reveal with shake/flash/burst, Skip / Open Again), **Rewards** (old Daily; daily 1-7 + streak, 11 playtime gifts, 8-slot spin), **Team** (old Index; lineup X/Y/Z, collection with rarity filter, card stats), **Upgrades** (3 rows, real gains), **Locker** (4 tabs, turning ball ViewportFrame), **Rebirth**. One LocalScript per menu (LeagueMenu, StoreMenu, PacksMenu, RewardsMenu, TeamMenu, UpgradesMenu, LockerMenu, RebirthMenu) + shared `MenuKit` (money format, buttons, tabs, matched text sizes; a window's `Tab` attribute picks its tab).
  - HUD wiring: tiles' `Menu` attributes (League, Store, Team, Packs, Locker), gift → Rewards, `HUDMenuLinks`: Store tile → Passes, cash "+" → Cash, cash pill → Passes, Starter Pack → Offers. Clicked through in a playtest: every button opens the right window/tab; blur 18 open, 0 closed.
  - Real Requests wired where the server has them (Purchase, GiftTarget, OpenPack, PackOdds, Rewards/ClaimDaily/ClaimPlaytime/Spin, Upgrade, Rebirth, SetLineup, BuyCosmetic/EquipCosmetic, Action "Play"); display-only where it doesn't (x4-x16 ladder, Rebirth Skip, Rainbow Rush / Galaxy / Classic Groove, the Starter Pack timer). Every product id in Config is 0, so purchases answer "unavailable" until the user creates them. None of the real flows were run (playtests write the save).
  - Phone text: `HUDLayout` now centres a window before scaling it up on short screens; all 8 windows' smallest text >= 10.7 px at 667x375 (emulated, not a device).
  - Pack script fix: switching menus slid the HUD back, and reopening within 0.35 s of a close saved a half-way spot as home (left grid stuck at x -10). `slideHud` now does nothing when already in that state, re-reads homes only when the HUD is at rest, and `awayPosition` measures from home.
  - Spec prices shown differ from `Config.Products` (x2 25 vs 99, VIP 99 vs 199, Super Lucky 49 vs 99, Golden Football 79 vs 149, cash 15/49/149 vs 25/99/399, Packs3/10 25/75 vs 49/149, Retry 15 vs 29, Comet Tail 49 vs 99, Meteor Drop 79 vs 149): the user to decide; the real game's Config was not touched.
  - Art still needed: team logos (nodes show tinted initials), Golden Football icon, receiver portraits, cosmetic icons, an Accuracy icon, trail / ball-skin templates for the Locker preview.
  - Captures in `ui/kalb/menus/` (+ `compare_league.png`). Audit inspected=3129, all 0.
- 2026-12-02: Studio for `QBE UI.rbxl` was gone (closed with the previous session) and the file on disk was last saved 2026-12-01 16:22, before all of the above. Studio's auto-recovery `%LOCALAPPDATA%\Roblox\RobloxStudio\AutoSaves\QBE UI_AutoRecovery_0.rbxl` (21:24) had everything except the last slide fix. Copied to **`ui/kalb/QBE UI (recovered 2026-12-01 2124).rbxl`** (the original left untouched), re-applied the slide fix, tested, saved. That copy is now the current workbench.
- Lesson: save (or ask the user to Ctrl+S) after each big round; Studio auto-recovery lives in `AppData/Local/Roblox/RobloxStudio/AutoSaves/<name>_AutoRecovery_0.rbxl`. Open a recovered copy under a new name instead of overwriting the original. `.rbxl` has no file association here: launch `RobloxStudioBeta.exe "<path>"`.
- Lesson: a top-bar button sized by scale looks right in Play and giant in Edit (its ScreenGui is full-screen there); size top-bar buttons in pixels.
- Lesson: judge HUD effects against the real background (sky), cropped and enlarged next to the reference; transparency that reads fine on a dark test background vanishes on light blue.
- Lesson: anything inside a CanvasGroup is clipped to the group's box; scale-ups inside it must fit the group, not the screen. Check a fit by screenshot, not only by frame rectangles.
- Lesson: a pack laid out in one 16:9 box with `ScaleWithParentSize` + DominantAxis Width overflows phones and floats on 4:3. Anchor HUD groups to their own edges with a FitWithinMaxSize shape lock, and keep only the menus in a centred 16:9 box under the top bar.
- Lessons: match a Roblox top-bar button by reading its CoreGui properties (colour **and** transparency) and copying them, and copy its icon style (thin line icons), not just its size.
- Lessons: to line a custom button up with Roblox's top bar, read `CoreGui.TopBarApp` positions in a playtest instead of guessing from `TopbarInset`. Studio's capture doesn't draw the top bar, so check by numbers.
- Lessons: a `TopbarSafeInsets` ScreenGui's area is the free top-bar strip (here 1750 × 58 at y -58), so a button there sits after Roblox's own buttons by itself. A UIAspectRatioConstraint only shrinks a box, never grows it: Size (0, h) stays 0 wide; give it full width and let the constraint square it.
- Lessons: when the user names a texture, use his file. The ui-resources L tile (`stud_tile.png`) only has L marks; his has alternating L corners and filled squares. Check a webp's alpha before keying: his texture looked white-backed in the preview but was already transparent. Judge the stud pitch and text size on a side-by-side at the reference's scale, not by eye: the first pass had studs a third too big and text too small.
- Lessons: Luckiest Guy has odd lowercase (it set "League" as "LeAGUe"): use it in upper case only. Bangers' thin strokes vanish under the template's ScaledSize UIStroke at 1.6x; keep it at the template's 1x. Stop the throwaway file server by PID, never by killing every node.exe. Not saved to disk yet (the user saves the place).
- Loading an `.rbxm` the user sends into the open place: copy it to the scratchpad, serve it from a tiny node server on 127.0.0.1, then in Edit `SerializationService:DeserializeInstancesAsync(buffer.fromstring(HttpService:GetAsync(url)))`. Stop the server by its PID (`Get-NetTCPConnection -LocalPort <port>`), never by killing every node.exe (the MCP servers are node too).
- 2026-12-02 (takeover from the "UI button labels" chat): the user: "I don't really like the inside UIs right now" and "the HUD buttons on the very left don't match, it's all the shop button". Worked in the recovered copy (the current workbench).
  - **Left grid:** in this copy the six tiles already had their own pack colours (Store red, Packs purple, Team blue, Upgrades green, Locker teal); the user's "all red" was most likely the older `QBE UI.rbxl`. Only Rebirth was still purple: it now has the pack's own pink-red (the window Exit button's fill FF70A9→FE1D21, stroke FFB9D5→FF5C5F, lip 550001), and the Rebirth window header got the same so tile and window match. Originals in `Orig*` attributes. The x2 pill's edit-time price text said 49; now 25.
  - **Why the menus looked dull:** an earlier "inner boxes black at 0.5" pass also hit 31 coloured product cards (Store passes / cash / offers, Rewards day and gift cards, Rebirth From/To, League Next Up, Packs hero): their `Main` fill was set to 151619, their UIGradients turned off and their lips hidden, so every card read grey. Restored to the pack's own look (white fill, gradient on, lip shown); old values in `DarkCardBG` / `DarkCardLipBT` / `WasDisabled`. The pack's own `NewPack_Original` Shop is the reference: coloured sunburst cards on the black body, black cells only for small item slots.
  - **Flat black panels made into pack cards** (`CardBG`: the pack card's `Main` with its gradient, plus the tileable stud texture `rbxassetid://98726027499281` at 26 px, the one the Settings window uses, so studs never stretch): League path = field green (Upgrades tile colours), Spin = purple, Team lineup = blue, Locker preview = teal. The old `Background` frames are hidden (`HiddenFor` attribute), not deleted.
  - **Team grid:** 4 portrait cards per row like the pack's Index (picture, name, OVR, full-width Equip strip), not 2 wide cards with a squeezed "In Lineup" box. `TeamMenu.sizeGrid` uses COLS = 4, height 1.25 × width; the rarity word is hidden on grid cards (the card colour shows it). Old layout in the template's `OldLayout` attribute.
  - **Locker cells:** each item is now a rarity-coloured pack card (Team card's Stroke/Shadow/Color pieces, `Kit.paint` by rarity) with a white rarity word.
  - **Tutorial bleed-through fixed:** `MenuBlur` hides the placeholder tutorial line and Skip button (their `Visible`, not the gui's `Enabled`, which the tutorial script owns) while any menu is open.
  - **Store descriptions:** "Chat tag", "x2 luck 15 min" and "Ball skin" lost their second line at runtime. `Kit.equalize` without the `scaled` flag fits wrapped text with no margin, and the render needs about 1 px more. `StoreMenu.group` now passes `true` (2 px margin).
  - Audit inspected=3146, all 0. Saved. Captures: `ui/kalb/menus_v2_2026-12-02/` (14 screens, `ALL_SCREENS.png`, `BEFORE_AFTER.png`).
- Lesson: before restyling "inner boxes", list which frames are product cards (Color.Main with a UIGradient) and leave those alone. A black fill under a pack gradient turns the whole card grey.
- Lesson: when the user says the insides "don't look right", put the pack's own original window next to ours first (`ServerStorage.UnusedHUD.NewPack_Original`, cloned into StarterGui with its scripts removed, then deleted). The difference showed straight away.
- Lesson: stud images on pack cards are baked for one aspect ratio and stretched. For a new panel of another shape, use the tileable stud texture with a fixed tile size instead of stretching a card's image.
- Lesson: Studio's `screen_capture` does not draw ViewportFrames at all (a bare neon cube in its own ScreenGui didn't show). The Locker's turning 3D ball can't be checked by capture; the user has to look in his own playtest.
- 2026-12-02 (football look, samples only): the user on the v2 menus: "it doesn't look like our game and the decals suck, like for the football, I just hate it all." He picked a FOOTBALL PLAN (real ball renders, real players, stadium emblems, one Codex football icon set, navy/turf colours with rarity only on tags and borders). Per the one-sample-first rule, only samples were built; the rest waits for his OK.
  - **Real ball renders:** new `assets/cosmetics/skin_tex/render_icon.py` (from `preview_real.py`): `blender -b --factory-startup -P render_icon.py -- Football.obj <ColorMap> <out.png> [rough] [metal] [size] [yaw]`. It renders one transparent, square, orthographic 3/4 shot, tightly framed. Yaw 60 shows the laces. All 11 are in `ui/art/footballs/` (`balls_sheet.png`): Practice Ball plus the 10 skin-pack ColorMaps. Chrome, Gold and Glacier use roughness 0.25 and metallic 0.6.
  - **The original `Football_COL.png` has a printed "Wilson" logo twice** (a real brand). `ui/art/footballs/Football_COL_nologo.png` copies plain leather from the outer panels onto the two printed panels, keeping stripes and lace holes; the original is untouched. cv2 inpaint was tried first and left dark smudges and blurred stripes. The in-game ball still uses the logo texture; the user to decide.
  - **Locker sample:** Ball Skins tab lists the 11 real skins (rarities and prices are PLACEHOLDERS in `LockerMenu.BALLS`, display-only); navy cards (`Kit.STYLES.navy`) with the rarity colour only on the inner border and a rounded rarity tag (`Kit.RARITY_HEX`, Mythic red-pink); turf preview with chalk yard lines and the selected ball as a big floating 2D render (`Ball2D`; the old 3D ViewportFrame used a stand-in sphere and is hidden); teal accent: header + selected tab, other tabs navy (`Kit.tabs` paints them when the window has an `Accent` attribute). Body navy 111A2E at the chosen 0.3 transparency.
  - **League sample:** stage nodes and Next Up show stadium emblems (`StarterPlayerScripts.TeamEmblems`, team id -> asset id). The pairing is a PLACEHOLDER (in order); the 60 game teams (Sandbox Sharks...) and the 60 stadium teams (Air Forse Falkons...) have different names.
  - **Codex icon sample:** Rebirth = our ball inside gold spin arrows (`ui/kalb/icons_football/rebirth.png`, 18k tokens, attached `pack_style_ref.png` + the Practice Ball render). Now on the HUD tile, the Rebirth counter, the Rebirth header and Retry Game.
  - Local previews: images live in Studio's `content/qbe/ui/` (`balls/`, `balls_t/` trimmed, `emblems/<id>.png`, `fb_rebirth.png`). Nothing uploaded; uploads are the user's click.
  - Audit inspected=3204, all 0. Saved. Sheet: `ui/kalb/football_look_2026-12-02/SAMPLE_BEFORE_AFTER.png`.
- Lesson: the user's uploaded images (the stadium emblems, your Roblox account) do not load in the unpublished UI workbench: `rbxassetid` fails and `rbxthumb` shows the broken-image icon. Preview them from `content/qbe/ui/` when `game.PlaceId == 0`, and use the asset id in a published place.
- Lesson: Studio caches `rbxasset://` files for the whole session; after replacing a file, save it under a new name or path (or restart Studio) to see the change.
- Lesson: a square render of a long object leaves empty space above and below; trim to the alpha bounding box before using it as an icon, or it draws half size in a Fit box.
- Lesson: check a real asset's texture for brand logos before putting it in UI art (the cached ball said "Wilson").

## 2026-12-02 (late): board B picked; Locker built, colours proposed
- The user picked style board B (`ui/style_boards_2026-12-02/B_cartoon_v2.png`, bright cartoon: sky-blue studded panel, orange banner header, green tabs, rarity-coloured cards, yellow price pills). His words: keep what we have, fix the colours and "some uis", and use board B's layout for the Locker. This replaces the navy/teal football Locker sample.
- **Locker = board B 1:1** (sizes measured from the board, old layouts kept in each object's `PreBoardB` attribute):
  - Panel 15B0FC with the stud tile, stroke 0B2447; orange banner header with the ball render and LOCKER; 4 tabs in a row (picked tab `tablight`, others `tabgreen`, via the window's `TabOn` / `TabOff` attributes that `Kit.tabs` now reads).
  - Big preview card on the left (card colour follows the selected ball's rarity, Ball2D bobs, name + rarity pill, EQUIP / EQUIPPED green `bgreen`, BUY gold); 2-column grid on the right.
  - Cards: board styles `bgrey` / `bblue` / `bpurple` / `bgold` / rainbow Mythic (`Kit.BOARD_RARITY`), rarity pill `Kit.BOARD_PILL`, price pill yellow FFD302 or green OWNED.
  - Ball order and prices follow the board; the other skins are still PLACEHOLDER prices.
- **Colours elsewhere: NOT applied.** Proposal sheet `ui/kalb/board_b_2026-12-02/COLOURS_BEFORE_AFTER.png` (8 screens before/after, previewed client-side in Play so nothing saved) plus a tick list: which screens, Team rarity tabs, League locked-tier grey, inner box colour, side-tab colour, and which "some uis" need layout work. Waiting on the user.
- Audit inspected=3220, all 0. Saved.
- Lesson: to preview a colour change on many screens without touching the place, recolour in the Client datamodel during Play, capture, then stop play; nothing persists.
- Lesson: recolouring every tab green hides meaning the old colours carried (Team rarity filters, League locked tiers in grey); list those on the sheet instead of deciding.
- Lesson: a ScrollingFrame keeps its scroll position between opens; reset `CanvasPosition` before a capture.
- **CORRECTION (same night):** the user: "I didn't say I liked the shape of it, I said I liked the layout of it." Board B gives the Locker its LAYOUT only (title on top, tab row under it, big preview left, 2-column cards right, name/rarity/price stack in each card). The look is the pack's own:
  - The panel is the pack's dark 2A2C31 @0.3 with a black stroke, like Team. The header is the pack's full-width cyan bar (Team's), with the HUD locker icon, "Locker" in title case and the pack's red X.
  - The 4 tabs are pack buttons in a row, each keeping its own colour (cyan/orange/purple/green). They are in title case.
  - The cards use the pack fills by rarity (`Kit.RARITY`: grey/cyan/purple/orange/rainbow), with no pills; the price is plain stroked text, or "Owned".
  - The preview is a pack card (the same Stroke/Shadow/Color wrapper cloned from ItemTemplate, painted by rarity). Its button is pack grey/cyan/green: Equipped/Equip/Buy.
  - Board B's pieces are in `ServerStorage.UnusedHUD.Locker_BoardB_look`; the B styles and `Kit.BOARD_*` are removed from MenuKit.
  - Also fixed: `step()` used `ball2d` before it was declared, so the ball never bobbed.
  - Captures: `ui/kalb/board_b_2026-12-02/locker_pack_look*.jpg`. The board B palette sheet is renamed `COLOURS_BEFORE_AFTER_rejected_boardB_palette.png`.
  - New question sheet: `WHAT_LOOKS_OFF.png` (current screens + colour list C1-C6 + layout list U1-U5). Nothing changed outside the Locker. Audit inspected=3175, all 0. Saved.
- Lesson: when the user likes a reference's "layout", copy only the arrangement and keep the pack's own panels, buttons, outlines, lips and fills. Ask before taking any shape or colour from it. "Fix the colors" means fix the current UI's colours, not switch to the reference's palette.
- Lesson: a pack UIStroke thickness is a scale of the frame size; when a card wrapper is cloned onto a frame about 2.7x bigger, scale the thickness down by the same ratio, or the outline grows 2.7x thicker.
- Lesson: ChangeHistoryService undo is no use once the place is saved and the edits were mixed with work to keep; restore piece by piece from a sibling window (here Team, the window Locker was cloned from).

## 2026-12-02 (night): colour pass, picked by the peer session (the user: "u choose")
- Rule: only the pack's own colour variants, copied from the nearest existing piece (never computed, never board B). The values from before are saved on each changed wrapper as `Orig2Fill` / `Orig2Stroke` / `Orig2Lip` (plus `Orig2LipGrad`), keypoints written as time:hex.
- Headers = their HUD button: the only one that changed is Locker → teal, copied from `HUD.Left.Locker`. Store and Rebirth headers already match their HUD buttons exactly (Store E6387E→EF1721, Rebirth FF70A9→FE1D21), so they stay. The peer asked for an orange Rebirth header, but that would no longer match the pink-red Rebirth HUD button the user picked, so it was left and flagged.
- Side tabs: the window attributes `TabOn` / `TabOff` (read by `Kit.tabs`) are Store `storered` / `grey`, Rewards `gold` / `grey`, Locker `teal` / `grey`. `Kit.STYLES.storered` is copied from the Store header. Team's rarity tabs and League's locked-grey tabs are unchanged.
- Store Money Multiplier: rainbow → the pack green (copied from the Cash tab; its rainbow lip gradient is disabled, not deleted). Rainbow stays on Mythic, Day 7, and the x16 price button.
- Rebirth "From" (x1 Money) → pack grey, copied from Team's Common tab (the same `grey` that League paints locked tiers at runtime). "To" stays green.
- League emblems are OFF (`USE_EMBLEMS = false` in LeagueMenu) and the nodes show tinted initials again. The 60 stadium emblems copy real teams (Air Force, Alabama, Arizona Cardinals...). Our 60 game teams have no emblem set, so all 60 need new Codex art, which waits on the user's OK.
- Sheet: `ui/kalb/board_b_2026-12-02/PASS2_BEFORE_AFTER.png`. Audit inspected=3175, all 0. Saved.
- Lesson: League's locked grey is painted at runtime, so its Edit-time tab is still cyan. To copy a runtime style in Edit, copy from a piece that has that style statically (Team's Common tab = `grey`).

## 2026-12-02 (night, pass 3): peer's final picks (the user "u choose")
The old values are saved as `Orig3*` attributes; pieces added in this pass carry `Added3`.
- **C1 Settings rows:** no change. They were already 151619, the same as the Upgrades rows; my shortlist was wrong about that. What looked off was the old bevel header, which U3 fixes.
- **C2 + U4 Packs odds:** the rarity-name gradient is off (white text, black stroke). The cells are 0.176 wide (were 0.19) on the same 0.2 spacing, so the gaps are even. NOTE: all five jersey icons are the same blue, so the odds row no longer shows rarity by colour; flagged to the peer.
- **C3 Upgrades:** the three Gain lines use the Cost text green (00FF1E), the same in every row.
- **C4 Rebirth bar:** now the Music-slider style. The track is 050506 with the Music bar's white InnerStroke; the fill uses the Music fill gradient FFFF00→15FF00 plus its stud tile (24 px); the fill's old cyan stroke gradient is disabled.
- **C5 League stage bar:** the fill gradient is copied from the HUD LeagueBar Fill (00EEFF→0077FF), with its stroke gradient.
- **U1 Team grid:** `TeamMenu.sizeGrid` fits whole rows (cards 1.25-1.4x as tall as wide) and then shrinks the grid to exactly those rows (Size Y offset), so no row is ever cut in half; the rest scrolls.
- **U2 League path:** Scroll now sits inside a CanvasGroup `Path.Fade` with a UIGradient `EdgeFade`. `LeagueMenu.syncFade` fades the left and/or right edge only while more teams are past it.
- **U3 Settings:** rebuilt in place in `GameUI.Main.Settings`, with a pack header cloned from Team, painted the pack grey, with the gear icon. The Exit button is named `Close`, so the pack's Animations script wires it to `OpenManager.Close` exactly as before (checked: it got its UIScale). The old Top/Close are hidden, not deleted, and the frame's white InnerStroke is off. Scrolling is 0.79 tall so it starts below the header. The gear, Codes and sliders keep their paths.
- **C6 and U5:** not done (rejected: the formula restyle / Day 7 is big on purpose).
- Sheet: `ui/kalb/board_b_2026-12-02/PASS3_BEFORE_AFTER.png`. Audit inspected=3197, all 0. Saved.
- Lesson: requiring a pack module (OpenManager) from execute_luau gives a separate copy, so opening a window with it leaves the game's copy unaware, and the real Close then "doesn't work". Open windows the way the game does, or check the wiring (the UIScale the Animations script adds) instead.
- Lesson: a UIGradient on a CanvasGroup fades its whole render, including a ScrollingFrame inside it. That is the clean way to fade a scroll edge without guessing an overlay colour.

## 2026-12-02 (late night, pass 4): the user's "GUIs that I hate"
The user, via the peer session: Rewards daily only; Money Multiplier off the Store (HUD pill only), sell a special pack there; he hates the pack icon (new one later); "the original rebirth that came with the GUI pack was fine", dab it up like the Locker; "The Pro League UI, I hate that one so much", use our real teams.
Everything removed is in `ServerStorage.UnusedHUD.Removed_2026-12-02_UserHates`, each with a `From` attribute. The pre-change copies of RewardsMenu, StoreMenu, RebirthMenu and LeagueMenu are in `Scripts_before` (disabled).
- **Rewards:** the Tabs, Gifts and Spin pages are out; RewardsMenu draws only Day 1-7. The window was already centred without its tab column. The server's playtime and spin remotes are untouched.
- **Store:**
  - `Passes.Multiplier` is out and `Passes.HallOfFame` sits in its slot. It is a clone of the banner with a gold fill (copied from VIP), the Packs pack art (`hud2_packs.png`, until the new icon), the description "1 guaranteed Legendary or better receiver", and an Open button cloned from Packs Open3, painted the Open1 green, with a Robux price.
  - The R$79 price is a PLACEHOLDER with no product, so Open says "Not on sale yet". The x2 → x16 multiplier lives only on the HUD pill.
- **Rebirth:**
  - The pack's original window comes from `UnusedHUD.NewPack_Original.UI.Menus.Rebirth`; it was cloned back in, and the old one is `Rebirth_before_restore` (with the grey x1 box and the Music-slider bar).
  - Dab-up: the header uses the HUD Rebirth tile's colour and icon, the X uses our red, the panel is Team's dark panel, and From/To are pack green. The buttons keep our fills with AutoButtonColor off.
  - It keeps the original's single warning line, reworded to the truth: "Rebirth resets your cash, upgrades & stage!" The pack luck and Keeps lines are gone, so RebirthMenu now treats them as optional.
- **League:**
  - Rebuilt as a clone of the Locker: gold header with the crown icon and "League"; 5 tabs, with the picked one gold, the rest pack grey and a lock on locked leagues.
  - A NEXT UP card (emblem, name, Stage N/12, field and yards, green PLAY; the boss gets "👑 BOSS" and gold).
  - A 2-column list of the league's 12 teams: emblem, name (wraps to 2 lines), Stage N, Beaten ✓ / Next / Locked. Beaten cards are green, the next one cyan, locked ones grey with a dimmed emblem and a lock; the stage-12 boss is gold with 👑.
  - Bottom: the stage bar in the HUD blue plus "Reward: <next league>".
  - The teams are the 60 off-brand stadium teams in the new `StarterPlayerScripts.LeagueTeams` (built from this vault's Team stadiums note and the emblem zip's `asset ids.txt`). All 60 emblems are already uploaded; in the workbench (PlaceId 0) they preview from `content/qbe/ui/emblems/`.
  - PLAY fires the same `Action "Play"` as before. Studio-only `TestLeague` / `TestStage` attributes preview other progress without touching the save.
  - The old path map is in `UnusedHUD` as `League_PathMap`.
- **OPEN:** the match, Next Game and Result screens still use `Config.Teams` names (Sandbox Sharks...), so the League menu and the match disagree until the user OKs switching Config (game code).
- Sheet: `ui/kalb/board_b_2026-12-02/PASS4_BEFORE_AFTER.png`. Audit inspected=2447, all 0 (fewer objects because the path map, Gifts and Spin moved out). Saved.
- Lesson: a restored pack piece brings the pack's defaults back (AutoButtonColor on). Re-run the audit after any restore, not just after edits.
- Lesson: an emoji (👑) and ✓ render fine in our TextLabels; no image is needed for them.

## 2026-12-02 (late night, pass 5): peer follow-ups (Settings, Packs odds, real team names, League readability)
- **Settings:** Redeem was cut off at the bottom (the Codes box ran 16 px past the Scrolling frame, which also sat flush on the window's bottom edge).
  - Fix: window aspect 1.118 → 1.072 (only height grows, since the rows' heights come from their width via aspect constraints). Header Y .185 → .1775, so it keeps its pixel height. Scrolling pos y 1 → .982, giving a 12 px bottom margin like the 12 px sides.
  - List padding .0337 → .028, top padding .0118 → .014, CanvasSize → {0,0} (the canvas equals the frame, so nothing scrolls), ScrollBarThickness → 0 (it reserved 12 px on the right).
  - Checked at three window sizes, down to a 255×237 px window: it fits at all three, with the margin scaling with the window. Original values are in `Orig4*` attributes.
- **Packs odds:** the rarity names stay white; each Name's UIStroke got a `RarityStroke` UIGradient, a copy of that row's own pack rarity gradient (Common grey, Rare cyan-blue, Epic purple, Legendary yellow-orange, Mythic rainbow). Stroke colour is set to white so the gradient shows as-is (`Orig4Color` = 000000). The black NameShadow stays behind it.
- **Real teams in the game:** the user OK'd it and the peer swapped the repo's `Config/Teams.luau` + `Leagues.luau`. The place's copies are now byte-identical (length + checksum checked against the repo). The old copies are in `UnusedHUD.Removed_2026-12-02_UserHates.Config_before_teams_swap`.
  - The repo's 3-line text change to `Tutorial` ("against the Ap State Mountaneers") and the `Defense` comment were applied too.
  - Server check: `League.team(1,1)` = ApStateMountaneers → "Ap State Mountaneers", all 60 resolve, bosses carry their rival QB. The workbench has no separate Next Game/Result screen; the in-game strip (`PlayCall`) reads `Teams[g.team].name`, so it shows the new name. A real game was not started (it would write the save).
  - LeagueMenu now reads names and boss from Config.Teams through Config.Leagues, and only the emblem from `LeagueTeams`.
- **League readability:**
  - Cards are taller (cell height w/1.6, was w/2.03). The team name runs across the top (.92×.31) with TextScaled + TextWrapped + UITextSizeConstraint; LeagueMenu sets the max from the card height (ch × .165), so short names stay on one line and long ones wrap to 2. The emblem/lock sit bottom-left, with Stage N and Beaten ✓ / Next / Locked bottom-right.
  - The status text is capped 2 px under the name, so the name is the biggest text (status text went from about 30 px to about 20 px; wording unchanged). `Kit.equalize` on the names is gone (it shrank every name to fit the longest one).
  - Tabs: the lock is a small corner badge (top-right), and the labels are .62 of the button tall (about 21 px; Locker tabs are 18 px).
  - NEXT UP emblem box .78×.44 → .96×.56, about 1.4× for square emblems; wide emblems are capped by the card width. OP/Item/Info/Desc/PLAY were moved down to make room.
- Sheet: `ui/kalb/board_b_2026-12-02/LEAGUE_PASS5_BEFORE_AFTER.png` (+ `settings_pass5.jpg`, `settings_before_pass5.jpg`, `packs_pass5.jpg`). Audit inspected=2447, all 0. Play-test: no script errors (only the usual 401 asset loads). Saved.
- Lesson: `Kit.equalize` is right for a row of buttons, but wrong for a list of names of very different lengths: one long name makes them all tiny. Use TextScaled + wrap + a max size set from the cell height.
- Lesson: `ScrollingFrame.CanvasSize` Y scale here measured against the parent window, not the frame. To make a list fit without scrolling, set CanvasSize {0,0} (canvas = frame) and size the rows to fit; don't trust the scale maths.
- Lesson: `old:sub(old:find(x, 1, true))` passes find's END as sub's 2nd argument and returns only the match. Wrap find in parentheses.
