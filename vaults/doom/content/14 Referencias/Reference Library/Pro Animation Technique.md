---
tags: [research, animation, combat, game-feel]
updated: 2026-10-25
---
# Pro animation technique for combat

Back to [[Reference Library]] · [[animator]] · [[Eclipse Animation Prompt]] · [[Vanta Studio Methods|Vanta Studio Methods]]

How professional studios make attacks read and hit hard, turned into rules for R6 at 60 fps in Blender and Eclipse. Sources are at the bottom. Where a source gave no numbers, the numbers here are **starting values to tune**, marked 🟡.

## 0. The five fundamentals of game animation (Jonathan Cooper, *Game Anim*)
The industry textbook (2nd edition, 2021). Each fundamental is a check before shipping a clip:
| Fundamental | Means | Check in Roblox |
|---|---|---|
| **Feel** | Response, inertia and momentum, visual feedback | The move starts within 1–2 frames of input (anticipation lives *after* the first frame, not before it) |
| **Fluidity** | Blending and transitions, seamless cycles, settling | Clips blend cleanly through AnimationTrack fade times. Idles and runs loop without a pop. Poses settle instead of freezing |
| **Readability** | Posing for game cameras, silhouettes, centre of mass and balance | Judge poses from the third-person camera. The torso stays over the feet |
| **Context** | How the move fits the game's story and situation | The samurai moves like a trained swordsman, a Starshard hero like their source's style |
| **Elegance** | An efficient animation system | Fewer, reusable clips. Additive layers instead of duplicates. Markers drive VFX and sound |

Dan Root's YouTube series explains these fundamentals with examples (reviewed on gameanim.com).

## 0b. The 12 principles on an R6 rig
From Disney's *The Illusion of Life* (Thomas & Johnston, 1981), the foundation every studio teaches:
| Principle | On R6 (6 rigid parts) |
|---|---|
| Squash & stretch | Limbs can't deform, so squash the **whole body**: a crouch before jumps, a deep knee bend on landings, scaling a SurfaceAppearance clone or VFX for stretch |
| Anticipation | A small counter-move before every action (1 frame is enough for player moves) |
| Staging | One clear action at a time, readable from the gameplay camera |
| Straight-ahead vs pose-to-pose | Pose-to-pose for combat (blocking on stepped). Straight-ahead for chaotic bits (capes via Wiggle Bones) |
| Follow-through & overlap | Arms trail the torso 1–2 frames, the head 1 frame, weapons and accessories 1–2 frames |
| Slow in & slow out | Ease out of anticipation, a **sharp** ease into contact, slow settle |
| Arcs | Fist, weapon tip and head travel in curves (QuickPath RKNZ) |
| Secondary action | Off-hand gestures, a head turn, a cape flick that support the main move |
| Timing | Frame counts carry weight: heavy = long windup and long hold, light = snappy |
| Exaggeration | Over-rotate the torso, over-extend the reach. Roblox's far camera needs ~30% more than film |
| Solid drawing → solid posing | Weight over the feet, no twinning (left and right never mirror exactly) |
| Appeal | Each hero has a recognisable "move personality" (Vi boxes, Loki flourishes) |

## 1. The attack has three parts
| Part | What it does | Rule |
|---|---|---|
| **Startup / anticipation** | Telegraphs the move and builds power | Even **one frame** of anticipation makes a move readable (Skullgirls, GDC). Player moves get short anticipation; enemy and boss moves get long, honest tells |
| **Active / contact** | The hit | Fast in, then **stop abruptly** on contact, then hold. Add a **one-frame overshoot** past the target, then pull back (Skullgirls) |
| **Recovery / follow-through** | Sells weight and sets the punish window | The fist retracts **slowly** and relaxes. Big arcs and heavy follow-through (God of War) |

🟡 Starting frame data at 60 fps (Dokkōdō timing from Samurai Game for a sense of scale):
| Move | Startup | Active | Recovery | Hitstop on hit |
|---|---|---|---|---|
| M1 jab | 4–6 f | 2–3 f | 10–14 f | 3–4 f |
| M1 ender (launch or downslam) | 8–12 f | 3–4 f | 18–24 f | 6–8 f |
| Heavy or skill | 14–20 f | 4–6 f | 20–30 f | 8–10 f |
| Ultimate | 30–60 f (with cinematic) | — | — | 12–20 f + flash |
| Boss telegraph | ≥ 60 f (1 s+) | — | — | — |

