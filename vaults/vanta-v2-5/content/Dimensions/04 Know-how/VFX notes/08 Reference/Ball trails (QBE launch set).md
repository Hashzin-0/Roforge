# Ball trails (QBE launch set, 2026-12-01)

Quarterback Empire's 8 launch ball trails, rebuilt as layered VFX. The user called the placeholders "lame" and asked to "use the VFX vault and look up ball trails to use as references". Ids unchanged.
**Verdict (the user, 2026-12-01, on the in-motion contact sheet `trail_tex/trails_sheet.jpg`): "OK these are good".** This is the approved look: Codex-painted textures, a ribbon per layer with its own width, a flare beam at the ball, themed particles, flash rising with price. Keep it when touching these trails.
Code: `Quarterback Empire/tools/cosmetics/Templates.luau` (Trails section) and `src/ReplicatedStorage/QBE/Rules/BallSkin.luau`. Textures: `Quarterback Empire/assets/cosmetics/trail_tex/`. Earlier study: [[Universal Football ball trails (study)]].

## What was built
Layer count goes up with price. Values below are read from `Templates.luau` (main ribbon unless named).

| Trail | Tier, price | Reference | Layers | Key values |
|---|---|---|---|---|
| ChalkStreak | Common, free | Half-Court Soccer "Bolt" + RL Toon Smoke | 1 ribbon + dust | w 1.5, life 0.45, LE 0.15, Br 1.4; dust rate 22 |
| TurfBurn | Rare, $1,500 | RL Grass boost | 2 ribbons + chips + clods | w 1.8, life 0.5, LE 0.4, Br 2.2; chips rate 32, Accel -40 Y, RotSpeed ±400 |
| EmberTrail | Epic, $6,000 | ArtStation "Realtime Fire VFX" (thin neck, fat tail) | 3 ribbons + flare + embers + light | w 2.2, life 0.45, LE 0.35, Br 3, WidthScale 0.55 → 0.9 @0.35 → 1 @0.75 → 0.7; flare 3.5 studs; embers rate 45, size 0.8 |
| Redline | Epic, $25,000 | RL Ion (red) + UF Red Laser V2 curves | 4 ribbons (laser, glow, two 0.25 side lines) + flare + spinning speed lines + boom rings + light | w 1.4, life 0.6, LE 0.2, Br 1.6, UF width/fade curves; flare 7 studs; speed lines RotSpeed 500-900 |
| Viper | Epic, $100,000 | ArtStation "Poison Projectile" + UF Snake Trail | 3 ribbons (scale Wrap, glow, core) + flare + venom drops + bubbles + light | w 1.7, Wrap, TextureLength 5, life 0.7, LE 0.2, Br 1.6; flare 4 studs; drops rate 40, Accel -28 Y |
| FrostWake | Legendary, $400,000 | RL Frostbite (soft mist vs hard shards) | 3 ribbons (frost, mist, core) + flare + tumbling ice shards + glints + light | w 2.4, life 0.75, LE 0.25, Br 1.8; mist w 3.6; flare 5 studs; shards rate 28, RotSpeed ±250 |
| CometTail | Legendary, Robux | ArtStation "Star Shooter" + RL Hypernova ring | 3 ribbons + flare + halo + star dust + nova rings + light | w 2.6, life 0.95, LE 0.35, Br 3; core life 0.2; flare 8 studs; halo size 6 → 7 |
| RainbowRush | Mythic, Robux | RL Rainbow + Sparkles boosts | 4 ribbons + flare + halo + sparkles + prism rings + speed lines + light | w 3, life 0.95, LE 0.35, Br 2.2; glow w 4.6; flare 7 studs; sparkles rate 60 |

