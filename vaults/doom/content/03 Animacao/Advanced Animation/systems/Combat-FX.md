---
title: Combat sound and VFX
date: 2026-10-15
tags: [system, combat, audio, vfx]
---

# Combat sound and VFX

> Slash v3 and impact v3 (2026-10-20) are in the [[VFX Systems|VFX hub]]. The sheet Trail and impact streak described below were removed.

The slash and hit effects, rebuilt on 2026-10-15 in Elden Ring style (realistic medieval, no neon). See [[Combat|Combat]] for the mechanics; nothing about damage, combos or timing changed.

## User decisions (2026-10-15)

- **Your own hits play instantly.** They play the moment your blade's sweep touches a target, on your screen. The server still decides damage. Other players get the effects from the server.
- **Blood:** Elden Ring style, a short dark-red spurt plus a few drops.
- **Trail:** a pale steel streak.
- **Made now, hooked up later:** heavy, charged, block and armor sounds. Light, running and jump attacks are wired for real.
- **Juice:** a subtle flash on the struck enemy, and a small camera shake for the attacker only. No enemy freeze and no knockback (the user didn't pick them).
- **No orange ember burst on flesh.** The user pointed out that's Nightreign's look, not base Elden Ring. Dull sparks only on metal, block and stone.

## What was wrong before

| Problem | Cause | Fix |
|---|---|---|
| Swing sounded late | `task.delay(window[1] − 0.04)`, and the file peaked 0.20 s in | Plays on the clip's `SwingStart` marker; the new sounds peak 42–61 ms in, on the blade's speed peak |
| Jump attack swing played in the air | Fixed delay while the sword was held up | The marker only fires once the clip resumes at the release |
| Your own hit sound was late online | It waited for the server's `HitFX` (a full round trip) | Played on contact; the server sends `HitFX` to everyone except the attacker |
| Other players never heard swings | Client-only sound | New `SwingFX` remote: the attacker reports SwingStart once per attack, and the server relays it to others |
| Every swing sounded the same | One file, ±5 % pitch | Per-attack sounds, round-robin takes, ±3 % pitch, ±8 % volume |
| Blood looked like sparkles | Sparkle texture | Blender-rendered blood flipbook + drops |
| No trail | — | Two Trails on the blade (base + highlight), on only between SwingStart and SwingEnd |
| Hitting 2 targets doubled the impact | Every hit played the full sound | Extra targets in the same swing get the short hit sound at 55 % volume, and smaller blood, no flash |

## Timing: KeyframeMarkers

Measured in Blender from the blade-tip speed (60 fps):
- **SwingStart:** a frame before the speed passes 30 % of its peak.
- **Impact:** the peak.
- **SwingEnd:** a frame after the speed drops back under 30 %.

| Attack | SwingStart | Impact | SwingEnd | Peak tip speed (studs/s) |
|---|---|---|---|---|
| Light1 | 0.283 | 0.333 | 0.433 | 267 |
| Light2 | 0.233 | 0.283 | 0.383 | 172 |
| Light3 | 0.333 | 0.383 | 0.433 | 315 |
| RunAttack | 0.333 | 0.367 | 0.450 | 276 |
| JumpAttack | 0.233 | 0.267 | 0.317 | 289 |

How to measure (blender-mcp, after opening `SoulslikeAnims.blend` in its own call):

```python
blade = bpy.data.objects["W_Blade"]; arm = bpy.data.objects["R15"]; tip = Vector((0, 0, 3.235))
arm.animation_data.action = bpy.data.actions["Longsword_" + name]
pts = []                                   # tip world position every frame
for f in range(f0, f1 + 1): sc.frame_set(f); pts.append((blade.matrix_world @ tip).copy())
speed = [0] + [(pts[i] - pts[i-1]).length * 60 for i in range(1, len(pts))]
# peak = argmax(speed); walk out both ways while speed >= 0.3 * peak; then -1 / +1 frame
```

- The times are stored in `soulsanim.ATTACKS[...]["markers"]`. `S.export` writes them, and `to_rbxmx.py` emits a `KeyframeMarker` on the key at that time (a self-check passed).
- They were also added straight into the existing `WeaponClips.Longsword` sequences (15 markers), so no re-import was needed.
- `CombatController` connects `GetMarkerReachedSignal` **once per track**, when the weapon's tracks load, so there are no duplicate connections. Markers follow hit-stop and the jump attack's hold by themselves.
- **Fallback** for clips without markers: the hit window opening + 0.03 s, never while the jump attack is still held. It always comes after the real markers, so it never double-fires.

## Sounds (ours, `SoulslikeAnim/sounds/make_sounds.py`)

Measured against 3 pro sword libraries on 2026-10-17: [[Sword-Sound-References|Sword sound references]]. Main findings: the hits are almost all sub-bass with no slice hiss, HitBlock is ~4× too low, and the swings are missing the rising edge/air layer. Re-measure after changes with `sounds/analyze_sounds.py`.

The files are 48 kHz WAV (no ffmpeg on this PC; Roblox takes WAV). Rebuilding them needs Python + scipy (installed 2026-10-15). They were under Roblox moderation review at upload; earlier uploads played in Studio during review.

| Name | Used by | Asset id | Peak / −40 dB tail |
|---|---|---|---|
| SwingLightA / B (round-robin) | Light1, Light2, RunAttack | 106050914032907 / 91248641685234 | 53 / 42 ms; 240 ms |
| SwingFinisher | Light3, JumpAttack | 102693615174742 | 61 ms; 324 ms |
| SwingHeavy | heavy attack (not built) | 93152500903282 | 60 ms; 445 ms |
| SwingCharged | charged heavy (not built) | 78716592638760 | 80 ms; 578 ms |
| HitLight (v5 steel) | L1, L2, extra targets | 71626789258592 | 480 ms |
| HitFlesh (v5 steel) | L3, RunAttack | 88272610641403 | 715 ms |
| HitHeavy (v5 steel) | JumpAttack, any stagger | 130640389445958 | 960 ms |
| HitBlock (v5) | target with `Blocking` | 120018139393909 | 1.1 s steel ring 2.6–7.7 kHz (shimmer), louder |
| HitArmor | target with `Armor = "Metal"` | 91618247369406 | plate clank + muffled flesh |
| HitStone | blade tip hits a wall | 95287563897396 | tick + grit, 180 ms |

Hits got a high-shelf cut (`tilt`), because synthetic noise is too bright. Most of their energy now sits under 500 Hz, which gives the weight.

## VFX textures (Blender, `SoulslikeAnim/vfx.py`)

- Rendered in the Blender scene "VFX" of `SoulslikeAnims.blend` with EEVEE.
- The streak textures are procedural shader nodes; the blood is metaballs with real shading.
- Run `import vfx; vfx.build_all()`; the PNGs land in `SoulslikeAnim/vfx/`.

| Texture | Image id | Use |
|---|---|---|
| slash_base | 140624552733204 | main Trail: streaky smear, strongest at the tip edge |
| slash_highlight | 96456687972886 | second Trail: thin sharp edge line |
| impact_streak | 96036534955964 | Beam along the slash at the hit (also the spark shape) |
| wind_wisp | 107772371449116 | heavy swings only |
| dust_speck | 78036069155963 | specks shed from the tip; stone dust |
| blood_drop | 137370602277349 | falling drops |
| blood_spurt | 132408677699189 | 4×4 flipbook: a gush breaking into drops |

![](../references/media/vfx_textures_v1.webp)
![](../references/media/vfx_blood_v2.webp)

## Game code

- **`ReplicatedStorage.SoulsCombat.CombatFX`** (new ModuleScript): all the cosmetic effects.
  - `swing(character, attack, length)`: the sound, both trails, the specks.
  - `swingEnd`.
  - `hit(info)`.
  - `kindOf(model)`.
  - `swingLength(weapon, clip)`: reads the marker times from the clip.
  - `timeScale`: 1 in the game; tests slow every effect evenly.
  - Effect parts live in `workspace.CombatFX` (client-side).
- **`CombatConfig`:**
  - `Sounds.Swings`, `Sounds.Hits`, `FX.Textures`, `FX.Trails` (light / strong / heavy), colors, shake.
  - Each attack's `swing`, `hit` and `trail`.
- **`CombatController`:**
  - the marker listeners;
  - `report()` plays the hit on contact and sends the slash direction (cosmetic) with `Hit`;
  - one tip raycast per swing against world geometry (characters and effects excluded) → stone hit;
  - handlers for `HitFX` and `SwingFX` from other players. The old `makeSound` and the old HitFX code are gone.
- **`CombatService`:**
  - `HitFX` goes to every client except the attacker, with the weapon, attack, kind, tangent and hit index;
  - the `SwingFX` relay is checked against the current attack id, once per attack.

### Look

- **Trail:** 0.12 s (light) / 0.16 s (strong), starting 62 / 55 % transparent, LightInfluence 0.5. It reads as steel, not light.
- **Impact:**
  - a thin pale streak along the slash, 0.12 s;
  - the blood gush leaves the wound **along the cut and back out of the body** (spraying it along the attack direction hid it inside the torso);
  - 6 drops (strong ×1.4);
  - a Highlight flash, 80 → 100 % transparent over 0.09 s;
  - a shake of 0.07 studs (strong 0.14) over 0.13 s.
- **Camera shake** runs at RenderPriority Camera+2, after SoulsCamera, which rebuilds the camera from its own state every frame, so the shake can't drift.

## Tests (2026-10-15)

- **Solo:**
  - Light1 swing fired at clip time 0.279–0.283 (marker 0.283).
  - The chain L1 → L2 → L3 played sounds Light / Light / Flesh. L1 hit 2 dummies: index 2 got the quieter sound.
  - A miss gave no hit sound and no blood, and the trail turned off.
  - Jump attack: the swing fired at the release (clip 0.25 s), then a hit with HitHeavy.
  - RunAttack: the swing came on its marker after the fallback fix.
- **Multiplayer (2 clients):**
  - the attacker heard each swing and hit once, with no echo;
  - the other client got each swing (SwingFX) and hit (HitFX) once;
  - 4 sounds for 2 attacks on each client;
  - no errors on the server or the clients.
- **Bugs found and fixed while testing:**
  - The first fallback fired the jump attack swing while the sword was held up.
  - The fallback fired 16 ms before the RunAttack marker.
  - The blood sprayed into the body.
- **Comparison** (Elden Ring 1080p on top, ours slowed in Studio below):

![](../references/media/fx_er_vs_ours.webp)

## Round 2 (2026-10-15, user notes after listening)

User notes:
1. more blood;
2. more thud;
3. a trail that is a little more visible and longer;
4. a heavier swing, plus audio during the wind-up, because the swing still felt late;
5. a bug where a moving target sometimes showed hit effects but took no damage;
6. some more VFX.

- **Damage bug (FIXED).**
  - *Cause:* a walking dummy is drawn about 0.1–0.2 s behind the server, so the client's world hit point was 1–2 studs off the server's part, and the "point must be on that part" check rejected it.
  - *Fix:* the client sends the point in the struck part's own space (`Hit(..., localPos)`). The server checks it fits the part (+0.6 slack), rebuilds it on its own copy of the part, and checks reach with an allowance for movement (`MaxHitDistance + target speed × 0.3 + attacker speed × 0.15`).
  - Other players place the blood on the part as **they** see it (HitFX now carries the part and localPos).
  - Studio prints every rejected hit with its reason: `[CombatService] X's hit rejected: …`.
  - Test: about 20 swings at the walking dummy, no rejections (the only one logged came from a teleport in the test itself).
- **Swing timing.**
  - SwingStart moved 2 frames earlier on the ground attacks: L1 0.25, L2 0.20, L3 0.30, Run 0.30. JumpAttack stays 0.233, after its 0.22 hold.
  - All combat sounds are preloaded (`ContentProvider:PreloadAsync`) and cloned from templates in `SoundService.CombatSoundTemplates`. Before, the first play of each sound waited for its download.
- **New wind-up sound** (`WindUpA` 108132568037529 / `WindUpB` 108338390367642): cloth, a grip creak and an air swell peaking at 0.21–0.24 s, which builds into the swing. It plays when the attack starts, and other players get it through `SwingFX(..., "windup")`.
- **Heavier swings (v2):** a lower air band and a low "whump" on the peak.

  | Sound | Asset id |
  |---|---|
  | Light A | 101236561887342 |
  | Light B | 133704602079221 |
  | Finisher | 95391982717458 |
  | Heavy | 122073340278684 |
  | Charged | 103087692419992 |

- **More thud (v2 hits):** a 52–62 Hz sub-bass kick and a bigger thud under each hit.

  | Sound | Asset id |
  |---|---|
  | Light | 95984016338377 |
  | Flesh | 94775361117557 |
  | Heavy | 103299422383403 |
  | Armor | 131648407443869 |

- **Trail:**
  - light 0.12 → 0.20 s, 62 → 45 % transparent;
  - strong 0.16 → 0.26 s, 55 → 38 %, now with the wind wisp;
  - LightInfluence 0.5 → 0.35.
- **Blood:** `Config.FX.blood = 1.8`:
  - the gush is bigger (two gushes on strong hits);
  - 11 drops;
  - a new dark-red mist puff at the wound.
- **New VFX:** a dust puff at the feet when an attack lunges (`FX.stepDust`), also shown to other players.

## Round 3 (2026-10-15): swing v3 and the 3rd-hit bug

- **The 3rd hit sometimes did no damage (FIXED).**
  - *Cause:* the client starts an attack when stamina > 0, but the server's `Stats.SpendStamina` refused it unless stamina ≥ the full cost. L3 costs 20, the most. After L1 + L2 (or after sprinting or dodging), the server silently dropped L3, while the attacker's screen still showed the swing and the hit.
  - *Reproduced:* 40 SP → L1 and L2 hit, then L3 showed its hit at 10 SP with no damage.
  - *Fix (the Elden Ring rule):* any stamina > 0 lets an attack start, and it drains to 0 (`min(SP, cost)`).
  - *Retest:* 40 SP → 110 + 110 + 150 damage, with L3 landing at 0 SP.
  - The server now also prints `[CombatService] X's attack refused: <reason>` in Studio.
- **Swing v3** (user: "sounds like a whip, it needs that Elden Ring sound"):
  - *Why the old ones sounded like a whip:* a narrow band swept up to about 3 kHz with a fast peak, plus a metallic "shing" ring (spectral centroid 2.6–2.9 kHz).
  - *New:* `make_sounds.blade_swing()` makes one sound per attack from that attack's **real blade-tip speed** (`sounds/blade_speed.json`, exported from Blender with the markers), following how air noise behaves:
    - loudness ∝ speed^2.2;
    - the air band and a low "vwoom" band rise in pitch with the speed;
    - a 50–240 Hz body for the weight of the arm and blade;
    - quiet cloth;
    - a short, dark room.
  - No crack transient and no ring. Spectral centroid now 550–940 Hz.
  - Each swing is loudest close to its Impact marker:

    | Attack | Swing peak | Impact marker |
    |---|---|---|
    | L1 | 0.328 | 0.333 |
    | L3 | 0.378 | 0.383 |
    | Run | 0.37 | 0.367 |
    | Jump | 0.278 | 0.267 |

  - One shared gain for the whole set, so slower blades are quieter, as in reality. L2 gets volume 1.0 against 0.9 for the others, so it stays clear.

  | Swing | Asset ids (take A / B) |
  |---|---|
  | Light1 | 114887253229638 / 127549737252796 |
  | Light2 | 78430915720063 / 110098344854795 |
  | Light3 | 133230784980002 / 132884170248898 |
  | RunAttack | 115502056200916 / 96591039514987 |
  | JumpAttack | 81317412473406 / 75199703495349 |
  | Heavy (Light3's curve slowed 1.35×) | 87705179837775 |
  | Charged (slowed 1.7×) | 81907202788083 |

  - *Playtest:* each attack played its own swing, already loaded (no first-play delay). No refusals or rejections.

## Known limits

- **Clips not published yet:** other players don't see the attack animations, so a remote player's trail follows a still sword. Sounds and hit effects work. Publishing the clips fixes it (see [[Publishing-Animations|Publishing]]).
- Stone hits are only shown to the attacker (no remote for them).
- No Elden Ring audio was used. Everything was synthesized by us.
- I can't listen to audio: the sounds were checked by measurement (peak time, tail, spectrum). **The user should listen and give notes.**

Related: [[Combat|Combat]], [[Weapons-Longsword|Weapons: longsword]], [[VFX-References|VFX references]]

## Sound pass v4: slash on hits and block (2026-10-17)

The user asked for a slash in the hits and HitBlock, after the [[Sword-Sound-References|measured sword references]] showed our hits were almost all sub-bass. Only these 4 sounds changed. Swings, armor and stone are unchanged; the swings are left for a later A/B pass.

**What changed in `make_sounds.py`** (backup: `make_sounds_before_v4.py`; rebuild with `python make_sounds.py --hits`):

- **New `slash()` layer:** band noise gliding from 7.5 down to 3.8 kHz, noisy with no ring. Its level is `SLASH_HIT = 1.3`; it decays in 0.16 s (light), 0.22 s (flesh) or 0.26 s (heavy).
- **Shorter sub in the hits:**
  - thud decays in 45/60 ms (was 80/110);
  - thud noise decays in 40 ms (was 60);
  - kick decays in 40/50 ms (was 65/90).
  The low end now punches instead of rumbling.
- **HitBlock:**
  - ring partials moved from 0.8–6 kHz up to 2.6–7.7 kHz (mostly 3.9 / 4.4 / 4.8 / 6.6 / 7.7);
  - a slash layer at 9 → 5 kHz (`SLASH_BLOCK = 0.3`);
  - 400 Hz high-pass, and the thud cut to 0.25;
  - a room tail of about 0.5 s; the file is now 0.9 s long.

**Measured** (`sounds/analyze_sounds.py`) against the references:

| Sound | Tail below 150 Hz | Tail at 4–8 kHz | Centroid | Decay to −40 dB | Reference |
|---|---|---|---|---|---|
| HitLight | 98 % → **52 %** | 0 % → **36 %** | 0.4 → 2.7 kHz | 260 ms | flesh: 26–50 % sub, 14–37 % hiss, ~0.4 s |
| HitFlesh | 97 % → **45 %** | 0 % → **39 %** | 0.3 → 2.2 kHz | 240 ms | same |
| HitHeavy | 99 % → **67 %** | 0 % → **24 %** | 0.1 → 1.6 kHz | 280 ms | heavier on purpose |
| HitBlock | — | 47 % (500–1.5k was 87 %) | 1.3 → **4.6 kHz** | 705 ms | block: 4.7–7.2 kHz, 0.73–0.98 s |

**Published** (Audio, user 11788463044; under moderation review, but they play in Studio): the ids are in the table above.

- `CombatConfig.Sounds.Hits` points Light, Flesh, Heavy and Block at the new ids.
- The previous config is saved as `ServerStorage.Backups.CombatConfig_sounds_v3`.
- The ids in this note were out of date: the live config had newer Light/Flesh/Heavy ids from the 2026-10-15 "more thud" round. Always read the ids from `CombatConfig`.

**Tested in a solo playtest:**
- all 4 sounds load (0.5 / 0.5 / 0.5 / 0.9 s);
- `CombatFX.hit` plays the right new id for Light, Flesh, Heavy and block;
- no errors.

**Not yet:**
- the user's ear test;
- the swings (rising air layer), the reverb on the combat SoundGroup, and armor/stone.

### v4b, same day: the user heard no difference

The user's feedback on v4: "sounds same to me". The new ids *were* playing (checked in the playtest), so the change was simply too small to hear under the swing. They asked for:
- a **sharper slice** on the hits;
- a **more metallic block**;
- a change to the **slash (swing) sound** too.

**What changed in `make_sounds.py`:**

- **Hits:**
  - the slash is louder (`SLASH_HIT` 1.3 → 2.2) and faster: it glides 9 → 4 kHz in 35 ms (was 7.5 → 3.8 kHz in 60 ms);
  - the crack is louder (1.0);
  - the thud and kick are about 40 % quieter.
  - Result: centroid 4.4–5.9 kHz at the hit (was 1.6–2.7). Below 150 Hz the tail is 13–28 % (was 45–67); at 4–8 kHz it's 52–64 % (was 24–39).
- **HitBlock:**
  - the ring partials last 0.22–0.55 s (were 0.08–0.16), with a 0.6× copy detuned by +0.6 % for a steel shimmer;
  - the clang is louder (1.1), and the scrape, slash and thud are lower;
  - the file is 1.2 s long.
  - Result: decay to −20 dB in 0.91 s, to −40 dB in 1.1 s; tonal (flatness 0.00–0.01); 4–8 kHz carries 62–84 %.
- **Swings:** a new **edge layer** in `blade_swing()` (`EDGE_SWING = 0.85`): band noise at 2.8–6.5 kHz that only opens up near peak blade speed (`(vn − 0.35)^2.5`).
  - Still **no crack and no ring**, so it shouldn't come back as the "whip" of 2026-10-15.
  - Result: 4–8 kHz share of the tail rose from ~1 % to 16–42 %, and 1.5–8 kHz to 26–61 % (reference: 30–60 %).
  - The v3 swing files are kept in `sounds/v3_swings/`.

**Published** (Audio, under review but they play in Studio):

| Attack | Take A | Take B |
|---|---|---|
| Light1 | 74307657629549 | 85114207670111 |
| Light2 | 93657353464129 | 109212328835378 |
| Light3 | 83904068144159 | 89480799827891 |
| RunAttack | 88698736950067 | 82531326817667 |
| JumpAttack | 91515330172065 | 92499917411604 |

- The hit ids are in the table at the top of this section.
- SwingHeavy and SwingCharged were rebuilt locally but not uploaded, since no attack uses them yet.
- Backups: `ServerStorage.Backups.CombatConfig_sounds_v3` (before v4) and `CombatConfig_sounds_v4a` (v4).

**Tested in a solo playtest:**
- all 18 configured sounds load;
- `CombatFX.hit` works for block;
- no errors.

**Not yet:** the user's ear test.

**Lesson:** when the user says "sounds the same", make the next change big (2× or more on the layer that matters), not a tweak of a few dB.

### v5, same day: steel on steel, no whip, louder

User feedback on v4b:
- "kinda quiet";
- "swing sounds like whip, I want it to sound like a steel sword swinging";
- "it needs to sound like steel hitting steel". Use the notes and the [[Sword-Sound-References|references]].

**Hits are now steel-on-steel clashes** (new `steel_hit()`, built to the clash and metal-impact fingerprints):
- a 1.8 ms crack;
- an inharmonic steel ring: 3 partials at 2.6–3.4 kHz plus 5 at 4.5–8 kHz, drawn fresh per sound like the references (no two clashes share partials), with a detuned copy for shimmer;
- a short 3–8 kHz blade slide;
- a little body weight (85–155 Hz sine);
- a 0.35 s room.

The old flesh `hit()` is kept in the script but not used. Per sound:

| Sound | Ring decay | Weight | −20 dB | −40 dB | Centroid |
|---|---|---|---|---|---|
| HitLight | 0.14 s | 0.5 | 250 ms | 480 ms | ~4.7 kHz |
| HitFlesh | 0.2 s | 0.8 | 275 ms | 715 ms | 3.8–5 kHz |
| HitHeavy | 0.28 s, lower partials 2.2–3 kHz | 1.2 | 370 ms | 960 ms | 4–5.3 kHz |

- All three are tonal (flatness ≈ 0.01).
- Below 150 Hz the tail is 8–17 %, and 1.5–8 kHz is 76–92 % (references: metal impact −20 dB in 280–345 ms, below 150 Hz 13–38 %).

**Swings: a smooth steel whoosh, no whip.**
- The whip came from a short, peaky swell plus high hiss. The v4b edge layer is off (`EDGE_SWING = 0`).
- Blade speed is smoothed over 90 ms (was 30), and the air follows `vn^1.6` (was `^2.2`), so the swell is rounder.
- New **blade tone** (`TONE_SWING = 0.25`): weak tonal partials at 3.12 / 3.48 / 3.81 kHz, from the references' "edge whistle". Their level follows the blade speed and their pitch drifts ±2 %: the steel singing, not hiss.
- Longer room: a 0.3 s impulse response and a 0.4 s tail.
- Result: attack 30–90 ms, −40 dB at ~550 ms (references 570–815 ms), 1.5–4 kHz at 18–54 % of the tail, and no 4–8 kHz hiss.

**Louder:**
- Soft saturation (`loud()`, tanh) raises the average level: hits went from about −14 to −9 dB RMS, and swings from −22 to −15 dB, at the same peak.
- `CombatConfig` volumes: hits 1.6 (were 0.9–1.0), swings 1.4 (were 0.9–1.0).

**Published** (under review, but they play in Studio):
- **Hits:** in the table above.
- **Swings:**

| Attack | Take A | Take B |
|---|---|---|
| Light1 | 133692542547796 | 120668099726069 |
| Light2 | 120410000293623 | 98389215595186 |
| Light3 | 129178389902300 | 118054330906573 |
| RunAttack | 78931665496101 | 114012417837862 |
| JumpAttack | 101857782979357 | 95811078488518 |

- Backup of the v4b config: `ServerStorage.Backups.CombatConfig_sounds_v4b`. Script backups: `make_sounds_before_v4.py` and `make_sounds_v4b.py`.

**Tested in a solo playtest:** all 18 sounds load, `CombatFX.hit` plays flesh and block, no errors.

**Not yet:** the user's ear test. Light2 (the slowest blade) has the most blade tone, so if anything whistles, lower `TONE_SWING` there first.

**v5 volume trim (2026-10-17):** the user likes the v5 sounds but found them too loud. Changed `CombatConfig` volumes only, no re-upload:
- swings 1.4 → **0.74** (−5.5 dB);
- hits 1.6 → **1.07** (−3.5 dB).
Backup of the loud version: `ServerStorage.Backups.CombatConfig_sounds_v5_loud`.