Write the frame data per move in the hero's spec. It's how animator, designer and VFX stay in sync (Gnomon frame-data workflow).

## 2. Readability
- **Silhouette first.** For fast characters, silhouette is the main tool (Skullgirls). R6 has six rigid boxes, so judge every key pose as a **solid black silhouette at gameplay camera distance** (Roblox's camera sits far back).
- **Favour the keys.** With few frames, spend them on the important poses and hold those. Use 1–2 frame snaps between holds.
- **Break the body.** Over-rotate the torso, over-extend the reach. Players don't notice the break at speed, but they feel the power.
- **One hero, one movement style.** Animate idle, run and jump first, then make every skill match them (Marvel Rivals).

### Skinned (bendy) R6 rigs, e.g. the Samurai's Starter Blocky Rig
- Roblox **bones only support translation and rotation**. Bone **scale is discarded** on import, and Blender **Bendy Bones** lose their deformation, so stretch can't be keyed directly on a bone (open [feature request](https://devforum.roblox.com/t/feature-request-bone-scaling-deformation-support/4761420), 2026).
- **Workaround that works:** squash and stretch through **bone translation**. Put extra bones at each end of a limb segment and **move them apart or together** (the "cube with 2 bones" trick from the [skinned MeshParts launch thread](https://devforum.roblox.com/t/skinned-meshparts-are-live/831011)). Keyed translation survives export, so smear-stretch on a fist or blade is possible on skinned rigs.
- `Bone.Transform` can also be driven from script for procedural squash on landing. Bones match animation tracks by name.

### Why R6 for combat (DevForum consensus)
Bigger, more predictable hitboxes (R15's are "odd" and less reliable), much less work per custom animation (6 parts vs 15), cleaner silhouettes with no odd elbow and knee bends, and the classic battlegrounds look players expect. These are forum opinions, but they match Vanta's ✅ R6 default ([thread](https://devforum.roblox.com/t/is-r6-even-worth-using-at-all/432833?page=2), [thread](https://devforum.roblox.com/t/should-i-switch-to-a-r15-rig/522664)).

## 3. Smears and "on twos" on a rigid rig
- R6 limbs can't stretch, so fake smears with **a one-frame overshoot plus a Trail or Beam** (a VFX smear). Spider-Verse used *multiples*, several copies of the limb along the arc. In Roblox, spawn 2–3 fading ghost copies of the arm for 1 frame.
- **Animate on twos for anime snap:** key every 2 frames at 60 fps with **Constant interpolation** (Blender Dope Sheet → T → Constant), so it reads as 30 fps and sticky. Use ones (smooth) for the moment you want to feel fluid. Spider-Verse switched between ones and twos per character and per shot. A 2-frame hold goes unnoticed; a 3-frame hold starts to show.
- **Check the stepping survives export.** If Roblox smooths it, bake every frame as an explicit key before export.
- Guilty Gear Xrd (Arc System Works, GDC 2015) built 3D characters but animated them **like 2D drawings**: each frame a hand-tuned pose, no computer in-betweens, and poses adjusted per camera angle. Use this for ultimate cutscenes, where the camera is fixed.

## 4. Impact (the "juice" stack)
Layer these on the contact frame. Each is cheap, and together they make the hit:
1. **Hitstop:** freeze both attacker and target on the first hit frame (God of War: the target snaps to the hit pose, both hold). In Roblox, `AnimationTrack:AdjustSpeed(0)` on both tracks for N frames, then `AdjustSpeed(1)`. Longer for heavy and blunt hits (Monster Hunter).
2. **Hit reaction:** big pose change, flips, juggles. Vary the reaction by target state (stunned, airborne) without extra inputs (Capcom).
3. **Sound:** low-end thump plus high-frequency crack, with pitch variation (God of War axe).
4. **Camera:** in multiplayer **keep shake small**. God of War cut shake a lot and leaned on audio and animation. Shake on heavies and ultimates only, and make it a setting.
5. **Impact frame:** a full-screen black-and-white or inverted ImageLabel for 1–3 frames, on ultimates and finishers only. Real-time impact frames aren't possible, so script them (DevForum).
6. **Colour pop:** saturate or desaturate the screen for a split second on crits and kills.
7. **VFX tiers:** basic = thin and quiet, mobility = wide and flat, ultimate = huge with debris (Marvel Rivals).
8. **Rumble:** HapticService, short, heavies only.

### Sound layers for a hit (film and game SFX practice)
Build every hit from 3–4 layers, triggered on the `Hit` marker:
1. **Whoosh** on `Trail` (the swing), with pitch scaled to the weapon's speed.
2. **Body**: a punchy mid "kick-drum" impact (leather, meat-slap or bat sources are common in film).
3. **Low end**: a sub thump for weight on heavies.
4. **High transient / sparkle**: a sharp crack at the front, plus a short shimmer for magic or elemental hits.
Plus an optional grunt from the attacker, and debris or break sounds on environment hits. Vary the pitch ±5–10% per play. Exaggerated beats accurate: the sound sells the *emotion* of the hit.

### Camera shake done right (trauma model)
- From Squirrel Eiserloh's GDC talk: each hit adds **trauma** (0–1), which decays over time. **Shake = trauma²** (so small hits barely shake and big ones really do), driven by **Perlin noise**, not random jitter, so it's smooth.
- Make weak / strong / critical presets. Never let two shakes fight. The camera must always **return home**.
- Uncharted 3 keys additive camera-shake layers to the player's animations. On Roblox, fire them from markers.
- Multiplayer battlegrounds keep it small (see "Camera" in the impact stack above). RbxCameraShaker in [[Tools & Plugins]] already uses this kind of model.

### Impact frames the Roblox way (DevForum)
Real-time impact frames aren't possible, so they're scripted, fired from the server-validated hit:
1. **Plan the frame count first:** 2–3 frames, under 0.5 s total.
2. **Make the images:** screenshot the hit pose, then in **Photopea** (free) desaturate → Filter Gallery → Sketch → Torn Edges → invert if needed. Or draw them in **Krita**.
3. A full-screen **ImageLabel** in a ScreenGui (high ZIndex, hidden). The client flashes each frame on the hit event.
4. During the flash: **ColorCorrection** (high saturation or greyscale, or the Lighting swapped to black or white), a **white Highlight** on the caster, and **speedline particles**.
5. Highlight and ColorCorrection only hit characters, not particles, so put the particles on the ImageLabel layer if they need to match.
6. Restore lighting, tween the overlay out. Avoid ViewportFrames for this (they lag).

### Hit reactions: a tiered set
| Tier | When | Clip | Reference |
|---|---|---|---|
| **Flinch** (light) | M1 hits 1–3 | Short additive upper-body clip, so the legs keep moving (masked layer) | Smash Bros: medium flinch ≥ 12 f of hitstun |
| **Heavy flinch** | Heavies, skills | Full-body, a step back | Smash: heavy flinch ≥ 21 f of hitstun |
| **Stagger** | Before a knockdown | Wobbly 0.3–0.5 s state that sells "about to fall" | Killer Instinct, MKXL, DOA |
| **Launch / knockdown** | M1 ender, ultimates | Tumble → ground idle → get-up (or ragdoll, TSB) | Directional knockdown sets |

**Direction:** take the dot product of the attacker direction with the victim's forward vector (front vs back), then with its right vector (left vs right). That gives 4–8 directions plus a centre, and you play the matching reaction. R6 needs only 4 per tier: front, back, left, right.

## 5. Ultimate cutscene recipe
From Marvel Rivals' Cyclops showcase and the TSB wall-combo cinematic:
1. Charge builds toward the source (the hands, the visor, the weapon). Camera pushes in.
2. **Black-and-white flash at the peak**, 1–3 frames.
3. Release: wide shot, big VFX, debris as VFX (not physics).
4. End on a **freeze frame** and hold it for 0.3–0.5 s 🟡, then return to gameplay.
5. Keep it under 3 s 🟡 in a battlegrounds game. Other players are still fighting.

## 6. Workflow that matches the pros
1. **Reference footage** (real martial arts for the samurai, film and pro games for heroes). Rotoscope the big body masses first, then refine.
2. **Block** key poses on stepped interpolation, then judge the silhouettes.
3. **Breakdowns** on arcs, then **spline** only where you want fluid motion.
4. **Polish:** overshoot, follow-through on accessories (capes, hair, coat tails).
5. **Markers** for VFX, sound and hitstop (`Windup`, `Hit`, `Release`, `End`).
6. Test **in game at 60 fps** with the real camera. Animation alone can't judge hitstop.

## Watch next (professional talks)
| Video | Why |
|---|---|
| [Mike Jungbluth – Anatomy of a Hit Reaction](https://www.youtube.com/watch?v=PSm4MZsDgJA) | Every way to show impact, and how the genre changes the emphasis |
| [Breaking Down Attack Animations](https://www.youtube.com/watch?v=LewXWM7HDd8) | Lead-in, attack, follow-through, and telegraphing vs real martial arts |
| [Combat Animation for Games](https://www.youtube.com/watch?v=_16xRLLD3WI) | Professional combat workflow |
| [Dynamic Combat Animation – Arthur Munoz](https://www.youtube.com/watch?v=wCbrnnVDwVg) | 15+ years in game combat animation |
| [Animate combat like a League of Legends animator](https://www.youtube.com/watch?v=auo09Wbcyjc) | Stylised attacks from blocking to polish (closest to battlegrounds) |
| [Anticipation – 12 Principles in Games](https://www.youtube.com/watch?v=28s1Hv3Zqlo) | Anticipation tied to gameplay (Sekiro) |
| [Natasha Krinsky – Animating sword fights](https://www.youtube.com/watch?v=IhJor3glwYo) | Timing, weight, readable sword action (samurai) |
| [Alan Becker – Perfect fight scene](https://www.youtube.com/watch?v=5rH6TfPPEds) | Choreography for cutscenes |
| [Guilty Gear Xrd GDC talk](https://gdcvault.com/play/1022031/GuiltyGearXrd-s-Art-Style-The) | 3D animated as 2D (members-only page) |

## Sources
[Game Anim, 2nd ed. (Routledge)](https://www.routledge.com/Game-Anim-Video-Game-Animation-Explained/Cooper/p/book/9780367707651) · [gameanim.com: five fundamentals series](https://www.gameanim.com/?p=52801) · [Five fundamentals summary](https://blogs.ulster.ac.uk/adambell/?p=669) · [Skullgirls GDC tips (80.lv)](https://80.lv/articles/tips-on-making-fluid-and-powerful-animations) · [GDC: Powerful and Effective Animation](https://gdcvault.com/play/1021656/Powerful-and-Effective-Animation-for) · [Gnomon: Animating stylized attacks](https://ilm.thegnomonworkshop.com/blog/animating-stylized-attacks-in-maya/) · [God of War combat (PlayStation Blog)](https://blog.playstation.com/?p=370399) · [Hit-stop research paper](https://www.scitepress.org/Papers/2024/124614/124614.pdf) · [Marvel Rivals pipeline (80.lv)](https://80.lv/articles/inside-marvel-rivals-character-art-vfx-destruction-pipeline) · [Guilty Gear Xrd talk](https://www.arcsystemworks.com/guilty-gear-xrd-art-talk-at-game-developers-conference-2015/) · [Spider-Verse styles](https://www.sessions.edu/notes-on-design/illustration-art-styles-utilized-in-spider-man-across-the-spider-verse/) · [Smear frame](https://en.wikipedia.org/wiki/Smear_frame) · [DevForum: impactful hits](https://devforum.roblox.com/t/how-do-i-make-my-rpg-game-hit-effects-more-impactfull/4523869) · [DevForum: impact frames](https://devforum.roblox.com/t/advanced-impact-frames/2468478) · [SmartSound: layering impacts](https://cloud.smartsound.com/blog/sound-effects-for-impacts/) · [Punch SFX for fight scenes (Pixflow)](https://pixflow.net/blog/punch-impact-sound-effects-for-fight-scenes/) · [Trauma-based camera shake (Godot asset)](https://godotengine.org/asset-library/asset/735) · [screen-shake (Perlin + trauma)](https://www.npmjs.com/package/screen-shake) · [The Cameras of Uncharted (GDC)](https://gdcvault.com/play/1015514/The-Cameras-of-Uncharted) · [Unity game-feel primer](https://uhiyama-lab.com/en/notes/unity/unity-game-feel-hit-feedback/) · [Direction-based hit reaction devlog](https://swearsoft.itch.io/jackmclantern/devlog/76709/direction-based-hit-reaction) · [Smash Bros flinch tiers](https://www.ssbwiki.com/Flinching) · [Stagger before knockdown (UFE forum)](https://www.ufe3d.com/forum/viewtopic.php?id=972) · [DevForum: make impact frames](https://devforum.roblox.com/t/how-do-i-make-these-type-of-impact-frames-and-what-programs-do-people-use-to-make/3539568) · [DevForum: hit effect handler](https://devforum.roblox.com/t/hit-effect-handler-how-to-make-a-good-hit-effect-in-5-minutes-mesh-particles/1511337)
