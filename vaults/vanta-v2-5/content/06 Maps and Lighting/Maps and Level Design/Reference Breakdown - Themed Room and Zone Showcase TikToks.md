---
tags: [reference, breakdown, maps, zones, showcase, tiktok, marketing]
updated: 2026-11-03
sources:
  - "TikTok @niklas_817 7685715819698883862 (sound: 'Official DEVx Studio'), 17.3 s 1024x576 30 fps, 992.1K plays / 87.3K likes / 2,343 comments"
  - "TikTok @itsmikkus 7692871215114931488, 11.9 s 576x576 (letterboxed) 30 fps, 176.4K plays / 7.2K likes"
  - "Both downloaded via browser-pane CDN fetch; frames.sh every-frame + sound passes; timeline checked (check_timeline exit 0)"
---
# Reference Breakdown - Themed Room and Zone Showcase TikToks

Two dev showcase clips. Neither shows gameplay UI. They sell a game by flying through themed spaces. The captions only have hashtags, so neither clip names its game. Both games are unnamed and unverified.

## Rights and security
- **Verdict:** SAFE TO STUDY (video only). The maps belong to the creators: study the structure, never copy the builds.

## Clip A: @niklas_817 / DEVx Studio, "themed rooms down one corridor"
**Shows:** a first-person dolly down a long corridor. Each room has a different theme, all in one studded-brick style.

| Time (s) | Room | Mean frame colour (measured) |
|---|---|---|
| 0-7.4 | brick-orange corridor, sky ceiling (slow push, lyric captions) | - |
| 7.4-8.6 | fade to black, beat drop at 8.09 / 8.31 | - |
| 8.6 | desert beach room: palm stalls, wooden path | #a99067 |
| ~9.1 | jungle arch tunnel, green hanging lights | #364d3b |
| 10.2 | red crab hall, giant lobster boss on a pad, small crabs | #7a534f |
| 11.7 | sand shipwreck tunnel | - |
| 12.0-13.5 | lava room (motion blur), blue dungeon, green checker floor | #7b4938 (lava) |
| 13.5-14.6 | ice room with arches, whip pan, white flash | - |
| 15.4-17.3 | black end card "BUT" | - |

- Cut times (moments.py): 8.6, 10.2, 12.0, 12.27, 12.53, 13.53, 14.6, 15.47 s. After the drop the gap starts at ~1.6 s and shrinks to ~0.27 s at 12-12.5 s.
- Every room has one floor path straight down the middle, with the room's centrepiece at the end (gate, boss, ship).
- Captions are karaoke lyrics, one word per beat, in an outlined white font.

## Clip B: @itsmikkus, "garden hub plus colour-coded zones"
**Shows:** a spawn hub ("THE WILDS" stone gate, fountain, brown garden plots, stalls), then a small black avatar walks through zones that each have their own colour.

| Time (s) | Zone | Mean colour of the crop (measured) |
|---|---|---|
| 0-2.1 | hub with gate and plots | #65b99b |
| ~3.0 | dark green forest path lined with lamps | #328971 |
| 3.6-4.6 | ice-blue cracked-stone path through a blue arch | #38b6df |
| 4.62 | purple crystal path, floating crystals, arch | #5193c9 |
| 6.7-8.6 | close-ups of tall low-poly plants in the plots | #638a6e |
| 9-11.9 | ice-blue zone again | - |

- Cuts land on the music (onsets at 3.09, 4.19, 4.57, 6.76, 7.11, 8.17 s). The cut from ice to crystal is exactly 4.60 to 4.63 s.
- Each zone has the same layout: a wide straight path, an arch gate at the zone line, and walls of zone-coloured rock on both sides.
- Sound: music only (AST: Music 0.41-0.76, guitar/plucked strings). No voice.

## What it teaches (rules)
1. **One corridor, many themes:** a straight path with themed rooms gives a progression map and a trailer in one. One camera dolly shows the whole game. (Clip A, 992K plays.)
2. **Give each zone its own colour:** each zone keeps one dominant hue (green, then cyan, then purple), so a 0.03 s cut still reads as "new area". (Clip B)
3. **Put an arch at every zone line:** both clips mark each new area with an arch or gate over the path.
4. **Trailer pacing:** a slow hook (0-7 s), a drop, then cuts that shrink from 1.6 s to 0.27 s, then an end card. Cut on music hits.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Corridor-of-rooms map (Clip A shape) | the map itself is the progression UI; easy trailer | linear; each room needs its own art set |
| Hub plus colour-coded zones behind gates (Clip B shape) | familiar simulator layout; gates suit rebirth or currency unlocks | more walking; zones need content to feel worth it |
| Copy only the trailer pacing for our TikToks | cheap marketing win | needs a beat-synced edit tool |

## Images
- `Reference Images/devx_themed_rooms_9-14s.jpg`: Clip A at 9.0, 10.5, 11.0 and 13.8 s
- `Reference Images/itsmikkus_garden_zones_0-7s.jpg`: Clip B at 0.3, 3.2, 4.4, 4.8 and 7.0 s

**Back:** [[Maps and Level Design Index]]
