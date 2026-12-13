---
tags: [reference, vfx, general]
updated: 2026-10-25
---
# VFX Recipes

Back to [[Reference Library]] · [[vfx-audio-artist]] · [[VFX References|VFX references]] · [[Eclipse Animator & VFX Forge]]

General VFX rules and per-element recipes for **any** game (battlegrounds, RPG, samurai, pirate…). The pro rules come from Riot, Marvel Rivals and the real-time VFX community.

## League of Legends VFX style guide (Riot, 2017)
Riot wrote a shared VFX guide because quality varied between teams with no reference for "good".
- **Four goals:** visual clarity for gameplay · minimal clutter · promote the champion's theme · surprise and delight.
- **Five areas:** gameplay, value, colour, shape, timing.
- **Intensity tracks gameplay weight:** a dramatic ultimate is loud, while a basic attack is deliberately subdued. That's the same as Marvel Rivals' basic / mobility / ultimate tiers.
- **Priority order when they conflict:** gameplay readability beats theme.

## Anime VFX techniques (real-time VFX community)
- **Impact frames, flash, flicker and negative frames** are the core of anime explosions and slashes (VFX Apprentice anime lessons; "Easy Impact Frames" on realtimevfx). In Roblox: a 1–3 frame full-screen ImageLabel, inverted or black-and-white, on finishers only.
- **Slash recipe:** model the slash mesh in Blender (a curved strip), paint an alpha gradient texture, and scroll it along the UVs. Prompt 3 in [[Blender Mega Prompts]] covers this. VFX Forge's mesh VFX plus flipbooks plays it.
- **Full cast cycle:** charge → projectile → impact, each a separate effect fired from animation markers.

