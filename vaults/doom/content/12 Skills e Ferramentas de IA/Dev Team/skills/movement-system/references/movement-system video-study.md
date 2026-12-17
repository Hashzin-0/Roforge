# Video study (2026-10-21)

Four TikTok showcase clips (18–25 s, vertical 576×1024), all music-only with no narration. These notes come from frames sampled at 1–3 fps.

| # | Source | Rig | What it shows |
|---|---|---|---|
| 12 | SkaterStudios "Advanced R15 Movement System" (sold for $16.99 / 4,471 Robux) | R15 | slide with rock debris kicked up behind; "8+ unique input actions"; a contextual prompt "LCTRL + SPACE" lights green when a slide-jump/boost is possible; white speed streaks trailing from the feet in the air; purple blob shadow; afterimage dash; vertical boost with a smoke burst; wall run; roll; stamina bars on both sides of the character; "full mobile & controller support"; "custom movement physics" |
| 13 | SkaterStudios "Best movement system on Roblox?" | R6 + cape | keybind bar: **Q Dash · SPACE Double Jump (in air) · CTRL Slide · C Crouch · W+W Run · F Leap · M Meditate · X Crawl · E Glide Spin**; wall run along a checker wall with wind streaks; top-down wall climb; double jump with a white shockwave ring and flash; prone slide; glide with arms spread and the cape open; hanging and balancing on a bar; "fluid & momentum-based", "very easy configurations", "drop into your project" |
| 14 | Delvers "Movement demo" (antblox) | R15, bulky armour | close over-the-shoulder camera; wall climb with alternating overhead hand reaches; ledge grab and hang, then climb up; crouch-walk; slide; prone crawl; vault onto a ledge; dark corridor with lava and checker tiles |
| 15 | Gladiators "New movement system" | R6 | sprint with a strong forward lean; dash with circular white wind arcs and dust puffs at the feet; roll; strafing; the locomotion pose changes per weapon (shield and spear held while running) |

## Second batch: anime-RPG style (YouTube)
| Video | Length | What it shows |
|---|---|---|
| "10 Best New Roblox Anime Games" (OuN8whRKBIg) | 22 min, sampled sparsely plus 3 fps bursts | Stand Out, Beyond Nen, Winds of Wisteria, Grimoires, Clover RPG, Mythfall, Type Soul 2, Ghoul RE 2, Tensura, Hunter X Affinity. Movement reads through VFX: swirl rings and debris craters around landings and dashes (Type Soul), wide ready stances, sword-carry runs, lots of white flash frames |
| SkaterStudios "Advanced Dynamic Movement System V4" (qe4NCXlUm3c) | 2:23 | R6 + cape. Leap, glide (horizontal T-pose, cape spread), zipline one-arm hang, three new dashes (huge white ring bursts), rolls, ledge cling, slide prone, full controller support, city map |
| "Roblox studio Movement system" (_qRIZ0IDw7I) | 0:53 | R6 parkour. Wall climb with one arm locked straight overhead and the other bent at shoulder height, alternating; ledge hang with both arms straight up and legs together; climb-over; sideways one-hand vault over rails; slide; corridor wall run; crater decal and blood splat on hard landings; a blue bubble shield on a charge move |

**Style rules taken:**
- R6 limbs read as straight blocks, so silhouettes come from **limb direction**, not bends. Choose angles that read from the side.
- Sprint leans from the waist with the arms trailing just below horizontal. The legs keep a real stride (the root pitch stays small, because on R6 it also swings the legs).
- Big pose moments hold briefly: dash streak, star pose, superhero landing.
- The landing rubble ring and the dash ring are the signature effects of the genre.

## What this skill took from them
- The core loop of a premium movement system: **sprint (W+W or Shift) → slide → slide-jump → wall run → wall jump → double jump → air dash → glide → roll on landing**, with momentum carried across every link.
- Ring and burst on the double jump; afterimages, ring and FOV kick on the dash; debris on the slide and hard landing; wind and speed streaks at high speed.
- Ledge grab, hang, mantle, wall climb and vault as automatic context moves: no extra keys, they trigger from moving into geometry.
- Stamina gating for the strong moves (dash, wall run, climb).
- Mobile buttons and gamepad bindings from day one (ContextActionService touch buttons).
- Not built (optional extras seen in the videos): Leap (F), Meditate (M), Crawl (X), Glide Spin (the spin part), boost pads, bar swinging and balancing, blob shadow, contextual prompts, per-weapon locomotion sets.