- **Template contract:** a trail template is a Folder. First child `Trail` = the main ribbon on A0/A1, off in the template (the game turns it on). Plus any number of direct-child Attachments: `W<n>a/b` ribbon pairs, `C` centre for emitters and light, `F0/F1` flare. `BallSkin.trail` now moves every direct-child Attachment onto the flight and replay ball, not just A0/A1. Spec in `tests/BallSkin.spec.luau`.
- **Flare:** a Beam from 3.5-8 studs behind the ball to its nose (the copy's +X is the flight direction in ThrowHUD and Replay). Rigid; reads as the hot head the ribbons stream off.
- **Width = attachment spacing** on a FaceCamera ribbon, so each layer has its own pair (0.25 to 4.6 studs). The old placeholders were 1.2 studs and read as hairlines.

## Textures and pipeline
- Codex (`codex-ui-image`): 15 images, 15 first tries, 0 corrections. 5k-31k tokens per image, about 265k total.
- Prompts in `trail_tex/prompts/` (made by `make_prompts.py`): white-and-grey on pure black, "brightness = opacity", FIT=0.

| Kind | Files |
|---|---|
| Strips | trail_core, trail_wisp, trail_chalk, trail_fire, trail_laser, trail_frost, trail_rainbow (colour), trail_scales (seamless tile) |
| 2x2 flipbooks | fx_sparkle, fx_ember, fx_dust, fx_ice, fx_turf (solid silhouettes), fx_streak |
| Single | fx_ring |
| Cut from fx_sparkle | fx_glint, fx_halo |
| Beam copies | trail_core_beam, trail_fire_beam, trail_laser_beam, trail_frost_beam, trail_rainbow_beam |

`process.py` keys them:
- alpha = brightness (colour art: alpha = max channel, colour un-premultiplied), RGB white, edges forced to alpha 0;
- strips cropped to their content and centred so the band sits on the ball;
- speed lines needed alpha x3 (hairlines);
- scales cut to a whole number of pattern periods found by autocorrelation (7 periods of 192 px). A cross-fade left a visible band at every repeat.

Not uploaded yet: `TRAIL_TEX` ids are 0, so textures load from Studio's `content/qbe/trails/` (Studio-only, lost on a Studio update). 22 files to upload: the 15 + glint + halo + the 5 `_beam` copies. Uploads are the user's click.

## Measured in Studio (the big lessons)
| Lesson | What was measured | Do this |
|---|---|---|
| Trail UV | X runs ACROSS the width (U=0 at Attachment0), Y runs ALONG the length, image TOP at the newest point (the ball). Found with a red/blue/yellow diagnostic texture; before that every strip lay sideways and looked like a smear. | Turn a horizontally painted streak 90 degrees clockwise (head at the top). |
| Beam UV | X runs along the length (Attachment0 → Attachment1). | Flares use the `_beam` copies (horizontal, mirrored because the flares run tail → ball). |
| Stretch TextureLength | TextureLength = how many times the texture repeats. A leftover TextureLength 5 gave 5 repeats. | Keep Stretch at 1 unless you want repeats. |
| Wrap TextureLength | TextureLength = studs per repeat. | Viper: 5 studs for 7 scales. |
| Daylight LightEmission | Additive ribbons (LE 1) over the bright sky wash to pale pink/white. Red at LE 1 read pink; fire at LE 0.9 read pale gold; Comet and Frost at LE 0.7 both read white and looked the same. | Coloured ribbons: LE 0.2-0.45 with Brightness 1.6-3. LE 1 only for thin white-hot cores, halos, sparkles and rings. |
| Sprite fill | Codex flipbook sprites fill only about a third of their cell. | Particle Size roughly doubles vs pack textures (embers 0.32 → 0.8, halos 3.2 → 6). |
| Wrap plank | A wide flat Wrap ribbon (Viper at w 1.9, full width to 80%) read as a green plank from behind in the QB view. | Taper it (WidthScale 1 → 0.8 @0.6 → 0.25) and fade it (Transparency 0.1 → 0.3 @0.5 → 1). |
| Texture cache | Studio caches rbxasset textures for the session; overwriting a file in `content/` doesn't refresh. | Copy each revision to a new folder (trails_v3, trails_v4) and point the preview at it. |

## How it was checked (reuse this)
- **Scratch place:** `QBE Trails Scratch.rbxl`, built with Lune from `tools/BasePlace.rbxl` + BuildWorld, no scripts, HttpEnabled. The user's open places were never touched.
- **Edit harness (`_G.TT`):** loads `Templates.luau` and `BallSkin.luau` over HTTP from a localhost server, builds `ReplicatedStorage.QBE_Cosmetics.Trail`, throws balls with the real ThrowArc math (Touch: 85 studs/s, apex 14) and the real `BallSkin.wear` contract, on Heartbeat (Heartbeat runs in Edit at 60 fps).
- **Camera:** set `workspace.CurrentCamera` to Scriptable, then its CFrame (Fixed got ignored).
- **Burst capture + pick:** PowerShell CopyFromScreen of the Studio viewport every 150 ms (~7 fps) while the throw loop runs, then `pick.py` picks, per throw, the frame that differs most from the median frame. This replaced single screen captures that mostly missed the ball.
  - Studio must be the foreground window: restore + SetForegroundWindow before every burst (once the capture got the Claude app).
  - PowerShell 5.1 trap, hit twice: `$w`/`$W` and `$h`/`$H` are the same variable.
- **Views:** broadcast 3/4 (camera at (-20, 9, 1958) looking at (0, 14, 2005), throw from (0, 4, 1940) to (0, 4, 2050)) and the QB view (camera behind the throw origin). Contact sheet `trail_tex/trails_sheet.jpg` sent to the user.

## Open items
- The user to upload the 22 textures and paste the ids into `TRAIL_TEX` in `Templates.luau`.
- Not checked in a real playtest with the game's own camera (Edit-mode harness only).
- Night lighting not checked.

## References (study only)
Researched 2026-12-01. Techniques only: no assets, textures or code were copied or downloaded. Counts read off small GIFs or video frames are estimates.

| Trail | Reference | URL |
|---|---|---|
| ChalkStreak | Half-Court Soccer "Bolt" (YouTube short "Which Ball Trail Would You Use?", Bolt at ~7.0 s) | https://www.youtube.com/shorts/5y0VJMGrmMc |
| ChalkStreak | Rocket League "Toon Smoke" boost (chalk puffs) | https://rocketleague.fandom.com/wiki/Rocket_Boost |
| TurfBurn | Rocket League "Grass" boost | https://rocketleague.fandom.com/wiki/Rocket_Boost |
| EmberTrail | "Realtime Fire VFX" by Alex, ArtStation | https://kefup.artstation.com/projects/RK2ZEy |
| Redline | Rocket League "Ion" boost (red) + UF Red Laser V2 | https://rocketleague.fandom.com/wiki/Rocket_Boost |
| Viper | "Poison Projectile - VFX Study" by Douglas Matias Duarte, ArtStation + UF Snake Trail | https://dmd.artstation.com/projects/xYEZ4Y |
| FrostWake | Rocket League "Frostbite" boost | https://rocketleague.fandom.com/wiki/Rocket_Boost |
| CometTail | "Star Shooter - VFX Study" by Douglas Matias Duarte, ArtStation | https://dmd.artstation.com/projects/vJGZ66 |
| CometTail | Rocket League "Hypernova" boost (rings) | https://rocketleague.fandom.com/wiki/Rocket_Boost |
| RainbowRush | Rocket League "Rainbow" + "Sparkles" boosts | https://rocketleague.fandom.com/wiki/Rocket_Boost |
| (context) | Ultimate Football 4th of July event: trails are pack items, Amethyst tier (2nd-highest of 6), no visuals | https://www.sportskeeda.com/roblox-news/ultimate-football-4th-july-event-new-items-goals |

- No page was found that shows a ball trail clearly in Football Fusion 2, Universal Football, NFL Universe Football or Ultimate Football.
- No snake-scale trail exists anywhere, so Viper's scales are our own texture.

What the good references share:
1. **The brightest point is at the object.** White or near-white where the trail meets it; colour saturates further back.
2. **One clear signature per trail.** Grass is blades, Ion is lines, Frostbite is mist plus shards, Rainbow is stripes.
3. **Contrast soft and hard.** Soft mist + hard shards, soft flame + pinpoint embers, soft glow + crisp ribbons.
4. **Short life, clean end.** Fully transparent within a few ball- or car-lengths; lingering particles are few.
5. **Particle shape carries the theme more than colour.** Pick the sprite shape first, the colour second.