## Lightning (e.g. thunder gods, electric fighters)
- **Short:** the main strike lasts **under ~0.75 s**, and the impact burst is a few frames (a realtimevfx critique cut one from 1.9 s).
- **Scale curve:** the impact hemisphere grows **very fast, then levels off**. Linear growth looks lifeless.
- **Animate lightning on ones** (twos look too slow): loose, random frames, a thick main bolt with thin "finger" branches, **one full-white flash frame**, then one frame showing where the bolt *was* before it fades (Johannes Fast).
- **Ground marks sell it:** scorch decals, sparks and an expanding shockwave after the strike carry most of the impression. Time the bursts to the sound.
- In VFX Forge: the lightning effect plus a ring rock effect plus a camera shake on `Hit` only.
- Sources: [realtimevfx lightning critique](https://realtimevfx.com/t/lightning-strike-stylized-what-do-you-guys-think-update/1972) · [Animate energy & lightning (Skillshare)](https://www.skillshare.com/en/classes/traditional-animation-how-to-animate-energy-and-lightning-effects/996095661) · [Stylised strike breakdown (ArtStation)](https://iamam_ayem.artstation.com/projects/BkQyG4) · [Drawing lightning guide](https://virtuall.pro/blog/drawing-of-lightning)

## Fire (e.g. flame users, solar heroes)
- **Silhouette test:** a flame filled solid black must still read as fire. Blobby or broken outlines fail.
- **Teardrops break off the top** to give speed and energy. Without them the fire looks stuck to its fuel.
- **Timing:** small fires flicker fast, big fires roll slowly. A squash-stretch pulse keeps them alive.
- **Restraint:** extra sparks make a weak flame busier, not better. Fix the main shape first.
- **Real-time build:** stacked planes for volume plus particles (planes look see-through head-on, and particles alone can't hold a shape). On Roblox: a mesh flame with a flipbook plus a few ember particles.
- Gradient: near-white or pale-yellow core → saturated orange → deep red/purple tips (matches the white-hot core rule above).
- Sources: [VFX Apprentice: drawing stylised fire](https://www.vfxapprentice.com/blog/how-to-draw-stylized-fire-flames) · [realtimevfx: blue fire burst](https://realtimevfx.com/t/vfx-blue-fire-burst-with-spear/24180) · [SideFX forum: graphic fire](https://www.sidefx.com/forum/topic/28854)

## Ice and water
- **Ice:** don't keep everything one blue. Add **darker contrasting hues**. Watch the bloom (it turns ice blinding). Put small **lights in the spikes**, add a little shake when they burst out, and grow spikes on a **fast-then-ease curve** (linear growth feels slow). Keep spike size in proportion to the character. Shards should land flat, not cut into the ground.
- **Water:** **Fresnel plus controlled emissive** gives the shiny translucent look and stays readable on bright and dark maps. Build splashes from several small systems (body, droplets, mist) so each can be tuned.
- Sources: [80.lv ice spikes tips](https://80.lv/articles/ice-spikes-vfx-production-tips-and-tricks) · [realtimevfx ice feedback](https://realtimevfx.com/t/my-first-real-time-vfx-would-love-some-feedback-on-my-work/28523) · [Three ice pillars](https://realtimevfx.com/t/three-ice-pillars-unity/12906) · [Stylised water projectile (Rookies)](https://www.therookies.co/projects/76028) · [Disney: Myth FX talk](https://media.disneyanimation.com/technology/publications/2020/siggraph_2020_MYTH_FX_talk.pdf)

## Teleport / blink / afterimage
- **The build-up and the vanish must read as different beats.** End quietly: scale out, fade or erode, never just pop off.
- **Departure and arrival are separate effects.** The arrival lands on the **first visible frame** (an inward rush that settles into solid presence), readable even if the departure was missed.
- **A sharp cue on the vanish frame** (a flash plus a tight whoosh) makes the jump easy to follow.
- Layer the parts (core, ring, ghost copy) as separate emitters so each can be tuned. A fading **afterimage** copy of the R6 body for 2–4 frames sells the speed.
- Sources: [realtimevfx 2D teleport feedback](https://realtimevfx.com/t/2d-teleportation-unity/4170) · [Teleport sound design guide](https://morphic.com/resources/sounds/teleport-sound-effects)

## How Roblox VFX artists level up
- **Make your own flipbooks** for a signature look: a frame-by-frame sprite sheet drawn and edited in Photoshop, Krita or Photopea, with every frame's position kept consistent. Packs (e.g. the free VFX Studio plugin) are for study, not the final look.
- **Learn by recreating:** copy effects you love (anime attacks, Marvel Rivals ultimates) to build a library of shapes and timings. Start with single frames, then sequences (realtimevfx flipbook thread).
- Anime-attack recreations with flipbooks and static particles are a common Roblox VFX portfolio niche, and they need no scripting.
- Blender can render flipbooks too ([[Blender Mega Prompts]] prompt 3), so there's no need for paid simulation tools to start.

## Rules for every game (VFX Forge or plain Roblox emitters)
1. Loudness is proportional to gameplay impact. M1 is thin and short, skills are medium, the ultimate is huge (Riot + Marvel Rivals).
2. One colour family per hero, with a white-hot core → saturated mid → dark edge. Enemy-team attacks get a readable tint or outline.
3. Every effect has anticipation (charge), impact (burst) and dissipation (fade), timed to the `Windup` / `Hit` / `End` markers.
4. Readability beats theme. If a fight gets cluttered, cut particles from basics first, never from telegraphs.
5. Debris and destruction are VFX on a timer, not physics.
6. Quality tiers: mobile gets half the particles and no screen effects except impact frames.
7. **`:Emit()` skips Roblox's automatic particle scaling by graphics level.** Route every burst through one shared module that scales emit counts by the player's quality setting (DevForum performance guide). VFX Forge's emit module should be wrapped the same way.
8. Watch **draw calls and transparent overdraw**, not just triangle counts. Big soft transparent particles are the usual mobile frame killer. Measure with the MicroProfiler on a low-end phone.

## Anime shading (Genshin style)
- Stylised shaders imitate hand-painted light and stay cheap on mobile. Layered particle emitters build elemental auras and impacts.
- A free Blender (EEVEE/Cycles) **Genshin-style character shader node group** adds fake SSS, shadow tint and a rim light. Use it for key art renders ([[Blender Mega Prompts]] prompt 6), not in game.

## Sources
[GoT standoff guide (Gfinity)](https://www.gfinityesports.com/article/ghost-of-tsushima-standoff-guide-duel-one-on-one-ps4) · [Mastering standoffs (Prima)](https://primagames.com/tips/how-master-standoffs-ghost-tsushima) · [GoT design analysis (Game Developer)](https://www.gamedeveloper.com/game-platforms/ghost-of-tsushima-design-analysis) · [GoT combat wiki](https://ghostoftsushima.wiki.fextralife.com/Combat) · [realtimevfx: sword slash](https://realtimevfx.com/t/sword-slash-help/9407) · [Softimage sumi-e effect](https://download.autodesk.com/global/docs/softimage2014/en_us/files/fxpresets113.htm) · [Photoshop sword slash trail](https://photoshopgurus.com/forum/threads/creating-sword-slash-trail.36909) · [DevForum: how to create VFX](https://devforum.roblox.com/t/how-to-create-vfx/4029502) · [DevForum: explosion VFX help](https://devforum.roblox.com/t/explosion-vfx-help/4079170) · [realtimevfx: getting started with flipbooks](https://realtimevfx.com/t/how-to-get-started-with-making-flipbooks-for-game-vfx/28344) · [SomeoneSae Roblox VFX portfolio](https://www.someonesae.dedyn.io) · [DevForum: performance considerations](https://devforum.roblox.com/t/performance-considerations-improvements-and-optimizations-when-making-a-game/817499) · [DevForum: dust emitter on mobile](https://devforum.roblox.com/t/how-can-i-optimize-a-particle-emitter-in-the-vicinity-that-gives-the-light-volume/3860297) · [DevForum: draw calls vs tris](https://devforum.roblox.com/t/possible-solution-for-bullet-holes-splatter-or-any-other-static-imagery/4056838) · [Sekiro deflect analysis (Game Developer)](https://www.gamedeveloper.com/design/how-i-broke-sekiro-shadows-die-twice) · [Sekiro combat critique (Game Wisdom)](https://game-wisdom.com/critical/breakdown-sekiros-combat-broken) · [Sekiro review (bit-tech)](https://bit-tech.net/reviews/sekiro-shadows-die-twice-review/1/) · [Sekiro posture guide](https://samurai-gamers.com/sekiro-shadows-die-twice/posture-system/) · [Genshin shader for EEVEE (80.lv)](https://80.lv/articles/genshin-impact-character-shader-for-eevee) · [Genshin visuals (VANAS)](https://www.vanas.ca/en/blog/the-incredible-visuals-of-genshin-impact) · [Ghost of Tsushima: Mastering the katana](https://blog.playstation.com/?p=332432) · [GoT stance and parry details (GamingBolt)](https://gamingbolt.com/ghost-of-tsushima-breaks-downs-stances-attack-speed-parrying-and-more-combat-details/amp) · [GoT combat (comicbook.com)](https://comicbook.com/gaming/news/ghost-of-tsushima-combat-details-parrying-special-attacks-stances) · [Sucker Punch animator listing](https://gamedeveloper.com/art/get-a-job-sucker-punch-productions-is-hiring-an-animator-2) · [Riot /dev: League's VFX style guide](https://nexus.leagueoflegends.com/en-us/2017/10/dev-leagues-vfx-style-guide/) · [VFX Apprentice: VFX style guides](https://www.vfxapprentice.com/blog/creating-vfx-style-guides-for-games) · [VFX Apprentice: attack breakdowns](https://www.vfxapprentice.com/courses/attacks-production-level-fx-breakdowns) · [Easy Impact Frames (realtimevfx)](https://realtimevfx.com/t/easy-impact-frames-for-unreal-engine-and-unity/30252) · [Riot VFX updates](https://afkgaming.com/esports/news/behind-the-scenes-of-vfx-updates-in-league-of-legends) · [Ground slash workflow (Udemy)](https://www.udemy.com/course/unity-vfx-stylized-ground-slash/)
