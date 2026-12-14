---
tags: [audio, sfx, music, loudness, reference, measured]
updated: 2026-11-01
sources: [9 mp3 files from Vanta's Downloads, measured with ffprobe + ffmpeg ebur128 + an RMS onset pass]
---
# Reference - Downloaded SFX and Music Measurements

Vanta downloaded these sounds as references. Each one was measured, not just listened to. The numbers say how loud and how long each sound really is, and where its hits land. Use that to trim it, set its volume and sync it to an effect.

| File | Length | Audible part | Loudness (integrated) | Peak | Hits | Use for |
|---|---|---|---|---|---|---|
| Mac - Flesh Explosion | 6.34 s | 0.21–3.39 s | **−4.8 LUFS** | **+2.1 dBFS (clips)** | 0.36, 2.00, 2.20 s | Gore/explosion hit. Very hot: turn it down. |
| Coin Pierce | 8.80 s | 0.13–5.59 s | −12.2 LUFS | +0.2 dBFS | 2.41, 3.78, 4.50 s | Coin/metal pierce. The main hit is at 2.41 s, so trim the front. |
| Sword | 1.47 s | 0.08–1.13 s | −9.5 LUFS | +0.3 dBFS | one smooth swoosh | Sword swing, ready to use. |
| Combo | 3.60 s | 0.11–3.24 s | −8.1 LUFS | +1.3 dBFS (clips) | continuous | Combo finisher layer. |
| punch | 4.35 s | 0.11–2.64 s | −13.4 LUFS | +0.1 dBFS | one hit, long tail | Punch impact. Cut the tail after about 1 s for fast combos. |
| KeyBoardClicks (2 copies, identical) | 16.77 s | 2.72–13.18 s | −16.5 LUFS | −0.1 dBFS | 59 clicks, about 0.1–0.3 s apart | Typing/dialogue text. Starts after **2.7 s of silence**, so trim it. |
| throw cutscene | 8.21 s | 0.14–7.75 s | −7.8 LUFS | **+3.4 dBFS (clips, worst in the set)** | loudest at 0.26 s; then 0.42, 1.38, 2.00, 2.58, 3.08, 3.54, 4.10, 4.56, 6.16 s | Cutscene throw/impact sequence. Hits roughly every 0.5 s from 2.0 s, so they can be used as camera-cut points. Lower its volume. |
| GarouCutscene Music | 20.77 s | 0.06–20.74 s | **−29.1 LUFS** | −18.5 dBFS | build hits at 18.59, 18.87, 19.30, 20.41 s | Cutscene music bed. Very quiet, so raise Volume. The hits at 18.6–20.4 s are the cut points. |

## What this teaches
1. **The loudness spread is 24 dB** (−4.8 to −29.1 LUFS). Played at the same `Sound.Volume`, the flesh explosion is about 16× louder than the cutscene music. Normalise each sound by its measured loudness before balancing a mix: about −14 LUFS for SFX, −20 for music beds.
2. **Four files clip** (peak above 0 dBFS): throw cutscene (+3.4), Flesh Explosion, Combo and Sword. They distort on loud speakers. Lower them in an editor, or keep `Volume` under about 0.6.
3. **Trim the dead air.** KeyBoardClicks has 2.7 s of silence before the first click, and Coin Pierce's main hit is 2.4 s in. Untrimmed, they play late. Roblox has no start-offset on a one-shot `Sound` (`TimePosition` works, but needs code each time), so trimming the file is simpler.
4. **Sync effects to the measured hits.** The flesh explosion has its main burst at 0.36 s and a second burst at 2.0 s. Fire the VFX burst there, not at play-start. See [[Reference Breakdown - Pro Sword Slash Kits]] for hit timing.
5. **Upload rules:** each sound has to be uploaded to Roblox (moderated). Check that you have the rights first: these came from unknown sources, and "Garou" music is likely from an anime.

**Back:** [[Sound and Music Index]]
