# AURA Identity Lab: measured spec

Labels: **O** Observed (read by eye from frames), **M** Measured (script on pixels), **I** Inferred (derived from M), **D** Decision (not recoverable from the clip; chosen).

Coordinates: "clip px" = the 576x400 crop of the 576x1024 video at y 300..700 (frames/t_NNN.png are this crop at 3x lanczos; frame n = time (n-1)/30 s). Design px = panel-local units used by the HTML (rectified so 1 design px is one CSS px before the quad warp).

## 0. Capture facts
| Item | Value | Label |
|---|---|---|
| Video | 576x1024, 30 fps, 12.0 s, audio never played (`ffmpeg -an`) | M |
| Game viewport (Studio viewport inside a recording) | clip px x 0..576, y 300..692; rows 0-3 and 390-393 are viewport border, y>=393 is Studio output bar (30,31,35) | M |
| Crop used | 576x400 at (0,300), 3x lanczos = 1728x1200 | D |
| Camera model | pinhole; panel aspect solved with f=278 px (Roblox 70 deg vertical FOV on a 390 px viewport), principal point (288,190). Aspect is insensitive to f (L 0.538..0.558, R 0.71..0.74 for f 200..500) | I |

## 1. Geometry at rest (camera settled, t >= 2.1 s, identical to 10.4 s: no idle sway, no parallax) (M)
Corner points, clip px, order TL TR BR BL:
| Element | TL | TR | BR | BL |
|---|---|---|---|---|
| Left panel | 27.1,86.4 | 165.4,92.2 | 168.5,316.9 | 29.3,328.6 |
| Right panel | 382.2,93.5 | 566.4,82.8 | 564.2,330.0 | 379.0,315.0 |
| Top bar | 33.2,45.6 | 539.2,44.2 | 536.6,67.8 | 35.9,68.5 |
Stable within 0.3 px from 2.5 s to 9.0 s.

| Derived | Value | Label |
|---|---|---|
| Both panels are pure yaw about vertical axis. Outer edges are NEARER to the camera (brief said the opposite) | edge heights L 242.2 (outer) / 224.7 (inner); R 247 (outer) / 221 (inner) | M |
| Yaw angle | left ~9.3 deg, right ~10.7 deg, mirrored, so one design value of **10 deg** | I |
| Panel true aspect (w/h) | L 0.542, R 0.716, top bar 22.8 | I |
| Design size chosen | L 360x664, R 480x670, top bar 1140x50 | D (aspect from I) |
| Name plate | rectangle (229.7,88) to (343,107.5), about 113x19.5 clip px, radius about 4, no visible tilt | M |
| Bottom buttons (2D screen UI, do not move with the camera) | y 368.3..380.7; "<" x192..209; faint label 211..224; ">" 230..243; Reset view 250..289; Close (ESC) 296.3..342.3; SFX ON 350..379 | M |
| Open-menu button (shown only when the menu is closed) | about 18x18 dark rounded square at (287,373), crop saved as img/openbtn.png | M |
| Glass beams | 2 vertical 1.5 px lines at x=210 and x=361, y 120..335, fading in at the top | M/D |

### Turntable (clip px) (M, by eye on 6x zoom + ellipse fit)
- Outer rim ellipse: centre (286.5,327..329), rx 118.5, ry 29.5..31.5, grey metal (150-200 lum) with a white glow tube along the front arc (white band 7 px thick at front centre, 4 px at the sides, glow radius about 2 px).
- Tick/gunmetal band: rx about 107, ry 26; white tick marks every about 5.6 px; 5 brighter arc segments on the front half.
- Disc: centre (287.5,320.5), rx 93, ry 22, fill (19,27,44) to (22,28,45), 1 px light outline (about 232,240,247).
- 4 white dashes on the disc: (220-233, y 330), (340-353, y 330), (232-242, y 302), (331-341, y 302), 1.8 px thick.
- Plinth: two dark slabs (10,12,15), x 163..200 and 372..411, y 347..358, partly hidden by the rim body.
- Ring pulsing / tick rotation: **not observed**; nothing animates on the turntable in the clip (D: none added).

