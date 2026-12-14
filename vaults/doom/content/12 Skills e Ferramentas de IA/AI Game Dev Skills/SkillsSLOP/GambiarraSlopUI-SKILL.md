---
name: "GambiarraSlopUI"
description: "Studded cartoon Roblox Studio UI system credited to GambiarraApi. Covers double-framed and white-sheet stud modals (Daily Rewards, Free Rewards, Shop, Quests, Backpack, Index, Settings, Rebirth, Invite dialogs), borderless glossy icon HUDs with notification badges, 4-tier cartoon icon acquisition (generate, web/pack search, verified Roblox IDs, layered procedural vector fallback), dopamine animations and screen FX (hover sheen, click sparks, Bézier flying currency, confetti, sunburst celebrations, speed lines), plus non-button gameplay GUIs (3D chevron paths, bouncing target arrows, UI tutorial spotlight hands, multi-color objective banners, and world studded pills)."
metadata:
  author: "GambiarraApi"
  version: "1.0"
---

# GambiarraSlopUI — Studded Cartoon Roblox UI System (`GambiarraApi`)

> **Credits:** Created and maintained by **GambiarraApi**. Combines and expands the battle-tested studded cartoon UI standard into a complete, production-ready Roblox Studio GUI, icon, animation, dopamine FX, and player-guidance architecture.

---

## MANDATORY LANGUAGE & EXECUTION RULES

1. **USER LANGUAGE LAW (NON-NEGOTIABLE):**
   - Although this skill is authored in English for maximum technical precision, **ALWAYS reply to the user in the exact language the user writes in** (if the user writes in Portuguese, reply 100% in natural Brazilian Portuguese!).
   - **ALL visible in-game UI text** — window titles, subtitles, button labels, HUD labels, reward names, quest descriptions, tutorial hints, world pills, notifications, and banners — **MUST be written in the user's language** unless the user explicitly asks for English UI text.
2. **NO LAZY PARTIAL UI BUILDS:**
   - Never build bare grey `TextButton` placeholders or stop halfway asking "which window next?" when the user asks for a UI or game interface. Build the complete cohesive UI kit (`GambiarraSlopUI` core module + HUD + requested modals + dopamine FX + tutorial/guidance overlays) in one uninterrupted execution and visually verify it in Roblox Studio!
3. **ZERO BROKEN GLYPHS (`▯` TOFU BAN):**
   - Never put unverified 4-byte Unicode emoji (like `🏆`, `🎁`, `⚙️`, `💎`, `⚔️`) inside Roblox `TextLabel`s where fonts render them as ugly empty `▯` rectangles. Always follow the **4-Tier Cartoon Icon Acquisition Pipeline (Section 2)**!
4. **NEVER OBSTRUCT ROBLOX TOPBAR:**
   - Every HUD `ScreenGui` MUST set `ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets` (or leave top `0..62px` clear on the top-left `[Logo][Menu][Chat]` strip). Never place titles, currency bars, or badges colliding with Roblox's topbar buttons!
5. **GUI IS NOT JUST BUTTONS:**
   - A high-retention Roblox game guides the player's eye every second. Always pair clickable menus with **visual feedback & navigation GUIs**: animated 3D ground chevron paths, bouncing target arrows, spotlight tutorial hands, multi-color objective banners, floating world studded pills, hover sheen, click sparks, flying currency arcs, and celebration sunbursts!

---

## SECTION 0 — VISUAL IDENTITY & THE 18 NON-NEGOTIABLE DESIGN LAWS

`GambiarraSlopUI` defines a vivid, high-retention **Studded Cartoon Roblox UI** aesthetic engineered to grab attention on the very first frame and keep players clicking. It unifies **two authentic Stud Cartoon window shells** plus **two HUD styles** so every screen fits the game's energy without ever looking like generic dark-mode SaaS slop:

### The Two Window Shells (Pick One Primary or Blend Cohesively)
1. **Double-Framed Colored Stud Shell (`shellFramed`)** — *Ideal for Daily Rewards, Free Rewards, Events, Invite/Confirm Dialogs, and high-dopamine Popups*:
   - **Outer Frame:** Thick rounded **vivid colored stud border** (`16–20px` padding, `CornerRadius = 22px`, `4px` pure black outer stroke) with crisp square Roblox studs (`TileSize = 48×48`, `ImageTransparency = 0.55–0.65`) and vertical bright-to-rich gradient (e.g., Golden Yellow `#FFD838 -> #F4B818` for Daily Rewards; Vibrant Lime Green `#6EE830 -> #38C418` for Free Rewards; Royal Blue `#3B8BFF -> #1B5FE0` for Invite/Confirm Dialogs).
   - **Inner Well:** Deep, rich contrasting solid/subtle-gradient recessed inset container (`3px` black inner stroke, `CornerRadius = 16px`) — e.g., Warm Chocolate Brown `#704416` inside Gold, Deep Forest Green `#2C6B14` inside Lime — so brightly colored studded reward cards pop off the background with maximum contrast!
   - **Title Placement:** Bold white Heavy stroked title (`Montserrat Heavy` / `FredokaOne`, `3.7px Bevel` black stroke + hard drop shadow) seated directly inside the top colored stud header bar — clean, zero clutter.
   - **Overhanging Tilted Close `X`:** Chunky hot-pink/magenta (`#FF3B8D -> #E0186C`) or red (`#FF1F2A -> #D8000F`) square button tilted `+8°`, overhanging the top-right corner with `4px` black stroke and bottom lip — **NO STUDS on `X`!**

2. **White Stud Sheet Shell (`shellWhite`)** — *Ideal for dense Shops, Backpacks, Indexes, Quests, and Settings*:
   - **Body:** Pure white rounded card (`#FFFFFF`, `CornerRadius = 26px`, `4px` pure black outline) covered in faint translucent square studs (`TileSize = 50×46`, `ImageTransparency = 0.80`).
   - **No Title Bar:** The header title, left/right tab buttons, overhanging mascot/icon sticker, and red `X` close button **break out past the top edge** of the white sheet so the window silhouette feels alive and playful instead of boxy!

### The Two HUD Layouts
1. **Borderless Glossy Icon HUD (`hudGrid`, Default for Modern Simulators / Adventure / Tycoon):**
   - **Left Side:** Clean **2-column grid of borderless glossy cartoon icons** floating directly over gameplay (NO heavy opaque box frames!) with bold white black-stroked labels tightly underneath (`Loja`, `Índice`, `Classes`, `Config`, `Títulos`, `Diário`, `Maestria`, `Missões`) and wiggling **bright red circular `!` notification badges** on the top-right corner of actionable icons!
   - **Right Side:** High-priority **Live Event & Social Rail** — floating glossy icons (`ATUALIZAÇÃO`, `Entrar no Grupo` gift box with `!`) + bottom-right **Live Event Milestone Widget** (floating glowing prize art + event title + `28/500` progress counter).
   - **Bottom-Left:** Glossy currency icon + bold stroked amount (`15`, `2.1B`) + chunky **lime studded `+` square button** that opens the currency shop!
   - **Bottom-Center:** Oversized glossy **Backpack / Inventory** icon + stroked label (or 2–4 clean hotbar slots with bold `x3` stack counts).
   - **Top-Center:** Multi-color **Objective Banner** (`RichText` colored per word on a center-opaque edge-faded dark band).
2. **Studded Tile Rail HUD (`hudRails`, Ideal for Compact Action / Fighting / Obby Games):**
   - Compact rounded colored studded tiles stacked on left/right edges (gradient + lip + studs + black stroke + icon + label + red `!` badge) with matching bottom-left currency pills and bottom-center dock.

### The 18 Non-Negotiable Visual Laws
1. **Stud Texture Fidelity:** Every colored pressable button, reward tile, and double-frame border wears the crisp square Roblox stud tile (`rbxassetid://3014551673`) so it feels unmistakably Roblox.
2. **Two Places Studs NEVER Go:** (a) **Close `X` buttons** stay smooth, bright, and instant; (b) **Picture/illustration banners** never wear studs (studs fight the art).
3. **Pressable vs. Read-Only Contrast:**
   - **Pressable Button** = Burning vivid vertical gradient + **4–6px darker bottom lip** + **stud overlay (`48×48`, `0.55–0.72` alpha)** + **`4px` pure black outline** + **center anchor** + `Pop` `UIScale` + glossy sheen sweep on hover!
   - **Read-Only / Completed Plate (`FEITO!`, `EQUIPADO`, info tag)** = Burning vivid gradient + black outline, **NO bottom lip** and **NO studs** (unless framed inside a highlighted active selection ring like Step 1 `Done!` in Ref 2). Never make completed plates dull, muddy, or washed-out grey-teal!
4. **Burning Vivid Colors Only:** Use pure saturated bright hues (`#8CFF00`, `#FFE600`, `#CC00FF`, `#FF1F2A`, `#00BFFF`, `#FF3B8D`). Reserve dark colors strictly for pure black outlines (`#000000`), button lips, and deep recessed inner wells (`#704416`, `#2C6B14`, `#1B3E78`). Never use pale pastel washes or greyed-out buttons for active actions!
5. **Exact Text Stroke Math:** Every stroked text label uses `UIStroke` with **`Thickness = 3.7`**, `Color = Color3.new(0, 0, 0)`, and **`LineJoinMode = Enum.LineJoinMode.Bevel`**.
   - *Why `Bevel`?* `Round` plugs the holes inside `O`, `0`, `P`, `B`, and `e`; `Miter` shoots sharp triangular spikes off corners on small labels. `3.7` + `Bevel` stays razor-clean at every font size!
6. **Hard Drop Shadow on Big Text (`>= 30px`):** Clone a pure black `TextLabel` behind the main text (`ZIndex - 1`, offset `+4px` Y, same font/size/alignment, named `name .. "Drop"`) and sync it automatically on `GetPropertyChangedSignal("Text")`.
7. **Typography:** Primary font is `Font.new("rbxasset://fonts/families/Montserrat.json", Enum.FontWeight.Heavy)`. Optional secondary playful display font: `Font.new("rbxasset://fonts/families/FredokaOne.json", Enum.FontWeight.Bold)` for extra-bouncy titles. Always set `AutomaticSize = Enum.AutomaticSize.X` on single-line centered labels so boxes hug their text cleanly.
8. **Sticker Outlines on Flat Icons (`sticker()`):** Whenever displaying a flat cartoon PNG without its own thick comic border, wrap it in the 5-copy black `Ink` outline + hard drop shadow container (`{0,7,0.5}`, `{-3,0}`, `{3,0}`, `{0,-3}`, `{0,3}`) so it looks like a crisp die-cut sticker!
9. **Sunburst Light Rays on Hero Prizes:** Grand prizes (`DAY 7`, Mythic/Legendary crates, `GROUP ONLY` / `FREE!` reward cards, celebration popups) MUST have spinning **Sunburst Light Rays** (`rbxassetid://101267161684975`, `Spin = 22°/s`) rotating behind the prize sticker!
10. **Dual `UIScale` Rule (`Fit` + `Pop`):** NEVER share a single `UIScale` for viewport responsive scaling and window open/close pop animation! Put `Fit` on `Root` (`1280×720` baseline) and `Pop` on `Stage` (animated `0.78 <-> 1.0`). At real Play start, `Camera.ViewportSize` briefly starts near `0`; sharing one `UIScale` traps windows invisible at scale `0`!
11. **Zero Clipping on Pop/Tilt/Overflow:** Set `ClipsDescendants = false` on window `Stage`, button holders, and overhanging sticker/close-button containers so tilted `+8°` `X` buttons, hovering `+6%` buttons, and protruding icons NEVER get sliced off!
12. **Opaque Cards Over Art:** If a banner or window sits over a scenic picture background, keep interactive product/reward cards opaque (with black border + subtle drop shadow) so text and icons stay 100% legible.
13. **Never Name Children `"Name"` or `"Text"`:** In Luau, `frame.Name` reads the Instance's `.Name` property and `btn.Text` reads `.Text`. Name children `"ItemName"`, `"TitleLabel"`, `"Label"`, `"Price"`, or `"Amount"` instead!
14. **Attribute-Driven Runtime (`M.live`):** Store motion/interaction metadata as Instance Attributes (`Spin`, `Float`, `Wiggle`, `Beat`, `Glint`, `Turn`, `Slide`, `BounceArrow`, `Reveal`, `Pressable`, `NoHover`, `Action`, `Offer`, `Jump`) so developers can move, recolor, or duplicate frames directly in Roblox Studio Explorer and animations keep working with ZERO code changes!
15. **Respect `ReducedMotionEnabled`:** Gate continuous ambient loops (`Spin`, `Float`, `Wiggle`, `Beat`, `Slide`, `BounceArrow`) behind `not GuiService.ReducedMotionEnabled` and pause loops automatically while `screenGui.Enabled == false`.
16. **Scroll-Lock Sliders:** Inside any `ScrollingFrame` (e.g., Settings), set `scrollFrame.ScrollingEnabled = false` on slider drag start and re-enable on release so dragging a volume bar never drags the whole menu!
17. **Perspective-Scaled World Pills (Zero Wall-of-Text):** World `BillboardGui`s (`Step in to host`, `1/6 Friends`, station tags) MUST use **stud sizing (`UDim2.fromScale`)**, `AlwaysOnTop = false`, `MaxDistance = 45..60`, and short 1–3 word copy so distant tags shrink naturally and NEVER overlap into an unreadable mess!
18. **Single-Open Modal Coordinator:** Opening any modal (`Shop`, `Daily`, `Quests`, `Index`, `FreeRewards`, `Settings`) automatically closes the currently open modal cleanly, tweens `Lighting.GambiarraUIBlur` (`0 <-> 18`), and uses a monotonically incrementing `ShowTurn` guard to eliminate rapid-click open/close race conditions!

---

## SECTION 1 — VERIFIED ROBLOX ASSET IDS, STUD PHYSICS & BURNING COLOR SYSTEM

### 1.1 Verified Public Roblox Image IDs (Tested & Live)
> **CRITICAL ROBLOX RULE:** `ImageLabel.Image` requires an **Image Asset ID**, NEVER a Decal ID! If you ever have a Creator Store Decal ID, resolve its real Image ID in Studio Edit mode with:
> `local imgId = game:GetObjects("rbxassetid://<DECAL_ID>")[1].Texture`

| Role | Verified Image ID | Notes / Exact Settings |
|---|---|---|
| **Stud Texture (Primary 2×2)** | `rbxassetid://3014551673` | `ScaleType = Enum.ScaleType.Tile`. White sheet: `TileSize = UDim2.fromOffset(50, 46)`, `ImageTransparency = 0.80`. Colored buttons/frames/cards: `TileSize = UDim2.fromOffset(48, 48)`, `ImageTransparency = 0.55..0.74`. *(Decal: 3014551680)* |
| **Universal Studs (Alt 4×4)** | `rbxassetid://93033739647054` | Crisp classic Roblox R-stud variant for retro or dense panels. *(Decal: 82666893993499)* |
| **Sunburst Light Rays** | `rbxassetid://101267161684975` | Tint via `ImageColor3`, `ImageTransparency = 0.25..0.55`, set attribute `Spin = 22` (`°/s`). *(Decal: 135411666044030)* |
| **Tutorial Pointer Hand** | `rbxassetid://15724887299` | Tip at upper-left — ideal for interactive tutorial highlights & guiding clicks! *(Decal: 15724887327)* |
| **Shop Icon** | `rbxassetid://79989192301898` | Built-in fallback HUD/Shop button art |
| **Rebirth Icon** | `rbxassetid://15254183826` | Built-in fallback Rebirth icon |
| **Quests Icon** | `rbxassetid://135835336296696` | Built-in fallback Quests/Scroll icon |
| **Star Icon** | `rbxassetid://140461427372196` | Sparkles, mastery, ratings, click particle star |
| **Arrow Icon** | `rbxassetid://133041450497410` | Waypoints, upgrade arrows, navigation hints |
| **Sword Icon** | `rbxassetid://124012017159848` | Rotate `40°` diagonally inside square slots so it fills the frame! |
| **Gift Box Variants (1–4)** | `rbxassetid://103475352761553`, `rbxassetid://114440493073627`, `rbxassetid://129606937650131`, `rbxassetid://86546455378804` | Daily Rewards, Free Rewards, Join Group, Starter Packs |
| **Robux Currency Glyph** | `utf8.char(0xE002)` | Official Roblox font Robux symbol (renders crisp in Montserrat Heavy!) |

### 1.2 Burning Vivid Color Palette (`M.COLOR`, `M.SHELL`, `M.RARITY`)

Every button & card color is a 3-stop triad `{ top, bottom, lip }`:
- `top` -> `bottom`: Vertical `UIGradient` (`Rotation = 90`) across the main glossy face.
- `lip`: Deeper rich shadow color for the bottom `5–6px` tactile rim (gives instant 3D toy pressability).

| Key | Top Hex | Bottom Hex | Lip Hex | Best Usage |
|---|---|---|---|---|
| `lime` | `#8CFF00` | `#12E600` | `#00A81A` | Primary positive CTA (`Resgatar`, `Entrar`, `Convidar!`, `+` shop button) |
| `green` | `#A8FF00` | `#2BE000` | `#129E00` | Secondary confirm, equipped/unlocked highlights, step badges |
| `gold` | `#FFE600` | `#FF8A00` | `#B85A00` | Active `Dia 1` tile, `+400` grand prize pill, VIP/Gamepasses |
| `amber` | `#FFD838` | `#F4B010` | `#B86A00` | Daily Rewards outer stud border, warm gold tags |
| `hudShop` | `#FFC800` | `#FF8A00` | `#A3530C` | Shop buttons & featured deals |
| `purple` | `#B044FF` | `#6A18E8` | `#4608A8` | `DAY 7` hero grand prize card, Mythic/Rebirth accents |
| `hudPurple` | `#C830FF` | `#9312E4` | `#5E00B0` | Events, Titles, Mastery accents |
| `pink` | `#FF3B9A` | `#E0146C` | `#9E084A` | Tilted Close `X`, `GRÁTIS!` reward card, hot-pink bundles |
| `red` | `#FF1F2A` | `#D8000F` | `#9E0008` | Alert `!` badges, danger/delete, alternate Close `X` |
| `crimson` | `#FF2A1A` | `#E00012` | `#8F0010` | Boss/hard warnings, timed limited offers |
| `blue` | `#28B8FF` | `#0068FF` | `#003BB3` | `Invite a friend?` dialog shell, `Feito!` Step 1 button, `Ir` quest button |
| `cyan` | `#4CE6FF` | `#0AA4F5` | `#0564AF` | `SÓ DO GRUPO` reward card, Frost/Winter event cards |
| `orange` | `#FFA200` | `#E06200` | `#963B00` | World pod counters (`1/6 Amigos`), fire/boost indicators |
| `slate` | `#8C94A2` | `#626A78` | `#444B57` | Future/unclaimed Daily tiles (`Dia 2–6`) & `Agora não` decline button |
| `silver` | `#BCC4D0` | `#8E97A6` | `#606875` | Neutral secondary button (`Não, obrigado`) |

