---
tags: [research, characters, abilities, references, starshard]
updated: 2026-10-25
---
# Hero References: Starshard roster

Back to [[Reference Library]] · Starshard Battlegrounds · Doomsday Roster Homage 2026-10-23 · Design Doc

Each Starshard hero is an **original homage** to an Avengers: Doomsday character (cast list in Doomsday Roster Homage 2026-10-23). This note collects references for their abilities and designs from three places:
1. **The film**: concept art by Andy Park, shown by Kevin Feige at Bilibili World. Thor has short hair (an Infinity War-era look), and Doom wears a polished metal mask with a green hooded cloak.
2. **Marvel Rivals** (NetEase, 2024–26): a professional studio animating the same powers for a multiplayer game. It's the closest pro reference for "readable in a chaotic fight".
3. **Roblox battlegrounds games** (TSB, JJS, Superhero Universe Battlegrounds): what Roblox players expect a move to feel like.

**IP rule (from Team Build Prompt):** borrow the *power*, the *role*, the *silhouette class* and one *colour family*. Never borrow a name, logo, emblem, exact costume colour-block or catchphrase.

## How the pros design a hero (Marvel Rivals art team, 80.lv, Oct 2026)
- **Research the hero everywhere first:** comics, then film, games, animation and toys. Keep only the traits that make the hero recognisable *at first glance* (powers, signature prop, silhouette, colour). Starshard already does this with the "resemblance boosts".
- **Pick one anchor and never lose it.** Cyclops keeps the visor on every skin. The face under the visor is still rigged, so skins without it work.
- **Animation order:** idle, run and jump first to set the hero's movement style. Then the skills, which follow that style. Skill animations put function first and borrow comic signature moves.
- **VFX tiers by importance:** basic attack = thin and quiet (so it doesn't distract); mobility = wide and flat; ultimate = huge, with debris and crackle. The tier should be readable in the first second.
- **Ultimate presentation:** charge builds toward the source (the visor), then a black-and-white flash at the peak, then the release. MVP shots end on a freeze frame.
- **Debris is VFX, not physics,** so designers control the rhythm. Use effect quality tiers for low-end devices.
- **Shading:** NPR colour control with PBR highlights, a "2D brushstroke" look. Character light is kept separate from scene light so silhouettes stay clean.

## Film costume design language (SDCC 2026 display, photos checked)
Real Doomsday costumes from the Marvel Studios booth (photos in the [Comics Beat article](https://www.comicsbeat.com/sdcc-26-avengers-doomsday-costumes-are-on-display/)). Take the **design language** (silhouette, materials, how colour is split up), never the emblems.

| Costume | Silhouette and materials | For the homage |
|---|---|---|
| Sam Wilson Captain America | Athletic tactical suit, segmented padded armour on chest and shoulders, tall armoured boots, goggles. Navy base with red/white chest panels | **Aegiswing:** segmented chest plates, tall boots, goggles. Use a *different* colour family and no star or stripes |
| Yelena Belova | Practical one-piece flight suit in muted grey-green with straps, pockets, a utility belt and a back sheath | **Nightwire:** a utilitarian jumpsuit silhouette. Strap and pocket detail sells "spy" without a catsuit |
| Gambit | Long distressed **leather duster** over a dark armoured bodysuit with an angular plum chest plate and knee armour, plus a staff | **Hexcharge:** the long coat (follow-through on every move), a dark under-suit, one accent colour on the chest |
| Cyclops | Navy flight suit with **yellow harness straps** crossing the chest and belt, brown boots, a narrow visor | **Lensflare:** the harness-strap language and the visor anchor. Pick a different colour pair |
| Sue Storm | Light-blue retro jacket with a white yoke, slim trousers, a mod/space-age look | **Prismshade:** a clean retro-futurist cut, pale palette, a soft glassy accent |
| Thor | Black armour with **round metal discs** on the chest, a dark cape lined in red, armoured boots, and a long-handled axe-hammer wrapped in leather | **Stormanvil:** disc studs, dark armour, a heavy cape, a long-hafted weapon. Use a different metal colour and an original weapon head |
| "Latverian witch" (Doom's side) | Floor-length green hooded robe with long sleeves, a **polished gold mask**, gold chain necklaces and a square gold clasp | **Sovereign Null / Null Sentinels:** a hooded floor-length robe with a mirror mask. Use crystal instead of gold and a non-green palette, which is required by the "avoid" rule |

## Readability lessons from Overwatch and TF2
- **Overwatch** (Blizzard, GDC 2016 and 2017): the art style is built for **gameplay readability**, with **exaggerated hero silhouettes** and handcrafted materials. Every new hero was checked for a silhouette **too close to an existing one**. Run that check across all 30 Starshard heroes: line up the black silhouettes side by side.
- **Overwatch's four art pillars** (Petras and Tsang, via Cook & Becker): (1) diverse heroes and places, in proportions and design language too; (2) a hopeful, bright world; (3) **readability** of characters and animation in dense fights; (4) handcrafted, painterly textures, not glossy ones. Each hero gets its own palette *inside* one global palette, and each one's dress, movement and abilities express its personality.
- **One exaggerated proportion per hero:** Reinhardt's giant shoulder pads are a "visual hook" that reads from far away. Give each Starshard hero one oversized feature (Rubblefist's fists, Stormanvil's maul head, Aegiswing's wings).
- **Ability clutter check:** every new ability was checked for visual complexity in play. Set an on-screen effect budget and keep effect hues away from team-colour markers.
- **Overwatch VFX** (Rachel Day): stylised, hand-painted, simple effects that everyone recognises. They don't need to look real.
- **Team Fortress 2** (Valve): **three levels of readability**: colour first, then silhouette, then details. Players must instantly tell who a character is and which way they're facing.

## In code (9)
| Starshard hero | Source | Pro reference (Marvel Rivals kit) | Animation cues | VFX cues |
|---|---|---|---|---|
| **Shieldwright** | Steve Rogers | Sentinel Strike: 2 punches, then a homing shield throw. Living Legend: shield up, deflects. Leading Dash then leap. Super-Soldier Slam: air slam that launches. Energy-saw shield bounces between enemies. Ult Freedom Charge: shield-forward rush that buffs allies | Buckler-up idle at the chest. Shield throw with the whole torso turning, and a catch with recoil. Slam lands knees bent, head down | Thin silver arc trail on the shield. Ring shockwave on the slam. Ricochet sparks on each bounce |
| **Cinderstreak** | Human Torch | Fire Cluster: shotgun burst. Blazing Blast: fire field. Flaming Meteor: dive slam. Pyro Prison: fire wall pen. Plasma Body: flight burst. Ult Inferno Collapse: wide firestorm | Fly-first moveset: hover idle with legs trailing. Dives come in nose first. Throws are two-handed pushes from the chest | Flame trail from the feet when flying. Ground scorch decal on landing. Fields as low-rising flipbook flames (cheap on mobile) |
| **Rubblefist** | The Thing | Rocky Jab · Stone Haymaker · Embattled Leap · Yancy Street Charge (charge that leaves a zone blocking mobility) · passive immune to knockback · Ult Clobberin' Time: launches everyone in front | Heavy: slow windup, very fast strike, long hold on contact. Plant the feet, nothing slides. Shoulders lead every punch | Rock chips and dust per hit. Cracked-ground decal on the leap. Small camera shake only on the haymaker and ult |
| **Prismshade** | Invisible Woman | Orb Projection: heals out and back. Personal Shield on an ally. Force Push/Pull. Psionic Vortex: 4 s suction orb. Passive invisible when not attacking. Ult: field that heals, hides and slows | Calm, upright, hands lead. Push and pull are open-palm, whole-arm gestures. Fade in and out over 0.2 s, not instant | Translucent hex or prism shield shells (Fresnel). Vortex as a spiral beam plus inward particles. Refraction-tinted ult dome |
| **Jadewind** | Shang-Chi | Iron Fist kit as the martial-arts reference (ult Living Chi: faster and stronger punches) | Flowing, connected M1 string with spear spins. Weight shifts from foot to foot, wind-palm counter. **No rings** (removed on purpose) | Jade wind ribbons following the spear arc. Soft palm burst |
| **Talonix** | Shuri / Black Panther | Spear Throw marks the target. Spirit Rend dash resets on marked targets. Panther Pounce. Wall-running passive. Ult Bast's Descent: summoned panther pounce that marks | Low, crouched, animal pounce poses. The dash goes *through* the target and turns. Wall-run lean | Purple-violet kinetic glow lines on contact (avoid the exact Wakandan look). Claw-mark slash flipbooks |
| **Ferrovane** | Magneto | Iron Volley (metal shards) · Metal Bulwark (shield an ally) · Magnetic Descent (slow fall) · Mag-Cannon · Metallic Curtain: deflecting shield for about 3 s · Ult Meteor M: gathers metal into a meteor and slams it (players found it weak on impact, which is a lesson) | Hover idle a few studs up. Arms conduct the metal like an orchestra. Robes or cape drift on wind | Debris ring lifting around him, then firing (resemblance boost). **Make the impact bigger than Rivals did:** freeze-frame, flash, dust ring |
| **Hexcharge** | Gambit | Charged throws, staff, coat | Card-fan flourish before the 3-chip throw. Staff vault dodge. Coat follow-through | Charged chips glow brighter before release. Small pop explosions in sequence |
| **Skipstep** | Nightcrawler | Teleport strikes | Pose, vanish, appear behind, strike. Hold the vanish pose 1–2 frames for readability | Puff of indigo smoke (avoid the exact sulphur look) at both ends of the teleport |

## Next to build (top 10 by popularity)
| Starshard hero | Source | Pro reference | Animation cues | VFX cues |
|---|---|---|---|---|
| **Stormanvil** | Thor | Mjolnir Bash, Q: leap up then smite the ground. Thorforce resource builds into an Awakened state. Ult God of Thunder: fly up, slam down | Maul throw and recall as a 2-press skill (it hits going out and coming back). Big-air slam: arms overhead at the top, held 3–4 frames before the drop | Lightning bolts from the sky on the slam. Electric arcs along the maul trail. White-blue flash frame on impact |
| **Aegiswing** | Sam Wilson / Captain America | Cap kit (shield) plus Falcon flight | Wing-wrap guard (wings fold in front as the block pose). High-angle dive kick | Feather-shaped streaks. A shield that ricochets between 3 targets |
| **Hoaxlight** | Loki | Doppelganger illusions · Devious Exchange (swap places with an illusion) · Ult God of Mischief: shapeshift into an enemy hero and copy their kit | Theatrical: bows, flourishes, a dagger twirl. The decoy and the real one move a few frames out of sync | Decoys pop into gold-green sparkles when hit. Swap-places flash |
| **Stretchwise** | Mister Fantastic | Stretch Punch · Distended Grip (grab) · Flexible Elongation: dash to a target with a shield · Reflexive Rubber (absorb) · Ult Brainiac Bounce: jump-slam, re-jump on hit | **R6 can't stretch a limb**, so fake it: scale a limb mesh in a SurfaceAppearance clone, or use a beam "arm" between hand attachments. Slingshot dash (pull back, launch) | Elastic squash on landing (scale the root on the bounce). Rubbery "boing" ring |
| **Lensflare** | Cyclops | (Marvel Rivals, Season 8.5, June 2026) Optic Blast: quick burst · Concussive Beam: continuous beam that **refracts between enemies and walls** · Propulsion Burst: pushes self and target apart, slows · Optic Ascent: launch up · Ricochet Force: beam that diffracts off terrain and tracks targets · passive Kinetic Hover: slow fall while beaming · Ult **Ruby Rage**: visor off, sweeping beam that breaks barriers and leaves exploding energy. VFX tiers: basic = thin quiet beam, mobility = wide flat beam, ult = huge beam with debris and crackle | Visor-tap charge. The body braces backwards against beam recoil | Charge builds at the visor, a black-and-white flash at the peak, then release (the Rivals ult recipe). Bank shot off walls |
| **Nightwire** | Yelena / Black Widow | Black Widow ult Electro-Plasma Explosion: blast that leaves slowing plasma | Acrobatic flip over the target. Wire pull that yanks the target in | Thin taut wire beam. Electric sparks on contact |
| **Frostgrip** | Bucky | Winter Soldier ult Kraken Impact: bionic-arm slam that executes low-HP enemies and resets | Heavy arm-catch counter (grab a projectile, throw it back). The metal arm leads every heavy hit | Frost cracks on the ender. Ice mist on the slam |
| **Tinyquake** | Ant-Man | Shrink and grow | Shrink as a dodge (gone under hits for 0.3 s). Giant stomp ult | Camera tilts up at a giant shadow. Dust ring on each stomp |
| **Sunward** | Sentry | Golden flying powerhouse with a dark side | Calm hover. Sunburst ground-pound | Two palettes (gold, and a calm Sunhush). God-ray beams |
| **Thoughtwell** | Professor X | Support | Two fingers to the temple. Still body, moving energy | Psychic ripple rings. A soft purple screen tint on the target |

## Rest of the roster (11–21 in the build order)
Pro-kit data only exists for Namor (Marvel Rivals). The others are motion ideas from each source character's signature powers.

| Starshard hero | Source | Signature to borrow (motion and power only) | Animation cues | VFX cues |
|---|---|---|---|---|
| **Brawnsage** | Beast | Acrobatic brute: four-limb lope, ceiling and wall bounces, a scholarly calm between bursts | Knuckle-run cycle. Big leaps with all four limbs reaching | Dust puffs on each landing. A soft blue-grey trail on leaps |
| **Facet** | Mystique | Shapeshifting infiltrator, acrobatic kicks | Spinning kick strings. A morph pose (body ripples) | Scale-shimmer dissolve on the morph. Avoid blue skin with yellow eyes |
| **Hardline** | U.S. Agent | Hard-hitting soldier with a shield, brutal and direct | Heavier and less graceful than Shieldwright: stomps, shield bashes | Sparks and dents. Muted palette (no stars or stripes) |
| **Grizzlehold** | Red Guardian | Old-school super-soldier strongman, bear-hug grapples | Wind-up haymakers, grab-and-slam | Ground-crack rings. Avoid the red star |
| **Flicker** | Ghost | Phasing in and out, passes through attacks | Pose, phase (2–3 frame flicker), reappear mid-strike | Glitch or flicker copies, chromatic offset on the phase |
| **Summit** | M'Baku | Mountain-tribe warrior with a heavy staff or club | Rooted, wide stance, staff sweeps | Stone and wood chips. A gorilla-pound buff stance (original) |
| **Tidecrown** | Namor | (Marvel Rivals) Trident of Neptune projectile primary · Ult Horn of Proteus: calls Giganto, who stomps and blocks escape | Ankle-wing hover. A trident throw with full-body extension | Water spirals, splash rings, a summoned sea-beast silhouette (original creature) |
| **Skyriven** | Falcon (Joaquín Torres) | Wing flight, aerial strafing, swooping kicks | Banking turns, dive-and-pull-up | Feather-shard streaks (differ from Aegiswing's colour family) |
| **Sprout** | Cassie Lang | Size-shift, cheerful hero | Grow pop (squash, then stretch overshoot), shrink dodge | Particle "pixel" shrink effect |
| **Tidehook** | Namora (not in the confirmed cast) | Water fighter, hook-and-pull | Grapple-pull animations | Water-chain beam |
| **Rally** | Peggy Carter (not in the confirmed cast) | Tactical leader, buffs allies | Commanding gestures, a signal-flare throw | Flare light, a rally-banner aura |

Both off-cast heroes (Tidehook, Rally) can stay as originals, but they don't serve the "resemble Doomsday" goal.

## Raid boss: Sovereign Null (Doctor Doom)
- **Film:** a polished metal mask and a green hooded cloak. The headline beat is Doom stopping Thor's weapon with one hand.
- **Original take:** hood and cloak over crystal armour, with a faceless mirror visor. A "catch" phase grabs the first player Surge and throws it back as a telegraphed AoE (the beat, not the costume). Rune circles plus shard drones.
- **Animation:** slow, regal, minimal movement. Every big move gets a 1 s+ telegraph (raid readability).

## Roblox battlegrounds conventions (what players expect)
- **TSB:** a 4-hit M1. Hit 4 launches or downslams. Ragdoll is the hard state, with a ragdoll cancel once every 30 s. Knockback direction is set per move. Wall combos trigger a character-specific cinematic.
- **JJS** (Tze's Shenanigans, 21 characters, peak about 338k players): every ability is one of 5 attack types (melee, bullet, explosion, swarm, domain), and counters only beat specific types. That's a clean counter design for Starshard.
- **Superhero Universe Battlegrounds** (Shoaku Games, 33M visits): a Marvel/DC-style roster. Check its moves for what's already common.

## Sources
[Designing Overwatch (Cook & Becker)](https://www.cookandbecker.com/en/article/378/designing-overwatch.html) · [Overwatch heroes GDC 2016 (Mei)](https://gamedeveloper.com/art/video-designing-and-animating-the-heroes-of-i-overwatch-i-) · [The Art of Overwatch (GDC 2017)](https://gdcvault.com/play/1024268/The-Art-of-Overwatch-Evolving) · [TF2 vs Overwatch art (80.lv)](https://80.lv/articles/comparing-team-fortress-2-and-overwatch-art-direction) · [Rachel Day (VFX Voice)](https://vfxvoice.com/rachel-day-the-game-changing-gamemaker-behind-overwatch/) · [Valve: art for gameplay](https://www.gamedeveloper.com/art/in-depth-how-valve-makes-art-to-enhance-gameplay) · [80.lv: Marvel Rivals art and VFX pipeline](https://80.lv/articles/inside-marvel-rivals-character-art-vfx-destruction-pipeline) · [Marvel Rivals ultimates list](https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do) · [Human Torch kit](https://gamerblurb.com/articles/marvel-rivals-human-torch-guide-season-3) · [Invisible Woman kit](https://gamerblurb.com/articles/marvel-rivals-invisible-woman-guide-season-3) · [Black Panther kit](https://gamerblurb.com/articles/marvel-rivals-black-panther-guide-season-3) · [Captain America kit](https://gamerblurb.com/articles/marvel-rivals-captain-america-guide-season-3) · [The Thing kit](https://esports.gg/news/marvel-rivals/all-abilities-for-the-thing-in-marvel-rivals) · [Mister Fantastic kit](https://mp1st.com/news/marvel-rivals-season-1-mr-fantastic-invisible-woman-abilities-explained) · [Thor kit](https://videogamer.com/guides/marvel-rivals-tier-list) · [Magneto kit (MP1st)](https://mp1st.com/news/marvel-rivals-heroes-guide-all-characters-and-abilities-from-alpha-listed) · [Loki kit (Gfinity)](https://www.gfinityesports.com/article/marvel-rivals-how-to-play-as-loki) · [Cyclops kit (allthings.how)](https://allthings.how/cyclops-abilities-in-marvel-rivals-full-kit-and-how-to-play/) · [Cyclops (Liquipedia)](https://liquipedia.net/marvelrivals/Cyclops) · [Team-ups (esports.gg)](https://esports.gg/guides/marvel-rivals/all-marvel-rivals-team-up-abilities-explained) · [Doomsday concept art](https://tribune.com.pk/story/2617805/marvel-unveils-doomsday-concept-art-featuring-doctor-doom-loki-and-returning-x-men-characters?amp=1) · [Thor and Namor looks](https://www.superherohype.com/?p=628948) · [TSB combat guide](https://games.gg/it/roblox/guides/guida-al-combattimento-di-the-strongest-battlegrounds/) · [JJS guide](https://games.gg/roblox/guides/jujutsu-shenanigans-beginners-guide/) · [JJS player peak](https://rowatcher.com/news/jujutsu-shenanigans-surges-past-338k-peak-players-after-disaster-plants-update) · [Superhero Universe Battlegrounds](https://robloxden.com/game-codes/superhero-universe-battlegrounds)