## 2. Colours (M, medians of 3-20 px regions of rectified/3x frames; video compression blurs +-6)
| Item | RGB | Label |
|---|---|---|
| Panel fill top / mid / bottom | (0,12,20) / (0,15,23) / (0,3,13) (darkens toward the bottom) | M |
| Row bar fill | (0,17,26), border about (13,28,38) | M |
| Card fill | (1,17,26), concept card (1,18,27) | M |
| Pill fill | (2,19,27); outline on (113,132,141) hot | M |
| Selected-row left bar | (168,185,193) | M |
| Divider lines | (13,28,38) | M |
| Heading white | (248,252,255) | M |
| Right title | (239,241,249) | M |
| Sub text grey | (118,129,140) / (112,127,138) | M |
| Row title | (188,197,208); row number (123,139,151); "+" (138,149,163) | M |
| Card name | (166,176,188) (anti-aliased, true value brighter) | M |
| Mono tag | (107,125,133) | M |
| Top bar fill | (0,13,25); "AURA" (245,251,255); mono grey (90,107,122); dot (137,154,162) | M |
| Name plate fill | (1,16,26); name (212,221,232); sub (133,151,159) | M |
| Bottom button fill | idle (48,60,73) over floor = about rgba(8,16,26,.6); hover (19,31,42) = about rgba(8,16,26,.9) | M/I |
| Button text | idle (136,151,164); hover (181,196,209) | M |
| Sky (clip px y: 0/60/120/170/183), camera far (t<=1.57) | (40,141,213) (82,174,220) (136,196,220) (177,210,219) (184,213,219) | M |
| Sky, camera settled | (88,175,219) (118,193,217) (153,203,221) (176,210,219) (185,210,221) | M |
| Floor | (114,127,151) near horizon, (96,106,130) near bottom; light grid lines about +14, 2x2-tile patches about +-5 | M |
| Horizon | y about 183 in clip px, does not move during the dolly | M |
| Porcelain swatch / Slate swatch | (229,219,211) / (136,158,167), rounded squares about 40x43 design px, radius about 13, 1.5 px white outline | M |
| Turntable disc | (19,27,44); plinth (13,20,27) | M |

## 3. Layout inside the panels (design px, from the rectified frames; text sizes fitted by overlay against the clip)
### Left panel 360x664 (radius about 14)
| Element | Position / size | Label |
|---|---|---|
| Caption "AURA / IDENTITY" | x21, y about 22..30, mono 7.5 px, tracking .75em | M (text O) |
| Heading "Make it yours." | x21, baseline y about 80, Montserrat 700 25.8 px | M (text O) |
| "A new expression of you." | x21, y about 102, Montserrat 500 12 px | M (text O) |
| Divider | y143, x21..339 | M |
| "01 -- BODY INDEX" | x21, y158, mono 5.9 px, tracking .2em | M (text O) |
| 7 rows | x18..344 (w326), y = 186 + 55.7*i, h 46.5, radius about 9 | M |
| Row number | x31, mono 9 px | M |
| Row title | x68, Montserrat 600 15.3 px | M |
| Row sub (mono 5.4 px, tracking .2em) | x68, y +28 | M (strings D) |
| Row "+" | x311, y +11 | M |
| Selected row | 2 px light bar at the left edge x17..19, 31 px tall, plus a slightly brighter outline (alpha .18) | M |
| Footer divider / caption | y594 / "LOCAL SESSION / NO PURCHASES" y608 | M (text O) |
| "Restore original" button | x21..342, y628..653, radius about 7 | M |

### Right panel 480x670 (radius about 14)
| Element | Position / size | Label |
|---|---|---|
| Caption "02 -- CURATED SELECTION" | x20, y19, mono 5.5 px | M (text O) |
| "LIVE / TRY ON" | right edge x462, y57, mono 5.5 px | M (text O) |
| Title (category name) | x19, y44..78, Montserrat 700 24 px | M |
| Subtitle "Small collection. Infinite possibility." | x19, y92, Montserrat 500 8.6 px | M (text O) |
| Tab pills | y124..155 (h31), w104, x = 19 + 109.7*i, radius 8, label Montserrat 500 10 px | M |
| Divider | y163, x19..460 | M |
| Cards (2 cols x up to 3 rows) | w216 x h136; x = 19 + 227*col; y = 184 + 147*row; radius 10 | M |
| Card tag (LIVE / CONCEPT) | x11, y7, mono 5 px | M |
| Card star dot | right 13, y9, 4 px circle | M |
| LIVE icon centre | (104, 43) card-relative | M |
| CONCEPT glyph | white blocky mannequin 25x32 at (93.5,21), circle ring r 38 centre (106,37), id number "01.." at (21,52) | M |
| Card separator | y86, x11..205 | M |
| Card name | x11, y86..102 (LIVE) / 89 (CONCEPT), Montserrat 600 11 px | M |
| Card sub | x11, y108/111, mono 4.6 px | M (strings D) |
| Footer line | x19, y636, Montserrat 9 px | M |

