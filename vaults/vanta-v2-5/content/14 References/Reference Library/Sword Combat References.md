---
tags: [reference, sword, combat, game-feel, general]
updated: 2026-10-25
---
# Sword combat references

Back to [[Reference Library]] · Samurai Game · Directional Combat System · Combat References · [[VFX Recipes]]

Katana and sword-combat design for **any** sword game. Samurai Game (Vain) is the worked example.

## Ghost of Tsushima: how Sucker Punch made katana combat
From co-founder Chris Zimmerman's PlayStation Blog post (June 2020). Applied to Samurai Game (Vain).

- **Three goals:** speed, sharpness, precision.
- **Real speed is too fast.** Every attack was motion-captured at real speed, and players couldn't react: human visual reaction is **about 0.3 s**. The fix wasn't slowing everything down. **Only the first hit of an enemy string has to be slow enough to react to.** The follow-ups can be fast. A 5-hit enemy combo has a slow opener and quick follow-ups.
- **Overlapping enemies:** one attacks while another winds up, so the player barely has time for each hit.
- **Sharp means lethal both ways.** A handful of cuts kills even the toughest enemy, and enemies are as lethal as the player under the same rules. Inflating enemy HP made the sword feel dull. Fights stay long because enemies **block, parry and dodge**, not because they're spongy.
- **Cancels:** slow, heavy attacks can be **cancelled at any point** into defence. Quick attacks just happen quickly. Responsiveness beats physical accuracy.
- **Block → parry → perfect parry:** hold to block. Press just before contact to parry (the attacker spins past, open, and you gain Resolve). Press exactly at contact for a perfect parry (stun, a special counter, more Resolve).
- **Stances** switch any time, and each one beats certain enemy types (Stone vs swordsmen, Water vs shields). This is the same idea as JJS's 5 attack types.

### Ghost of Tsushima: the standoff (quick-draw duel)
- **Input:** hold to ready the sword, **release the moment the enemy commits** to a one-hit kill. Enemies **fake out**; the tell is the **feet** moving. Upgrades chain standoff kills through up to 5 enemies.
- **Why it works:** it's the samurai-film trope where *drawing the blade* carries huge narrative weight, and it reinforces the honourable, face-to-face identity.
- **For Vain:** an opening "standoff" for duels or gang fights using the existing E-draw and saya system. Hold E (sheathed, hand on the hilt) → release on the enemy's real strike (foot tell) → an iaidō draw-cut clip. Fake-out tells are animated on the feet and torso, not the arms. The server checks the release timing with a ping allowance.

## Ink-brush slash VFX (any samurai or ink style)
- Build the slash as a **sweep mesh** (a flat curved cylinder strip with a panning texture) or an animation trail. Trails are layered noises masked together (realtimevfx).
- The **sumi-e look comes from the texture:** rich blacks, soft blurry edges, a dry-brush break-up in the mask, plus **ink-spatter particles** at the blade tip. Make the brush-stroke texture in Photopea or Krita, or render it in Blender ([[Blender Mega Prompts]] prompt 3).
- Pair it with the ink-wash ronin reference already in Samurai and the "empty blade" brand.

## Sekiro: posture and deflect (FromSoftware)
- **Posture replaces chip damage:** hitting and **deflecting** fill the enemy's Posture bar. When it breaks, a finishing Deathblow opens. Health still exists, but posture leads.
- **Deflect pays more than block:** a timed deflect costs you nothing and builds the most enemy posture. Plain blocking is safe but builds posture on *you*. That pushes players out of attack-spam into **rhythmic back-and-forth**.
- **Bosses regain posture fast,** so you can't poke and back off. The pressure keeps fights moving.
- **Mashing guard doesn't deflect:** the timing window is the skill.
- Critique: it works best against humanoids; monster fights fight the system. Vain's duelists and townsfolk are human, which fits.

### For Vain (🟡 proposed, ask Vanta)
1. Enemy opener ≥ **0.3 s plus a ping allowance** (about 0.4–0.5 s on Roblox). Follow-ups can be 0.15–0.2 s.
2. **3–4 clean hits** kill, for players and NPCs alike. Townsfolk AI and duelists defend instead of having big HP.
3. Heavy attacks cancel into block or parry on any frame. Light attacks commit.
4. Two-tier parry: parry (spin-past plus resource) and perfect parry (stun plus counter clip). The **server checks the timing with a latency allowance**.
5. Stances or styles, each strong against one enemy type (katana vs spear vs naginata from the existing weapon set).
6. **Posture bar** (Sekiro): perfect parries build enemy posture the most, blocking builds your own, and a full bar opens a finisher clip. Duelist bosses regain posture quickly.
7. Real-footage reference stays the source (Katori Shintō-ryū, iaidō…), matching the Dokkōdō approach Vanta approved.

