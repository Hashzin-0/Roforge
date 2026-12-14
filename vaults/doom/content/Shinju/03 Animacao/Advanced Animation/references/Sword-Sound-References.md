---
title: Sword sound references (measured)
date: 2026-10-17
tags: [reference, audio, sfx, combat]
---

# Sword sound references (measured)

Three sword sound-effect videos the user sent on 2026-10-17, measured event by event so future sounds can be built to numbers instead of by ear. This is a **reference**: we copy no audio, we only learn the recipe (our sounds stay synthesized in `SoulslikeAnim/sounds/make_sounds.py`). Current sounds: [[Combat-FX|Combat sound and VFX]].

| # | Video | Length | What's in it |
|---|---|---|---|
| 1 | [Sword Clash Fight Sound Effects](https://www.youtube.com/watch?v=SwD4SDnL1xE) (Sound Dimension) | 25 s | ~55 blade-on-blade clashes, a few body thumps and scrapes |
| 2 | [Best Sword Sounds (Slice/Slash/Crash/Swoosh/etc)](https://www.youtube.com/watch?v=EgRvVq8mStE) (Isolation Music) | 48 s | music intro to 10 s, then ~70 mixed slices, swooshes, crashes, cinematic sub booms, a "shing" |
| 3 | [Steel Wind – Two Handed Sword, Part 5](https://www.youtube.com/watch?v=qdu1cNnNAFA) (Sound Dimension) | 117 s | labelled sections: Impact 0:00, Impact (flesh) 0:13, Block 0:24, Swing 0:37, Draw 0:48, Sheath 1:03, Unsheath 1:14, Scrape fast 1:26, Scrape slow 1:37 |

Video 3 is the most useful one: every section is labelled, it is a two-handed (heavy) sword like ours, and it covers every sound we need.

## How it was measured

The tab's audio was recorded in Claude's built-in browser at 48 kHz and analysed in the page (script: `SoulslikeAnim/sounds/yt_audio_analyze.js`). Per detected sound event:
- **Attack:** onset to peak (ms).
- **Decay:** peak to −20 dB and to −40 dB (ms). −20 dB is "how long it sounds loud"; −40 dB is "how long the tail rings".
- **Centroid:** the spectrum's centre of mass at 0, 50 and 150 ms. Higher = brighter. Its movement shows how the sound evolves.
- **Band %:** share of energy in < 150 Hz (sub), 150–500 (body), 500–1.5k (low-mid), 1.5–4k (presence), 4–8k (edge), 8–16k (air), for the first 30 ms (transient) and the rest (tail).
- **Flatness:** 0 = pure tone (ringing metal), ~0.3+ = noise (hiss, scrape, flesh).
- **Ring partials:** the strongest spectral peaks in the tail (the metal's "notes").
- **Stereo width:** side/mid energy. 0 = mono.

Limits: YouTube audio is lossy and cut off around 16 kHz, so the 16k+ band reads ~0 and is ignored. Video 2's events aren't labelled; they were classified by their numbers. Our own WAVs were measured with the same numbers (`SoulslikeAnim/sounds/analyze_sounds.py`).

## Fingerprints (typical values)

| Sound | Attack | −20 dB / −40 dB | Centroid 0→150 ms | Where the energy is | Flatness (tail) | Ring partials | Width |
|---|---|---|---|---|---|---|---|
| **Blade clash** (v1) | 5–15 ms | 100–300 ms / often > 0.5 s | 5–7 kHz, stays high | 1.5–8k = 70–85 %, below 500 Hz ≈ 0–3 % | 0.06–0.2 (tonal) | 4.5–8 kHz cluster (5.5, 5.9, 6.8, 7.3, 7.7) + a lower set 2.6–3.4 kHz | ~0.3 |
| **Heavy metal impact** (v3 Impact) | 5–20 ms (after a ~100 ms whoosh) | 280–345 ms / **1.15–1.4 s** | 2.5–5.6 kHz | tail 1.5–8k = 55–70 %, < 150 Hz 13–38 % (weight) | 0.02–0.11 (very tonal) | 3.9, 4.3, 4.9 kHz | 0.55–0.74 |
| **Flesh impact** (v3) | 70–185 ms (whoosh swells into it) | 205–320 ms / **345–420 ms** | 0.3–1 kHz → 1.5–3.8 kHz | onset 150–500 Hz 50–77 %; tail < 150 Hz 26–50 % (thump) + **4–8k 14–37 % (wet slice hiss)** | **0.23–0.41 (noisy)** | weak | ~0.5 |
| **Block / parry** (v3) | 10–40 ms | 315–395 ms / 730–980 ms | **4.7–7.2 kHz** | 4–8k 41–55 %, 8–16k 8–42 %, lows ≈ 0 | 0.1–0.36 | 4.4, 4.8, 6.6, 7.7 kHz | 0.54–0.77 |
| **Two-handed swing** (v3) | 45–110 ms | 190–280 ms / 570–815 ms | **0.4–0.5 kHz → 4–6 kHz (rises)** | onset 150–500 Hz 36–95 % ("whum"); tail 1.5–8k 30–60 % (edge/air) | 0.07–0.17 | 3.1–3.8 kHz (edge whistle) | ~0.45 |
| **Draw** (v3) | 5–70 ms | ~1 s / 1.3–1.6 s | 2.4–5 kHz | 1.5–8k; starts with a short 150–1.5k click | 0.36–0.58 | 2.09 kHz recurs | ~0.55 |
| **Sheath / unsheath** (v3) | 5–60 ms | 100–350 ms / 150–580 ms | 4–8 kHz ticks | ~100 ms clacks (150–1.5k or 4–16k), then a 200–500 ms slide | 0.2–0.35 | — | 0.4–0.7 |
| **Scrape** (v3) | 10–200 ms | 150–400 ms / to 2 s | **5–10 kHz** | 4–16k dominant | **0.4–0.77 (pure noise)** | — | **0.04–0.09 (mono)** |
| **"Shing" ring** (v2 12.5 s) | 5 ms | 175 / 620 ms | 3.3–3.7 kHz | 95 % in 1.5–4k | 0.01 (pure tone) | 3.28 kHz | — |
| **Cinematic sub boom** (v2 25–35 s) | 0–10 ms | 25–55 ms (−20 dB) | < 0.1 kHz | 99–100 % below 150 Hz | — | — | 0 |

## What the references teach

1. **A heavy hit is three layers in time:** a low whoosh (150–500 Hz, ~100 ms) leading into contact → a hard crack (5–20 ms, broadband) → a tail. The tail's character tells the material.
2. **The tail tells the material:**
   - **Metal** (clash, block, impact): tonal (flatness < 0.15), partials at 3.9–7.7 kHz, rings long (−40 dB at 0.7–1.4 s).
   - **Flesh:** noisy (flatness 0.25–0.4), short (−40 dB at ~0.4 s), and split into a low thump (< 150 Hz) plus a wet hiss at 4–8 kHz. No long ring.
   - **Block** is the brightest sound of all (centroid 5–7 kHz) with almost no lows. That's how a player tells "blocked" from "hit" without looking.
3. **Swings rise in pitch:** a heavy swing starts as a low "whum" and opens up into a 4–6 kHz edge/air layer by ~150 ms, then decays with room tail. The rising centroid is what reads as "a blade cutting air" and not "a stick".
4. **Space:** pro libraries are wide (stereo width 0.3–0.75) with 0.6–1.4 s room tails on metal. Scrapes are kept nearly mono and dry.
5. **Weight under impacts:** heavy and cinematic impacts add a very short sub boom (< 150 Hz, ~50 ms to −20 dB). It's short: a punch, not a rumble.
6. **Variation:** no two events in v1 have the same partials. Each clash uses a different set within 4.5–8 kHz, so repeated hits never sound copy-pasted.

## Our sounds against the references (2026-10-17)

| Our sound | Ours measured | Reference | Verdict |
|---|---|---|---|
| HitLight / HitFlesh / HitHeavy | tail **97–99 % below 150 Hz**, 4–8k ≈ 0–2 %, −40 dB 255–480 ms | flesh tail < 150 Hz 26–50 % + 4–8k 14–37 %, −40 dB ~0.4 s | **Too much sub and no slice hiss.** The 2026-10-15 "more thud" kick now drowns the cut. |
| HitBlock | centroid **1.1–1.5 kHz**, 500–1.5k 72–87 %, partials 0.8–6 kHz led by 0.8–2.2 kHz | centroid 4.7–7.2 kHz, partials 4.4–7.7 kHz | **About 4× too low**: reads as a gong or bell, not two blades. |
| HitArmor | centroid 0.5–0.6 kHz | metal impact crack 2.5–5.6 kHz (no armor-specific reference) | Probably too dull; check with an armor reference. |
| HitStone | centroid 3.4–3.9 kHz, −40 dB 190 ms | — (no stone reference) | Plausible. |
| Swings (Light1–3, Run, Jump, Heavy) | centroid 0.6–2 kHz, 4–8k ≈ 1 %, −40 dB 0.2–0.4 s | rises to 4–6 kHz, 1.5–8k 30–60 % in the tail, −40 dB 0.6–0.8 s | **Darker and shorter.** Missing the rising edge/air layer. |
| Everything | mono, dry | wide, 0.6–1.4 s tails on metal | Roblox places sounds in 3D, so width is less important; the tail is missing. |
| Timing (swing → hit) | swing on `SwingStart`, ~50 ms before `Impact` | whoosh ~100 ms before contact | ✓ matches |

## Recipes for future sounds (starting numbers)

- **Flesh hit:**
  - Crack: 3–5 ms broadband.
  - Thump: < 150 Hz, decay ~40–60 ms, so it punches and doesn't rumble.
  - **Wet slice hiss:** band noise 3–8 kHz, decay ~150–250 ms, flatness ~0.3, about −6 dB under the crack.
  - Squelch: 300–1100 Hz.
  - Target: −40 dB by ~0.4 s, tail < 150 Hz ≈ 30 %, 4–8k ≈ 20 %.
- **Block / parry:**
  - Crack: 1–3 ms.
  - Inharmonic partials around 3.9, 4.4, 4.8, 6.6, 7.7 kHz (randomize ±5 % per take). −20 dB at ~350 ms, −40 dB at ~0.8 s.
  - Almost no lows: high-pass at ~400 Hz.
  - A short 2.4–7 kHz scrape on top.
- **Metal impact** (sword on armor or a big weapon): the same crack plus partials at 3.9–4.9 kHz, a ~100 ms 150–500 Hz whoosh before contact, < 150 Hz ≈ 15–35 % in the tail, and a ring to ~1.2 s with a room tail.
- **Heavy swing:**
  - Body: 150–500 Hz "whum", attack 45–110 ms.
  - Air: a band-noise layer that sweeps up to 4–6 kHz by ~150 ms, following blade speed, so the centroid rises.
  - Optional faint edge whistle at 3–4 kHz.
  - −40 dB at ~0.6–0.8 s (with room).
  - **Keep it crack-free**: the 2026-10-15 "whip" complaint came from a crack and a ring on the swing.
- **Draw / sheath (for later):** a 100 ms leather or wood click (150–1.5k), then a ~1 s noisy metal slide at 2–8 kHz (flatness ~0.4) with a faint 2 kHz partial. Sheath ends with a bright 4–16k tick.
- **Scrape (blade on stone / dragging):** noise centred at 5–10 kHz, flatness 0.5+, mono, dry, length follows the motion.
- **Variation:** 3+ takes per sound with different partial sets (±5 %), ±3 % pitch, ±1.5 dB.
- **Space in Roblox:** don't bake long tails into every file. Use a `ReverbSoundEffect` on the combat `SoundGroup` (or `SoundService.AmbientReverb` per area). Bake the ring only for metal.

## Recommended next sound pass (needs the user's OK)

1. **Hits:** shorten the sub kick and add the 3–8 kHz wet slice layer. This is the biggest gap.
2. **HitBlock:** move the partials up to 3.9–7.7 kHz. Do it before the guard is built, so blocking reads clearly.
3. **Swings:** add a quiet rising air layer (no crack), starting with Light3 and the heavy swing, and A/B it against the current version with the user.
4. **Space:** add a light reverb on the combat SoundGroup.

Elden Ring itself is darker than these libraries, so do these changes with A/B tests against the user's ear, not just the numbers.

Related: [[VFX-References|VFX references]], [[Combat-FX|Combat sound and VFX]], [[09-SFX-and-Audio|research/09 SFX and Audio]].
