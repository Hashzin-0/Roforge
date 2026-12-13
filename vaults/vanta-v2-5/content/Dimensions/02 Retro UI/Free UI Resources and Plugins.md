---
tags: [gui, ui, plugins, figma, photoshop, rsc, pro]
updated: 2026-11-27
sources: [Roblox Studio Community #pro-resources "Helpful free UI resources and tutorials" (! cyr); every site and plugin in it; Kek (Kekuzav) beginner guide + 3.5 h importing masterclass (frames checked), anime and pixel UI videos; GFXComet anime header video and channel list; read 2026-11-27]
---
# Free UI resources and plugins (pro UI designers' post, studied in depth)

**Back:** [[Dimensions/Dimensions Index|Home]] · [[Emitter2D]] · [[UI Resources Guide]]

## How it fits our UI rules (read first)
- **The user's reference wins.** Our UIs are 1:1 copies of his references (`Rules` (missing from this copy)). Kek's checklist (section 7) is how to build that copy cleanly: the Overview image at 0.5 transparency and ZIndex -50, one aspect constraint on the container, scale not offset, UIStroke not TextStroke, test on 1080p, 640×480 and iPhone 14 Pro.
- **Where Kek and our rules differ, ours stay.** He avoids CanvasGroup and ClipsDescendants on buttons. If a reference needs clipped rounded corners, clip them the way our recipes do and note the performance cost.
- **Images still come only from Codex** (`Rules` (missing from this copy) 2). The Photoshop and Figma steps here are for editing, cleaning and exporting those images (white-greyscale for tinting, PixFix for black fringes, 1024 max, PNG only). Not for making new art in another generator.
- **Plugins** (UI Plus, PixFix, RoImport, Screenify, Sketch, Kekui) need **the user's OK before installing**.
- **Uploads stay the user's click.** Kek's alt-account bulk import is his own choice.
- Untested here. When the user judges a UI built with these rules, log it in `Verdict Log` (missing from this copy).

## Proof crops
![[Kek - UIStroke settings.png]]
![[Kek - 9-slice 0,55,443,140.png]]
![[Kek - bar fill by gradient offset.png]]
![[Kek - test devices.png]]
![[Kek - white greyscale Levels.png]]
![[Kek - Figma glow drop shadow.png]]

---

Source: the Roblox Studio Community Discord post "Helpful free UI resources and tutorials", by professional UI designers. Researched 2026-11-27.

Everything is summarised in my own words. Values marked **[frame]** were checked on a video frame at 480p. Values marked **(?)** are unverified captions or guesses.

Proof crops from the videos are in `Free UI Resources media/` (shown below).

---

## 1. Inspiration sites

Use these to find a reference before you build. The build itself should still be 1:1 from the user's chosen reference.

| Site | Best for | How to search it for game UI |
|---|---|---|
| **Game UI Database** https://www.gameuidatabase.com | The best source for real shipped game UI. 2,011 games and 80,215 screens, plus videos (homepage counter, 2026-11-27). | See below. |
| **Interface In Game** https://interfaceingame.com | Real game screenshots grouped by screen type. Smaller than GUD but tidy. | See below. |
| **Dribbble** https://dribbble.com | Polished concept shots, mobile and casual game UI kits, single buttons and icons. Many are concepts, not shipped games. | See below. |
| **Behance** https://www.behance.net | Whole case studies: full UI kits, style guides and component sheets in one project. Good for seeing every state of a style. | See below. |
| **Awwwards** https://www.awwwards.com | Award-winning websites. Useful for motion, typography and layout ideas (menus, loading screens, transitions), **not** for game HUDs. | See below. |
| **Screenlane** (screenlane.com) | **Now redirects (301) to Page Flows** https://pageflows.com. Recorded user flows and screens of real web/iOS/Android apps, e.g. onboarding, checkout, settings. | See below. |
| **Collect UI** https://collectui.com | Hand-picked UI shots sorted into about 200 categories. Free. Mostly app and web UI. | See below. |

**Game UI Database: how to search**
- Free, no account needed. Created by Edd Coates.
- The search box takes game names, filters, **#hex colour codes**, or **text that appears in a screenshot** (Ctrl+F).
- Search by colour: type a hex such as `#6D4EBC` and it returns screens with that colour.
- Filter groups:
  - **Platform:** PC & Console, Mobile & Tablet, Retro Handheld, VR, Playdate.
  - **Genre:** Action, Card, Casual/Puzzle, Fighting, Free to Play, Management, Match 3 & Block, Open World, Platformer, Roguelike, RPG, Shooter, Strategy, Survival, User Creation, and more.
  - **Theme:** Cartoon, Fantasy, Futuristic, Horror, Medieval, Superhero, Wholesome, and more.
  - **Game Aesthetic:** 2D Art, 3D Realistic, 3D Stylized, Low Poly, Retro.
  - **Camera.**
  - **Elements:** 3D Space, Diegetic, Icons, Image Grid, List Menu, Radial Menu, Side Menu, Tabs, Tile Menu, Tooltip.
  - **UI Style:**
    - Flat, Flat 2.0, Flat-Minimalist, Flat-Textured, Hand-Painted, Pixel, Skeuomorphic.
    - Shapes: Halftone, Ornate, Skew & Wonk, Stripes, Tilted, Memphis, and more.
    - Materials: Brush Stroke, Glowing Edges, Grain/Noise, Grunge, Metal Border, Paper, Wood, Stone, and more.
  - **Colour:** warm, cool, or a single hue.
  - **Transitions** (Fade, Pop Up & Out, Screen Wipes, Sideways Slide…) and **Animations** (Backdrop, Panel Outline, Nav Cursor, VFX/Particles, Parallax).
- Screen categories are very fine-grained. Useful IDs, as `index.php?&scrn=N`:

  | ID | Screen | ID | Screen | ID | Screen |
  |---|---|---|---|---|---|
  | 1 | Title Screen | 64 | Skill Tree | 125 | Gachas/Crates |
  | 3 | Loading Screen | 72 | Buying & Trading | 132 | Item & Ability Menus |
  | 26 | Settings Menu | 80 | Confirm Purchase | 135 | Minimap |
  | 41 | Character Select | 81 | Missions & Quests | 143 | Enemy Health & Damage |
  | 53 | Results Screen | 100 | Inventory | 151 | Contextual Button Prompts |
  | 54 | Rewards & Experience | 121 | Premium Store | 156 | Notification |
  | 55 | Leaderboards | 122 | Currency Store | 179 | Prizes & Rewards |
  | 63 | Ability List | 123 | Rewards Ladder | 185 | Item & Ability Buttons |
  |  |  | 124 | Daily & Timed Rewards |  |  |

- Tag IDs seen: `&tag=61` Cartoon theme, `&tag=21` 3D Stylized, `&tag=25` Pixel aesthetic. `&set=1` shows screens instead of games.
- Combine filters in the sidebar. Combining the URL keys may also work, but I didn't test it.
- Screenshot viewer tools:
  - grid overlay with columns, rows, gutter and margins, copyable as SVG, for measuring spacing
  - colour-blind, greyscale and high-contrast visualisers
  - "Suggest similar fonts", copy hex
- **For Roblox:** filter Mobile & Tablet + Free to Play/Casual + Cartoon theme, then pick the screen type (Inventory, Currency Store, Daily Rewards…). That is the closest real-game match to simulator and anime-game UIs.

**Interface In Game: how to search**
- **Screenshots** by element, with counts: Character 1339, Inventory 1284, Menu 6349, Overlay 3021 (the HUD equivalent), Progress 1400, Settings 1933, Stats 2022, Store 729, Quest 727, Map 604, Level selection 568, Loading 494, Dialogue 426, Skill tree 278, Credits 259, Scoreboard 223, Lobby 217, Game over 220, Tutorial 905, Start screen 498.
- **Games** by genre (Action, FPS, RPG, Strategy…) and theme (Cartoon 108, Fantasy 106, Sci-Fi 84, Pixel art 26…).
- URLs:
  - `/screenshots/?elements=<slug>`
  - `/games/?genres=<slug>`
  - `/games/?themes=<slug>`, e.g. `?themes=pixel-art`
- Also has articles: interviews with game UI designers, and free resources such as wireframe kits. No platform filter.

**Dribbble: how to search**
- Search URL: `dribbble.com/search/<words>`, e.g. `/search/game-ui`, `/search/game-inventory`, `/search/mobile-game-ui`.
- The Filters bar has:
  - **Category:** Animation, Branding, Illustration, Mobile, Print, Product Design, Typography, Web Design.
  - **Tags.**
  - **Color:** a hex picker, which finds shots containing that colour.
  - **Timeframe:** any, week, month, year.
  - **Sort:** Popular, or New & Noteworthy.
- Warning: "game ui" results are full of casino and slot UIs. Add "RPG", "casual", "mobile game", "inventory" or "HUD" to the search.

**Behance: how to search**
- Search URL: `behance.net/search/projects/<words>`.
- Related tags shown for "game ui": ui/ux, gui, mobile, casual, figma.
- Usual filters: Creative Fields such as UI/UX and Game Design, tools used, colour, location, and sort by Recommended, Most Appreciated, Most Viewed or Most Recent. These come from general knowledge, because the page blocked automated reading of the filter panel.
- Look for "UI kit" and "Outgame" projects (Korean mobile studios): they show every screen and state.

**Awwwards: how to search**
- Filters: Awards (Sites of the Day/Month, Honorable Mention…), Category, Tag, Technology, Country, Font, Color.
- Games category: `/websites/games-entertainment/`.

**Page Flows (formerly Screenlane)**
- Browse by flow type, product, industry, UX pattern, or screen colour.
- **Paid:** a 3-day trial costs $2.95, then $39 per quarter or $99 per year. Low priority for game UI.

**Collect UI: how to search**
- Category URL: `collectui.com/designs/<name>-ui-design-inspiration`, e.g. `button-ui-design-inspiration`.
- Game-useful categories: Button 133, Card 222, Hover State 63, Loading 55, Loading Animation 96, Modal 76, Notification 31, Pop Up, Progress / Progress Bar, Settings Page 26, Switch Button 21, Tabs 64, Tooltip / Popover 37, Countdown Timer, Badge, Avatar, Statistics 47, Widget 88, Liquid Glass 72, UI Interaction 895, Icons 59, App Icon 63, Color Palette 33.
- Also Designers, Trending and Favorites pages.

---

## 2. Helpful tools and learning

### Coolors: https://coolors.co
Colour palette tools. All features are on the free tier unless marked Pro.
- **Generator:** press **Spacebar** for a new palette. You can lock colours you want to keep. Locking is standard Coolors behaviour, but the homepage doesn't spell it out.
- **Image Picker:** pulls a palette from an image. Use it on a reference screenshot to get the base colours, then still sample exact pixels for 1:1 work.
- **Contrast Checker:** text-on-background ratio (see web.dev below).
- **Palette Visualizer:** previews a palette on mock designs.
- **Color Picker page:** shades, tints, formats and accessibility for one colour.
- **Explore:** 10M+ palettes, searchable by colour, style, topic or hex.
- **Export:** PDF, image, CSS, ASE, SVG, code, Tailwind.
- **Free limits:** 10 saved palettes, 1 project, 1 collection, 5 favourite colours. Pro removes the limits and adds ad-free use and more export options.

### Colour and contrast: https://web.dev/articles/color-and-contrast-accessibility
- **4.5:1** is the WCAG minimum (level AA) for text against its background.
- **7:1** is the AAA target, for people with low vision or colour blindness.
- Not in the article, but part of WCAG 2.x itself (w3.org):
  - "large text" needs only **3:1** at AA and 4.5:1 at AAA. Large means at least 18 pt (about 24 px), or 14 pt (about 18.66 px) bold.
  - Non-text UI parts and meaningful graphics (button edges, icons, focus rings) need **3:1** under WCAG 2.1 SC 1.4.11.
- **Never use colour alone** to carry information. Add text, an icon or a pattern. Example: an error field shows red **and** a message.
- **APCA** is a newer contrast model that accounts for font size, weight and surroundings. Chrome DevTools has it as an experimental option.
- Tools: Lighthouse accessibility audit, and the DevTools contrast issues panel.
- **Roblox use:** TextScaled text on a busy gradient usually needs a UIStroke (dark outline) to reach about 4.5:1 effective contrast. Check small grey "secondary" text especially.

### Figma design basics: https://www.figma.com/resource-library/design-basics/
This is an index of about 136 articles: fonts, colour combinations, typography, design tokens, motion design and more. The key article is "Seven UI design principles", https://www.figma.com/resource-library/ui-design-principles/:
1. **Hierarchy:** the most important thing is biggest, boldest and highest contrast, placed where the eye lands first.
2. **Progressive disclosure:** show only what's needed now. Split long flows into steps with a progress indicator.
3. **Consistency:** same component, same look. Store colours, spacing, type sizes and corner radii as variables (tokens). Figma reports design-system users finished objectives 34% faster.
4. **Contrast:** the primary or destructive action gets strong contrast; the safe or secondary action is muted grey.
5. **Accessibility:** follow WCAG 2.2. Touch targets at least **24×24 CSS px**. Check contrast with plugins.
6. **Proximity:** related controls sit together. Risky actions (quit, delete) are separated by space.
7. **Alignment:** use a column grid (**12 columns desktop, 4 mobile**) and shared edges. Use auto layout to set padding and gaps once.

Also on that page: the **60-30-10 colour rule** (60% dominant, 30% secondary, 10% accent).

### Can't Unsee: https://cantunsee.space
- A browser game: "Select the design that is most correct".
- Each round shows **two nearly identical app-UI mockups** (phone chat bubbles, cards…), and you pick the one with no tiny flaw.
- It trains the eye for small differences: alignment, spacing and padding, kerning, icon consistency, corner radii, shadows, colour and contrast.
- Starts with a 3-step tutorial, then levels of rising difficulty with a score.
- **Use:** a few rounds sharpen exactly the eye needed for 1:1 comparison against a reference.

### Designer's Eye (Avark): https://avark.agency/designers-eye
- Avark's game "It's Centred That".
- 10 levels. Each shows a shape with a dot; answer **centred or not**.
- One wrong answer ends the run; a score of 10/10 wins.
- It trains **optical centring**. The visual centre of a shape (triangle, play icon, star) is often not its maths centre. The same applies to icons inside Roblox buttons: nudge play or arrow icons until they look centred.

---

## 3. Roblox Studio plugins

### UI Plus (free)
- DevForum: https://devforum.roblox.com/t/free-plugin-ui-plus-advanced-and-free-ui-tools/4678479
- Store: https://create.roblox.com/store/asset/136052543524332
- Free tools for scaling, positioning, grouping and organising UI.
- **Global toggles:** **SelectedOnly** and **WithChildren**. They decide whether scaling, positioning and anchoring act on the selection only or on its descendants. WithChildren scaling needs the container selected.

**Tools**
- **Zoom:** **Ctrl+Scroll** zooms the viewport, **Ctrl+drag** pans. Has a props panel for size and position. Can be turned off in Settings.
- **Scaling:**
  - Scale→Offset and Offset→Scale.
  - Add or Remove AspectRatioConstraint (separate buttons).
  - **Live Scale Editor:** type offset values and it re-converts to scale automatically.
  - Since 6/19/26, SelectedOnly scaling also converts **UIStroke and UICorner**. Since 8/26/26 it handles AutomaticSize.
- **Group / Ungroup:** works with rotation and anchor points.
- **Anchor, Position and Nudge:**
  - Nudge has arrow buttons, hold-to-move, offset or scale step, and an Affect Children toggle.
  - Includes Figma-style alignment tools.
- **Sticker:** re-parents one object into another while keeping its look. Undo works.
- **Image tools:**
  - ImageTitle editing, converted to scale, plus Offset/Scale ImageTitle buttons.
  - **Rescale an image to its uploaded resolution.**
  - **Set Image to Fit.**
- **Layout:** UIGrid and UIList setup, and swap between them.
- **Misc:** Fit to X / Y / both, Z-Index control, background toggle.
- **Live parenting:** new objects drop inside the object under them.
- **UI:** sections can be reordered, collapsed or hidden, and the layout saves across places. Keybinds are set in plugin settings.

**Limits**
- Known scaling bugs with ScrollingFrame, AutomaticCanvasSize, UIPadding and AutomaticSize (the author blames Studio's editor).
- No tweening/animation tools, and none planned.
- No auto-scale-while-designing. Use Offset→Scale + WithChildren at the end instead.

### PixFix (free, open source)
- DevForum: https://devforum.roblox.com/t/pixfix-faster-pixelfix-alternative/2851072
- Releases: https://github.com/xSwezan/Pixfix/releases

**The problem: black outlines on transparent PNGs**
- Editors save fully transparent pixels with RGB set to black (0,0,0, alpha 0).
- When Roblox resamples an image (it is drawn at a size other than its native pixels, scaled up or down), the filter blends visible edge pixels with those hidden black neighbours.
- The result is a dark fringe or halo around icons, glows and soft edges. It is most visible on white or bright art on a light background.
- Background: Corecii's original Pixelfix, https://github.com/Corecii/Transparent-Pixel-Fix.

**The fix**
- Keep every transparent pixel at alpha 0, but set its RGB to the colour of the **nearest non-transparent pixel**. In effect the edge colours are extruded outward under the transparency.
- Blending then mixes edge colour with the same colour, so no dark line appears.
- The image looks identical in an editor.

**How to use it**
1. Drag one or more PNGs, or a folder, onto `pixfix.exe`.
2. For a right-click option: press Win+R, type `shell:sendto`, and drop the exe there. Then use Send to > PixFix.
3. It overwrites files in place, so keep a backup.

**Speed:** the author's test took 1.18 s, against 897 s for the original Pixelfix.
- v0.1.2 removed per-file logging, about 35% faster.

**Limits**
- PNG only.
- Unsigned exe, so Windows Defender may flag it. The author says it's fixed and the source can be built yourself.
- No macOS build.
- Alternatives: the original Pixelfix (Corecii), and ChiPNG, a web-based fixer mentioned on the DevForum.
- RoImport's bridge export can also pixel-fix images.

**Rule:** run every PNG with soft or transparent edges through PixFix before uploading.

### RoImport (free): Figma to Roblox
- DevForum: https://devforum.roblox.com/t/free-figma-to-roblox-plugin-roimport/4731967
- Author Stuxfian / group "Stux".
- Figma plugin: https://www.figma.com/community/plugin/1656014529277439101
- Roblox plugin: https://create.roblox.com/store/asset/117468887465055
- Docs: https://roimport.com/docs/auto-export-images.html
- Bridge: https://github.com/ducks-quacky/RoImport-bridge
- Tutorial video: https://www.youtube.com/watch?v=k9eVL-oOCUM

**Workflow**
1. Design in Figma and **tag layer names** (see below).
2. Export with the Figma plugin.
3. Import in the Studio plugin.

**Features**
- Reimport pushes Figma changes again.
- History of the last 10 exports.
- Export settings are saved.
- Duplicate designs are detected, so a repeated image isn't uploaded twice. Images already in Studio's LOADED folder are reused.
- **Auto-upload images** needs a Creator Hub **API key** plus a locally running **bridge** (a .bat or the standalone .exe).

**Layer-name tags.** Underscore prefix; the tags are written with mixed case in the thread (`_Image`, `_canvas`).

| Tag | Result |
|---|---|
| `_Image` | Flatten the layer → ImageLabel |
| `_Gray` | As `_Image`, but greyscaled (tintable) |
| `_gray` on a mask | Tintable white icon; buggy with multi-colour masks |
| `_ImageButton` | ImageButton |
| `_ImageButtonF` | ImageButton, flattened |
| `_Textbutton` | TextButton |
| `_Button` / `_button` | Button; v1.3 auto-picks Text or Image |
| `_textbox` | TextBox (sets text and placeholder) |
| `_textlabel`, `_imagelabel`, `_canvasgroup` | Substitute tags |
| `_frame` | Force a Frame (e.g. a vector path that is really a rectangle) |
| `_canvas` | CanvasGroup |
| `_VPF` | ViewportFrame |
| `_Scroll` / `_ScrollX` | ScrollingFrame, Y / X |
| `_UIList` | Adds a UIListLayout |
| `_Grid` | Adds a UIGridLayout |
| `_Lock` | Adds a UIAspectRatioConstraint |
| `_Tile` | Image ScaleType Tile |
| `_Slice` | Image ScaleType Slice |
| `_stroke` | Exported as a UIStroke on the parent |
| `_Parent` | Becomes the parent of the whole group |
| `_ignore` | Skipped |
| `_surfaceGUI` / `_billboardGUI` | SurfaceGui / BillboardGui (billboards are auto-scaled) |
| `_2x`, `_3x`, `_x4` | Image export size multiplier (`_x4` is written that way in the thread) |

**Converted automatically, no tag needed**
- Auto layout → UIListLayout + AutomaticSize option.
- Drop shadows (including on text) → UIShadow (toggle in settings).
- RichText.
- Layer blur, dashed or brush strokes, and radial, angular or diamond gradients → exported as images.
- Masks are exported with correct padding.
- Blend modes are kept without flattening the background.
- Inner shadow → inner stroke (spread only).

**Settings**
- Scale vs offset output.
- Tile scaling in scale or offset.
- Export hidden layers.
- ScrollingFrame CanvasSize / AutomaticCanvasSize, with a UIPadding auto-fix.
- AnchorPoint for every object.
- 9-slice editor.
- TextScaled and RichText.
- Smart selections (IF / ELSE logic).
- Image preview and property search.

**Limits**
- No official per-tag tutorial yet.
- UICorner and UIGradient have no tags; they are converted as supported properties.
- OAuth upload is not supported (API key only).

### Screenify (free)
- Store: https://create.roblox.com/store/asset/117776409365066/Screenify
- By the group "Stux", the same author as RoImport. Updated 2026-08-31.
- Converts UI between 2D and 3D containers:

| Conversion | What to select |
|---|---|
| **Frame → SurfaceGui** | The frame **and** the part. The part is resized to match. |
| **Frame → BillboardGui** | The frame and the part. |
| **SurfaceGui → Frame** | The part or the SurfaceGui. |
| **BillboardGui → Frame** | The part or the BillboardGui. |
| **Billboard → Offset / Scale** | The frame (switches a billboard's sizing mode). |

- **UIScale support:**
  - Put a UIScale under the BillboardGui or SurfaceGui, select it, and apply.
  - Or put a UIScale inside the Frame before converting; its size is applied on conversion.
- **Use:** design a world sign or overhead UI as a normal ScreenGui frame (easy to edit and preview), then convert it.

### Sketch (free): Figma-like editor inside Studio
- DevForum: https://devforum.roblox.com/t/plugin-sketch-a-figma-like-ui-editor-for-roblox-studio-v17/4570888
- Store: https://create.roblox.com/store/asset/128449239478179/Sketch
- Latest version in the thread: **1.77** (2026-09-04).
- Free, with no locked features. A paid "Sketch Pro" may come later.

**What it is**
- Its own canvas dock widget with zoom and pan.
- Live **two-way link** with a ScreenGui in StarterGui: link an existing one, and edits sync both ways.
- Edits in Scale by default.

**Tools and features**
- Draw any 2D element.
- Move, resize, rotate.
- Smart guides that snap to sibling edges, centres and midpoints.
- **Distance measuring** between elements.
- Inline text editing.
- Layers tree with drag reorder and selection sync.
- Properties panel with UDim editing.
- Colour and gradient picker with unlimited stops, exported as UIGradient.
- Multiple drop shadows (UIShadow).
- Per-corner UICorner editing.
- Visual UIListLayout and UIGridLayout editing, plus UIPadding, UIFlexItem, UIAspectRatio, UISizeConstraint, UITextSizeConstraint and UIScale.
- ScrollingFrame properties.
- StyleSheets and StyleLinks.
- Canvas Bounds: the viewport size or a custom size.
- Scale/Fixed stroke converter.
- Undo history of 100 steps (configurable).
- **Autosave every 60 s**.

**Shortcuts**

| Shortcut | Action |
|---|---|
| Arrow keys | Nudge 1 px |
| Shift+Arrow | Nudge 10 px |
| Shift while moving | Lock to the dominant axis |
| Shift while resizing | Keep aspect ratio |
| Shift while rotating | Snap to 15° steps |
| Shift while drawing | Square |
| Alt while resizing | Resize from the centre |
| Alt+Shift while resizing | Centred and proportional |
| Alt while hovering a sibling | Show the distance |
| Alt+Click | Select something behind or deep inside a group |
| Alt while dragging a corner handle | Toggle linked / independent corners |
| Ctrl while moving | Disable snapping |
| Space+drag or middle mouse | Pan |
| Ctrl+Scroll | Zoom |
| Ctrl+G | Group (a Frame tightly bounding the selection) |
| Ctrl+Z | Undo |
| Enter | Commit inline text |

Shortcuts can be remapped, because some clash with Studio's.

**Settings**
- Undo depth.
- Min and max zoom, zoom step.
- Zoom level at which the grid appears; the grid can go down to 1 px.
- Default Scale or Offset for new Position, Size and CornerRadius.
- Accent colour.

**Limits**
- No BillboardGui or SurfaceGui yet (planned).
- Only one UIStroke per object (multiple planned for v1.8).
- No AutomaticSize yet. No folders.
- No Team Create co-editing.
- Not a runtime framework, and no scripting.

### Iconify: https://iconify.design
- Over **300,000 open-source vector icons** from about 200 sets: Material Design, Phosphor, Tabler, Lucide, Font Awesome, game-icons and more.
- Browse at https://icon-sets.iconify.design.
- **Licences are per set** and shown on each set's page. Check before shipping; most are MIT, Apache or CC.

**SVG API:** `https://api.iconify.design/{prefix}/{name}.svg`

| Parameter | What it does | Example |
|---|---|---|
| `color` | Monotone icons only. Write `#` as `%23`. | `color=%23ffffff` |
| `width` / `height` | Pixels. Set one and the other follows the aspect ratio. Also `auto` or `unset`. | `height=512` |
| `flip` | `horizontal`, `vertical`, or both. Applied before rotate. | `flip=horizontal` |
| `rotate` | `90deg` / `180deg` / `270deg`, or `1` / `2` / `3`. | `rotate=1` |
| `box=1` | Adds a viewBox-sized rectangle, for tools that ignore viewBox. | |
| `download=1` | Forces a download. | |

**Roblox workflow**
1. Fetch the SVG in **white** at about 512 px.
2. Rasterise it to PNG at about 2× the on-screen size, kept at or under 1024.
3. Run it through PixFix.
4. Upload it and tint it with ImageColor3. This matches Kek's white-greyscale rule.

**Figma plugin "Iconify"** (Figma Community, docs https://iconify.design/docs/design/figma/)
- Search all sets or browse one set, with category filters.
- Insert by drag-and-drop, the footer "Import Icon" button, or the info button (import as **component or frame**, or copy a code sample).
- Colour picker for monotone icons, using recent colours and colour styles.
- Compact mode.
- Imports SVG only, and only open-source sets.

---

## 4. Kek (Kekuzav) videos

Channel: https://www.youtube.com/@Kekuzav

Links from his descriptions:
- Kekui plugin (free): https://create.roblox.com/store/asset/91863430524234/Kekui. It appears in the **Toolbox** first (Home > Toolbox); install it from there, then it shows in Manage Plugins.
- Free "Kek's UI Essentials" texture pack: https://x.com/kekuzav/status/1998710571701817825 (also in his Discord).
- Paid files: https://kekuzav.gumroad.com

**All 7 channel videos, all about UI:**

| Video | Length | Link |
|---|---|---|
| The Roblox Sprite Sheet Tutorial You've Been Waiting For | 50:15 | https://youtu.be/ihbM-LOUyrM |
| The Greatest Stud UI Tutorial on Roblox (w/ Figma) | 61:51 | https://youtu.be/gnIKtS3nUqo |
| The Greatest Cartoony UI Tutorial on Roblox (w/ Figma) | 41:54 | https://youtu.be/z16zs2v-FNI |
| The Greatest Pixel UI Tutorial on Roblox | 1:36:54 | https://youtu.be/hx1rF9Hh0iM |
| Roblox UI Importing Masterclass | 3:32:50 | https://youtu.be/_6v86vc-9Xc |
| The Greatest Anime UI Tutorial on Roblox | 31:13 | https://youtu.be/BeNTYzzQVcA |
| The Ultimate Beginner's Guide to Roblox GUI | 18:16 | https://youtu.be/lmNWskz9cEI |

(The stud, cartoony and sprite-sheet videos were not studied here. They are good next candidates.)

### 4.1 Ultimate Beginner's Guide to Roblox GUI: https://www.youtube.com/watch?v=lmNWskz9cEI (frames checked)
He builds a currency pill ("999.9K" with a gem icon and a green + button) entirely in Studio, then makes the icon in Photoshop.

**Studio setup**
- Turn off Beta Features > "Next Gen Studio Preview" so the UI matches his.
- StarterGui > ScreenGui > Frame.
- Turn on **Device Emulation**, with "Fit to Window" and **HD 1080 (1920×1080)** while building.

**Centre the frame**
- **AnchorPoint 0.5,0.5** and **Position {0.5,0},{0.5,0}**.

**Use Scale, not Offset**
- He demonstrates why: a frame sized 555 px offset blows up on VGA (640×480).
- He rebuilds it with scale, roughly {0.2,0},{0.025…} with offset 0.

**ZIndex** is layer order ("Z indexes are essentially the layer order"). Higher draws on top.

**The pill**
- **UICorner** with a scale radius of about **0.2** (offset 0).
- **UIGradient** with two colours. Rotation **90** gives a vertical gradient.
- **UIStroke**:
  - **[frame]** defaults are ApplyStrokeMode Contextual, BorderStrokePosition Outer, LineJoinMode Round, StrokeSizingMode FixedSize, Thickness 1.
  - He switches StrokeSizingMode to **ScaledSize** and sets Thickness **0.04**.

**Text**
- TextLabel with AnchorPoint 0.5,0.5, Position 0.5,0.5, Size **{1,0},{1,0}**, BackgroundTransparency **1**, **TextScaled on**.
- Text "99.9K", font **Fredoka** (playful), white.
- He copies the same UIStroke onto the text.
- Adds a **white→black UIGradient on the text** for a subtle top-lit shade.

**Aspect ratio**
- Text won't stay in proportion across devices until the frame has a **UIAspectRatioConstraint**.
- Added by hand, it snaps to a wrong shape, so you must find the ratio yourself. His pill came to **3.6–3.65** (width ÷ height).
- He recommends a plugin such as UI Tools (later his own Kekui) to lock the current ratio automatically.

**Photoshop icon**
1. New document **1920×1080**. Paste a gem found on Pinterest.
2. Magic Wand to delete the background, then smooth the edges.
3. Layer Style **Stroke about 20 px black**. **[frame]** It gives the thick black cartoon outline.
4. **Test it:** paste a Studio screenshot behind the icon, shrink the icon to its real on-screen size, and judge it there.
5. Rasterise, then **Quick Export as PNG** (or File > Save a Copy with the crop set to the icon).

Texture demo in passing:
- frame with a gradient
- place a halftone, rasterise, clip it to the frame
- **Sharpen twice**, blend **Overlay**

**Upload**
- Asset Manager (the place must be saved to Roblox first) > Import > right-click > **Copy ID to Clipboard**.

**Icon in Studio**
- ImageLabel with **ScaleType Fit**, BackgroundTransparency 1, paste the ID.
- **[frame]** Final icon Size **{0.354,0},{1.181,0}**, Position **{-0.027,0},{-0.095,0}**. The icon is taller than the pill and overlaps its left edge.
- Icon ZIndex is above the text.

**The + button**
- ImageButton with no image, green background, UICorner, UIStroke (scaled **0.06**), ZIndex 3.
- AnchorPoint 0.5,0.5 at **Position {1,0},{0.5,0}**: centred on the parent's right edge.
- Child TextLabel "+": Size **1.4** (bigger than its parent), **Montserrat ExtraBold**, white, UIStroke **0.04**.

**More currencies:** duplicate the whole pill, move it (Y about 0.12–0.13, then 0.6), and swap the gradient and icon.

### 4.2 Roblox UI Importing Masterclass: https://www.youtube.com/watch?v=_6v86vc-9Xc (frames checked)
This is the core reference for **turning a design into Studio UI 1:1**. Timestamps are approximate (±30 s).

**Export rules [3:13–6:20]**
- **PNG only, never JPG**: JPG has no transparency and loses quality.
- **Never export text** as an image. Build it in Studio so it stays editable. Only rasterise a font Roblox lacks, if you accept it can never be edited.
- **Upload from an alt account**, never your main. Moderation can flag the account.
- **Keep every image at or under 1024×1024**. Roblox downsizes anything bigger, so split large UIs into pieces.
- Save constantly (Ctrl+S). He lost a file to a crash.

**Photoshop export [7:08]**
1. In each element's group, hide the text layer.
2. Select the rest and press **Ctrl+E** to merge.
3. **Name the layer** (e.g. `headerbg`), then right-click > **Quick Export as PNG**. The layer name becomes the file name.
4. **Glow:** right-click the effect > **Create Layer**, then export the glow as its own PNG (e.g. `cross button glow`).
5. **Masks:** use Apply Layer Mask before exporting.
6. Check an export with File > Place.

**Figma export [12:18]**
- Export modularly: the main frame, each block, each icon.
- Hide text. Export panel: **PNG at 1x**.
- **Glow method 1:** duplicate the shape under everything and add a Drop Shadow with **Y 0, Blur ≈30, Spread ≈20, 100% opacity**.
  - **[frame]** Set the fill to **0.1%** and hide the stroke (the sample was 62×62 with a 15 px inside stroke), or thin edge artefacts show after Roblox scaling.
- **Glow method 2 (his preferred):** duplicate the shape, keep its fill, remove the stroke, and add **Layer Blur 30–50**.
  - **[frame]** the effect is named "Layer blur".
  - Stack 2–3 copies for a stronger glow, group them as `glow` and export.

**Affinity export [17:03]**
- Rasterise layers that have effects, then Export PNG per layer.
- Make the glow **fill white** and colour it later in Studio.

**Photopea export [19:57]**
- Merge, Convert to Smart Object, open it, File > Export as PNG.
- Or File > Export Layers, which only takes layers whose names start with `-e-` unless you untick that option.
- Turn off **Auto Select** to pick out the glow layer.

**Device Emulator [22:11]**
- Gear icon > Device Emulation, or Test > Device Emulator.
- He checks three devices: **HD 1080** (1920×1080), **VGA** (640×480, 4:3), and **iPhone 14 Pro** (852×393). **[frame]** the menu lists these. VGA is 4:3, not a PS5 ratio.

**Uploading [23:27]**
- **Asset Manager > Images > Bulk Import**. You can pick a whole folder with Ctrl+A then Enter. Right-click > **Copy ID to Clipboard**.
- Or create.roblox.com > Creations > Development Items > **Decals** > Upload, then ⋯ > Copy Asset ID.
- The `rbxassetid://` prefix is optional.

**ScreenGui [26:23]**
- Must be under StarterGui.
- **ScreenInsets None** lets a full-screen UI cover the mobile safe area.
- **DisplayOrder** acts as ZIndex between ScreenGuis.
- **IgnoreGuiInset = true** (ignore the top bar).
- **ResetOnSpawn = false**.
- **ZIndexBehavior: always Sibling**.

**BillboardGui and SurfaceGui [28:28–32:26]**
- BillboardGui: Active (clickable), AlwaysOnTop, LightInfluence, MaxDistance, **StudsOffset** (Y 10 = 10 studs up), ClipDescendants.
- SurfaceGui can live in StarterGui with **Adornee** set to the part. Also Face and **PixelsPerStud**.

**Frame [33:17]**
- **AutomaticSize** for content that grows. Then set Size to {0,0},{0,0} so the children drive the size.
- **No Borders, ever; use UIStroke**.
- LayoutOrder only matters under a list or grid layout.
- ZIndex can be negative.

**TextLabel [36:53]**
- FontFace: click the field and use arrow keys to cycle fonts.
- Favourite font: **Montserrat ExtraBold**.
- RichText colouring: `<font color="#FF0000">x</font>`.
- **TextScaled always on**; "you never set a TextSize".
- **Never TextStroke; always UIStroke**.
- TextWrapped, and TextX/YAlignment.

**ImageLabel [40:04]**
- ImageColor3 tints. ImageRectOffset and ImageRectSize are for spritesheets.
- **ResampleMode: keep Default.** Pixelated is "not what we want", except for pixel art.
- **ScaleType is the most important setting:**
  - **Fit**: keeps proportions inside the box. Set it **first** on every imported image.
  - Stretch: the default.
  - Crop.
  - Tile with TileSize (e.g. 0.5): for loading backgrounds.
  - Slice: see 9-slice below.

**TextBox [42:16]**
- ClearTextOnFocus, MultiLine, TextEditable.
- PlaceholderText (e.g. "Search") and a darker PlaceholderColor3.

**Buttons [43:44]**
- **AutoButtonColor** gives a dark hover overlay; turn it off for custom states.
- ImageButton has **HoverImage** and **PressedImage**.

**CanvasGroup [45:30]**
- Expensive: changing its transparency re-renders every child.
- Only use it to clip children to rounded corners. Avoid it in games.

**ViewportFrame [46:25]**
- Contents: the model plus a duplicated Camera, with **CurrentCamera** set to that camera.
- **[frame]** defaults Ambient 200,200,200, LightColor 140,140,140, LightDirection -1,-1,-1.
- **White-outline fix:** hide the background but set **BackgroundColor3 to a grey around 100** **(?)**, so the white edge goes grey and vanishes.

**ScrollingFrame [48:47]**
- **AutomaticCanvasSize X/Y/XY + CanvasSize 0**.
- The scrollbar is Top/Mid/BottomImage. Clear them for a sharp rectangle.
- ScrollBarImageColor3 never becomes fully opaque (Roblox's bar image is semi-transparent), so use a custom image when you need that.
- **ScrollBarThickness** (5 thin, 30 huge) **does not scale across devices**. Use a script or a custom frame scrollbar.
- ScrollingDirection: **X** for a battle pass, **Y** for a shop, XY for a skill tree.
- VerticalScrollBarPosition puts the bar left or right.

**UICorner [52:45]**
- Use a **scale** radius: **0.2** typical, **0.5** = pill (anything at or above 0.5 behaves the same), **1** = circle.

**UIStroke [53:48]** (**[frame]** properties confirmed)
- ApplyStrokeMode: **Contextual** outlines text. **Border** outlines the box; rarely used.
- **BorderStrokePosition** (Outer / Center / Inner): most people use Center since the update; he uses **Outer** for exact alignment. There is also a **BorderOffset** property.
- **LineJoinMode Round** ("easier on the eyes"), not Miter or Bevel.
- StrokeSizingMode: FixedSize is pixels. **ScaledSize** is relative, e.g. 0.05–0.1.
- **Several strokes on one object:** add several UIStrokes and order them by UIStroke.**ZIndex**. Example: scaled 0.2 / 0.3 / 0.4 with ZIndex 0 / −1 / −2, alternating black and white.

**UIPadding [57:07]:** he avoids it ("lay out properly and you never need it"). It also breaks animations.

**UIScale [57:59]:** use it for hover and press bounce. It scales from the AnchorPoint, so use 0.5,0.5.

**UIAspectRatioConstraint [58:36]**
- AspectRatio = width ÷ height (16:9 = 1.778).
- Add it with Kekui "Fixed AspectRatio", which locks in the current shape (example 1.935). Adding it by hand distorts the object.

**UIGradient [59:43]**
- Colour keypoints, edited from the ⋯ button.
- **Rotation** 90, 45 or 135.
- **Offset** animates a moving shine.
- Transparency also fades the parent's own background.

**UIListLayout [1:02:02]**
- A layout takes over child positions. **Wrap each item in a placeholder frame** so the content can still be animated.
- Padding in scale (0.01–0.05).
- FillDirection, SortOrder (LayoutOrder or Name), Wraps, Horizontal/VerticalAlignment.
- HorizontalFlex/VerticalFlex: rarely needed.

**UIGridLayout [1:06:02]**
- CellSize (e.g. {0,140},{0,180}) and CellPadding.
- **FillDirectionMaxCells** (0 = unlimited), StartCorner. It always wraps.
- Children's Size is locked.

**UIPageLayout and UITableLayout [1:08:17]:** practically unused, and UITableLayout is deprecated.

**Greyscaling [1:10:18]** (**[frame]** confirmed)
- **Why:** Roblox tints images by **multiply**. Multiply can only darken, so a grey or red upload can never become bright pure colour.
- Upload colourable elements (glows, frames, icons) as **pure white** and tint them with **ImageColor3**. A **UIGradient** on a white image gives a multi-colour tint.
- **Photoshop steps:**
  1. Image > Adjustments > **Desaturate**. This alone leaves grey, which is the beginner mistake.
  2. Image > Adjustments > **Levels**: drag the **white input slider left to the histogram peak** (**[frame]** 255 → 153 → 148) until the art is pure white.
  3. Nudge the black input slightly (about 3) only if black takes over.

**Hitboxes [1:14:30]**
- To make a decorative ImageLabel clickable, add a child ImageButton named `Hitbox`.
- Kekui steps: Centre, Remove Background, Fit to Parent Size.
- Resize the Hitbox to the clickable area. While sizing, ImageTransparency about 0.65 makes it visible.

**Constraints, done properly [1:16:04]**
- **Never** put a UIAspectRatioConstraint on every element.
- **Never** put one on the full-screen frame: it locks 16:9 and leaves bands on 19:9 or 1:1 screens.
- **Correct:** lay everything out, wrap it in one **ContainerFrame** sized to the bounding box (shadow included), and put the **only** aspect constraint there.

**ScrollingFrame fade [1:18:44]**
- Add a sibling Frame over the bottom of the list: Fit to Parent Size, then 0.99×0.99, then shrink its height.
- Give it a **UIGradient** with **Rotation −90** and transparency keypoints fading out. Colour it with **Pick Screen Color** from the background.
- Don't use a CanvasGroup for this.

**Imported bars [1:21:07]** (**[frame]**)
- Hierarchy: `Base` ImageLabel (ScaleType **Fit**, with an aspect constraint) > `HP` fill ImageLabel (ScaleType **Fit**, ResampleMode Default) > **UIGradient** (Color white).
- Transparency keypoints: 0 until just before the end, then 1, which makes a hard edge.
- Drive progress with **UIGradient.Offset.X from 0 (full) to −1 (empty)**, e.g. −0.2, −0.5.
- Never resize the fill to show progress.

**9-slice [1:22:55]** (**[frame]**)
- ScaleType **Slice**. Open the slice editor with ⋯ and drag the guides so the end caps stay outside the stretched middle.
- His example: **SliceCenter = 0, 55, 443, 140** (X0=0, Y0=55, X1=443, Y1=140), **SliceScale 1**, ResampleMode Default.

**Round progress bar [1:25:03]** (**[frame]** in part)
- Square container with an aspect constraint.
- `Bottom`: circle (**UICorner 1**) + a UIStroke for the track.
- `Left` and `Right` halves:
  - **AnchorPoint (0,0.5)** **[frame]**, Position {0,0},{0.5,0} **[frame]**.
  - Size X **0.501**, not 0.5, or a seam shows.
  - **ClipDescendants on**.
  - Each holds a white circle with a UIGradient whose transparency is **1,1 | 0,0** (a hard half split).
- Progress = a script tweening the gradient **Rotation**.
- `Top`: a ring that covers the middle.
- ZIndex: Bottom 0, halves 1, Top 2.

**Kekui plugin [1:29:14]** (**[frame]** v1.2.2 / v1.2.5 panel)
- **Transform:**
  - **Scale / Offset** buttons plus a property dropdown: Size, Position, UIStroke, CornerRadius, Padding, CellSize, CanvasSize. Converts with no visual change, e.g. stroke 5 px → 0.01, CanvasSize 1500 px → 2.906.
  - A **3×3 anchor grid**; the centre "+" = centre.
  - **Position** and **Anchor** checkboxes. Untick Position to change the anchor without moving the object.
- **Quick Actions:** Fit to Parent Size, Remove Background, **Fixed AspectRatio**, Enable TextScaled, **Ultra Scale**.
  - Ultra Scale converts every descendant's Position, Size, UIStroke, UICorner, padding and CanvasSize to scale in one click.
- **Reclass:** converts the class of a Frame, ScrollingFrame, ImageLabel, ImageButton, TextLabel, TextButton, TextBox or ViewportFrame, keeping its properties and children.
  - Don't Ctrl+Z a reclass; reclass back instead.
- **UIGradients:** 7 one-click presets (orange, purple, cyan, peach, green, blue, red/pink) that replace any existing gradient. Use them on a **white** base.
- **Quirks:**
  - It adds a UIPadding to TextLabels during Ultra Scale. He deletes them in bulk: Explorer > Select Children, then deselect the strokes.
  - Converting CellSize adds a ratio-1 UIAspectRatioConstraint under the UIGridLayout.

**Importing a whole UI, step by step [1:51:51–3:32]**

1. **Setup**
   - Upload all PNGs via Bulk Import from the alt account.
   - ScreenGui: IgnoreGuiInset **on**, ResetOnSpawn **off**.
2. **HolderFrame**
   - Centred, full screen, no background. **No aspect constraint on this one.**
3. **Overview**
   - ImageLabel of the whole flat design: Fit, Fixed AspectRatio, **ImageTransparency 0.5–0.6**, **ZIndex −50**.
   - Raise it to ZIndex 50 to compare, and set transparency 0 to **Pick Screen Color** exact colours.
4. **ContainerFrame**
   - Sized to the visible UI including its shadow. It gets the **only** aspect constraint (sub-panels may get one "to be safe").
5. **Panels**
   - `MainInventory` and `InventoryDetails`, anchors at the centre.
6. **Header**
   - ImageLabel with ScaleType Fit. Hold Shift while dragging to keep proportions.
   - Child `HeaderText`: TextScaled, **Fredoka One**, white UIStroke at Transparency 0.5, 4–5 px, then scaled.
   - Header **ZIndex 10**.
7. **Background** ImageLabel at **ZIndex −10**.
8. **Buttons**
   - An **ImageButton parent** (ImageTransparency 1, sized to a **tight hitbox**) with a child ImageLabel named **`Texture`** (Fit).
   - Example: a 216 px texture inside a roughly 126 px button.
   - **No ClipDescendants on buttons.** Glow ImageLabel at ZIndex −1.
9. **Search bar**
   - Frame with UICorner **0.15**, black background, UIStroke picked from the overview at 3 px then scaled.
   - Icon at ImageTransparency 0.5–0.6.
   - TextBox: Montserrat ExtraBold, white, TextTransparency 0.5, TextXAlignment Left.
   - Move things by typing values, not by dragging.
10. **Two-colour text**
    - RichText `<font color="#hex">49</font>/100`, with the hex picked from the overview.
11. **Units grid**
    - ScrollingFrame **0.98×0.96**, ScrollBarThickness **9**, ScrollingDirection **Y** only.
    - UIGridLayout with AutomaticCanvasSize **Y**, CanvasSize **0**, CellSize about **0.38** (scaled), CellPadding about −0.003.
    - **Count the reference's columns exactly.**
    - Scrolling frames clip glows, so each cell must **contain its own glow**: shrink the cell content and turn on ClipDescendants on the cell.
12. **Unit card**
    - Built as an ImageButton (reclassed from a Frame):
      - `CardBG` at ZIndex 0
      - **ViewportFrame** at size 0.8, ZIndex 1, because the game renders the unit live
      - `CardGlow`: a duplicate of CardBG at size **1.3**, ZIndex −1, tinted, ImageTransparency **0.4–0.5**
      - `CardSelected`: a white image tinted and hidden, for the selected state
      - Level and Name text: Montserrat ExtraBold, UIStroke 2 scaled, **ZIndex 3**
      - Traits: a vertical UIListLayout, padding about −0.2
    - Variants: swap the CardBG ID and recolour the glow.
    - Keep the level text bigger than the design for readability; UX beats 1:1 there.
13. **Main buttons**
    - Horizontal UIListLayout, LayoutOrder 0/1/2, padding **0.15**.
    - Label Size Y about 0.46. Rule: **text box height smaller than width**.
    - **To shrink a button without shrinking its art:** set the children to Offset, resize the button, then scale them back.
    - Paste into a parent with **Ctrl+Shift+V**.
14. **Right panel**
    - Rarity text gets a UIGradient made fully bright. Level "LV.25" uses RichText **#F168FF**.
    - Tradable text uses TextXAlignment Right.
    - Traits row: horizontal list aligned Right, padding −0.05.
15. **Action buttons**
    - Horizontal UIListLayout + **Wraps**, padding 0.07, giving 6 buttons in 2 rows. **A list beats a grid here.**
    - Toggle buttons hold two textures (`TextureEquip` / `TextureUnequip`), one hidden, for the scripter.
16. **Shadows and viewport**
    - `Shadow` ImageLabel at ZIndex **−10**. ViewportFrame at ZIndex **−5**, between the texture (0) and the shadow.
17. **Stats rows**
    - Each row has a 3 px scaled stroke, a `Dark` overlay frame (black, transparency 0.45, size 0.91×0.7, ZIndex 2), and a UIGradient at **Rotation 45** (135 was wrong).
    - Icon at ZIndex 3, text at ZIndex 4. List padding **0.053**.
    - `Trail` highlight: Fit to Parent Size, BackgroundTransparency 0.7, a UIGradient at Rotation **180** fading out, X about 0.3.
18. **Final check**
    - VGA and mobile, plus Ultra Scale. He had forgotten to scale the close button and the stats.
    - "You can never truly copy a UI one to one; small differences remain."

### 4.3 The Greatest Anime UI Tutorial on Roblox: https://www.youtube.com/watch?v=BeNTYzzQVcA
- Photoshop design of a front-page anime TD inventory: header, search, filter buttons, a 6-column unit grid, a stats panel, and buttons.
- Mostly a narrated timelapse with few numbers. Product file: https://kekuzav.gumroad.com/l/anime-ui. The imported version is the one built in 4.2.

**Method**
1. Rough random shapes for the base panel ("foundation").
2. Style it with **Inner Glow and Outer Glow** using blend modes **Overlay, Color Dodge or Linear Dodge**, plus gradients.
3. **Header:** warp a shape, then refine a sharp silhouette with the Pen tool. Add decorative shapes, gradients and shine. Clip textures from his free pack into it, with a reflection and a shadow.
   - Export the header separately so in Studio it overlaps the search bar (ZIndex).
4. **Title text inverted:** black text with a white stroke instead of white with black. The "black" is actually the panel's background colour, for consistency.
5. **Search bar:** a black rectangle at low opacity, a simple search icon, placeholder text.
6. **Filter icon:** black shape with a stroke set to **Overlay** mode, so it reads as part of the button.
7. **Buttons:** base shape + Gradient Overlay + Inner Glow, carved highlights, Outer Glow shine.
   - Recolour duplicates with **Hue/Saturation**.
   - "Bright and glowy gets clicks; dark and contrasty is for dramatic, not buttons."
8. **Stats:**
   - Remove the boxes' fill transparency; add a stroke that can take a gradient (gradient under the box + stroke + gradient on the stroke).
   - The icon is **bigger than its box** for a dynamic cartoony look.
   - Small tier label on top. Font **Montserrat ExtraBold**.
9. **Unit boxes:** curved boxes with a stroke, plus a **white outline overlay for the hover/selected state**. Rows are recoloured per rarity (mythical, legendary, uncommon…).

**UX notes**
- Leave room for long unit names: make the text smaller, or go from 6 columns to 5 so cells are bigger.
- Don't let icons collide with text.

### 4.4 The Greatest Pixel UI Tutorial on Roblox: https://www.youtube.com/watch?v=hx1rF9Hh0iM
- Photoshop, roguelike style (Rogue Lineage / Deepwoken).
- The first 62 minutes are narrated; the rest is an unnarrated timelapse of a second UI. Nothing about export or Studio import.

**Canvas and background**
- Canvas **1920×1080, 72 ppi**, drawn at **native 1:1 screen pixels**.
- Presentation background:
  - grunge texture mirrored both ways, Sharpen, **Overlay 30–40%**
  - elliptical vignette: an inverted selection filled black, Gaussian Blur, about 60%
  - a second texture inverted (Ctrl+I) at 30%

**The "secret": the Pencil tool, not the Brush**
- The brush stays soft even at 100% hardness; the pencil is hard-edged.
- Hence Photoshop or Photopea, not Figma (vector).

**Line art**
- **Pencil at 1 px**, Shift-click for straight lines.
- **Symmetry** (butterfly icon > **Dual Axis**) with the shape **centred on the canvas**; single axis for title bars and markers.

**Layer recipe per element**
1. A black fill box at partial opacity: **50–60%** frames, **12–20%** white detail layers.
2. A line-art layer with Layer Style **Stroke 2 px black** ("no more than that"), also on text.
3. Subtle styles:
   - Gradient Overlay at **10–46%**
   - **Outer Glow in Normal mode** ("Roblox doesn't support other blend modes"), about **10% opacity**. Barely visible in Photoshop, visible in Roblox.

**Spacing in exact pixels** (arrow keys; Shift+Arrow = 10 px)
- **5 px** between hotbar slots and between tabs
- **14 px** slot grid and inset
- **23 px** panel padding
- accent lines **10 px** and **5 px** down (the second at 50%)

**Techniques**
- **1 px outline:** fill white, Ctrl-click the layer, **Select > Modify > Contract 1 px**, Delete.
- **Panel separation:** a black rectangle with **Motion Blur angle 0**, then Gaussian Blur, at 50%.
- **Fades:** a layer mask with a soft brush at hardness 0.
- **Sharpen everything twice** at the end ("where the main juice is").
- **Decorate corners, not edges.** If you forgot Symmetry, mirror a corner with Ctrl+J and flip; clear the layer style before merging, then paste it back.

**Elements**
- Hotbar of 5 slots: font **Alagard** (confirmed on frame: Medium, 24 pt, Sharp), size 24–30, stroke 2. Whole toolbar at 70% opacity.
- Inventory: black at 60%, white title box at 20%, "INVENTORY" in capitals, search box at 50%, slots at 12–20%.
- Leaderstats: **not at the very top right**, which Roblox's own buttons cover.
- Party: circle portraits plus health and mana bars 6 px apart, recoloured with Hue/Saturation.

**Roblox notes**
- Use fonts that exist in Roblox (check a TextLabel's FontFace list) if you will rebuild text in Studio.
- Use a CanvasGroup to clip a list.
- (Not from the video) For crisp pixels in Studio, set **ResampleMode = Pixelated** and size images in whole multiples of the source. Kek's other advice ("keep Default") is for non-pixel art.

---

## 5. GFXComet: how to design an anime header UI (https://www.youtube.com/watch?v=wRs0udbxiyY)
- 27:38, Photoshop, freeform.
- Links in the description: free preview bundle http://gfxcomet.com/preview, "Unlimited" assets https://gfxcomet.com/unlimited, icon packs https://gfxcomet.com/category/packs, academy https://gfxcomet.com/academy, Discord discord.gg/UGEN.

**Method**
1. **Study two references** first: one textured and dark, one bright and vibrant. List their effects: brush highlights, inner shadow/glow edge, halftone patterns, edge glow, splatters, particles.
2. **Base shape with the Pencil/Pen:** freeform angular silhouettes, sharp or with big curves.
3. Add 2–3 more shapes, then **cut out** the main shape: Ctrl-click a cutter shape, Backspace on the base. Small fragments and a cross-cut add interest.
4. **Colour:**
   - Ctrl+G to group, duplicate (keep a backup), **Ctrl+E** to flatten.
   - Add a **Gradient Overlay** and rasterise the layer style.
5. **Edge effect:** **Inner Shadow, white, Overlay mode**, a second Inner Shadow in Overlay, and lower the **fill opacity**. Bevel & Emboss is optional.
6. **Shading:**
   - New layer **clipped** to the shape. Soft round brush, dark at the bottom, blend **Soft Light / Overlay**.
   - Pencil a hard shadow band across.
7. **Highlights:**
   - Draw a shine shape, Ctrl-click it to select, then brush colour inside on a new layer.
   - Duplicate it and press **Ctrl+I** to invert it into a shadow version, then erase parts for depth.
   - Bright spots and a white highlight stripe where light hits.
8. **Decorations:**
   - Small orange accent shapes clipped in, duplicated and resized along the silhouette.
   - Ellipse rings about **5 px** thick.
   - Smudge-tool smoke wisps, slash/curve shapes with a glow.
9. **Filters:**
   - Filter Gallery > **Ocean Ripple 9/9** set to Overlay (corrected on frame; the first pass said Splatter).
   - Camera Raw: Texture −18, Clarity +44, Dehaze +20 (corrected on frame; the first pass said Monochrome).
   - A **grunge texture** in **Color Dodge**.
   - Dot particles.
   - Light splatters "not too much".
10. **Glow pass:** group, duplicate, flatten, then add **Inner Glow** / outer glow ("now it comes alive").
11. **Finish:**
    - Group everything and **Convert to Smart Object**, so it can be resized and rotated without loss.
    - Add title text in any font, plus a sparkle.
    - Outline: **Select > Modify > Contract** (15 was too much; use less), then a glow.
12. Final touches: break up the shadow so it looks like it is "breaking apart".

### GFXComet channel (https://www.youtube.com/@gfxcomet)
- **623 videos.** About 200 are UI-related and at least 4 minutes long; the full ID list is in `ui\comet_ui_fmt.txt`.
- Most useful recent UI videos:

| Video | Length | Link |
|---|---|---|
| best ui plugins for roblox studio 2026 | 8:14 | https://youtu.be/o7oYRqgP-Os |
| the best ui resources for roblox designers | 4:34 | https://youtu.be/xgFNsnffQNw |
| roblox is FINALLY adding UI Blur | 7:25 | https://youtu.be/PnAxcOCHfAI |
| how i built a 3d weapon wheel ui | 9:52 | https://youtu.be/7sTcXqJLAzw |
| this anime ui style is TAKING OVER roblox | 8:28 | https://youtu.be/nSOs8jIYNiA |
| i released my first ui plugin (UI ZOOM) | 6:26 | https://youtu.be/vjM9TTDv8Ho |
| **how to master uistroke in roblox studio** | 12:26 | https://youtu.be/1ehr_3owDoM |
| the new uistroke update is actually insane | 5:56 | https://youtu.be/ETU8Jp_AH2Y |
| **how to texture your ui in roblox studio** | 10:32 | https://youtu.be/9_rTBomzQX4 |
| how to design a cartoon health ui in studio | 20:58 | https://youtu.be/KAPWFKsWbKA |
| How to Design an Anime Quests UI | 21:18 | https://youtu.be/txuNpKtYZno |
| **Intro to the Box-Model for Roblox UI Design** | 7:32 | https://youtu.be/vh32yPvwYLI |
| **Card Layout with the Box Model (Part 2)** | 13:41 | https://youtu.be/AQ0qCja3McM |
| How I Setup My UI in Roblox Studio (2025) | 7:45 | https://youtu.be/HfUvFbCxuuE |
| Design a Popup UI that increases revenue | 26:14 | https://youtu.be/i-4_CxHkW2Y |
| How to Design an Anime Units UI | 34:05 | https://youtu.be/5ICGhXRyWoA |
| Anime Balance UI in Studio | 25:17 | https://youtu.be/cdsHKEPogFs |
| Dynamic Button UI in Figma | 12:15 | https://youtu.be/gGoZ9JDCRlk |
| Anime Button UI in Studio | 23:19 | https://youtu.be/apT3HmsHxy4 |
| Marvel Rivals UI in Studio | 34:44 | https://youtu.be/Zyhtb5jRwkM |
| Anime Inventory in Studio | 16:41 | https://youtu.be/kZe00KkAxjA |
| Health UI in Figma for Studio | 27:01 | https://youtu.be/HzxuVeclFE4 |
| Minimal Widget UI | 13:18 | https://youtu.be/eIztji1cVGU |
| Stunning Button UI | 31:18 | https://youtu.be/8hGRLZZaD0I |
| The SECRET To Responsive UI (Keybind) | 14:24 | https://youtu.be/JMhsBpN5MNM |
| Leaderboard UI | 32:31 | https://youtu.be/3AgQGD2gwJ0 |
| Valorant Scoreboard UI | 16:14 | https://youtu.be/-huvJgBoDcs |
| Anime Health UI | 31:19 | https://youtu.be/G4RAgrEVPEQ |
| Challenges UI | 28:58 | https://youtu.be/Wua-3yBvMSc |
| Profile Display UI | 26:21 | https://youtu.be/KrkNRyPWP2c |
| Game Menu UI | 28:41 | https://youtu.be/zPL6lJ8xSSM |
| Should I Use Photopea for Roblox UI? | 13:04 | https://youtu.be/EJggrmn63Do |
| Custom Scroll Bars in Studio | 13:17 | https://youtu.be/DU5Xx-GqK5o |
| Anime Currency UI | 13:35 | https://youtu.be/Bf7GewpCWgA |
| How to Use ScrollingFrames | 7:47 | https://youtu.be/rzkSwb-Rygs |
| Command UI / Fantasy UI (pts 1–2) | 33–41 min | https://youtu.be/zTGynLRyLx8 · https://youtu.be/nlGR_BSldoY · https://youtu.be/VhOjoGnp4FU |
| Ability Toolbar UI | 12:26 | https://youtu.be/8lu7GJ-pISw |
| Minimal Store / Simulator / Clean Profile / Teleport / RPG Loading / Clean Search / RNG Inventory / Anime Inventory / Notification / Limited Item / Quests / Player List / Settings / Buttons / Currency / Toggle / Effects UI | 7–37 min | see `comet_ui_fmt.txt` |
| How To Scale UI Without Plugins | 8:48 | https://youtu.be/6xWFVecRyok |
| How To Import UI To Roblox Studio 2024 | 15:48 | https://youtu.be/iLhvgvnXFHI |

(The bold ones are good next study candidates. They were not transcribed here.)

---

## 6. ui-resources.com (sections and how to use them; assets are catalogued elsewhere in the vault)
- **Sections:** Effects, Backgrounds, Renders, Textures, Icons, Websites, Faces, Plugins, Brushes, Other, Tutorials, Sounds, Software, Components, Gfx.
- **How to use it:**
  - Pick a category, filter by tag (Halftones, Sunbursts, Stud, Paper…), and download the PNG.
  - Or pull the whole list as JSON from `https://ui-resources.com/api/resources` and search by category or tag. Files are on `cdn.ui-resources.com`.
- Full catalogue and usage rules: `GUI Vault/05 UI Resources/UI Resources Guide.md`.

---

## 7. Recurring UI rules from Kek and GFXComet (checklist)

**Export and assets**
- [ ] PNG only, never JPG.
- [ ] Never export text. Rebuild it in Studio. Only rasterise a font Roblox lacks, and accept it can't be edited.
- [ ] Every image at or under **1024×1024**. Split big panels into pieces. (Still true for UI images: Roblox's 4K texture update of 2026-01-30 covers MeshPart, SurfaceAppearance, Texture, Decal and MaterialVariant, not ImageLabels, and a June 2026 reply says decals still get downsized on upload. See `Building Plugins, Skies and Poly Haven` (missing from this copy).)
- [ ] Merge every part that doesn't need to be separate into one PNG per element (Photoshop Ctrl+E). Export glows as their own PNG.
- [ ] Export from Figma at **1x**. Use `_2x`/`_3x` in RoImport when an image will show larger.
- [ ] Figma glow:
  - drop shadow Y 0, Blur 30, Spread 20, 100%, on a copy with **0.1% fill** and no stroke; or
  - Layer Blur **30–50** on a filled copy without a stroke, stacked 2–3×.
- [ ] Colourable art (glows, frames, icons) is uploaded **pure white**: Desaturate, then Levels with the white input dragged to the peak. Tint in Studio with ImageColor3 or UIGradient, because Roblox tints by multiply.
- [ ] Run soft-edged PNGs through **PixFix** (no black fringe).
- [ ] Upload with **Asset Manager > Bulk Import** from an **alt account**. Copy ID to Clipboard.
- [ ] Save constantly.

**Studio structure**
- [ ] ScreenGui: **IgnoreGuiInset true, ResetOnSpawn false, ZIndexBehavior Sibling**. ScreenInsets None for full-screen UI.
- [ ] `HolderFrame`: full screen, centred, no background, **no aspect constraint**.
- [ ] `Overview`: an ImageLabel of the whole reference at **ImageTransparency 0.5–0.6, ZIndex −50**. Sample colours at transparency 0 with **Pick Screen Color**.
- [ ] `ContainerFrame`: sized to the UI's bounding box (shadow included). It holds the **one** UIAspectRatioConstraint (= width ÷ height, locked from the current size, never typed by guess).
- [ ] **AnchorPoint 0.5,0.5** everywhere unless there's a reason. Change the anchor without moving the object.
- [ ] **Scale, never offset**, for Size, Position, UIStroke, UICorner, padding, CellSize and CanvasSize. Convert each finished group (Kekui Ultra Scale / UI Plus Offset→Scale).
- [ ] Check on **HD 1080 (1920×1080), VGA (640×480) and iPhone 14 Pro (852×393)** before calling it done.

**Properties**
- [ ] ImageLabel **ScaleType Fit**, set first. Slice for stretchable panels (SliceCenter around the caps, SliceScale 1). Tile with TileSize for patterns.
- [ ] ResampleMode **Default**. Use **Pixelated** only for pixel art.
- [ ] **TextScaled always on.** Text box height smaller than its width.
- [ ] **UIStroke, never TextStroke or Borders.**
  - LineJoinMode **Round**.
  - BorderStrokePosition **Outer** for exact alignment, or Center.
  - Scaled strokes: about **0.04** on text, **0.04–0.06** on pills and buttons.
  - Pixel thicknesses used: 2–3 px on small text, 3 px on panels, 4–5 px on headers, before scaling.
- [ ] Multiple outlines = several UIStrokes ordered by UIStroke.ZIndex (0, −1, −2).
- [ ] UICorner in **scale**: 0.15–0.2 cards and bars, **0.5** pill, **1** circle.
- [ ] Fonts: **Montserrat ExtraBold** for UI text and numbers; **Fredoka / Fredoka One** for playful titles and currency.
- [ ] Text gets a white→black (or bright tint) **UIGradient** for depth. Two-colour numbers use **RichText** `<font color="#hex">`.
- [ ] UIGradient rotations: **90** vertical, **45** diagonal panels, **180** horizontal fade, **−90** bottom fade.
- [ ] Avoid **CanvasGroup** (performance) and **UIPadding** (lay out properly instead).
- [ ] Layouts: wrap each item in a placeholder frame. Prefer **UIListLayout (+ Wraps)** to UIGridLayout when you can.
- [ ] Use scaled padding (0.01–0.15). Negative padding is allowed for overlapping items.
- [ ] ScrollingFrame:
  - AutomaticCanvasSize Y + CanvasSize 0; ScrollingDirection Y only (mobile)
  - bar thickness about 9 (it doesn't scale; use a script or a custom bar)
  - a gradient fade overlay, not a CanvasGroup
  - each cell contains its own glow (scrolling frames clip)
- [ ] Bars:
  - the fill is ScaleType Fit + a UIGradient with a hard transparency edge
  - progress = **Offset.X 0 → −1**; never resize the fill
  - round bars use two 0.501-wide clipped halves with a 1,1 | 0,0 gradient, rotated

**Buttons**
- [ ] ImageButton parent, transparent and sized to a **tight hitbox**, with a child `Texture` ImageLabel (Fit). Glow at ZIndex −1.
- [ ] **No ClipDescendants on buttons.**
- [ ] AutoButtonColor off when you have custom hover. UIScale with AnchorPoint 0.5 for hover and press bounce.
- [ ] Bright and glowy = clickable. Dark and contrasty = dramatic, not for buttons.
- [ ] Toggle states are separate child textures, one hidden. Name everything clearly for the scripter (Texture, Hitbox, TextureEquip…).

**ZIndex bands (Kek)**
- Overview −50
- Background / Shadow −10
- Viewport −5
- Glow −1
- Texture / card 0
- Viewport-on-card 1
- Dark overlay 2
- Card text and icons 3
- Stat text 4
- Header 10

**Design (Photoshop: Kek and GFXComet)**
- [ ] Start from 1–2 references and list their effects before drawing.
- [ ] Build silhouettes with Pen or Pencil shapes, then **cut-outs**. Cartoony icons overflow their boxes (icon bigger than its frame).
- [ ] Layer stack:
  - gradient overlay
  - Inner Shadow/Glow in **white Overlay** for the edge light
  - a clipped soft-light shading layer
  - highlight shapes (Ctrl+I copies for shadows)
  - texture (halftone or grunge) clipped in, **sharpened twice**, in **Overlay or Color Dodge** at low opacity
  - glow pass last
- [ ] Glows and outer glows in **Normal** blend when they must survive into Roblox (Roblox has no blend modes).
- [ ] Recolour variants with **Hue/Saturation**.
- [ ] Group the finished element and **Convert to Smart Object** before resizing.
- [ ] Pixel UI:
  - Pencil 1 px, Symmetry on a centred shape
  - 2 px black stroke style
  - black boxes at 50–60%
  - exact pixel spacing (5 / 14 / 23 px)
  - Contract 1 px outlines
  - Sharpen twice
- [ ] UX over 1:1 where it matters:
  - room for long names (fewer columns)
  - readable level text
  - nothing in the top-right corner, which Roblox's buttons cover

---

### Gaps and risks
- **Captions:** most Photoshop numbers in the anime and header videos are unnarrated timelapse, so their exact layer-style values aren't known.
- **Confirmed in the second pass:** the ViewportFrame fix is BackgroundColor3 255,255,255 → 100,100,100 with BackgroundTransparency left at 1; the pixel font is Alagard. See [[Kek and GFXComet UI Videos]].
- **Frame checks:** frames were read at 480p. Property panels were readable for UIStroke, SliceCenter, bars, Levels, Figma fill and the device list. Other values are from captions only.
- **Not checked:** Behance and Dribbble filter panels were only partly readable. The Behance filter list is general knowledge.
- **Out of scope:** Emitter2D, as instructed.