## Sources
[GoT standoff guide (Gfinity)](https://www.gfinityesports.com/article/ghost-of-tsushima-standoff-guide-duel-one-on-one-ps4) · [Mastering standoffs (Prima)](https://primagames.com/tips/how-master-standoffs-ghost-tsushima) · [GoT design analysis (Game Developer)](https://www.gamedeveloper.com/game-platforms/ghost-of-tsushima-design-analysis) · [GoT combat wiki](https://ghostoftsushima.wiki.fextralife.com/Combat) · [realtimevfx: sword slash](https://realtimevfx.com/t/sword-slash-help/9407) · [Softimage sumi-e effect](https://download.autodesk.com/global/docs/softimage2014/en_us/files/fxpresets113.htm) · [Photoshop sword slash trail](https://photoshopgurus.com/forum/threads/creating-sword-slash-trail.36909) · [DevForum: how to create VFX](https://devforum.roblox.com/t/how-to-create-vfx/4029502) · [DevForum: explosion VFX help](https://devforum.roblox.com/t/explosion-vfx-help/4079170) · [realtimevfx: getting started with flipbooks](https://realtimevfx.com/t/how-to-get-started-with-making-flipbooks-for-game-vfx/28344) · [SomeoneSae Roblox VFX portfolio](https://www.someonesae.dedyn.io) · [DevForum: performance considerations](https://devforum.roblox.com/t/performance-considerations-improvements-and-optimizations-when-making-a-game/817499) · [DevForum: dust emitter on mobile](https://devforum.roblox.com/t/how-can-i-optimize-a-particle-emitter-in-the-vicinity-that-gives-the-light-volume/3860297) · [DevForum: draw calls vs tris](https://devforum.roblox.com/t/possible-solution-for-bullet-holes-splatter-or-any-other-static-imagery/4056838) · [Sekiro deflect analysis (Game Developer)](https://www.gamedeveloper.com/design/how-i-broke-sekiro-shadows-die-twice) · [Sekiro combat critique (Game Wisdom)](https://game-wisdom.com/critical/breakdown-sekiros-combat-broken) · [Sekiro review (bit-tech)](https://bit-tech.net/reviews/sekiro-shadows-die-twice-review/1/) · [Sekiro posture guide](https://samurai-gamers.com/sekiro-shadows-die-twice/posture-system/) · [Genshin shader for EEVEE (80.lv)](https://80.lv/articles/genshin-impact-character-shader-for-eevee) · [Genshin visuals (VANAS)](https://www.vanas.ca/en/blog/the-incredible-visuals-of-genshin-impact) · [Ghost of Tsushima: Mastering the katana](https://blog.playstation.com/?p=332432) · [GoT stance and parry details (GamingBolt)](https://gamingbolt.com/ghost-of-tsushima-breaks-downs-stances-attack-speed-parrying-and-more-combat-details/amp) · [GoT combat (comicbook.com)](https://comicbook.com/gaming/news/ghost-of-tsushima-combat-details-parrying-special-attacks-stances) · [Sucker Punch animator listing](https://gamedeveloper.com/art/get-a-job-sucker-punch-productions-is-hiring-an-animator-2) · [Riot /dev: League's VFX style guide](https://nexus.leagueoflegends.com/en-us/2017/10/dev-leagues-vfx-style-guide/) · [VFX Apprentice: VFX style guides](https://www.vfxapprentice.com/blog/creating-vfx-style-guides-for-games) · [VFX Apprentice: attack breakdowns](https://www.vfxapprentice.com/courses/attacks-production-level-fx-breakdowns) · [Easy Impact Frames (realtimevfx)](https://realtimevfx.com/t/easy-impact-frames-for-unreal-engine-and-unity/30252) · [Riot VFX updates](https://afkgaming.com/esports/news/behind-the-scenes-of-vfx-updates-in-league-of-legends) · [Ground slash workflow (Udemy)](https://www.udemy.com/course/unity-vfx-stylized-ground-slash/)