### Top bar (design 1140x50)
"AURA" x22, 19 px 700, tracking .28em; "IDENTITY LAB / 01" x203, mono 9 px tracking .3em; dot x1000, "AVATAR LINKED" x1013 mono 8.5 px. Radius about 13. M/D

### Fonts
Titles/body geometric sans = Montserrat (Roblox has Enum.Font.Montserrat / GothamSSm family; Montserrat matches the clip glyph shapes). All tiny wide-tracked text = mono (Roblox: RobotoMono, Enum.Font.RobotoMono). HTML uses Google Fonts Montserrat + Roboto Mono (needs network at first load). I

### Strings that are unreadable (all D)
Every mono row sub (`HAIR / HEADWEAR / FACE` was only partly legible), every card sub-line, "SYS AVATAR / AURA PREVIEW" (brief text), the faint bottom-bar label "PREV", the tab names of Arms / Accessories (never shown) and their card lists, Head sub-tabs content mapping, Torso footer "Torso targeted / choose your expression". Legible and O: all titles, card names, tab names for Head/Torso/Legs/Colors/Presets, footers for Legs/Colors/Presets/Head.

## 4. Motion timeline (M, 30 fps frame diff of rectified regions; times at 1/30 s)
| t (s) | Event |
|---|---|
| 0 - 1.50 | Baseplate. Avatar walks into place and stops (**not replicated**, HTML shows the standing sprite). A small dark open-menu icon button at (287,373). Avatar casts a shadow (left). |
| 1.567 | Camera dolly starts (world scale 0.615). |
| 1.60 | Whole menu present in ONE frame (panels, top bar, name plate, turntable, bottom bar). No fade or slide of the panels themselves; the apparent "slide" is the camera dolly. Menu-closed icon disappears. |
| 1.60 - 2.03 | Camera dolly-in, ease-out, scale 0.675, .735, .773, .826, .873, .901, .935, .960, .972, .984, .991, .993, .996, 1.0 at frames 1.60, 1.633 ... 2.0, 2.033 (dark-extent measure). Horizon stays at y 183. Sky gets lighter at the top meanwhile. Pivot about (280,274) clip px for the panel group. |
| 1.60-1.87 | "Reset view" hovered (button fill darker). |
| 1.93-2.10 | "Close (ESC)" hovered. |
| 2.13-2.20 | "SFX ON" hovered. |
| 3.033 | Category click Legs: right panel swaps in a single frame (no stagger), left row 04 gets the bar, avatar gets white Flux cuffs shoe boxes the same frame, footer "Flux cuffs / equipped in preview". |
| 4.10 / 4.57 | Card "Placeholder pants 01" hover outline in (2 frames) / out (about 3 frames). |
| 4.40 | Card click: outline stays, footer "Concept selected / Placeholder pants 01 -- preview only". |
| 4.80 | Tab Pants: grid swaps in one frame to 3 cards; pill outline hover only. |
| 6.20 | Tab Shoes: grid swaps in one frame to Flux cuffs + shoes 01 + shoes 02. |
| 7.433 | Category Colors & style: right panel swaps, avatar becomes porcelain white head + white harness straps (same frame), footer "Porcelain / equipped in preview". |
| 7.90 | Category Presets. |
| 8.97 | Tab Identity (3 cards). 9.333 Tab Concepts (1 card, Afterlight). |
| 10.133 | Category Torso (Vector harness LIVE). |
| 10.25 | "Close (ESC)" hovered; click. |
| 10.467 - 10.70 | Camera pulls back, scale .996, .991, .967, .920, .873, .785, .674, .616 (0.033 s steps), accelerating. |
| 10.717 | Menu gone in ONE frame; open-menu icon button returns. Avatar then walks off (**not replicated**). |

Outline / hover tween: outline alpha reaches full in 2 frames (about 0.07 s) and leaves in about 3 frames (0.1 s); measured per frame for 4 pills, 6 card slots and 7 rows and embedded as `html/js/hover.js` (normalised 0..1.4). Default active pill outline slowly brightens 0.3 -> 1.0 over about 1.2 s after each category build; reproduced by the same series.

**No motion added**: no panel sway, no turntable pulse or spin, no staggers (none are in the clip).

### Not reproduced (gaps)
Cursor (masked), world-space hover highlight and tooltip on avatar body parts (e.g. 2.9 s torso, 3.1 s leg, "LEFT LEG / TARGET"), avatar walk before 1.5 s and after 10.7 s, avatar idle shading differences, floor tile pattern exactness.