**Double-Frame Shell Themes (`M.SHELL`):**
- `dailyGold`: Outer stud frame `amber` (`#FFD838 -> #F4B010`) + Inner well `#704416` (warm chocolate brown)
- `freeGreen`: Outer stud frame `lime` (`#6EE830 -> #38C418`) + Inner well `#2C6B14` (deep forest green)
- `eventPurple`: Outer stud frame `purple` (`#B044FF -> #6A18E8`) + Inner well `#2D1154` (deep cosmic violet)
- `dialogBlue`: Outer stud frame `blue` (`#3B8BFF -> #1B5FE0`) + Inner well `#163A7A` (rich navy)
- `alertRed`: Outer stud frame `red` (`#FF2A36 -> #CC0014`) + Inner well `#5E0F18` (deep crimson)

**Rarity Colors (`M.RARITY`):**
`Common = #9CA3AF`, `Uncommon = #2BE000`, `Rare = #0A6CFF`, `Epic = #CC00FF`, `Legendary = #FFC400`, `Mythic = #FF0A3C`, `Divine = #00F0FF`, `Secret = #FF2BD6`.

---

## SECTION 2 — 4-TIER CARTOON ICON & CUSTOM ART PIPELINE (CRITICAL)

Icons make or break Roblox UI. A studded menu with sharp, glossy, comic-outlined cartoon icons looks like a front-page hit; a menu with stretched low-res JPEGs or broken `▯` tofu boxes looks broken. **ALWAYS execute this exact priority ladder in order:**

### Tier 1 — Generate Clean Cartoon Icon PNGs First (Highest Priority!)
Whenever you have an image generation tool OR Blender (`mcp-for-blender`) available:
1. **Generate the icon specifically for Roblox Stud UI:**
   - **Image-Gen Prompt Formula:** `"Game UI icon of <SUBJECT>, glossy 3D stylized cartoon Roblox game art, thick pure black outer comic outline, vibrant saturated colors, bright specular highlights, centered with 12% margin, isolated on solid flat pure white background, no text, no watermark, square 1:1 composition, crisp edges"`
   - **Blender Alternative (Zero-Cost Local Render):** If image-gen is unavailable but `mcp-for-blender` is connected, sculpt/shade a simple bright stylized toon prop with a Freestyle/Grease-Pencil black silhouette outline (`Film -> Transparent = True`), orthographic camera, `512×512` PNG export — instant guaranteed transparent cartoon icon!
2. **Post-Process to Clean Transparent PNG + Crisp Cartoon Outline (Python/Pillow):**
   If a generated PNG has a solid background (white or chroma), strip it cleanly, trim transparent margin, pad square with 10% breathing room, and reinforce a crisp black cartoon outline if needed:
   ```python
   # save as prep_icon.py and run: py prep_icon.py raw.png clean_icon.png
   import sys
   from collections import deque
   from PIL import Image, ImageFilter

   src, dst = sys.argv[1], sys.argv[2]
   im = Image.open(src).convert("RGBA")
   w, h = im.size
   px = im.load()

   # Flood-fill remove near-white / flat corner background from all 4 corners
   bg = px[0, 0][:3]
   def is_bg(rgb, tol=36):
       return abs(rgb[0]-bg[0]) <= tol and abs(rgb[1]-bg[1]) <= tol and abs(rgb[2]-bg[2]) <= tol

   visited = set()
   q = deque([(0,0), (w-1,0), (0,h-1), (w-1,h-1)])
   for pt in list(q):
       if is_bg(px[pt[0], pt[1]][:3]):
           visited.add(pt)
   while q:
       x, y = q.popleft()
       if (x, y) not in visited:
           continue
       px[x, y] = (0, 0, 0, 0)
       for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
           if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in visited and is_bg(px[nx, ny][:3]):
               visited.add((nx, ny))
               q.append((nx, ny))

   # Crop to subject + square pad (512x512 with 10% margin)
   bbox = im.getbbox()
   if bbox:
       im = im.crop(bbox)
   side = max(im.size)
   pad = int(side * 1.16)
   canvas = Image.new("RGBA", (pad, pad), (0, 0, 0, 0))
   canvas.paste(im, ((pad - im.width) // 2, (pad - im.height) // 2), im)
   canvas = canvas.resize((512, 512), Image.LANCZOS)
   canvas.save(dst)
   print("Prepared:", dst, canvas.size)
   ```

### Tier 2 — Search Local Icon Pack OR Web for Clean Transparent Cartoon PNG
If generation isn't available or fails:
1. **Check Local Icon Packs First** (`Downloads`, `Desktop`, `Documents` for `*icon*pack*.zip` such as `FOLK Icon Pack.zip`):
   - Rank filenames matching `glossy` > `bold` > `sim` > `outline` > `256` (avoid `Keyboard Keys/`, SVGs, or tiny `< 128px` sprites).
   - **Always replace spaces with underscores** (`os.path.basename(p).replace(" ", "_")`) before serving via HTTP — spaces break upload URLs!
2. **Search the Web for Transparent Cartoon PNGs:**
   - Search explicitly for `"<subject> cartoon game icon png transparent"` (e.g., Flaticon, Kenney, OpenGameArt, clean PNG packs).
   - **Strict Acceptance Gate (Reject Bad Images Immediately!):**
     - MUST be true RGBA transparency (verify pixel alpha at corners `alpha == 0` — reject fake checkerboard PNGs!).
     - Resolution MUST be `>= 256×256` (reject blurry thumbnails).
     - ZERO watermarks, ZERO text banners, ZERO ugly solid white/black square boxes.
3. **Upload Local PNGs to Roblox Studio (`upload_image`) & Cache Forever:**
   - Start a temporary local server pointing to the clean PNG folder:
     ```powershell
     py -m http.server 8770 --bind 127.0.0.1 --directory "<ICON_FOLDER>"
     ```
   - Upload each file with Studio MCP `upload_image` (`http://127.0.0.1:8770/<filename>.png`), record every returned `rbxassetid://...` inside `ReplicatedStorage.GameIcons` (a `ModuleScript` dictionary so you NEVER upload the same icon twice!), verify `imageLabel.IsLoaded == true` in Studio, and **stop the temporary HTTP server** when finished!

