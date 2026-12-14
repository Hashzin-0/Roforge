---
tags: [reference, hub, animation, vfx, characters, general]
updated: 2026-10-25
---
# Reference Library

Back to Home · [[3D References]] · [[Dev Team]] · [[Vanta Studio Methods|Vanta Studio Methods]]

General references for **every** game: animation, VFX, characters and abilities, environments, tools and prompts. It isn't tied to one project. [[3D References]] holds the images and videos (the style bar); this library holds the *knowledge*: techniques, pro-studio methods, tutorials and showcases. Started on 2026-10-25 with an hour of research across YouTube, TikTok, articles, GitHub, pro-studio talks, the Roblox DevForum and the top Roblox games.

## Animation
| Note | What's in it |
|---|---|
| [[Pro Animation Technique]] | The 5 fundamentals and 12 principles on R6, attack frame data at 60 fps, smears and "on twos", hit reactions, hitstop, sound layers, camera shake, impact frames, the ultimate recipe |
| [[Studio Animation & Film Reference]] | How Arcane, Spider-Verse, Guilty Gear, Ghost of Tsushima and God of War animate, fight choreography, flight, film scenes to study |
| [[Eclipse Animator & VFX Forge]] | The two Studio plugins: features, prices, shortcuts, known quirks, the emit API, syncing VFX to markers, camera cutscenes |

## VFX
| Note | What's in it |
|---|---|
| [[VFX Recipes]] | Riot's VFX style guide, anime VFX techniques, recipes for lightning, fire, ice, water and teleport, mobile performance rules, how VFX artists level up |
| [[Showcase Library]] | YouTube and TikTok showcases (Roblox VFX, battlegrounds movesets, cutscenes, Marvel Rivals heroes, sakuga), creators to follow, feedback communities |

## Characters & combat
| Note | What's in it |
|---|---|
| [[Character & Ability Archetypes]] | 24 archetypes (brawler, swordsman, elemental, flier, trickster, summoner, boss…), each with moves, animation cues, VFX cues and pro references. Where to find references |
| [[Sword Combat References]] | Ghost of Tsushima (katana, standoffs), Sekiro (posture), ink-brush slashes. Vain is the worked example |
| [[Hero References - Starshard Roster]] | The archetypes applied to one roster: 30 heroes, film costume design language, Overwatch and TF2 readability |

## Games, environments & market
| Note | What's in it |
|---|---|
| [[Top Roblox Games & Studio Environments]] | The live top chart, Steal An Egg, 99 Nights, the battlegrounds field and its lessons, Valorant and Fortnite environment art |

## Tools & prompts
| Note | What's in it |
|---|---|
| [[Tools & Plugins]] | Blender extensions installed, Studio plugins, GitHub combat modules, Roblox Animation Graphs, the Character Controller, the 2026 roadmap, Blender ↔ Roblox routes |
| [[Blender Mega Prompts]] | 7 paste-ready prompts: character model, combat set, VFX meshes and flipbooks, ultimate cutscene, arena kit, key art, plus setting up Blender itself |

## Rules that apply to every game
1. **One anchor per character** that survives every skin, and a **silhouette line-up** so no two look alike (Marvel Rivals, Overwatch).
2. **Animate idle, run and jump first.** Every ability must move like the same body.
3. **VFX loudness = gameplay weight.** Basic thin and quiet, mobility wide and flat, ultimate huge (Riot, Marvel Rivals).
4. **Only the first hit of a string needs to be reactable** (about 0.3 s plus ping); follow-ups can be fast (Ghost of Tsushima).
5. **Impact stack on the contact frame:** hitstop on both, a big reaction, a thump-plus-crack sound, light shake, and impact frames on finishers only.
6. **Animate attacks on twos, recoveries on ones.** Bake before export so the stepping survives.
7. **Ultimate recipe:** charge at the source → black-and-white flash → release → freeze frame, under 3 s.
8. **Hand-key stylised fights** (Arcane), with 2D-style flipbook VFX on twos.
9. **Fire VFX and sounds from animation markers,** not timers.
10. **Arenas:** greybox first, never too dark, light the key spots (Valorant).

## Adding to the library
- New techniques, tutorials or showcases go into the matching note above, with the source link. One-game decisions stay in that game's folder.
- Mark anything not yet agreed as 🟡 until Vanta approves it.

## Gaps (from the first sprint)
- **No video transcripts yet:** Agent Reach's YouTube channel was rate-limited for an hour. Run `agent-reach youtube subtitle <url>` or `/watch-video` on the key tutorials.
- **Reddit** and the **Marvel Rivals wiki** block automated reading. Members-only GDC Vault talks weren't read.
- The 🟡 frame data and Vain proposals need Vanta's OK.