### Tier 3 — Verified Roblox Image IDs & Safe Symbols
If both generation and web/pack upload are unavailable or offline:
- Use the **verified public Roblox Image IDs** from **Section 1.1** (`Shop`, `Rebirth`, `Quests`, `Star`, `Arrow`, `Sword`, `Gifts 1–4`, `Pointer`, `Sunburst`).
- For simple utility glyphs, ONLY use safe Latin/ASCII or tested Roblox UI symbols (`+`, `-`, `X`, `!`, `?`, `✓`, `★`, `▼`, `▲`, `▶`, `utf8.char(0xE002)` for Robux).
- **STRICT BAN:** Never use 4-byte emoji characters (`🎁`, `🏆`, `💎`, `⚔️`, `🎒`, `⚙️`, `🔔`, `👍`, `👑`) in `TextLabel.Text` unless you have visually captured a screenshot in Studio confirming the active font renders them instead of `▯`! (In Roblox's Montserrat/Fredoka fonts, most color emojis turn into ugly broken rectangles — use Tier 1/2 PNGs or Tier 4 procedural cartoon vectors instead!)

### Tier 4 — Multi-Layer Procedural Cartoon Vector Fallback (`M.proceduralIcon`)
When no external image is available, **NEVER leave an empty square or broken emoji**! Call `M.proceduralIcon(kind, size)` (included in Section 3 below), which constructs crisp, multi-layered glossy cartoon icons purely out of Roblox UI primitives (black outline layer + hard drop shadow + vibrant vertical gradient fill + tilted glossy specular highlight + diamond sparkle accents) for:
`"pearl"`, `"coin"`, `"gift"`, `"sword"`, `"backpack"`, `"bell"`, `"compass"`, `"crown"`, `"gear"`, `"thumbsup"`, `"check"`, `"lock"`, `"star"`, `"book"`, `"trophy"`, `"arrow"`.

### Custom Art & Picture Banner Tuning Rules
- **Diagonal Fit for Long Items:** Swords, staffs, wands, straws, rods, and bats look tiny straight-up inside square cards. Set `Rotation = 40` (or `-35`) and `ScaleType = Enum.ScaleType.Fit` so they span corner-to-corner cleanly (just like `Crew Straw` in the Free Rewards reference!).
- **Sticker `Ink` Sync Rule:** Whenever you swap `Art.Image` inside a `M.sticker()` container at runtime, ALWAYS loop over its siblings and update every `Ink` child's `.Image` to match, otherwise the old silhouette shadow ghosts behind the new icon!
- **Picture Banner Background Prep (Bake Blur Before Upload):** Roblox GUIs cannot blur an `ImageLabel`. Before uploading any scenic screenshot as a Featured Shop Banner or Modal Banner background, bake blur + saturation boost using Pillow:
  ```python
  # py prep_banner.py raw.png banner.png --blur 5
  import sys
  from PIL import Image, ImageEnhance, ImageFilter
  im = Image.open(sys.argv[1]).convert("RGB")
  im = im.resize((1024, round(1024 * im.height / im.width)), Image.LANCZOS)
  im = im.filter(ImageFilter.GaussianBlur(5))
  im = ImageEnhance.Color(im).enhance(1.35)
  im = ImageEnhance.Brightness(im).enhance(1.05)
  im.save(sys.argv[2])
  ```
  Apply `ScaleType = Enum.ScaleType.Crop`, **ZERO stud overlay**, and keep cards sitting on top of the banner **opaque**!

---

## SECTION 3 — COMPLETE `GambiarraSlopUI` CORE MODULE (`ReplicatedStorage.GambiarraSlopUI`)

Install this complete, drop-in `ModuleScript` at `ReplicatedStorage.GambiarraSlopUI`. It implements all primitives, dual `UIScale` (`Fit` + `Pop`), both window shells (`shellWhite` and `shellFramed`), `sticker()` outlines, spinning sunburst rays, tactile buttons with hover sheen, read-only plates, notification badges, and Tier 4 procedural cartoon icons.

```lua
-- ReplicatedStorage/GambiarraSlopUI (ModuleScript)
-- Credited to GambiarraApi | Studded Cartoon Roblox UI Engine

local GuiService = game:GetService("GuiService")
local Lighting = game:GetService("Lighting")
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local SoundService = game:GetService("SoundService")
local TweenService = game:GetService("TweenService")
local UserInputService = game:GetService("UserInputService")

local M = {}

-- ============================================================================
-- 1. VERIFIED ASSETS, FONTS & BURNING VIVID PALETTE
-- ============================================================================
M.ASSET = {
	STUDS       = "rbxassetid://3014551673",     -- 2x2 transparent square Roblox studs
	STUDS_ALT   = "rbxassetid://93033739647054", -- 4x4 universal classic studs
	RAYS        = "rbxassetid://101267161684975",-- spinning sunburst light rays
	POINTER     = "rbxassetid://15724887299",    -- tutorial pointer hand (tip upper-left)
	SHOP        = "rbxassetid://79989192301898",
	REBIRTH     = "rbxassetid://15254183826",
	QUESTS      = "rbxassetid://135835336296696",
	STAR        = "rbxassetid://140461427372196",
	ARROW       = "rbxassetid://133041450497410",
	SWORD       = "rbxassetid://124012017159848",
	GIFT_1      = "rbxassetid://103475352761553",
	GIFT_2      = "rbxassetid://114440493073627",
	GIFT_3      = "rbxassetid://129606937650131",
	GIFT_4      = "rbxassetid://86546455378804",
}

M.ROBUX = utf8.char(0xE002)

M.FONT = Font.new("rbxasset://fonts/families/Montserrat.json", Enum.FontWeight.Heavy)
M.FONT_PLAYFUL = Font.new("rbxasset://fonts/families/FredokaOne.json", Enum.FontWeight.Bold)
M.FONT_SEMI = Font.new("rbxasset://fonts/families/Montserrat.json", Enum.FontWeight.Bold)

M.BLACK = Color3.new(0, 0, 0)
M.WHITE = Color3.new(1, 1, 1)
M.WARN  = Color3.fromHex("#FF1F2A")

local function H(hex: string): Color3
	return Color3.fromHex(hex)
end

-- Burning vivid triads: { top, bottom, lip }
M.COLOR = {
	lime      = { H("#8CFF00"), H("#12E600"), H("#00A81A") },
	green     = { H("#A8FF00"), H("#2BE000"), H("#129E00") },
	gold      = { H("#FFE600"), H("#FF9400"), H("#B85A00") },
	amber     = { H("#FFD838"), H("#F4B010"), H("#B86A00") },
	hudShop   = { H("#FFC800"), H("#FF8A00"), H("#A3530C") },
	purple    = { H("#B044FF"), H("#6A18E8"), H("#4608A8") },
	hudPurple = { H("#C830FF"), H("#9312E4"), H("#5E00B0") },
	pink      = { H("#FF3B9A"), H("#E0146C"), H("#9E084A") },
	red       = { H("#FF1F2A"), H("#D8000F"), H("#9E0008") },
	crimson   = { H("#FF2A1A"), H("#E00012"), H("#8F0010") },
	blue      = { H("#28B8FF"), H("#0068FF"), H("#003BB3") },
	cyan      = { H("#4CE6FF"), H("#0AA4F5"), H("#0564AF") },
	orange    = { H("#FFA200"), H("#E06200"), H("#963B00") },
	slate     = { H("#8C94A2"), H("#626A78"), H("#444B57") },
	silver    = { H("#BCC4D0"), H("#8E97A6"), H("#606875") },
}

-- Double-framed stud shell themes (outer color key + recessed inner well color)
M.SHELL = {
	dailyGold   = { outer = "amber",  inner = H("#704416"), innerStroke = H("#1E1206") },
	freeGreen   = { outer = "lime",   inner = H("#2C6B14"), innerStroke = H("#0F2A06") },
	eventPurple = { outer = "purple", inner = H("#2D1154"), innerStroke = H("#120526") },
	dialogBlue  = { outer = "blue",   inner = H("#163A7A"), innerStroke = H("#081633") },
	alertRed    = { outer = "red",    inner = H("#5E0F18"), innerStroke = H("#260408") },
}

M.RARITY = {
	Common    = H("#9CA3AF"),
	Uncommon  = H("#2BE000"),
	Rare      = H("#0A6CFF"),
	Epic      = H("#CC00FF"),
	Legendary = H("#FFC400"),
	Mythic    = H("#FF0A3C"),
	Divine    = H("#00F0FF"),
	Secret    = H("#FF2BD6"),
}

-- ============================================================================
-- 2. LOW-LEVEL INSTANCE & STYLING PRIMITIVES
-- ============================================================================
function M.make(className: string, props: { [string]: any }, children: { Instance }?): Instance
	local inst = Instance.new(className)
	local parent = props.Parent
	for k, v in props do
		if k ~= "Parent" then
			(inst :: any)[k] = v
		end
	end
	if children then
		for _, child in children do
			child.Parent = inst
		end
	end
	if parent then
		inst.Parent = parent
	end
	return inst
end

function M.corner(px: number): UICorner
	return M.make("UICorner", { CornerRadius = UDim.new(0, px) }) :: UICorner
end

function M.stroke(thickness: number, color: Color3?, joinMode: Enum.LineJoinMode?, applyMode: Enum.ApplyStrokeMode?): UIStroke
	return M.make("UIStroke", {
		Name = "UIStroke",
		Thickness = thickness,
		Color = color or M.BLACK,
		LineJoinMode = joinMode or Enum.LineJoinMode.Round,
		ApplyStrokeMode = applyMode or Enum.ApplyStrokeMode.Border,
	}) :: UIStroke
end

function M.gradient(top: Color3, bottom: Color3, rotation: number?): UIGradient
	return M.make("UIGradient", {
		Color = ColorSequence.new(top, bottom),
		Rotation = rotation or 90,
	}) :: UIGradient
end

function M.studs(tileW: number?, tileH: number?, alpha: number?, zIndex: number?, assetId: string?): ImageLabel
	return M.make("ImageLabel", {
		Name = "Studs",
		BackgroundTransparency = 1,
		Size = UDim2.fromScale(1, 1),
		Image = assetId or M.ASSET.STUDS,
		ImageTransparency = alpha or 0.62,
		ScaleType = Enum.ScaleType.Tile,
		TileSize = UDim2.fromOffset(tileW or 48, tileH or 48),
		ZIndex = zIndex or 1,
	}) :: ImageLabel
end

-- Exact typography law: Montserrat Heavy, 3.7px Bevel stroke, +4px Drop shadow for >= 30px
function M.text(opts: {
	name: string?,
	text: string,
	size: number,
	color: Color3?,
	font: Font?,
	stroke: number?,
	pos: UDim2?,
	anchor: Vector2?,
	maxSize: UDim2?,
	xAlign: Enum.TextXAlignment?,
	yAlign: Enum.TextYAlignment?,
	wrap: boolean?,
	rich: boolean?,
	autoX: boolean?,
	z: number?,
	parent: Instance?,
	drop: boolean?,
}): TextLabel
	local px = opts.size or 22
	local strokeW = if opts.stroke ~= nil then opts.stroke else (if px >= 16 then 3.7 else 2.6)
	local useDrop = if opts.drop ~= nil then opts.drop else (px >= 30)
	local labelName = opts.name or "Label"

	local lbl = M.make("TextLabel", {
		Name = labelName,
		BackgroundTransparency = 1,
		Text = opts.text,
		FontFace = opts.font or M.FONT,
		TextSize = px,
		TextColor3 = opts.color or M.WHITE,
		TextXAlignment = opts.xAlign or Enum.TextXAlignment.Center,
		TextYAlignment = opts.yAlign or Enum.TextYAlignment.Center,
		TextWrapped = opts.wrap or false,
		RichText = opts.rich or false,
		AutomaticSize = if opts.autoX ~= false and not opts.wrap then Enum.AutomaticSize.X else Enum.AutomaticSize.None,
		Size = opts.maxSize or UDim2.fromOffset(0, math.ceil(px * 1.18)),
		Position = opts.pos or UDim2.fromScale(0.5, 0.5),
		AnchorPoint = opts.anchor or Vector2.new(0.5, 0.5),
		ZIndex = opts.z or 10,
		Parent = opts.parent,
	}, {
		M.make("UIStroke", {
			Name = "UIStroke",
			Thickness = strokeW,
			Color = M.BLACK,
			LineJoinMode = Enum.LineJoinMode.Bevel,
			ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual,
		}),
	}) :: TextLabel

	if useDrop and opts.parent then
		local drop = M.make("TextLabel", {
			Name = labelName .. "Drop",
			BackgroundTransparency = 1,
			Text = opts.text,
			FontFace = opts.font or M.FONT,
			TextSize = px,
			TextColor3 = M.BLACK,
			TextXAlignment = lbl.TextXAlignment,
			TextYAlignment = lbl.TextYAlignment,
			TextWrapped = lbl.TextWrapped,
			RichText = false,
			AutomaticSize = lbl.AutomaticSize,
			Size = lbl.Size,
			Position = lbl.Position + UDim2.fromOffset(0, 4),
			AnchorPoint = lbl.AnchorPoint,
			ZIndex = math.max(1, (opts.z or 10) - 1),
			Parent = opts.parent,
		}) :: TextLabel
		lbl:GetPropertyChangedSignal("Text"):Connect(function()
			-- Strip RichText tags if present so drop shadow stays pure black
			drop.Text = string.gsub(lbl.Text, "<[^>]+>", "")
		end)
		if opts.rich then
			drop.Text = string.gsub(opts.text, "<[^>]+>", "")
		end
	end

	return lbl
end

-- Dual-UIScale ScreenGui (Fit on Root for 1280x720 scaling, Pop on Stage for open/close animation)
function M.screen(name: string, opts: {
	hud: boolean?,
	displayOrder: number?,
	enabled: boolean?,
	parent: Instance?,
}?): (ScreenGui, Frame, Frame)
	local cfg = opts or {}
	local gui = M.make("ScreenGui", {
		Name = name,
		ResetOnSpawn = false,
		ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
		IgnoreGuiInset = not cfg.hud,
		ScreenInsets = if cfg.hud then Enum.ScreenInsets.CoreUISafeInsets else Enum.ScreenInsets.None,
		DisplayOrder = cfg.displayOrder or (if cfg.hud then 5 else 20),
		Enabled = if cfg.enabled ~= nil then cfg.enabled else (cfg.hud == true),
	}) :: ScreenGui

	local root = M.make("Frame", {
		Name = "Root",
		BackgroundTransparency = 1,
		Size = UDim2.fromScale(1, 1),
		ClipsDescendants = false,
		Parent = gui,
	}, {
		M.make("UIScale", { Name = "Fit", Scale = 1 }),
	}) :: Frame

	local stage = M.make("Frame", {
		Name = "Stage",
		BackgroundTransparency = 1,
		Size = UDim2.fromScale(1, 1),
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.5),
		ClipsDescendants = false,
		Parent = root,
	}, {
		M.make("UIScale", { Name = "Pop", Scale = 1 }),
	}) :: Frame

	if cfg.parent then
		gui.Parent = cfg.parent
	end
	return gui, root, stage
end

-- ============================================================================
-- 3. STICKER OUTLINES, SUNBURST RAYS, BADGES & STAGGERED REVEAL
-- ============================================================================
-- 5-copy pure black Ink outline + drop shadow under flat cartoon Art
function M.sticker(imageId: string, sizePx: number, opts: {
	name: string?,
	pos: UDim2?,
	anchor: Vector2?,
	rot: number?,
	floatAmp: number?,
	z: number?,
	parent: Instance?,
	fallbackKind: string?,
}?): Frame
	local cfg = opts or {}
	local holder = M.make("Frame", {
		Name = cfg.name or "Sticker",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(sizePx, sizePx),
		Position = cfg.pos or UDim2.fromScale(0.5, 0.5),
		AnchorPoint = cfg.anchor or Vector2.new(0.5, 0.5),
		Rotation = cfg.rot or 0,
		ClipsDescendants = false,
		ZIndex = cfg.z or 8,
		Parent = cfg.parent,
	}) :: Frame

	if cfg.floatAmp then
		holder:SetAttribute("Float", cfg.floatAmp)
	end

	if imageId and imageId ~= "" then
		local offsets = {
			{ 0, 7, 0.45 }, -- hard cartoon drop shadow
			{ -3, 0, 0 },
			{ 3, 0, 0 },
			{ 0, -3, 0 },
			{ 0, 3, 0 },
		}
		for i, off in offsets do
			M.make("ImageLabel", {
				Name = "Ink" .. i,
				BackgroundTransparency = 1,
				Size = UDim2.fromScale(1, 1),
				Position = UDim2.fromOffset(off[1], off[2]),
				Image = imageId,
				ImageColor3 = M.BLACK,
				ImageTransparency = off[3],
				ScaleType = Enum.ScaleType.Fit,
				ZIndex = (cfg.z or 8),
				Parent = holder,
			})
		end
		M.make("ImageLabel", {
			Name = "Art",
			BackgroundTransparency = 1,
			Size = UDim2.fromScale(1, 1),
			Image = imageId,
			ScaleType = Enum.ScaleType.Fit,
			ZIndex = (cfg.z or 8) + 1,
			Parent = holder,
		})
	else
		-- Tier 4 fallback: build rich layered procedural cartoon vector icon!
		local icon = M.proceduralIcon(cfg.fallbackKind or "star", sizePx)
		icon.ZIndex = (cfg.z or 8) + 1
		icon.Parent = holder
	end

	return holder
end

-- Safe runtime swap that updates BOTH Art and all Ink outline copies
function M.setStickerImage(holder: Frame, newImageId: string)
	for _, child in holder:GetChildren() do
		if child:IsA("ImageLabel") and (child.Name == "Art" or string.sub(child.Name, 1, 3) == "Ink") then
			child.Image = newImageId
		end
	end
end

-- Spinning sunburst light rays (for DAY 7, Group Rewards, Legendary Crates, Celebrations)
function M.rays(sizePx: number, color: Color3?, alpha: number?, spinSpeed: number?, zIndex: number?, parent: Instance?): ImageLabel
	local img = M.make("ImageLabel", {
		Name = "Rays",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(sizePx, sizePx),
		Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		Image = M.ASSET.RAYS,
		ImageColor3 = color or M.WHITE,
		ImageTransparency = alpha or 0.35,
		ZIndex = zIndex or 2,
		Parent = parent,
	}) :: ImageLabel
	img:SetAttribute("Spin", spinSpeed or 22)
	return img
end

-- Staggered card reveal wrapper (animates on modal open via M.live)
function M.lift(order: number, child: GuiObject): Frame
	local wrap = M.make("Frame", {
		Name = child.Name .. "Slot",
		BackgroundTransparency = 1,
		Size = child.Size,
		LayoutOrder = order,
		ClipsDescendants = false,
	}) :: Frame
	child.Size = UDim2.fromScale(1, 1)
	child.Position = UDim2.fromScale(0.5, 0.5)
	child.AnchorPoint = Vector2.new(0.5, 0.5)
	child.Parent = wrap
	child:SetAttribute("Reveal", order)
	return wrap
end

-- Bright red circular "!" notification dot (wiggles softly!)
function M.notifyDot(parent: Instance?, label: string?, pos: UDim2?): Frame
	local dot = M.make("Frame", {
		Name = "NotifyDot",
		Size = UDim2.fromOffset(26, 26),
		Position = pos or UDim2.new(1, -4, 0, 2),
		AnchorPoint = Vector2.new(0.5, 0.5),
		BackgroundColor3 = M.WARN,
		ZIndex = 30,
		Parent = parent,
	}, {
		M.corner(999),
		M.stroke(3, M.BLACK),
		M.gradient(H("#FF4D58"), H("#CC0010")),
	}) :: Frame
	M.text({
		name = "Bang",
		text = label or "!",
		size = 17,
		stroke = 2.5,
		drop = false,
		z = 31,
		parent = dot,
	})
	dot:SetAttribute("Wiggle", 10)
	return dot
end

-- Crisp corner pill tag ("SÓ DO GRUPO", "GRÁTIS!", "Hoje!")
function M.pillTag(textStr: string, colorKey: string, pos: UDim2, parent: Instance?): Frame
	local c = M.COLOR[colorKey] or M.COLOR.gold
	local pill = M.make("Frame", {
		Name = "TagPill",
		AutomaticSize = Enum.AutomaticSize.X,
		Size = UDim2.fromOffset(0, 26),
		Position = pos,
		BackgroundColor3 = M.WHITE,
		ZIndex = 18,
		Parent = parent,
	}, {
		M.corner(8),
		M.stroke(3, M.BLACK),
		M.gradient(c[1], c[2]),
		M.make("UIPadding", { PaddingLeft = UDim.new(0, 8), PaddingRight = UDim.new(0, 8) }),
	}) :: Frame
	M.text({
		name = "TagText",
		text = textStr,
		size = 14,
		stroke = 2.6,
		drop = false,
		z = 19,
		parent = pill,
	})
	return pill
end

-- ============================================================================
-- 4. TACTILE STUDDED BUTTON, READ-ONLY PLATE & TILTED CLOSE "X"
-- ============================================================================
-- Pressable tactile button: vertical vivid gradient + bottom lip + studs + black stroke + sheen + Pop UIScale
function M.button(opts: {
	name: string?,
	text: string,
	color: string?,
	size: UDim2,
	pos: UDim2?,
	anchor: Vector2?,
	textSize: number?,
	icon: string?,
	iconSize: number?,
	fallbackKind: string?,
	radius: number?,
	lip: number?,
	studAlpha: number?,
	action: string?,
	z: number?,
	parent: Instance?,
}): TextButton
	local c = M.COLOR[opts.color or "lime"] or M.COLOR.lime
	local r = opts.radius or 14
	local lipH = opts.lip or 6
	local z = opts.z or 10

	local btn = M.make("TextButton", {
		Name = opts.name or "StudButton",
		Text = "",
		AutoButtonColor = false,
		BackgroundColor3 = c[3], -- bottom lip color!
		Size = opts.size,
		Position = opts.pos or UDim2.fromScale(0.5, 0.5),
		AnchorPoint = opts.anchor or Vector2.new(0.5, 0.5),
		ClipsDescendants = false,
		ZIndex = z,
		Parent = opts.parent,
	}, {
		M.corner(r),
		M.stroke(4, M.BLACK),
		M.make("UIScale", { Name = "Pop", Scale = 1 }),
	}) :: TextButton

	btn:SetAttribute("Pressable", true)
	if opts.action then
		btn:SetAttribute("Action", opts.action)
	end

	-- Raised glossy face exposing the darker lip along the bottom edge
	local face = M.make("Frame", {
		Name = "Face",
		BackgroundColor3 = M.WHITE,
		Size = UDim2.new(1, 0, 1, -lipH),
		Position = UDim2.fromOffset(0, 0),
		ClipsDescendants = true,
		ZIndex = z + 1,
		Parent = btn,
	}, {
		M.corner(math.max(4, r - 2)),
		M.gradient(c[1], c[2]),
		M.studs(48, 48, opts.studAlpha or 0.62, z + 2),
	}) :: Frame

	-- Subtle top inner highlight gleam (gives glossy toy bevel)
	M.make("Frame", {
		Name = "TopGloss",
		BackgroundColor3 = M.WHITE,
		BackgroundTransparency = 0.72,
		Size = UDim2.new(1, -12, 0, 5),
		Position = UDim2.fromOffset(6, 4),
		ZIndex = z + 3,
		Parent = face,
	}, { M.corner(999) })

	-- Diagonal white Sheen bar swept across face on hover by M.live!
	M.make("Frame", {
		Name = "Sheen",
		BackgroundColor3 = M.WHITE,
		BackgroundTransparency = 0.55,
		Size = UDim2.new(0, 38, 1.8, 0),
		Position = UDim2.new(-0.35, 0, -0.4, 0),
		Rotation = 22,
		ZIndex = z + 4,
		Parent = face,
	})

	-- Content row (optional icon + stroked heavy text)
	local content = M.make("Frame", {
		Name = "Content",
		BackgroundTransparency = 1,
		Size = UDim2.fromScale(1, 1),
		ZIndex = z + 5,
		Parent = face,
	}, {
		M.make("UIListLayout", {
			FillDirection = Enum.FillDirection.Horizontal,
			HorizontalAlignment = Enum.HorizontalAlignment.Center,
			VerticalAlignment = Enum.VerticalAlignment.Center,
			Padding = UDim.new(0, 8),
		}),
	}) :: Frame

	if opts.icon or opts.fallbackKind then
		local iSize = opts.iconSize or math.floor((opts.textSize or 24) * 1.15)
		local art = M.sticker(opts.icon or "", iSize, {
			name = "Icon",
			z = z + 6,
			fallbackKind = opts.fallbackKind,
		})
		art.Parent = content
	end

	if opts.text and opts.text ~= "" then
		local lbl = M.text({
			name = "Label",
			text = opts.text,
			size = opts.textSize or 24,
			stroke = 3.7,
			drop = false,
			z = z + 6,
			parent = content,
		})
		lbl.LayoutOrder = 2
	end

	return btn
end

-- Vivid read-only status plate (NO lip, NO studs — distinct from pressable buttons!)
function M.plate(textStr: string, colorKey: string, size: UDim2, pos: UDim2?, parent: Instance?, textSize: number?): Frame
	local c = M.COLOR[colorKey] or M.COLOR.blue
	local f = M.make("Frame", {
		Name = "StatusPlate",
		BackgroundColor3 = M.WHITE,
		Size = size,
		Position = pos or UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		ZIndex = 10,
		Parent = parent,
	}, {
		M.corner(12),
		M.stroke(3.5, M.BLACK),
		M.gradient(c[1], c[2]),
	}) :: Frame
	M.text({
		name = "Label",
		text = textStr,
		size = textSize or 22,
		stroke = 3.7,
		drop = false,
		z = 11,
		parent = f,
	})
	return f
end

-- Plain tilted hot-pink/red Close "X" button overhanging top-right corner (NO STUDS!)
function M.closeButton(parent: Instance, colorKey: string?, tiltDeg: number?): TextButton
	local c = M.COLOR[colorKey or "pink"] or M.COLOR.pink
	local btn = M.make("TextButton", {
		Name = "Close",
		Text = "",
		AutoButtonColor = false,
		BackgroundColor3 = c[3],
		Size = UDim2.fromOffset(58, 58),
		Position = UDim2.new(1, -12, 0, -10),
		AnchorPoint = Vector2.new(0.5, 0.5),
		Rotation = tiltDeg or 8,
		ClipsDescendants = false,
		ZIndex = 40,
		Parent = parent,
	}, {
		M.corner(16),
		M.stroke(4, M.BLACK),
		M.make("UIScale", { Name = "Pop", Scale = 1 }),
	}) :: TextButton
	btn:SetAttribute("Pressable", true)
	btn:SetAttribute("Action", "Close")

	local face = M.make("Frame", {
		Name = "Face",
		BackgroundColor3 = M.WHITE,
		Size = UDim2.new(1, 0, 1, -6),
		ClipsDescendants = true,
		ZIndex = 41,
		Parent = btn,
	}, {
		M.corner(14),
		M.gradient(c[1], c[2]), -- NO studs on Close X!
	}) :: Frame

	M.make("Frame", {
		Name = "TopGloss",
		BackgroundColor3 = M.WHITE,
		BackgroundTransparency = 0.65,
		Size = UDim2.new(1, -14, 0, 5),
		Position = UDim2.fromOffset(7, 4),
		ZIndex = 42,
		Parent = face,
	}, { M.corner(999) })

	M.text({
		name = "X",
		text = "X",
		size = 34,
		font = M.FONT_PLAYFUL,
		stroke = 3.7,
		drop = false,
		z = 43,
		parent = face,
	})
	return btn
end

-- ============================================================================
-- 5. THE TWO STUDDED WINDOW SHELLS (DOUBLE-FRAMED & WHITE SHEET)
-- ============================================================================
-- Shell A: Double-Framed Colored Stud Border + Deep Contrasting Inner Panel (Daily Rewards / Free Rewards style!)
function M.shellFramed(stage: Instance, opts: {
	title: string,
	theme: string?,
	width: number?,
	height: number?,
	closeColor: string?,
	headerHeight: number?,
}): (Frame, Frame, TextButton)
	local theme = M.SHELL[opts.theme or "dailyGold"] or M.SHELL.dailyGold
	local c = M.COLOR[theme.outer] or M.COLOR.amber
	local w = opts.width or 780
	local h = opts.height or 480
	local headerH = opts.headerHeight or 56

	local outer = M.make("Frame", {
		Name = "Window",
		BackgroundColor3 = M.WHITE,
		Size = UDim2.fromOffset(w, h),
		Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		ClipsDescendants = false,
		ZIndex = 5,
		Parent = stage,
	}, {
		M.corner(22),
		M.stroke(4.5, M.BLACK),
		M.gradient(c[1], c[2]),
	}) :: Frame

	-- Clipped layer strictly for outer border studs
	local studClip = M.make("Frame", {
		Name = "OuterStudClip",
		BackgroundTransparency = 1,
		Size = UDim2.fromScale(1, 1),
		ClipsDescendants = true,
		ZIndex = 6,
		Parent = outer,
	}, {
		M.corner(22),
		M.studs(42, 42, 0.52, 6),
	}) :: Frame
	_ = studClip

	-- Bold stroked title sitting directly in the top colored stud header strip
	M.text({
		name = "Title",
		text = opts.title,
		size = 36,
		font = M.FONT_PLAYFUL,
		stroke = 3.7,
		pos = UDim2.new(0, 22, 0, math.floor(headerH * 0.5) + 2),
		anchor = Vector2.new(0, 0.5),
		xAlign = Enum.TextXAlignment.Left,
		z = 12,
		parent = outer,
	})

	-- Deep contrasting recessed inner well
	local inner = M.make("Frame", {
		Name = "InnerWell",
		BackgroundColor3 = theme.inner,
		Size = UDim2.new(1, -28, 1, -(headerH + 14)),
		Position = UDim2.fromOffset(14, headerH),
		ClipsDescendants = false,
		ZIndex = 8,
		Parent = outer,
	}, {
		M.corner(16),
		M.stroke(3.5, theme.innerStroke or M.BLACK),
	}) :: Frame

	local closeBtn = M.closeButton(outer, opts.closeColor or "pink", 8)
	return outer, inner, closeBtn
end

-- Shell B: White Stud Sheet (No title bar — title, icon sticker, tabs & Close X break out the top edge!)
function M.shellWhite(stage: Instance, opts: {
	title: string,
	width: number?,
	height: number?,
	titleColor: Color3?,
	icon: string?,
	fallbackKind: string?,
}): (Frame, Frame, TextButton)
	local w = opts.width or 840
	local h = opts.height or 520

	local sheet = M.make("Frame", {
		Name = "Window",
		BackgroundColor3 = M.WHITE,
		Size = UDim2.fromOffset(w, h),
		Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		ClipsDescendants = false,
		ZIndex = 5,
		Parent = stage,
	}, {
		M.corner(26),
		M.stroke(4.5, M.BLACK),
	}) :: Frame

	M.make("Frame", {
		Name = "StudClip",
		BackgroundTransparency = 1,
		Size = UDim2.fromScale(1, 1),
		ClipsDescendants = true,
		ZIndex = 6,
		Parent = sheet,
	}, {
		M.corner(26),
		M.studs(50, 46, 0.80, 6),
	})

	-- Breaking-out title overhanging top-left edge
	local titleX = if (opts.icon or opts.fallbackKind) then 88 else 28
	if opts.icon or opts.fallbackKind then
		M.sticker(opts.icon or "", 74, {
			name = "HeaderIcon",
			pos = UDim2.fromOffset(42, -4),
			rot = -10,
			floatAmp = 4,
			z = 22,
			fallbackKind = opts.fallbackKind,
			parent = sheet,
		})
	end

	M.text({
		name = "Title",
		text = opts.title,
		size = 44,
		color = opts.titleColor or M.WHITE,
		font = M.FONT_PLAYFUL,
		stroke = 3.7,
		pos = UDim2.fromOffset(titleX, -6),
		anchor = Vector2.new(0, 0.5),
		xAlign = Enum.TextXAlignment.Left,
		z = 22,
		parent = sheet,
	})

	local body = M.make("Frame", {
		Name = "Body",
		BackgroundTransparency = 1,
		Size = UDim2.new(1, -36, 1, -56),
		Position = UDim2.fromOffset(18, 38),
		ClipsDescendants = false,
		ZIndex = 10,
		Parent = sheet,
	}) :: Frame

	local closeBtn = M.closeButton(sheet, "red", 6)
	return sheet, body, closeBtn
end

-- ============================================================================
-- 6. TIER 4 MULTI-LAYER PROCEDURAL CARTOON VECTOR ICONS (NEVER UGLY!)
-- ============================================================================
-- Draws clean, glossy, black-outlined cartoon icons purely with UI primitives
-- whenever Tier 1 (generate), Tier 2 (PNG search), and Tier 3 (Roblox ID) aren't supplied.
function M.proceduralIcon(kind: string, sizePx: number): Frame
	local f = M.make("Frame", {
		Name = "ProcIcon_" .. kind,
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(sizePx, sizePx),
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.5),
	}) :: Frame

	local function part(wS: number, hS: number, xS: number, yS: number, topC: Color3, botC: Color3, rad: number, rot: number?, z: number?)
		return M.make("Frame", {
			BackgroundColor3 = M.WHITE,
			Size = UDim2.fromScale(wS, hS),
			Position = UDim2.fromScale(xS, yS),
			AnchorPoint = Vector2.new(0.5, 0.5),
			Rotation = rot or 0,
			ZIndex = z or 2,
			Parent = f,
		}, {
			M.corner(rad),
			M.stroke(math.max(2.2, sizePx * 0.045), M.BLACK),
			M.gradient(topC, botC),
		})
	end

	local function sparkle(xS: number, yS: number, sc: number, z: number?)
		return M.make("Frame", {
			BackgroundColor3 = H("#FFF599"),
			Size = UDim2.fromScale(sc, sc),
			Position = UDim2.fromScale(xS, yS),
			AnchorPoint = Vector2.new(0.5, 0.5),
			Rotation = 45,
			ZIndex = z or 9,
			Parent = f,
		}, { M.stroke(1.8, M.BLACK) })
	end

	local k = string.lower(kind)
	if k == "pearl" then
		-- Glossy white pearl resting on a hot-pink scalloped shell + gold sparkles!
		part(0.84, 0.42, 0.5, 0.72, H("#FF70C8"), H("#D81E7E"), 999, 0, 2)
		part(0.68, 0.24, 0.5, 0.65, H("#FFB0E2"), H("#FF50B0"), 999, 0, 3)
		local orb = part(0.54, 0.54, 0.5, 0.44, H("#FFFFFF"), H("#CFE8FF"), 999, 0, 4)
		M.make("Frame", {
			BackgroundColor3 = M.WHITE, BackgroundTransparency = 0.15,
			Size = UDim2.fromScale(0.28, 0.16), Position = UDim2.fromScale(0.36, 0.3),
			Rotation = -28, ZIndex = 6, Parent = orb,
		}, { M.corner(999) })
		sparkle(0.22, 0.28, 0.14, 8)
		sparkle(0.80, 0.42, 0.11, 8)
	elseif k == "coin" then
		local rim = part(0.82, 0.82, 0.5, 0.52, H("#FFE838"), H("#FF9000"), 999, 0, 2)
		part(0.60, 0.60, 0.5, 0.52, H("#FFF480"), H("#FFB400"), 999, 0, 3)
		M.text({ text = "$", size = math.floor(sizePx * 0.48), color = M.WHITE, stroke = 2.6, drop = false, z = 5, parent = rim })
		sparkle(0.82, 0.20, 0.14, 7)
	elseif k == "gift" then
		part(0.74, 0.56, 0.5, 0.66, H("#FF3B48"), H("#C40014"), 10, 0, 2) -- box
		part(0.84, 0.22, 0.5, 0.36, H("#FF5864"), H("#D8081C"), 8, 0, 4) -- lid
		part(0.18, 0.74, 0.5, 0.56, H("#FFE600"), H("#FF9C00"), 4, 0, 5) -- vertical ribbon
		part(0.28, 0.20, 0.37, 0.21, H("#FFE600"), H("#FFA800"), 999, -22, 3) -- left bow
		part(0.28, 0.20, 0.63, 0.21, H("#FFE600"), H("#FFA800"), 999, 22, 3) -- right bow
		sparkle(0.84, 0.20, 0.13, 8)
	elseif k == "backpack" or k == "inventory" then
		part(0.38, 0.24, 0.5, 0.18, H("#FF9214"), H("#C84E00"), 999, 0, 1) -- top handle
		part(0.72, 0.72, 0.5, 0.56, H("#FF9E1B"), H("#E05200"), 18, 0, 2) -- pack body
		part(0.56, 0.30, 0.5, 0.72, H("#00D8FF"), H("#0082D8"), 10, 0, 4) -- bright cyan pocket
		part(0.74, 0.24, 0.5, 0.35, H("#FFB833"), H("#F06A00"), 12, 0, 5) -- top flap
		part(0.16, 0.16, 0.5, 0.45, H("#FFE600"), H("#FF9900"), 4, 0, 6) -- buckle
	elseif k == "bell" then
		part(0.20, 0.20, 0.5, 0.84, H("#FF9400"), H("#B85A00"), 999, 0, 1) -- clapper
		part(0.62, 0.58, 0.5, 0.48, H("#FFF04D"), H("#FF9A00"), 20, 0, 2) -- dome
		part(0.82, 0.20, 0.5, 0.72, H("#FFE024"), H("#E07E00"), 999, 0, 3) -- flare rim
		sparkle(0.80, 0.24, 0.14, 7)
	elseif k == "compass" or k == "quests" then
		part(0.82, 0.82, 0.5, 0.52, H("#FFE44D"), H("#E08400"), 999, 0, 2) -- gold ring
		part(0.62, 0.62, 0.5, 0.52, H("#38C4FF"), H("#0A62D8"), 999, 0, 3) -- face
		part(0.18, 0.48, 0.5, 0.52, H("#FF2A36"), H("#FFFFFF"), 4, 42, 5) -- needle
		part(0.16, 0.16, 0.5, 0.52, H("#FFE600"), H("#FF9400"), 999, 0, 6) -- pin
	elseif k == "crown" or k == "mastery" then
		part(0.76, 0.34, 0.5, 0.68, H("#FFE600"), H("#FF9400"), 8, 0, 3) -- band
		part(0.24, 0.42, 0.24, 0.46, H("#FFE600"), H("#FF9400"), 4, -18, 2)
		part(0.26, 0.50, 0.50, 0.40, H("#FFF24D"), H("#FFA800"), 4, 0, 2)
		part(0.24, 0.42, 0.76, 0.46, H("#FFE600"), H("#FF9400"), 4, 18, 2)
		part(0.16, 0.16, 0.50, 0.68, H("#FF1F4B"), H("#A80024"), 999, 0, 5) -- ruby gem
	elseif k == "book" or k == "index" then
		part(0.70, 0.78, 0.5, 0.52, H("#2EA4FF"), H("#0854D8"), 10, -6, 2)
		part(0.16, 0.74, 0.24, 0.52, H("#FFE44D"), H("#FF9400"), 6, -6, 3) -- gold spine
		part(0.32, 0.20, 0.58, 0.42, H("#FFE854"), H("#FF9E00"), 4, -6, 4) -- emblem
	elseif k == "gear" or k == "settings" then
		for deg = 0, 150, 30 do
			part(0.24, 0.82, 0.5, 0.5, H("#DCE6F2"), H("#8E9EB2"), 6, deg, 2)
		end
		part(0.62, 0.62, 0.5, 0.5, H("#EBF2FA"), H("#9EB0C4"), 999, 0, 4)
		part(0.28, 0.28, 0.5, 0.5, H("#4A5568"), H("#2D3748"), 999, 0, 5)
	elseif k == "lock" then
		part(0.46, 0.44, 0.5, 0.34, H("#D8E2EE"), H("#8B98AA"), 999, 0, 1)
		part(0.24, 0.28, 0.5, 0.34, H("#343A46"), H("#343A46"), 999, 0, 2)
		part(0.68, 0.50, 0.5, 0.64, H("#FFE44D"), H("#FF9000"), 10, 0, 3)
	elseif k == "check" then
		part(0.84, 0.84, 0.5, 0.5, H("#8CFF00"), H("#12E600"), 999, 0, 2)
		M.text({ text = "✓", size = math.floor(sizePx * 0.58), stroke = 2.8, drop = false, z = 4, parent = f })
	else
		-- Crisp default glowing star badge
		part(0.76, 0.76, 0.5, 0.5, H("#FFE838"), H("#FF9200"), 16, 45, 2)
		part(0.76, 0.76, 0.5, 0.5, H("#FFF066"), H("#FFA400"), 16, 0, 3)
		sparkle(0.82, 0.18, 0.16, 6)
	end
	return f
end

-- Place all screen factories (Section 4), dopamine FX & M.live (Section 5),
-- and gameplay/tutorial GUIs (Section 6) directly ABOVE this return line!
return M
```

---

## SECTION 4 — COMPLETE SCREEN, MODAL & HUD FACTORIES (ALL REFERENCE BLUEPRINTS)

Extend `GambiarraSlopUI` with these battle-tested screen builders matching every reference archetype directly. All labels below are shown with clean configurable strings — **populate them in the user's language (Portuguese when the user speaks Portuguese)!**

### 4.1 Daily Rewards 7-Day Track (`M.dailyRewards` — Reference 1 Exact Layout)
- **Outer Shell:** `dailyGold` double-framed yellow stud border + warm chocolate-brown inner panel (`#704416`) + overhanging `+8°` hot-pink `X`.
- **Asymmetric 7-Day Grid:**
  - **Left `3×2` grid (`Days 1–6`):** Active claimable day glows vivid golden-yellow studded (`amber`) with `Hoje!` badge at bottom; future days use crisp slate-grey studded tiles (`slate`) with full-color reward sticker + bold stroked `+50`; claimed days show bright green studded checkmarks.
  - **Right Tall Hero `DAY 7` Card:** Spans both rows! Vivid purple-violet studded card (`purple`) + glowing golden-orange outline (`#FFA800`) + spinning sunburst rays + oversized floating prize sticker + wide golden `+400` pill + guarantee footer!
- **Bottom Bar:** Wide burning lime-green studded `Claim` button (`Resgatar +15 Pérolas`) + bottom-right countdown timer (`Nova semana em 4d 4h`).

```lua
function M.dailyRewards(cfg: {
	title: string,
	subtitle: string,
	days: { { label: string, amount: string, icon: string?, fallbackKind: string?, state: "claimed" | "today" | "locked" } }, -- 1..6
	day7: { label: string, rewardPill: string, guarantee: string, icon: string?, fallbackKind: string? },
	claimText: string,
	resetText: string,
	todayTag: string?,
	parent: Instance?,
})
	local gui, root, stage = M.screen("DailyRewardsGui", { displayOrder = 25, enabled = false, parent = cfg.parent })
	local outer, inner = M.shellFramed(stage, {
		title = cfg.title,
		theme = "dailyGold",
		width = 790,
		height = 490,
		closeColor = "pink",
	})

	-- Subtitle centered at top of brown inner well
	M.text({
		name = "Subtitle",
		text = cfg.subtitle,
		size = 18,
		stroke = 2.8,
		drop = false,
		pos = UDim2.new(0.5, 0, 0, 18),
		z = 12,
		parent = inner,
	})

	-- Left 3x2 grid (Days 1..6)
	local grid = M.make("Frame", {
		Name = "DaysGrid",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(426, 294),
		Position = UDim2.fromOffset(22, 38),
		ZIndex = 10,
		Parent = inner,
	}, {
		M.make("UIGridLayout", {
			CellSize = UDim2.fromOffset(134, 140),
			CellPadding = UDim2.fromOffset(12, 12),
			SortOrder = Enum.SortOrder.LayoutOrder,
		}),
	}) :: Frame

	for i = 1, math.min(6, #cfg.days) do
		local d = cfg.days[i]
		local isToday = d.state == "today"
		local isClaimed = d.state == "claimed"
		local palette = if isToday then M.COLOR.amber elseif isClaimed then M.COLOR.green else M.COLOR.slate

		local card = M.make("Frame", {
			Name = "Day" .. i,
			BackgroundColor3 = M.WHITE,
			Size = UDim2.fromOffset(134, 140),
			ClipsDescendants = false,
			ZIndex = 11,
		}, {
			M.corner(14),
			M.stroke(if isToday then 4 else 3, M.BLACK),
			M.gradient(palette[1], palette[2]),
		}) :: Frame

		M.make("Frame", {
			Name = "StudClip", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ClipsDescendants = true, ZIndex = 12, Parent = card,
		}, { M.corner(14), M.studs(38, 38, if isToday then 0.56 else 0.72, 12) })

		M.text({
			name = "DayLabel", text = d.label, size = 18, stroke = 2.8, drop = false,
			pos = UDim2.new(0.5, 0, 0, 18), z = 14, parent = card,
		})

		M.sticker(d.icon or "", 64, {
			name = "RewardArt",
			pos = UDim2.fromScale(0.5, 0.50),
			floatAmp = if isToday then 4 else nil,
			z = 14,
			fallbackKind = d.fallbackKind or "pearl",
			parent = card,
		})

		M.text({
			name = "Amount", text = d.amount, size = 19, stroke = 2.8, drop = false,
			pos = UDim2.new(0.5, 0, 1, if isToday then -32 else -20), z = 14, parent = card,
		})

		if isToday then
			M.text({
				name = "TodayTag", text = cfg.todayTag or "Hoje!", size = 15, color = H("#FFF6A0"),
				stroke = 2.5, drop = false, pos = UDim2.new(0.5, 0, 1, -13), z = 15, parent = card,
			})
		elseif isClaimed then
			M.pillTag("✓", "lime", UDim2.new(1, -30, 0, 6), card)
		end

		local slot = M.lift(i, card)
		slot.Parent = grid
	end

	-- Right Tall Hero DAY 7 Card (Purple studded + spinning sunburst + golden glow!)
	local hero = M.make("Frame", {
		Name = "Day7Hero",
		BackgroundColor3 = M.WHITE,
		Size = UDim2.fromOffset(276, 294),
		Position = UDim2.fromOffset(462, 38),
		ClipsDescendants = false,
		ZIndex = 11,
		Parent = inner,
	}, {
		M.corner(18),
		M.stroke(4, H("#FFB820")), -- glowing gold-orange border
		M.gradient(M.COLOR.purple[1], M.COLOR.purple[2]),
	}) :: Frame
	hero:SetAttribute("Reveal", 7)
	hero:SetAttribute("Glint", true)

	local heroClip = M.make("Frame", {
		Name = "HeroClip", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ClipsDescendants = true, ZIndex = 12, Parent = hero,
	}, {
		M.corner(18),
		M.studs(42, 42, 0.65, 12),
	}) :: Frame
	M.rays(340, H("#FFD86B"), 0.42, 22, 13, heroClip)

	M.text({
		name = "Day7Title", text = cfg.day7.label, size = 34, color = H("#FFE64D"),
		font = M.FONT_PLAYFUL, stroke = 3.7, pos = UDim2.new(0.5, 0, 0, 30), z = 16, parent = hero,
	})

	M.sticker(cfg.day7.icon or "", 132, {
		name = "GrandPrize",
		pos = UDim2.fromScale(0.5, 0.48),
		floatAmp = 6,
		z = 16,
		fallbackKind = cfg.day7.fallbackKind or "pearl",
		parent = hero,
	})

	-- Wide golden reward pill
	local pill = M.make("Frame", {
		Name = "GrandPill", BackgroundColor3 = M.WHITE,
		Size = UDim2.fromOffset(224, 42), Position = UDim2.new(0.5, 0, 1, -54),
		AnchorPoint = Vector2.new(0.5, 0.5), ZIndex = 16, Parent = hero,
	}, {
		M.corner(12), M.stroke(3, M.BLACK), M.gradient(M.COLOR.gold[1], M.COLOR.gold[2]),
	}) :: Frame
	M.text({ name = "PillText", text = cfg.day7.rewardPill, size = 21, stroke = 3.2, drop = false, z = 17, parent = pill })

	M.text({
		name = "Guarantee", text = cfg.day7.guarantee, size = 14, color = H("#F4ECFF"),
		stroke = 2.4, drop = false, pos = UDim2.new(0.5, 0, 1, -18), z = 16, parent = hero,
	})

	-- Bottom Claim CTA + countdown timer
	local claimBtn = M.button({
		name = "ClaimDaily",
		text = cfg.claimText,
		color = "lime",
		size = UDim2.fromOffset(360, 56),
		pos = UDim2.new(0.46, 0, 1, -38),
		textSize = 24,
		action = "ClaimDaily",
		z = 15,
		parent = inner,
	})

	local timer = M.text({
		name = "ResetTimer",
		text = cfg.resetText,
		size = 15,
		stroke = 2.5,
		drop = false,
		pos = UDim2.new(1, -22, 1, -38),
		anchor = Vector2.new(1, 0.5),
		xAlign = Enum.TextXAlignment.Right,
		z = 15,
		parent = inner,
	})
	timer:SetAttribute("Beat", true)

	return gui, root, stage, outer, claimBtn
end
```

### 4.2 Free Rewards 2-Step Social Modal (`M.freeRewards` — Reference 2 Exact Layout)
- **Outer Shell:** `freeGreen` vivid lime studded outer border + deep forest green inner well (`#2C6B14`) + overhanging `+8°` hot-pink `X`.
- **Step 1 Row (Completed):** Deep navy-blue rounded card (`#1B3E78`), circular blue `1` badge, title + subtitle, and glowing cyan-lime highlighted **blue studded `Feito!`** button/plate.
- **Step 2 Row (Active Conversion Driver):** Rich green card (`#235B10`), circular lime `2` badge, **two vertical studded sunburst reward showcase cards** side-by-side (`SÓ DO GRUPO` electric cyan card with tilted item + spinning white rays; chunky yellow `+` between them; `GRÁTIS!` hot-pink studded card with glowing currency + sparkles), plus right-side yellow callout `Resgate os dois!` + **bouncing yellow downward triangle (`▼`)** aiming right at a massive burning lime **`ENTRAR`** button + reassurance line (`Chegam na hora!`).

```lua
function M.freeRewards(cfg: {
	title: string,
	step1Title: string,
	step1Sub: string,
	step1DoneText: string,
	step2Title: string,
	step2Sub: string,
	rewardA: { tag: string, name: string, sub: string, icon: string?, fallbackKind: string?, rot: number? },
	rewardB: { tag: string, name: string, sub: string, icon: string?, fallbackKind: string? },
	callout: string,
	joinText: string,
	reassurance: string,
	parent: Instance?,
})
	local gui, root, stage = M.screen("FreeRewardsGui", { displayOrder = 26, enabled = false, parent = cfg.parent })
	local outer, inner = M.shellFramed(stage, {
		title = cfg.title,
		theme = "freeGreen",
		width = 790,
		height = 510,
		closeColor = "pink",
	})

	-- Step 1: Navy card (Like the Game)
	local step1 = M.make("Frame", {
		Name = "Step1Row",
		BackgroundColor3 = H("#1B3E78"),
		Size = UDim2.new(1, -24, 0, 88),
		Position = UDim2.fromOffset(12, 12),
		ZIndex = 10,
		Parent = inner,
	}, { M.corner(14), M.stroke(3, H("#0B1E3D")) }) :: Frame

	local num1 = M.make("Frame", {
		Name = "Badge1", BackgroundColor3 = M.WHITE, Size = UDim2.fromOffset(48, 48),
		Position = UDim2.new(0, 18, 0.5, 0), AnchorPoint = Vector2.new(0, 0.5), ZIndex = 12, Parent = step1,
	}, { M.corner(999), M.stroke(3, M.BLACK), M.gradient(M.COLOR.blue[1], M.COLOR.blue[2]) }) :: Frame
	M.text({ name = "N1", text = "1", size = 26, stroke = 3, drop = false, z = 13, parent = num1 })

	M.text({
		name = "S1Title", text = cfg.step1Title, size = 24, stroke = 3.2, drop = false,
		pos = UDim2.fromOffset(82, 28), anchor = Vector2.new(0, 0.5), xAlign = Enum.TextXAlignment.Left, z = 12, parent = step1,
	})
	M.text({
		name = "S1Sub", text = cfg.step1Sub, size = 15, color = H("#D8EAFF"), stroke = 2.4, drop = false,
		pos = UDim2.fromOffset(82, 60), anchor = Vector2.new(0, 0.5), xAlign = Enum.TextXAlignment.Left, z = 12, parent = step1,
	})

	-- Glowing lime-bordered Done! plate
	local doneGlow = M.make("Frame", {
		Name = "DoneRing", BackgroundTransparency = 1, Size = UDim2.fromOffset(186, 68),
		Position = UDim2.new(1, -18, 0.5, 0), AnchorPoint = Vector2.new(1, 0.5), ZIndex = 12, Parent = step1,
	}, { M.corner(16), M.stroke(3.5, H("#8CFF40")) }) :: Frame
	M.button({
		name = "Step1Btn", text = cfg.step1DoneText, color = "blue",
		size = UDim2.fromOffset(168, 52), pos = UDim2.fromScale(0.5, 0.5),
		textSize = 23, lip = 4, action = "ClaimLike", z = 13, parent = doneGlow,
	})

	-- Step 2: Green showcase card (Join Group -> 2 sunburst prize cards + bouncing arrow + JOIN)
	local step2 = M.make("Frame", {
		Name = "Step2Row",
		BackgroundColor3 = H("#245C10"),
		Size = UDim2.new(1, -24, 1, -124),
		Position = UDim2.fromOffset(12, 112),
		ZIndex = 10,
		Parent = inner,
	}, { M.corner(14), M.stroke(3, H("#102B06")) }) :: Frame

	local num2 = M.make("Frame", {
		Name = "Badge2", BackgroundColor3 = M.WHITE, Size = UDim2.fromOffset(48, 48),
		Position = UDim2.fromOffset(18, 16), ZIndex = 12, Parent = step2,
	}, { M.corner(999), M.stroke(3, M.BLACK), M.gradient(M.COLOR.lime[1], M.COLOR.lime[2]) }) :: Frame
	M.text({ name = "N2", text = "2", size = 26, stroke = 3, drop = false, z = 13, parent = num2 })

	M.text({
		name = "S2Title", text = cfg.step2Title, size = 25, stroke = 3.2, drop = false,
		pos = UDim2.fromOffset(82, 28), anchor = Vector2.new(0, 0.5), xAlign = Enum.TextXAlignment.Left, z = 12, parent = step2,
	})
	M.text({
		name = "S2Sub", text = cfg.step2Sub, size = 16, color = H("#D8FFD0"), stroke = 2.4, drop = false,
		pos = UDim2.fromOffset(82, 54), anchor = Vector2.new(0, 0.5), xAlign = Enum.TextXAlignment.Left, z = 12, parent = step2,
	})

	local function rewardCard(xOff: number, colorKey: string, tagColor: string, info: any, order: number)
		local c = M.COLOR[colorKey]
		local card = M.make("Frame", {
			Name = "RewardCard" .. order, BackgroundColor3 = M.WHITE,
			Size = UDim2.fromOffset(204, 218), Position = UDim2.fromOffset(xOff, 76),
			ClipsDescendants = false, ZIndex = 12, Parent = step2,
		}, { M.corner(16), M.stroke(3.5, M.BLACK), M.gradient(c[1], c[2]) }) :: Frame
		card:SetAttribute("Reveal", order)

		local clip = M.make("Frame", {
			Name = "Clip", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ClipsDescendants = true, ZIndex = 13, Parent = card,
		}, { M.corner(16), M.studs(38, 38, 0.58, 13) }) :: Frame
		M.rays(260, M.WHITE, 0.45, 18, 14, clip)

		-- Dark bottom caption gradient band for instant legibility
		M.make("Frame", {
			Name = "FooterShade", BackgroundColor3 = M.BLACK, BackgroundTransparency = 0.62,
			Size = UDim2.new(1, 0, 0, 62), Position = UDim2.new(0, 0, 1, -62), ZIndex = 15, Parent = clip,
		})

		M.pillTag(info.tag, tagColor, UDim2.fromOffset(10, 10), card)

		M.sticker(info.icon or "", 118, {
			name = "PrizeArt", pos = UDim2.fromScale(0.5, 0.46),
			rot = info.rot or 0, floatAmp = 5, z = 16,
			fallbackKind = info.fallbackKind or "pearl", parent = card,
		})

		M.text({ name = "ItemName", text = info.name, size = 21, stroke = 3.2, drop = false, pos = UDim2.new(0.5, 0, 1, -40), z = 17, parent = card })
		M.text({ name = "ItemSub", text = info.sub, size = 13, color = H("#F0F4FF"), stroke = 2.2, drop = false, pos = UDim2.new(0.5, 0, 1, -18), z = 17, parent = card })
	end

	rewardCard(18,  "cyan", "lime", cfg.rewardA, 1)
	M.text({
		name = "PlusSign", text = "+", size = 38, color = H("#FFE64D"),
		font = M.FONT_PLAYFUL, stroke = 3.7, drop = false,
		pos = UDim2.fromOffset(244, 184), z = 18, parent = step2,
	})
	rewardCard(266, "pink", "gold", cfg.rewardB, 2)

	-- Right CTA column: Callout + bouncing downward yellow pointer triangle + giant JOIN button!
	M.text({
		name = "Callout", text = cfg.callout, size = 24, color = H("#FFE64D"),
		stroke = 3.2, drop = false, pos = UDim2.fromOffset(600, 118), z = 15, parent = step2,
	})
	local bounceTri = M.text({
		name = "BouncePointer", text = "▼", size = 22, color = H("#FFE64D"),
		stroke = 2.8, drop = false, pos = UDim2.fromOffset(600, 146), z = 15, parent = step2,
	})
	bounceTri:SetAttribute("BounceArrow", 7)

	local joinBtn = M.button({
		name = "JoinGroupBtn",
		text = cfg.joinText,
		color = "lime",
		size = UDim2.fromOffset(214, 78),
		pos = UDim2.fromOffset(600, 206),
		textSize = 36,
		lip = 8,
		action = "JoinGroup",
		z = 16,
		parent = step2,
	})
	joinBtn:SetAttribute("Beat", true)

	M.text({
		name = "Reassurance", text = cfg.reassurance, size = 14, color = H("#E6FFE0"),
		stroke = 2.4, drop = false, pos = UDim2.fromOffset(600, 268), z = 15, parent = step2,
	})

	return gui, root, stage, outer, joinBtn
end
```

### 4.3 Compact Invite / Confirmation Dialog (`M.confirmDialog` — Reference 3 Exact Layout)
Royal-blue studded floating popup (`#3B8BFF -> #1B5FE0`) with an oversized cartoon sticker breaking out on the left, crisp stroked title + subtitle, and side-by-side burning lime CTA + silver-grey decline button:

```lua
function M.confirmDialog(cfg: {
	name: string?,
	title: string,
	subtitle: string,
	yesText: string,
	noText: string,
	icon: string?,
	fallbackKind: string?,
	color: string?,
	parent: Instance?,
})
	local gui, root, stage = M.screen(cfg.name or "ConfirmDialogGui", { displayOrder = 30, enabled = false, parent = cfg.parent })
	local c = M.COLOR[cfg.color or "blue"] or M.COLOR.blue

	local box = M.make("Frame", {
		Name = "DialogBox",
		BackgroundColor3 = c[3],
		Size = UDim2.fromOffset(520, 168),
		Position = UDim2.new(0.5, 0, 0.28, 0),
		AnchorPoint = Vector2.new(0.5, 0.5),
		ClipsDescendants = false,
		ZIndex = 10,
		Parent = stage,
	}, { M.corner(20), M.stroke(4.5, M.BLACK) }) :: Frame

	local face = M.make("Frame", {
		Name = "Face", BackgroundColor3 = M.WHITE,
		Size = UDim2.new(1, 0, 1, -8), ClipsDescendants = true, ZIndex = 11, Parent = box,
	}, { M.corner(18), M.gradient(c[1], c[2]), M.studs(42, 42, 0.56, 12) }) :: Frame
	_ = face

	-- Oversized floating sticker anchored on the left
	M.sticker(cfg.icon or "", 96, {
		name = "DialogArt", pos = UDim2.fromOffset(58, 78),
		rot = -8, floatAmp = 5, z = 20, fallbackKind = cfg.fallbackKind or "gift", parent = box,
	})

	M.text({
		name = "Title", text = cfg.title, size = 30, font = M.FONT_PLAYFUL,
		stroke = 3.7, pos = UDim2.fromOffset(118, 36), anchor = Vector2.new(0, 0.5),
		xAlign = Enum.TextXAlignment.Left, z = 18, parent = box,
	})
	M.text({
		name = "Subtitle", text = cfg.subtitle, size = 17, color = H("#EBF5FF"),
		stroke = 2.6, drop = false, pos = UDim2.fromOffset(118, 66), anchor = Vector2.new(0, 0.5),
		xAlign = Enum.TextXAlignment.Left, z = 18, parent = box,
	})

	local yesBtn = M.button({
		name = "YesBtn", text = cfg.yesText, color = "lime",
		size = UDim2.fromOffset(184, 52), pos = UDim2.fromOffset(210, 120),
		textSize = 24, action = "ConfirmYes", z = 18, parent = box,
	})
	local noBtn = M.button({
		name = "NoBtn", text = cfg.noText, color = "silver",
		size = UDim2.fromOffset(184, 52), pos = UDim2.fromOffset(408, 120),
		textSize = 22, action = "Close", z = 18, parent = box,
	})

	return gui, root, stage, yesBtn, noBtn
end
```

### 4.4 Borderless Glossy Cartoon Icon HUD (`M.hudGrid` — Reference 3 Exact Layout)
Matches Reference 3 down to the pixel:
- **Left 2-Column Borderless Icon Grid** (`Loja`, `Índice`, `Classes`, `Config`, `Títulos`, `Diário`, `Maestria`, `Missões`) — ZERO clunky opaque box cards; crisp outlined icons hover-scale and tilt smoothly with red `!` notification dots!
- **Right Event & Social Rail** (`ATUALIZAÇÃO`, `Entrar no Grupo`) + **Bottom-Right Live Event Milestone Widget** (`FROTA GÉLIDA` / `28/500`).
- **Bottom-Left Currency Bar** (glossy currency icon + bold stroked amount + lime studded `+` button!).
- **Bottom-Center Primary Dock** (oversized glossy backpack icon + `Inventário` label!).
- **Top-Center Multi-Color Objective Banner** cleanly cleared below Roblox Topbar (`CoreUISafeInsets`).

```lua
export type HudIconItem = {
	id: string,
	label: string,
	targetGui: string,
	icon: string?,
	fallbackKind: string?,
	notify: boolean?,
	labelColor: Color3?,
}

function M.hudGrid(cfg: {
	leftIcons: { HudIconItem },    -- e.g. 8 items -> 2 columns x 4 rows
	rightIcons: { HudIconItem }?,  -- e.g. 2 items (Update Bell, Join Group Gift)
	currency: { amount: string, icon: string?, fallbackKind: string?, shopGui: string },
	dock: { label: string, icon: string?, fallbackKind: string?, targetGui: string },
	milestone: { title: string, progress: string, icon: string?, fallbackKind: string?, targetGui: string? }?,
	objectiveRichText: string?,
	parent: Instance?,
})
	local gui, root, stage = M.screen("MainHudGui", { hud = true, displayOrder = 5, enabled = true, parent = cfg.parent })

	local function makeBorderlessIconBtn(item: HudIconItem, iconSize: number, parent: Instance, order: number)
		local btn = M.make("TextButton", {
			Name = "Hud_" .. item.id,
			Text = "",
			AutoButtonColor = false,
			BackgroundTransparency = 1,
			Size = UDim2.fromOffset(iconSize + 22, iconSize + 28),
			LayoutOrder = order,
			ClipsDescendants = false,
			ZIndex = 10,
			Parent = parent,
		}, {
			M.make("UIScale", { Name = "Pop", Scale = 1 }),
		}) :: TextButton
		btn:SetAttribute("Pressable", true)
		btn:SetAttribute("OpenGui", item.targetGui)

		M.sticker(item.icon or "", iconSize, {
			name = "Icon",
			pos = UDim2.new(0.5, 0, 0, math.floor(iconSize * 0.5)),
			z = 12,
			fallbackKind = item.fallbackKind or string.lower(item.id),
			parent = btn,
		})

		M.text({
			name = "Label",
			text = item.label,
			size = 16,
			color = item.labelColor or M.WHITE,
			stroke = 3.2,
			drop = false,
			pos = UDim2.new(0.5, 0, 1, -12),
			z = 15,
			parent = btn,
		})

		if item.notify then
			M.notifyDot(btn, "!", UDim2.new(1, -10, 0, 10))
		end
		return btn
	end

	-- Left 2-column glossy cartoon icon grid
	local leftGrid = M.make("Frame", {
		Name = "LeftIconGrid",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(188, 390),
		Position = UDim2.new(0, 16, 0.5, -16),
		AnchorPoint = Vector2.new(0, 0.5),
		ClipsDescendants = false,
		ZIndex = 8,
		Parent = stage,
	}, {
		M.make("UIGridLayout", {
			CellSize = UDim2.fromOffset(88, 92),
			CellPadding = UDim2.fromOffset(6, 6),
			FillDirectionMaxCells = 2,
			SortOrder = Enum.SortOrder.LayoutOrder,
		}),
	}) :: Frame

	for idx, item in cfg.leftIcons do
		makeBorderlessIconBtn(item, 64, leftGrid, idx)
	end

	-- Right live event & social rail
	if cfg.rightIcons and #cfg.rightIcons > 0 then
		local rightCol = M.make("Frame", {
			Name = "RightEventRail",
			BackgroundTransparency = 1,
			Size = UDim2.fromOffset(108, 240),
			Position = UDim2.new(1, -18, 0.44, 0),
			AnchorPoint = Vector2.new(1, 0.5),
			ClipsDescendants = false,
			ZIndex = 8,
			Parent = stage,
		}, {
			M.make("UIListLayout", {
				HorizontalAlignment = Enum.HorizontalAlignment.Center,
				Padding = UDim.new(0, 10),
				SortOrder = Enum.SortOrder.LayoutOrder,
			}),
		}) :: Frame
		for idx, item in cfg.rightIcons do
			makeBorderlessIconBtn(item, 68, rightCol, idx)
		end
	end

	-- Bottom-Right Live Event Milestone Widget (e.g. "FROTA GÉLIDA 28/500")
	if cfg.milestone then
		local ms = M.make("TextButton", {
			Name = "EventMilestone",
			Text = "", AutoButtonColor = false, BackgroundTransparency = 1,
			Size = UDim2.fromOffset(146, 130),
			Position = UDim2.new(1, -18, 1, -16),
			AnchorPoint = Vector2.new(1, 1),
			ClipsDescendants = false, ZIndex = 10, Parent = stage,
		}, { M.make("UIScale", { Name = "Pop", Scale = 1 }) }) :: TextButton
		ms:SetAttribute("Pressable", true)
		if cfg.milestone.targetGui then
			ms:SetAttribute("OpenGui", cfg.milestone.targetGui)
		end
		M.rays(130, H("#70F0FF"), 0.50, 16, 10, ms)
		M.sticker(cfg.milestone.icon or "", 78, {
			name = "MilestoneArt", pos = UDim2.new(0.5, 0, 0, 42),
			floatAmp = 5, z = 12, fallbackKind = cfg.milestone.fallbackKind or "crown", parent = ms,
		})
		M.text({
			name = "MilestoneTitle", text = cfg.milestone.title, size = 14, color = H("#D8F8FF"),
			stroke = 2.8, drop = false, pos = UDim2.new(0.5, 0, 1, -34), z = 14, parent = ms,
		})
		M.text({
			name = "MilestoneCount", text = cfg.milestone.progress, size = 22,
			stroke = 3.2, drop = false, pos = UDim2.new(0.5, 0, 1, -12), z = 14, parent = ms,
		})
	end

	-- Bottom-Left Currency Bar + chunky lime studded "+" button
	local currBar = M.make("Frame", {
		Name = "CurrencyBar",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(230, 58),
		Position = UDim2.new(0, 18, 1, -16),
		AnchorPoint = Vector2.new(0, 1),
		ClipsDescendants = false,
		ZIndex = 10,
		Parent = stage,
	}, {
		M.make("UIListLayout", {
			FillDirection = Enum.FillDirection.Horizontal,
			VerticalAlignment = Enum.VerticalAlignment.Center,
			Padding = UDim.new(0, 10),
		}),
		M.make("UIScale", { Name = "Pop", Scale = 1 }),
	}) :: Frame

	local cIcon = M.sticker(cfg.currency.icon or "", 52, {
		name = "CurrencyIcon", z = 12, fallbackKind = cfg.currency.fallbackKind or "pearl",
	})
	cIcon.LayoutOrder = 1
	cIcon.Parent = currBar

	local cAmt = M.text({
		name = "CurrencyAmount", text = cfg.currency.amount, size = 30,
		stroke = 3.7, drop = false, z = 12, parent = currBar,
	})
	cAmt.LayoutOrder = 2

	local plusBtn = M.button({
		name = "CurrencyPlus", text = "+", color = "lime",
		size = UDim2.fromOffset(44, 44), textSize = 30, radius = 12, lip = 5,
		z = 12, parent = currBar,
	})
	plusBtn.LayoutOrder = 3
	plusBtn:SetAttribute("OpenGui", cfg.currency.shopGui)

	-- Bottom-Center Primary Inventory / Backpack Dock
	local dockBtn = M.make("TextButton", {
		Name = "InventoryDock",
		Text = "", AutoButtonColor = false, BackgroundTransparency = 1,
		Size = UDim2.fromOffset(116, 108),
		Position = UDim2.new(0.5, 0, 1, -10),
		AnchorPoint = Vector2.new(0.5, 1),
		ClipsDescendants = false, ZIndex = 12, Parent = stage,
	}, { M.make("UIScale", { Name = "Pop", Scale = 1 }) }) :: TextButton
	dockBtn:SetAttribute("Pressable", true)
	dockBtn:SetAttribute("OpenGui", cfg.dock.targetGui)

	M.sticker(cfg.dock.icon or "", 84, {
		name = "DockIcon", pos = UDim2.new(0.5, 0, 0, 42),
		z = 13, fallbackKind = cfg.dock.fallbackKind or "backpack", parent = dockBtn,
	})
	M.text({
		name = "DockLabel", text = cfg.dock.label, size = 20,
		stroke = 3.5, drop = false, pos = UDim2.new(0.5, 0, 1, -12), z = 14, parent = dockBtn,
	})

	-- Optional Top-Center Multi-Color Objective Banner
	if cfg.objectiveRichText then
		M.objectiveBanner(stage, cfg.objectiveRichText)
	end

	return gui, root, stage, currBar
end
```

### 4.5 Core Modal Blueprints (`Shop`, `Quests`, `Backpack`, `Index`, `Settings`, `Rebirth`)
Follow these exact structural specs inside `M.shellWhite` (or `M.shellFramed`) so every modal stays cohesive, readable, and packed with tactile reward cues:

1. **Shop (`ShopGui`):**
   - **Left Outside Vertical Category Tabs** breaking out the left edge of `shellWhite` (`Destaques`, `Caixas`, `Pacotes`, `Passes`, `Moedas`) — active tab slides slightly left and glows bright gold/lime!
   - **Featured Hero Banner Card:** Full-bleed blurred scenic picture background (`ScaleType = Crop`, **NO studs!**) with opaque studded price CTA + spinning rays behind the featured bundle sticker!
   - **3-Column Crates / Items Grid:** Each card wears its **rarity gradient + studs + `4px` black outline**, rarity tag pill (`ÉPICO`, `LENDÁRIO`, `MÍTICO`), tilted `40°` sticker, and wide green/gold studded price button (using `M.ROBUX` for Robux passes or currency icon for in-game gold).
   - **Sliding Rainbow Bundle Border:** For limited starter/VIP bundles, attach a `UIStroke` with a 6-stop vivid `UIGradient` and set attribute `Slide = true` so the rainbow outline glides continuously!
2. **Quests (`QuestsGui`):**
   - Top overhanging tab pills (`Diárias` / `Semanais`) + live countdown timer with `Beat = true`.
   - Each quest row: deep contrasting card or tinted white card with glossy icon, bold quest goal, studded progress bar (vivid lime fill + `7 / 10` stroked count), reward sticker preview, and state-colored right CTA:
     - In progress -> **Blue studded `Ir`** button (teleports or activates `M.guidePath` chevron trail straight to the objective!).
     - Complete & unclaimed -> **Burning lime studded `Resgatar!`** button with `Beat = true` + red `!` dot!
     - Claimed -> **Vivid green read-only `M.plate("Feito!")`** (NO lip, NO studs!).
3. **Backpack / Inventory (`BackpackGui`):**
   - Left scrollable 4-column rarity-colored studded grid + right **Inspector Preview Panel** showing the selected item oversized over spinning rarity sunburst rays, stat chips (`+250% Força`, `Lendário`), and wide **Equipar** (lime) / **Equipado** (read-only blue plate) / **Vender** (red) buttons.
4. **Index / Collection (`IndexGui`):**
   - World filter tabs (`Mundo 1`, `Mundo 2`, ...) + overall discovery progress bar (`18 / 45 Descobertos`) + burning lime **`Resgatar Tudo`** milestone button!
   - Undiscovered items render as **pure black silhouette (`ImageColor3 = M.BLACK`)** over a dark slate studded card with bold stroked **`???`** — instant curiosity & collection dopamine!
5. **Settings (`SettingsGui`):**
   - Clean `ScrollingFrame` with generous row spacing (`12px`), three crisp row types:
     - **Toggle Row:** Big glossy `LIGADO` (lime studded) ↔ `DESLIGADO` (red/slate studded) sliding switch!
     - **Slider Row:** Thick black-outlined track, vivid cyan/gold fill bar, circular tactile thumb knob — **sets `scrollingFrame.ScrollingEnabled = false` while dragging and restores `true` on release!**
     - **Action Row:** Compact studded button (e.g., `Resgatar Código`, `Resetar Tutorial`).
6. **Rebirth (`RebirthGui`):**
   - Side-by-side **Antes -> Depois** multiplier comparison cards with a chunky glowing golden arrow (`➜`), animated progress bar showing requirement completion, and a giant beating purple/gold **`RENASCER!`** button that fires `M.fx.celebrationBanner` + `M.fx.confettiBurst`!

---

## SECTION 5 — DOPAMINE FX, MOTION CHOREOGRAPHY & SCREEN JUICE ENGINE (`M.live` + `M.fx`)

Static menus kill retention. Every hover, press, window open, currency gain, and reward claim MUST produce immediate tactile, visual, and audio dopamine feedback — while pausing cleanly when hidden and respecting `GuiService.ReducedMotionEnabled`.

Add the following runtime and FX systems directly inside `ReplicatedStorage.GambiarraSlopUI` (before `return M`):

### 5.1 Sound Pool & Procedural UI SFX Helper
Use lightweight pitched clicks/chimes so rapid clicks and flying currency notes escalate musically instead of sounding flat:

```lua
-- Default clean Roblox UI SFX (override with your game's custom SoundIds in GameIcons/AudioConfig)
M.SFX = {
	Hover = "rbxassetid://6895079853",   -- crisp soft UI tick
	Click = "rbxassetid://6042053626",   -- punchy cartoon pop click
	Open  = "rbxassetid://9119713951",   -- bright whoosh-pop
	Close = "rbxassetid://9119713951",   -- slightly lower pitch close
	Coin  = "rbxassetid://131961136",    -- sparkling coin chime
	Win   = "rbxassetid://1843529634",   -- upbeat celebration chord
}

function M.playSound(id: string?, volume: number?, pitch: number?)
	if not id or id == "" then return end
	local s = Instance.new("Sound")
	s.SoundId = id
	s.Volume = volume or 0.45
	s.PlaybackSpeed = pitch or (0.96 + math.random() * 0.09)
	s.Parent = SoundService
	s:Play()
	s.Ended:Once(function() s:Destroy() end)
	task.delay(3, function() if s.Parent then s:Destroy() end end)
end
```

### 5.2 Complete `M.fx` Screen-Wide Dopamine Juice Module
Attach `M.fx` to `GambiarraSlopUI` so ANY click, claim, rebirth, purchase, or drop triggers rich 2D cartoon juice:

```lua
M.fx = {}

local function getFxOverlay(playerGui: Instance): ScreenGui
	local existing = playerGui:FindFirstChild("GambiarraFxOverlay")
	if existing and existing:IsA("ScreenGui") then
		return existing
	end
	return M.make("ScreenGui", {
		Name = "GambiarraFxOverlay",
		ResetOnSpawn = false,
		IgnoreGuiInset = true,
		DisplayOrder = 120,
		ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
		Parent = playerGui,
	}) :: ScreenGui
end

-- 1. Radial 2D Click Sparks / Starburst right where the player clicks or claims!
function M.fx.clickSparks(parentGui: Instance, absCenter: Vector2, accentColor: Color3?, count: number?)
	local overlay = getFxOverlay(parentGui)
	local n = count or 10
	local palette = { accentColor or H("#FFE600"), H("#FFFFFF"), H("#8CFF00"), H("#00E5FF"), H("#FF3B9A") }

	for i = 1, n do
		local angle = (i / n) * math.pi * 2 + (math.random() - 0.5) * 0.35
		local dist = math.random(36, 78)
		local sz = math.random(10, 18)
		local spark = M.make("Frame", {
			Name = "Spark",
			BackgroundColor3 = palette[(i % #palette) + 1],
			Size = UDim2.fromOffset(sz, sz),
			Position = UDim2.fromOffset(absCenter.X, absCenter.Y),
			AnchorPoint = Vector2.new(0.5, 0.5),
			Rotation = 45,
			ZIndex = 130,
			Parent = overlay,
		}, { M.stroke(2, M.BLACK) }) :: Frame

		local targetPos = UDim2.fromOffset(
			absCenter.X + math.cos(angle) * dist,
			absCenter.Y + math.sin(angle) * dist
		)
		local tw = TweenService:Create(spark, TweenInfo.new(0.38, Enum.EasingStyle.Quart, Enum.EasingDirection.Out), {
			Position = targetPos,
			Size = UDim2.fromOffset(2, 2),
			Rotation = spark.Rotation + math.random(-140, 140),
			BackgroundTransparency = 1,
		})
		tw:Play()
		tw.Completed:Once(function() spark:Destroy() end)
	end
end

-- 2. Quadratic Bézier Flying Currency (Coins / Pearls arc from button into HUD counter!)
function M.fx.flyCurrency(
	playerGui: Instance,
	originObj: GuiObject,
	targetCounterObj: GuiObject,
	iconId: string?,
	fallbackKind: string?,
	count: number?,
	onArriveStep: ((index: number, total: number) -> ())?
)
	local overlay = getFxOverlay(playerGui)
	local total = math.clamp(count or 8, 3, 18)
	local startPos = originObj.AbsolutePosition + originObj.AbsoluteSize * 0.5
	local endPos = targetCounterObj.AbsolutePosition + targetCounterObj.AbsoluteSize * 0.5
	local counterPop = targetCounterObj:FindFirstChild("Pop") :: UIScale?

	for i = 1, total do
		task.delay((i - 1) * 0.045, function()
			local spread = Vector2.new(math.random(-55, 55), math.random(-40, 40))
			local p0 = startPos + spread * 0.45
			local mid = (p0 + endPos) * 0.5 + Vector2.new(math.random(-110, 110), math.random(-130, -40))
			local p2 = endPos

			local flyer = M.sticker(iconId or "", 44, {
				name = "FlyCurrency",
				pos = UDim2.fromOffset(p0.X, p0.Y),
				z = 140,
				fallbackKind = fallbackKind or "pearl",
				parent = overlay,
			})
			local sc = M.make("UIScale", { Scale = 0.25, Parent = flyer }) :: UIScale
			TweenService:Create(sc, TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = 1.05 }):Play()

			local t0 = os.clock()
			local dur = 0.55 + math.random() * 0.14
			local conn: RBXScriptConnection
			conn = RunService.RenderStepped:Connect(function()
				local alpha = math.clamp((os.clock() - t0) / dur, 0, 1)
				local ease = alpha * alpha * (3 - 2 * alpha) -- smoothstep
				local inv = 1 - ease
				local pos = (p0 * (inv * inv)) + (mid * (2 * inv * ease)) + (p2 * (ease * ease))
				flyer.Position = UDim2.fromOffset(pos.X, pos.Y)
				flyer.Rotation = ease * 28
				if alpha >= 1 then
					conn:Disconnect()
					flyer:Destroy()
					-- Escalating chime + HUD counter bounce!
					M.playSound(M.SFX.Coin, 0.32, 0.92 + (i / total) * 0.35)
					if counterPop then
						counterPop.Scale = 1.24
						TweenService:Create(counterPop, TweenInfo.new(0.22, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = 1 }):Play()
					end
					if onArriveStep then
						onArriveStep(i, total)
					end
				end
			end)
		end)
	end
end

-- 3. 2D Cartoon Confetti Burst (Upward explosion + spin + gravity!)
function M.fx.confettiBurst(playerGui: Instance, originScale: Vector2?, count: number?)
	if GuiService.ReducedMotionEnabled then return end
	local overlay = getFxOverlay(playerGui)
	local origin = originScale or Vector2.new(0.5, 0.52)
	local colors = { H("#FFE600"), H("#8CFF00"), H("#FF3B9A"), H("#00D8FF"), H("#B044FF"), H("#FF6B00") }
	local vp = workspace.CurrentCamera and workspace.CurrentCamera.ViewportSize or Vector2.new(1280, 720)
	local startPx = Vector2.new(vp.X * origin.X, vp.Y * origin.Y)

	for i = 1, (count or 34) do
		local piece = M.make("Frame", {
			Name = "Confetti",
			BackgroundColor3 = colors[(i % #colors) + 1],
			Size = UDim2.fromOffset(math.random(10, 18), math.random(6, 12)),
			Position = UDim2.fromOffset(startPx.X, startPx.Y),
			AnchorPoint = Vector2.new(0.5, 0.5),
			Rotation = math.random(0, 360),
			ZIndex = 135,
			Parent = overlay,
		}, { M.corner(3), M.stroke(1.8, M.BLACK) }) :: Frame

		local vx = math.random(-360, 360)
		local vy = math.random(-640, -240)
		local spin = math.random(-420, 420)
		local px, py = startPx.X, startPx.Y
		local age = 0
		local maxAge = 1.15 + math.random() * 0.55

		local conn: RBXScriptConnection
		conn = RunService.RenderStepped:Connect(function(dt)
			age += dt
			vy += 1280 * dt -- crisp gravity
			vx *= (1 - 1.2 * dt)
			px += vx * dt
			py += vy * dt
			piece.Position = UDim2.fromOffset(px, py)
			piece.Rotation += spin * dt
			if age > maxAge * 0.65 then
				piece.BackgroundTransparency = math.clamp((age - maxAge * 0.65) / (maxAge * 0.35), 0, 1)
			end
			if age >= maxAge then
				conn:Disconnect()
				piece:Destroy()
			end
		end)
	end
end

-- 4. Full-Screen Reward Celebration Sunburst Banner (Day 7 / Rare Drop / Level Up / Rebirth!)
function M.fx.celebrationBanner(
	playerGui: Instance,
	title: string,
	subtitle: string,
	iconId: string?,
	fallbackKind: string?,
	accentKey: string?
)
	local overlay = getFxOverlay(playerGui)
	local c = M.COLOR[accentKey or "gold"] or M.COLOR.gold
	M.playSound(M.SFX.Win, 0.55, 1.0)
	M.fx.confettiBurst(playerGui, Vector2.new(0.5, 0.48), 42)

	local holder = M.make("Frame", {
		Name = "CelebrationBanner",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(520, 340),
		Position = UDim2.fromScale(0.5, 0.48),
		AnchorPoint = Vector2.new(0.5, 0.5),
		ZIndex = 150,
		Parent = overlay,
	}, { M.make("UIScale", { Name = "Pop", Scale = 0.2 }) }) :: Frame

	local rays = M.rays(460, c[1], 0.25, 34, 150, holder)
	M.sticker(iconId or "", 156, {
		name = "Prize", pos = UDim2.fromScale(0.5, 0.42),
		floatAmp = 6, z = 152, fallbackKind = fallbackKind or "crown", parent = holder,
	})
	M.text({
		name = "CelebrateTitle", text = title, size = 44, color = c[1],
		font = M.FONT_PLAYFUL, stroke = 3.7, pos = UDim2.fromScale(0.5, 0.80), z = 155, parent = holder,
	})
	M.text({
		name = "CelebrateSub", text = subtitle, size = 22, stroke = 3.2,
		drop = false, pos = UDim2.fromScale(0.5, 0.94), z = 155, parent = holder,
	})

	local pop = holder:FindFirstChild("Pop") :: UIScale
	TweenService:Create(pop, TweenInfo.new(0.36, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = 1 }):Play()

	local spinConn = RunService.RenderStepped:Connect(function(dt)
		if not GuiService.ReducedMotionEnabled then
			rays.Rotation += 34 * dt
		end
	end)

	task.delay(2.2, function()
		local out = TweenService:Create(pop, TweenInfo.new(0.28, Enum.EasingStyle.Back, Enum.EasingDirection.In), { Scale = 0.01 })
		out:Play()
		out.Completed:Once(function()
			spinConn:Disconnect()
			holder:Destroy()
		end)
	end)
end

-- 5. Floating World/Screen Gain Popup ("+$452K", "+15 Pérolas")
function M.fx.floatingGain(playerGui: Instance, screenPos: Vector2, textStr: string, color: Color3?)
	local overlay = getFxOverlay(playerGui)
	local lbl = M.text({
		name = "FloatingGain",
		text = textStr,
		size = 28,
		color = color or H("#8CFF00"),
		font = M.FONT_PLAYFUL,
		stroke = 3.5,
		drop = false,
		pos = UDim2.fromOffset(screenPos.X + math.random(-24, 24), screenPos.Y),
		z = 145,
		parent = overlay,
	})
	local sc = M.make("UIScale", { Scale = 0.35, Parent = lbl }) :: UIScale
	TweenService:Create(sc, TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = 1.08 }):Play()
	local rise = TweenService:Create(lbl, TweenInfo.new(0.95, Enum.EasingStyle.Cubic, Enum.EasingDirection.Out), {
		Position = UDim2.fromOffset(lbl.Position.X.Offset, lbl.Position.Y.Offset - 82),
		TextTransparency = 1,
	})
	local st = lbl:FindFirstChild("UIStroke") :: UIStroke?
	if st then
		TweenService:Create(st, TweenInfo.new(0.95, Enum.EasingStyle.Cubic, Enum.EasingDirection.Out), { Transparency = 1 }):Play()
	end
	rise:Play()
	rise.Completed:Once(function() lbl:Destroy() end)
end

-- 6. Studded Toast Notification (Slides safely below Roblox Topbar!)
function M.fx.toast(playerGui: Instance, title: string, subtitle: string?, iconId: string?, fallbackKind: string?, colorKey: string?)
	local overlay = getFxOverlay(playerGui)
	local c = M.COLOR[colorKey or "lime"] or M.COLOR.lime

	local bar = M.make("Frame", {
		Name = "StudToast",
		BackgroundColor3 = c[3],
		Size = UDim2.fromOffset(360, 68),
		Position = UDim2.new(0.5, 0, 0, -90),
		AnchorPoint = Vector2.new(0.5, 0),
		ZIndex = 140,
		Parent = overlay,
	}, { M.corner(16), M.stroke(4, M.BLACK) }) :: Frame

	local face = M.make("Frame", {
		Name = "Face", BackgroundColor3 = M.WHITE, Size = UDim2.new(1, 0, 1, -5),
		ClipsDescendants = true, ZIndex = 141, Parent = bar,
	}, { M.corner(14), M.gradient(c[1], c[2]), M.studs(40, 40, 0.62, 141) }) :: Frame
	_ = face

	M.sticker(iconId or "", 48, {
		name = "ToastIcon", pos = UDim2.fromOffset(36, 32), z = 145, fallbackKind = fallbackKind or "star", parent = bar,
	})
	M.text({
		name = "ToastTitle", text = title, size = 21, stroke = 3.2, drop = false,
		pos = UDim2.fromOffset(72, if subtitle then 22 else 32), anchor = Vector2.new(0, 0.5),
		xAlign = Enum.TextXAlignment.Left, z = 145, parent = bar,
	})
	if subtitle then
		M.text({
			name = "ToastSub", text = subtitle, size = 14, color = H("#F4FFF0"), stroke = 2.4, drop = false,
			pos = UDim2.fromOffset(72, 46), anchor = Vector2.new(0, 0.5),
			xAlign = Enum.TextXAlignment.Left, z = 145, parent = bar,
		})
	end

	M.playSound(M.SFX.Open, 0.4, 1.12)
	TweenService:Create(bar, TweenInfo.new(0.32, Enum.EasingStyle.Back, Enum.EasingDirection.Out), {
		Position = UDim2.new(0.5, 0, 0, 74), -- strictly below Roblox Topbar!
	}):Play()

	task.delay(2.8, function()
		local hide = TweenService:Create(bar, TweenInfo.new(0.26, Enum.EasingStyle.Back, Enum.EasingDirection.In), {
			Position = UDim2.new(0.5, 0, 0, -95),
		})
		hide:Play()
		hide.Completed:Once(function() bar:Destroy() end)
	end)
end

-- 7. Punchy Screen Flash + Radial Anime Speed Lines (For Boosts, Crits & Big Chases!)
function M.fx.screenFlash(playerGui: Instance, color: Color3?, maxAlpha: number?)
	local overlay = getFxOverlay(playerGui)
	local flash = M.make("Frame", {
		Name = "Flash", BackgroundColor3 = color or M.WHITE,
		BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ZIndex = 125, Parent = overlay,
	}) :: Frame
	TweenService:Create(flash, TweenInfo.new(0.06), { BackgroundTransparency = 1 - (maxAlpha or 0.28) }):Play()
	task.delay(0.07, function()
		local out = TweenService:Create(flash, TweenInfo.new(0.24, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { BackgroundTransparency = 1 })
		out:Play()
		out.Completed:Once(function() flash:Destroy() end)
	end)
end

function M.fx.speedLines(playerGui: Instance, color: Color3?, durationSec: number?)
	if GuiService.ReducedMotionEnabled then return end
	local overlay = getFxOverlay(playerGui)
	local container = M.make("Frame", {
		Name = "SpeedLines", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ZIndex = 122, Parent = overlay,
	}) :: Frame
	local lineColor = color or H("#FF1F2A")
	local lines = {}
	for i = 1, 18 do
		local ang = (i / 18) * math.pi * 2
		local deg = math.deg(ang)
		local streak = M.make("Frame", {
			BackgroundColor3 = lineColor, BackgroundTransparency = 0.25,
			Size = UDim2.fromOffset(math.random(120, 220), math.random(5, 11)),
			Position = UDim2.fromScale(0.5 + math.cos(ang) * 0.52, 0.5 + math.sin(ang) * 0.52),
			AnchorPoint = Vector2.new(0.5, 0.5), Rotation = deg, ZIndex = 122, Parent = container,
		}, { M.corner(999), M.stroke(2, M.BLACK) }) :: Frame
		table.insert(lines, { frame = streak, ang = ang, phase = math.random() * 6.28 })
	end
	local t0 = os.clock()
	local dur = durationSec or 1.4
	local conn: RBXScriptConnection
	conn = RunService.RenderStepped:Connect(function()
		local elapsed = os.clock() - t0
		if elapsed >= dur then
			conn:Disconnect()
			container:Destroy()
			return
		end
		local fade = if elapsed > dur - 0.3 then (elapsed - (dur - 0.3)) / 0.3 else 0
		for _, l in lines do
			local pulse = 0.48 + 0.07 * math.sin(elapsed * 24 + l.phase)
			l.frame.Position = UDim2.fromScale(0.5 + math.cos(l.ang) * pulse, 0.5 + math.sin(l.ang) * pulse)
			l.frame.BackgroundTransparency = math.clamp(0.2 + fade * 0.8, 0, 1)
		end
	end)
end
```

### 5.3 Complete Attribute-Driven Runtime (`M.live` & `M.hudLive`)
Handles dual `UIScale` (`Fit` vs `Pop`), hover scale + icon tilt + diagonal white `Sheen` sweep, press squash + radial click sparks, `Lighting.GambiarraUIBlur`, race-safe `ShowTurn` guard, staggered `Reveal` card cascade, and continuous ambient life (`Spin`, `Float`, `Wiggle`, `Beat`, `Glint`, `Slide`, `BounceArrow`):

```lua
local function getBlur(): BlurEffect
	local b = Lighting:FindFirstChild("GambiarraUIBlur")
	if b and b:IsA("BlurEffect") then return b end
	return M.make("BlurEffect", { Name = "GambiarraUIBlur", Size = 0, Enabled = true, Parent = Lighting }) :: BlurEffect
end

-- Responsive 1280x720 Fit scaling on Root.Fit (NEVER touched by open/close Pop animations!)
function M.bindFit(gui: ScreenGui)
	local root = gui:FindFirstChild("Root")
	local fit = root and root:FindFirstChild("Fit") :: UIScale?
	if not fit then return end

	local function updateFit()
		local cam = workspace.CurrentCamera
		if not cam then return end
		local vp = cam.ViewportSize
		if vp.X < 10 or vp.Y < 10 then return end -- ignore initial Play-start zero frame!
		local s = math.min(vp.X / 1280, vp.Y / 720)
		fit.Scale = math.clamp(s, 0.52, 1.35)
	end

	updateFit()
	workspace:GetPropertyChangedSignal("CurrentCamera"):Connect(function()
		local cam = workspace.CurrentCamera
		if cam then
			cam:GetPropertyChangedSignal("ViewportSize"):Connect(updateFit)
			updateFit()
		end
	end)
	if workspace.CurrentCamera then
		workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(updateFit)
	end
end

-- Race-safe open / close with blur, Pop tween, and staggered Reveal card cascade!
function M.setOpen(gui: ScreenGui, open: boolean, useBlur: boolean?)
	local turn = (gui:GetAttribute("ShowTurn") or 0) + 1
	gui:SetAttribute("ShowTurn", turn)

	local root = gui:FindFirstChild("Root")
	local stage = root and root:FindFirstChild("Stage")
	local pop = stage and stage:FindFirstChild("Pop") :: UIScale?
	local blur = if useBlur ~= false then getBlur() else nil

	if open then
		gui.Enabled = true
		M.playSound(M.SFX.Open, 0.42, 1.04)
		if blur then
			TweenService:Create(blur, TweenInfo.new(0.26, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Size = 18 }):Play()
		end
		if pop then
			pop.Scale = 0.78
			TweenService:Create(pop, TweenInfo.new(0.32, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = 1 }):Play()
		end
		-- Staggered card Reveal cascade!
		for _, desc in gui:GetDescendants() do
			local order = desc:GetAttribute("Reveal")
			if order and desc:IsA("GuiObject") then
				local basePos = desc:GetAttribute("_BaseY")
				if basePos == nil then
					desc:SetAttribute("_BaseY", desc.Position.Y.Offset)
					basePos = desc.Position.Y.Offset
				end
				desc.Position = UDim2.new(desc.Position.X.Scale, desc.Position.X.Offset, desc.Position.Y.Scale, basePos + 22)
				local sc = desc:FindFirstChild("_RevPop") :: UIScale? or M.make("UIScale", { Name = "_RevPop", Scale = 0.86, Parent = desc }) :: UIScale
				sc.Scale = 0.86
				task.delay(0.045 + tonumber(order) * 0.018, function()
					if gui:GetAttribute("ShowTurn") ~= turn then return end
					TweenService:Create(desc, TweenInfo.new(0.28, Enum.EasingStyle.Back, Enum.EasingDirection.Out), {
						Position = UDim2.new(desc.Position.X.Scale, desc.Position.X.Offset, desc.Position.Y.Scale, basePos),
					}):Play()
					TweenService:Create(sc, TweenInfo.new(0.28, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = 1 }):Play()
				end)
			end
		end
	else
		M.playSound(M.SFX.Close, 0.34, 0.86)
		if blur then
			TweenService:Create(blur, TweenInfo.new(0.20, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Size = 0 }):Play()
		end
		if pop then
			local tw = TweenService:Create(pop, TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.In), { Scale = 0.80 })
			tw:Play()
			tw.Completed:Once(function()
				if gui:GetAttribute("ShowTurn") == turn then
					gui.Enabled = false
					pop.Scale = 1
				end
			end)
		else
			gui.Enabled = false
		end
	end
end

-- Attach full dopamine hover/press/sheen/sparks & idle animations to any GambiarraSlopUI ScreenGui
function M.live(gui: ScreenGui, handlers: { [string]: (btn: GuiButton) -> () }?)
	M.bindFit(gui)
	local playerGui = gui.Parent or Players.LocalPlayer:WaitForChild("PlayerGui")

	-- Track animated elements for lightweight single RenderStepped loop
	local spins, floats, wiggles, beats, arrows, glints, slides = {}, {}, {}, {}, {}, {}, {}

	local function bindButton(btn: GuiButton)
		local pop = btn:FindFirstChild("Pop") :: UIScale?
		if not pop then
			pop = M.make("UIScale", { Name = "Pop", Scale = 1, Parent = btn }) :: UIScale
		end
		local face = btn:FindFirstChild("Face")
		local sheen = face and face:FindFirstChild("Sheen") :: Frame?
		local icon = btn:FindFirstChild("Icon") or (face and face:FindFirstChild("Content") and face.Content:FindFirstChild("Icon"))
		local baseIconRot = if icon and icon:IsA("GuiObject") then icon.Rotation else 0

		btn.MouseEnter:Connect(function()
			if btn:GetAttribute("NoHover") then return end
			M.playSound(M.SFX.Hover, 0.22, 1.0 + math.random() * 0.1)
			TweenService:Create(pop, TweenInfo.new(0.16, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = 1.07 }):Play()
			if icon and icon:IsA("GuiObject") then
				TweenService:Create(icon, TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Rotation = baseIconRot + 8 }):Play()
			end
			if sheen then
				sheen.Position = UDim2.new(-0.35, 0, -0.4, 0)
				TweenService:Create(sheen, TweenInfo.new(0.42, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
					Position = UDim2.new(1.35, 0, -0.4, 0),
				}):Play()
			end
		end)

		btn.MouseLeave:Connect(function()
			TweenService:Create(pop, TweenInfo.new(0.16, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Scale = 1 }):Play()
			if icon and icon:IsA("GuiObject") then
				TweenService:Create(icon, TweenInfo.new(0.16, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Rotation = baseIconRot }):Play()
			end
		end)

		btn.MouseButton1Down:Connect(function()
			TweenService:Create(pop, TweenInfo.new(0.08, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Scale = 0.92 }):Play()
		end)

		btn.MouseButton1Up:Connect(function()
			TweenService:Create(pop, TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = 1.05 }):Play()
		end)

		btn.Activated:Connect(function()
			M.playSound(M.SFX.Click, 0.45)
			local center = btn.AbsolutePosition + btn.AbsoluteSize * 0.5
			M.fx.clickSparks(playerGui, center, nil, 8)

			local act = btn:GetAttribute("Action")
			if act == "Close" then
				M.setOpen(gui, false)
				return
			end
			if handlers and act and handlers[act] then
				handlers[act](btn)
			end
		end)
	end

	for _, desc in gui:GetDescendants() do
		if desc:IsA("GuiButton") and desc:GetAttribute("Pressable") then
			bindButton(desc)
		end
		if desc:IsA("GuiObject") then
			if desc:GetAttribute("Spin") then
				table.insert(spins, { obj = desc, speed = tonumber(desc:GetAttribute("Spin")) or 22 })
			end
			if desc:GetAttribute("Float") then
				table.insert(floats, { obj = desc, amp = tonumber(desc:GetAttribute("Float")) or 5, baseY = desc.Position.Y.Offset, phase = math.random() * 6.28 })
			end
			if desc:GetAttribute("Wiggle") then
				table.insert(wiggles, { obj = desc, amp = tonumber(desc:GetAttribute("Wiggle")) or 8, baseR = desc.Rotation, phase = math.random() * 6.28 })
			end
			if desc:GetAttribute("Beat") then
				local sc = desc:FindFirstChild("BeatPop") :: UIScale? or M.make("UIScale", { Name = "BeatPop", Scale = 1, Parent = desc }) :: UIScale
				table.insert(beats, { sc = sc, phase = math.random() * 6.28 })
			end
			if desc:GetAttribute("BounceArrow") then
				table.insert(arrows, { obj = desc, amp = tonumber(desc:GetAttribute("BounceArrow")) or 7, baseY = desc.Position.Y.Offset })
			end
			if desc:GetAttribute("Glint") then
				local st = desc:FindFirstChildOfClass("UIStroke")
				if st then table.insert(glints, st) end
			end
			if desc:GetAttribute("Slide") then
				local g = desc:FindFirstChildOfClass("UIGradient")
				if g then table.insert(slides, g) end
			end
		end
	end

	-- Single paused-when-hidden RenderStepped loop respecting ReducedMotionEnabled
	local conn = RunService.RenderStepped:Connect(function(dt)
		if not gui.Enabled or GuiService.ReducedMotionEnabled then return end
		local t = os.clock()
		for _, s in spins do s.obj.Rotation += s.speed * dt end
		for _, f in floats do
			local p = f.obj.Position
			f.obj.Position = UDim2.new(p.X.Scale, p.X.Offset, p.Y.Scale, f.baseY + math.sin(t * 2.8 + f.phase) * f.amp)
		end
		for _, w in wiggles do
			w.obj.Rotation = w.baseR + math.sin(t * 5.2 + w.phase) * w.amp
		end
		for _, b in beats do
			b.sc.Scale = 1 + 0.045 * math.abs(math.sin(t * 3.4 + b.phase))
		end
		for _, a in arrows do
			local p = a.obj.Position
			a.obj.Position = UDim2.new(p.X.Scale, p.X.Offset, p.Y.Scale, a.baseY + math.abs(math.sin(t * 5.5)) * a.amp)
		end
		for _, st in glints do
			st.Color = H("#FFB820"):Lerp(H("#FFF599"), 0.5 + 0.5 * math.sin(t * 4.5))
		end
		for _, g in slides do
			g.Rotation = (g.Rotation + 90 * dt) % 360
		end
	end)
	gui.Destroying:Once(function() conn:Disconnect() end)
end

-- Single-open Modal Coordinator for the Main HUD!
function M.hudLive(hudGui: ScreenGui, modalsByName: { [string]: ScreenGui })
	M.live(hudGui)
	local activeModal: ScreenGui? = nil

	local function openModal(targetName: string)
		local target = modalsByName[targetName]
		if not target then return end
		if activeModal and activeModal ~= target and activeModal.Enabled then
			M.setOpen(activeModal, false, false)
		end
		local shouldOpen = not target.Enabled
		M.setOpen(target, shouldOpen, true)
		activeModal = if shouldOpen then target else nil
	end

	for _, desc in hudGui:GetDescendants() do
		if desc:IsA("GuiButton") then
			local targetName = desc:GetAttribute("OpenGui")
			if targetName then
				desc.Activated:Connect(function()
					openModal(tostring(targetName))
				end)
			end
		end
	end
	return openModal
end
```

---

## SECTION 6 — NON-BUTTON GAMEPLAY GUIS: TUTORIALS, ARROWS, CHEVRON PATHS & WORLD PILLS

**UI IS NOT JUST BUTTONS!** Players quit in the first 30 seconds if they don't immediately know where to walk, what to click, or what a world pod does. `GambiarraSlopUI` includes five complete non-button guidance & world UI systems:

### 6.1 Top-Center Multi-Color Objective Banner (`M.objectiveBanner`)
Faded dark horizontal ribbon safely cleared below Roblox's Topbar (`CoreUISafeInsets`) using `RichText` to color-code action verbs (`#00BFFF` blue), targets (`#FFA200` orange), and live progress (`#8CFF00` lime):

```lua
function M.objectiveBanner(stage: Instance, richTextStr: string): (Frame, TextLabel)
	local band = M.make("Frame", {
		Name = "ObjectiveBanner",
		BackgroundColor3 = M.BLACK,
		BackgroundTransparency = 0.25,
		Size = UDim2.fromOffset(620, 46),
		Position = UDim2.new(0.5, 0, 0, 14), -- safe inside CoreUISafeInsets!
		AnchorPoint = Vector2.new(0.5, 0),
		ZIndex = 12,
		Parent = stage,
	}, {
		M.make("UIGradient", {
			Transparency = NumberSequence.new({
				NumberSequenceKeypoint.new(0.0, 1.0),
				NumberSequenceKeypoint.new(0.18, 0.25),
				NumberSequenceKeypoint.new(0.82, 0.25),
				NumberSequenceKeypoint.new(1.0, 1.0),
			}),
		}),
	}) :: Frame

	local lbl = M.text({
		name = "ObjectiveText",
		text = richTextStr, -- e.g. '<font color="#00BFFF">Treine</font> no <font color="#FFA200">Banco de Supino!</font> <font color="#8CFF00">0/50</font>'
		size = 24,
		rich = true,
		stroke = 3.2,
		drop = false,
		z = 14,
		parent = band,
	})
	return band, lbl
end
```

### 6.2 3D Animated Ground Chevron Path (`M.guidePath`)
Lays glowing animated neon chevrons directly on the ground every `4.5` studs from the player's feet to the active quest/tutorial coordinate — smoothly scrolling forward toward the target and auto-cleaning when the player arrives!

```lua
function M.guidePath(targetPos: Vector3, color: Color3?, stopDist: number?): () -> ()
	local folder = Instance.new("Folder")
	folder.Name = "GambiarraGuidePath"
	folder.Parent = workspace

	local beamColor = color or H("#00E5FF")
	local finishDist = stopDist or 7
	local chevrons: { Part } = {}

	local function getChevron(idx: number): Part
		if chevrons[idx] then return chevrons[idx] end
		local p = Instance.new("Part")
		p.Name = "Chevron_" .. idx
		p.Anchored = true
		p.CanCollide = false
		p.CanQuery = false
		p.CanTouch = false
		p.Material = Enum.Material.Neon
		p.Color = beamColor
		p.Size = Vector3.new(2.2, 0.08, 1.8)
		p.Transparency = 1
		p.Parent = folder

		local sg = Instance.new("SurfaceGui")
		sg.Face = Enum.NormalId.Top
		sg.AlwaysOnTop = false
		sg.LightInfluence = 0
		sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
		sg.PixelsPerStud = 40
		sg.Parent = p

		M.text({
			name = "Arrow", text = "▲", size = 62, color = beamColor,
			stroke = 3.5, drop = false, parent = sg,
		})
		chevrons[idx] = p
		return p
	end

	local conn: RBXScriptConnection
	local function stop()
		if conn then conn:Disconnect() end
		if folder.Parent then folder:Destroy() end
	end

	conn = RunService.RenderStepped:Connect(function()
		local char = Players.LocalPlayer.Character
		local hrp = char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
		if not hrp then return end

		local startPos = Vector3.new(hrp.Position.X, hrp.Position.Y - 2.6, hrp.Position.Z)
		local goalPos = Vector3.new(targetPos.X, startPos.Y, targetPos.Z)
		local delta = goalPos - startPos
		local dist = delta.Magnitude
		if dist <= finishDist then
			stop()
			return
		end

		local dir = delta.Unit
		local spacing = 4.5
		local scroll = (os.clock() * 6.5) % spacing
		local count = math.min(28, math.floor(dist / spacing))

		for i = 1, count do
			local d = i * spacing + scroll
			if d < dist - 1.5 then
				local pos = startPos + dir * d
				local chev = getChevron(i)
				chev.CFrame = CFrame.lookAt(pos, pos + dir)
				chev.SurfaceGui.Enabled = true
			elseif chevrons[i] then
				chevrons[i].SurfaceGui.Enabled = false
			end
		end
		for i = count + 1, #chevrons do
			chevrons[i].SurfaceGui.Enabled = false
		end
	end)

	return stop
end
```

### 6.3 3D Floating Bouncing Target Arrow (`M.worldArrow`)
Places a bold comic-outlined bouncing downward arrow right above an NPC, pod, egg, or station so players spot interactive objectives instantly from across the map:

```lua
function M.worldArrow(adornee: BasePart, labelText: string?, color: Color3?): BillboardGui
	local bb = M.make("BillboardGui", {
		Name = "GambiarraTargetArrow",
		Adornee = adornee,
		Size = UDim2.fromScale(4.5, 4.5), -- STUD SIZING (scales cleanly with distance!)
		StudsOffsetWorldSpace = Vector3.new(0, (adornee.Size.Y * 0.5) + 4.5, 0),
		AlwaysOnTop = true,
		MaxDistance = 120,
		Parent = adornee,
	}) :: BillboardGui

	if labelText then
		M.text({
			name = "Hint", text = labelText, size = 26, color = color or H("#FFE600"),
			font = M.FONT_PLAYFUL, stroke = 3.5, drop = false,
			pos = UDim2.fromScale(0.5, 0.2), parent = bb,
		})
	end

	local arrow = M.text({
		name = "DownArrow", text = "▼", size = 56, color = color or H("#FF1F2A"),
		font = M.FONT_PLAYFUL, stroke = 3.7, drop = false,
		pos = UDim2.fromScale(0.5, 0.65), parent = bb,
	})

	local baseY = bb.StudsOffsetWorldSpace.Y
	local conn = RunService.RenderStepped:Connect(function()
		if not bb.Parent then return end
		bb.StudsOffsetWorldSpace = Vector3.new(0, baseY + math.sin(os.clock() * 5.2) * 0.85, 0)
	end)
	bb.Destroying:Once(function() conn:Disconnect() end)
	_ = arrow
	return bb
end
```

### 6.4 Interactive UI Spotlight Tutorial Pointer (`M.tutorialPointAt`)
Dynamically locks onto ANY live HUD or modal button using its exact `AbsolutePosition`, surrounds it with a pulsing golden ring, places the bouncing **`Pointer Stroke` (`15724887299`)** hand right on the target, and displays a punchy comic hint bubble — automatically dismissing when the player clicks the button!

```lua
function M.tutorialPointAt(playerGui: Instance, targetObj: GuiObject, hintText: string): () -> ()
	local overlay = getFxOverlay(playerGui)
	local holder = M.make("Frame", {
		Name = "TutorialSpotlight", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ZIndex = 160, Parent = overlay,
	}) :: Frame

	local ring = M.make("Frame", {
		Name = "HighlightRing", BackgroundTransparency = 1, ZIndex = 162, Parent = holder,
	}, { M.corner(18), M.stroke(5, H("#FFE600")) }) :: Frame

	local pointer = M.make("ImageLabel", {
		Name = "TutorialHand", BackgroundTransparency = 1,
		Size = UDim2.fromOffset(64, 64), Image = M.ASSET.POINTER,
		ZIndex = 165, Parent = holder,
	}) :: ImageLabel

	local bubble = M.make("Frame", {
		Name = "HintBubble", BackgroundColor3 = M.WHITE, AutomaticSize = Enum.AutomaticSize.X,
		Size = UDim2.fromOffset(0, 44), AnchorPoint = Vector2.new(0.5, 1), ZIndex = 164, Parent = holder,
	}, {
		M.corner(12), M.stroke(3.5, M.BLACK), M.gradient(M.COLOR.amber[1], M.COLOR.amber[2]),
		M.make("UIPadding", { PaddingLeft = UDim.new(0, 14), PaddingRight = UDim.new(0, 14) }),
	}) :: Frame
	M.text({ name = "HintLabel", text = hintText, size = 19, stroke = 3, drop = false, z = 165, parent = bubble })

	local conn: RBXScriptConnection
	local clickConn: RBXScriptConnection?
	local function dismiss()
		if conn then conn:Disconnect() end
		if clickConn then clickConn:Disconnect() end
		if holder.Parent then holder:Destroy() end
	end

	conn = RunService.RenderStepped:Connect(function()
		if not targetObj.Parent then dismiss(); return end
		local pos = targetObj.AbsolutePosition
		local sz = targetObj.AbsoluteSize
		local bob = math.abs(math.sin(os.clock() * 6)) * 12

		ring.Position = UDim2.fromOffset(pos.X - 6, pos.Y - 6)
		ring.Size = UDim2.fromOffset(sz.X + 12, sz.Y + 12)
		pointer.Position = UDim2.fromOffset(pos.X + sz.X * 0.65 + bob * 0.6, pos.Y + sz.Y * 0.55 + bob)
		bubble.Position = UDim2.fromOffset(pos.X + sz.X * 0.5, math.max(58, pos.Y - 14))
	end)

	if targetObj:IsA("GuiButton") then
		clickConn = targetObj.Activated:Once(dismiss)
	end
	return dismiss
end
```

### 6.5 World Floating Studded Pills (`M.worldPill` — Reference 1 & Reference 3 Exact Pod Tags!)
Faithfully reproduces the crisp studded floating world pills above pods/stations (`Step in to host` in blue/lime/gold, `1/6 Amigos` in orange with circular player avatar portrait) — **ALWAYS stud-scaled (`UDim2.fromScale`) with `AlwaysOnTop = false` and `MaxDistance = 52`** so distant labels shrink naturally and NEVER collide into an unreadable wall of boxes!

```lua
function M.worldPill(adornee: BasePart, cfg: {
	text: string,
	subText: string?,
	color: string?,       -- "blue", "lime", "amber", "orange", "purple"
	avatarUserId: number?,-- optional circular player headshot inside pill!
	widthStuds: number?,
	heightStuds: number?,
	yOffset: number?,
	maxDist: number?,
}): BillboardGui
	local c = M.COLOR[cfg.color or "blue"] or M.COLOR.blue
	local bb = M.make("BillboardGui", {
		Name = "WorldStudPill",
		Adornee = adornee,
		Size = UDim2.fromScale(cfg.widthStuds or 7.5, cfg.heightStuds or 2.4), -- PERSPECTIVE STUD SIZING!
		StudsOffsetWorldSpace = Vector3.new(0, cfg.yOffset or ((adornee.Size.Y * 0.5) + 3.2), 0),
		AlwaysOnTop = false,
		MaxDistance = cfg.maxDist or 52,
		LightInfluence = 0,
		Parent = adornee,
	}) :: BillboardGui

	local pill = M.make("Frame", {
		Name = "Pill", BackgroundColor3 = M.WHITE,
		Size = UDim2.fromScale(0.96, 0.90), Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5), ZIndex = 2, Parent = bb,
	}, { M.corner(18), M.stroke(4, M.BLACK), M.gradient(c[1], c[2]) }) :: Frame

	M.make("Frame", {
		Name = "StudClip", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ClipsDescendants = true, ZIndex = 3, Parent = pill,
	}, { M.corner(18), M.studs(36, 36, 0.55, 3) })

	if cfg.avatarUserId then
		local av = M.make("ImageLabel", {
			Name = "Avatar", BackgroundColor3 = H("#1E2430"),
			Size = UDim2.fromScale(0.24, 0.78), Position = UDim2.fromScale(0.06, 0.5),
			AnchorPoint = Vector2.new(0, 0.5), ScaleType = Enum.ScaleType.Fit,
			Image = ("rbxthumb://type=AvatarHeadShot&id=%d&w=150&h=150"):format(cfg.avatarUserId),
			ZIndex = 5, Parent = pill,
		}, { M.corner(999), M.stroke(3, M.BLACK) }) :: ImageLabel
		M.make("UIAspectRatioConstraint", { AspectRatio = 1, Parent = av })
	end

	local textX = if cfg.avatarUserId then 0.62 else 0.5
	local main = M.make("TextLabel", {
		Name = "PillMain", BackgroundTransparency = 1, Text = cfg.text,
		FontFace = M.FONT_PLAYFUL, TextScaled = true, TextColor3 = M.WHITE,
		Size = UDim2.fromScale(if cfg.avatarUserId then 0.62 else 0.88, if cfg.subText then 0.54 else 0.72),
		Position = UDim2.fromScale(textX, if cfg.subText then 0.34 else 0.50),
		AnchorPoint = Vector2.new(0.5, 0.5), ZIndex = 6, Parent = pill,
	}, {
		M.make("UIStroke", { Thickness = 3.2, Color = M.BLACK, LineJoinMode = Enum.LineJoinMode.Bevel }),
	}) :: TextLabel
	_ = main

	if cfg.subText then
		M.make("TextLabel", {
			Name = "PillSub", BackgroundTransparency = 1, Text = cfg.subText,
			FontFace = M.FONT, TextScaled = true, TextColor3 = H("#FFF4CC"),
			Size = UDim2.fromScale(if cfg.avatarUserId then 0.60 else 0.84, 0.32),
			Position = UDim2.fromScale(textX, 0.76), AnchorPoint = Vector2.new(0.5, 0.5),
			ZIndex = 6, Parent = pill,
		}, {
			M.make("UIStroke", { Thickness = 2.4, Color = M.BLACK, LineJoinMode = Enum.LineJoinMode.Bevel }),
		})
	end

	return bb
end
```

---

## SECTION 7 — STUDIO MCP INSTALLATION, LIVE EDITING & 4-PHASE UI QA PROTOCOL

### 7.1 Edit-Mode Studio Installation Recipe (Editable Directly in Explorer!)
`execute_luau` runs with reduced creation permissions for script instances, so ALWAYS install using this proven 3-step Studio MCP workflow:
1. **Create Script Stubs via `multi_edit`** (using `className`):
   - `ReplicatedStorage.GambiarraSlopUI` (`ModuleScript`)
   - `ReplicatedStorage.GameIcons` (`ModuleScript` — holds all Tier 1/2 uploaded `rbxassetid://` URLs so icons are never re-uploaded)
   - `StarterPlayer.StarterPlayerScripts.GambiarraSlopClient` (`LocalScript` — wires `M.hudLive`, modal buttons, `M.fx.flyCurrency`, `M.guidePath`, and `M.tutorialPointAt` at Play start!)
2. **Assign `.Source = [==[ ... ]==]`** cleanly via `execute_luau`.
3. **Instantiate All `ScreenGui`s Directly into `StarterGui` During `Edit` Mode:**
   Run via `execute_luau` using `loadstring` (so Studio doesn't cache stale module versions):
   ```lua
   local M = loadstring(game.ReplicatedStorage.GambiarraSlopUI.Source)()
   -- Clean old copies before rebuilding cleanly
   for _, name in { "MainHudGui", "DailyRewardsGui", "FreeRewardsGui", "ConfirmDialogGui", "ShopGui" } do
       local old = game.StarterGui:FindFirstChild(name)
       if old then old:Destroy() end
   end
   -- Build every ScreenGui directly into StarterGui so the user can visually tweak any frame in Explorer!
   ```
   And wire `StarterPlayerScripts.GambiarraSlopClient` cleanly:
   ```lua
   local Players = game:GetService("Players")
   local RS = game:GetService("ReplicatedStorage")
   local M = require(RS:WaitForChild("GambiarraSlopUI"))
   local pg = Players.LocalPlayer:WaitForChild("PlayerGui")

   local hud    = pg:WaitForChild("MainHudGui") :: ScreenGui
   local daily  = pg:WaitForChild("DailyRewardsGui") :: ScreenGui
   local free   = pg:WaitForChild("FreeRewardsGui") :: ScreenGui
   local confirm = pg:WaitForChild("ConfirmDialogGui") :: ScreenGui

   local currBar = hud:FindFirstChild("CurrencyBar", true) :: GuiObject

   -- Wire modal dopamine rewards (sparks + flying currency + confetti!)
   M.live(daily, {
       ClaimDaily = function(btn)
           M.fx.flyCurrency(pg, btn, currBar, nil, "pearl", 10)
           M.fx.confettiBurst(pg, Vector2.new(0.5, 0.55), 28)
           M.fx.toast(pg, "+15 Pérolas!", "Recompensa diária resgatada!", nil, "pearl", "lime")
       end,
   })
   M.live(free, {
       JoinGroup = function(btn)
           M.fx.celebrationBanner(pg, "RECOMPENSA LIBERADA!", "+150 Pérolas + Item Exclusivo", nil, "gift", "gold")
       end,
   })
   M.live(confirm)

   M.hudLive(hud, {
       DailyRewardsGui = daily,
       FreeRewardsGui = free,
       ConfirmDialogGui = confirm,
   })
   ```

### 7.2 Mandatory 4-Phase UI QA Protocol (Never Skip!)
Before reporting any UI build as complete, run these 4 verification phases in Roblox Studio:

1. **Phase 1 — Visual & Typography Inspection (`screen_capture`):**
   - Temporarily toggle each modal (`Enabled = true`) one at a time in Edit mode and capture a screenshot!
   - Inspect zoomed-in:
     - Are `O`, `0`, `B`, `P` holes completely open (`Thickness = 3.7`, `LineJoinMode.Bevel`)?
     - Are there **ZERO `▯` tofu boxes** anywhere?
     - Are Close `X` buttons smooth (no studs), tilted, and unclipped (`ClipsDescendants = false`)?
     - Are HUD elements cleanly clear of the top-left Roblox Topbar (`CoreUISafeInsets`)?
     - Are all visible strings written cleanly in the user's language (Portuguese when speaking Portuguese)?
2. **Phase 2 — Fresh Play Startup Verification:**
   - Start Play mode (`start_stop_play`), wait 1–2 seconds, check `get_console_output` for **ZERO warnings/errors**, and confirm `MainHudGui` renders at crisp full size (verifying `Root.Fit` + `Stage.Pop` dual `UIScale` survived initial zero `ViewportSize`!).
3. **Phase 3 — Live Interactive Mouse, Hover, Click & FX Verification:**
   - **CRITICAL MOUSE RULE:** Never guess click coordinates from a screenshot (screenshots are offset by Studio's top bar inset!). Read the target button's exact `AbsolutePosition + AbsoluteSize * 0.5` via `execute_luau` first!
   - Send **hover**, **click**, and **readback** in **separate tool calls** so frames render between actions.
   - After any scroll action inside `ScrollingFrame`, re-read `AbsolutePosition` before clicking again!
   - Verify:
     - Hovering scales button (`1.07x`), tilts icon, and sweeps white `Sheen`.
     - Clicking opens modal with `Lighting.GambiarraUIBlur` (`Size = 18`) and staggered card reveal.
     - Clicking a second HUD icon closes the previous modal cleanly (single-open coordinator).
     - Clicking Claim fires `clickSparks` + `flyCurrency` arcing into bottom-left currency counter + `toast`!
     - Dragging a Settings slider locks scroll cleanly (`ScrollingEnabled = false`) and restores it on release!
4. **Phase 4 — World & Guidance GUI Audit + Honest Reporting:**
   - Walk/look around spawn in Play mode: confirm `M.worldPill` tags shrink cleanly with distance (no wall-of-text overlap!), `M.guidePath` chevrons hug the floor smoothly toward the objective, and `M.tutorialPointAt` points accurately onto the target button.
   - In your final reply to the user, clearly state what was visually and interactively verified in Studio, plus any aspect ratios not tested (e.g., narrow mobile phone portrait screen).

---
*Skill `GambiarraSlopUI` — Credited to **GambiarraApi**. Built for vivid, high-retention, zero-bug Roblox Studio GUIs.*
