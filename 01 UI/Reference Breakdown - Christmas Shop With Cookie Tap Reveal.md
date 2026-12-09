---
tags: [reference, breakdown, ui, shop, christmas, reveal, animation, study-only]
updated: 2026-11-02
sources:
  - dx7zy.mov (sent by Vanta 2026-11-02; creator and origin unknown)
  - Tool output: frames.sh contact sheets and loudness log (digest skill)
---
# Reference Breakdown - Christmas Shop With Cookie Tap Reveal

**Study material only.** Vanta sent a screen recording named `dx7zy.mov` and asked for `/digest`. **Origin, creator and game are not known** (no caption or page came with it). The original file is **not copied into the vault**; two small contact sheets are saved instead.

## Facts about the file (measured)
- 854x480, 29 fps, **37.0 s**, 8.6 MB, h264 with an AAC audio track.
- **Sound** is present from **1.7 s to 35.5 s** (measured from the loudness log); it is **loudest from 7.5 to 10.0 s** (about -19 to -20 dB), which lines up with the cookie-tap and explosion beat. **I did not hear it**, so nothing is said about what the sounds are.
- It is a **screen recording of Roblox Studio** (the Studio toolbar runs across the top of every frame), showing a grey baseplate with the player's character.
- **Busy window** found by the tool: 5 s to about 9.8 s (the cookie tap sequence).

> **Corrected 2026-11-02:** the cookie-tap rows below (5.0 to 9.7 s) were read at 5 fps. The every-frame pass further down gives the exact times and fixes the tap spacing and the burst time. Use that section for 5.0 to 10 s.

## What the frames show (times are approximate: the overview sheet has 42 frames, about 0.88 s apart; the 5 fps sheet is 0.2 s per frame)
| Time | What happens |
|---|---|
| 0 s | Only the character, with a small **"SHOP" button with a Santa-sleigh icon** at the left edge (it stays on screen the whole clip) |
| about 0.9 to 1.8 s | A **Santa sleigh flies across the top** of the screen, dropping something toward the character |
| about 2.6 s | The **"CHRISTMAS SHOP" window pops open with a bright yellow glow** around it |
| about 3.5 to 5.3 s | The shop sits open. Layout (top to bottom): a **red title bar "CHRISTMAS SHOP" with a snowy top edge**; a **"GINGERBREAD" section** with a big gingerbread-man picture and 4 to 5 small cards with green buy buttons; a **"GAMEPASSES" divider**; two **"2X MONEY" cards** with a short description line and a green button each. Holly, a bell and a small snowman decorate the corners |
| 5.0 to 9.6 s (5 fps) | A buy triggers **"TAP THE COOKIE!"**: a big glowing **gingerbread cookie** with a counter under the title that counts **7 LEFT, 6, 5, 4, 3, 2, 1**; each tap is about **0.5 s** apart (about 3.6 s total) and the cookie shifts and shrinks slightly as the count drops |
| about 9.7 s | The cookie **bursts into fragments** with an orange explosion |
| about 10.6 to 14.1 s | A **Santa with a sack** appears on the character, then a **sleigh with reindeer** flies and settles into a **reindeer pet** with a **"TAP TO CLAIM"** label |
| about 15 to 16.7 s | The shop is back; it has **scrolled to the lower part**: the 2X MONEY cards plus a **"CURRENCY" section with three cookie-pack tiles** (blue tiles, a stack of cookies, a price button each) |
| about 17 to 25.5 s | Two **gift-box reveals**: a pile of red-and-green wrapped gifts pops up over the shop, **pulses with a yellow burst and falling snowflakes**, with a **"TAP TO CONTINUE"** label; this runs twice |
| about 26 to 31 s | The shop is back on the currency tiles; a **cookie pops with a sparkle** on one tile each time (a currency purchase feedback) |
| about 32 to 34 s | Shop returns to the top (GINGERBREAD section) |
| about 34.5 s | The shop **closes into a white snowy swirl/vortex**, then only the character is left (35 to 37 s) |

![[dx7zy-christmas-shop-overview-sheet.webp]]
![[dx7zy-christmas-shop-cookie-tap-5fps.webp]]

## What is visible vs. guessed
- **Visible:** the layout above; the tap counter; the three kinds of reveal (cookie burst to a pet, gift pile with "TAP TO CONTINUE", reindeer with "TAP TO CLAIM"); the sleigh entrance and the vortex exit; the always-on "SHOP" button.
- **Not shown / guessed:** prices (too small to read at 854x480, so **no price or odds numbers are recorded**); what each pack gives; whether the purchases are real or test (the clip is in Studio, so likely test); whether the 2X MONEY cards are real game passes. The mapping "which button caused which reveal" is read from order only.

## What it teaches (rules, for when Vanta builds a seasonal shop)
1. **Event shops can be a small set of sections** in one window (limited pets, passes, currency packs), with a theme carried by the **title bar, corner decorations and one mascot icon on the opener button**.
2. **The reveal is a mini-game before the reward:** a counted tap sequence ("TAP THE COOKIE!, N LEFT") with a **burst** at the end makes the purchase feel earned. Each tap has visible and audible feedback (the loudest sound window is this beat).
3. **Three reveal prompts with different verbs:** "TAP THE COOKIE", "TAP TO CLAIM", "TAP TO CONTINUE": each is a **full-screen, glowing, one-line prompt**. Keep one prompt per reveal.
4. **Entrance and exit are animated:** an object flies in (sleigh), the window pops with a glow; it closes through a swirl. Not every shop does this; R16 says copy only what the reference shows.
5. **Currency tiles give instant feedback** (a pop and sparkle on the tile), separate from the big reveals.
If these are used with real Robux purchases, the **price and odds must be shown** and **no fake scarcity or discount** may be added (see Workflow - Can't Afford It, Buy It With Robux (Friend's Prompt) and Workflow - Improve an Existing Shop (Friend's Prompt)).

## Every-frame pass, 2026-11-02 (corrects the table above)
Method: every frame of 5.0 to 9.97 s at the file's 29 fps (145 frames), cropped to the cookie, 5 numbered sheets (frame number and time on each cell), plus per-frame activity numbers from `digest/scripts/everyframe.py`. I looked at sheets 2, 3 and 5; sheets 1 and 4 only through the numbers.

| Time | Measured / seen |
|---|---|
| 5.00 to 6.10 s | shop window sits still (frames 1 to 33) |
| **6.10 to 6.14 s** | **hard cut**: frame 33 is the shop, frame 34 is the cookie already on screen, small, on the character's head. No fade or wipe |
| 6.14 to 6.45 s | pop-in over 9 frames to **about 17% bigger than its resting size** (cookie bounding box 147x128 px, up to 175x187 px at 6.45 s), settles to 161x172 px by 6.66 s |
| 6.66 to 7.10 s | holds still (7 LEFT) |
| tap hits (counter changes seen at frames 62, 82, 122, 133) | **7.10, 7.79, 9.17, 9.55 s**; activity spikes also at **8.34 and 8.79 s** (the 5-to-4 and 4-to-3 taps, inferred from the spikes, not seen). Gaps 0.69, 0.55, 0.45, 0.38, 0.38 s: **the taps speed up**. May be the tester, not a designed curve |
| each tap | cookie squashes smaller and tilts for 1 frame, then overshoots bigger; the "N LEFT" label is knocked sideways and down, then returns over about 4 frames (frames 62 to 65). Settles in 4 to 6 frames |
| from 7.79 s (5 LEFT) | **crumb chips appear on the cookie and build up** each tap; by 2 LEFT and 1 LEFT there are more chips and a few loose crumbs |
| 6.35 to 9.76 s | bright yellow ray pixels fall from about 1300 to about 100: **the rays dim as taps run out**. Cookie goes from golden to a redder orange by eye (colour not measured). Cookie centre drifts up about 13 px over 3 s |
| **9.93 s** | frame 144: **white flash**, whole frame pale, cookie glowing in the middle |
| **9.97 s** | frame 145: **burst already happened**: head up top, arms out, pieces, flash still fading. Whole burst start is 2 frames (0.07 s). The earlier "about 9.7 s" was off by about 0.2 s |

![[dx7zy-everyframe-popin-6.0-7.0s.webp]]
![[dx7zy-everyframe-taps-7.1-8.1s.webp]]
![[dx7zy-everyframe-lastTap-burst-9.1-10s.webp]]

Rules from this: pop-in uses an overshoot, not a straight scale; each tap needs a 1-frame squash plus an overshoot and a counter kick; add chips per tap so the cookie looks damaged; fade the rays with the count; the burst needs a 1 to 2 frame flash. Do not add the hard cut unless the reference is wanted 1:1.

## Sound, measured 2026-11-02 (`digest/scripts/listen.py`)
I did not hear this. The tool finds every sound hit and draws a spectrogram; it cannot say what a sound is. 17 hits in the whole clip, 36.9 s, peak 0.39 of full scale.

![[dx7zy-sound-spectrogram-5-10.5s.webp]]

| Time | Measured |
|---|---|
| 5.0 to 6.4 s | almost silent: the shop is open with **no sound** (the 6.14 s cut has no sound either) |
| **6.51 s** | short hit, 0.07 s decay, about 495 Hz peak, mid-heavy, with a **rising sweep** in the spectrogram: this lines up with the cookie pop-in (peak size 6.45 s). It starts about **0.37 s after the cut** |
| **7.44, 7.89, 8.46, 8.89, 9.30, 9.66 s** | **six tap sounds**: all about **624 Hz** (near D#5, 622 Hz; resolution about 10 Hz), 0.23 to 0.64 s ring, mid 0.55 to 0.59 with 0.31 to 0.35 above 3 kHz. **Same tone every tap, no pitch rise**. Loudness -22.7, -22.3, -21.6, -21.2, -21.2, -21.2 dB: **a swell of about 1.5 dB** |
| **10.03 s** | seventh hit (burst): same 624 Hz tone but ring 0.98 s, then a **wider noise bed** from about 9.95 s. Lines up with the 9.93 s flash |
| 7.4 to 10.5 s | a **steady tone line runs under all the taps** (bright horizontal line in the spectrogram) |
| 11.4 to 13.7 s | much **brighter** sounds (centroid 4.5 to 5.5 kHz, 0.56 to 0.64 of the energy above 3 kHz), 4 to 5 short hits at -31 to -36 dB, then a louder one at 12.88 s (1.85 kHz peak) and a 13.70 s hit with a 0.96 s ring. Not matched to picture yet (that part of the clip has no every-frame pass) |
| 17.29, 17.86 s | two more mid hits (the gift reveals, by timing only) |

**Sound lags the picture by about 0.10 to 0.13 s** for taps 2 to 6 and the burst (picture 7.79, 8.34, 8.79, 9.17, 9.55, 9.93 s against sound 7.89, 8.46, 8.89, 9.30, 9.66, 10.03 s). The first tap is 0.34 s late (7.10 picture, 7.44 sound), so tap 1 either has a quiet early sound the detector missed or its sound is late. **I don't know if the lag is the recording or how the game plays it**; a screen recording often adds some. Rule: when copying, play the tap sound on the tap frame; do not copy a 0.1 s offset unless the reference needs it.

### What a sound classifier called each hit (2026-11-02, `digest/scripts/hear.py`)
Free local model AST AudioSet (MIT, 527 sound types, ran on this PC, nothing uploaded). It is not told what to expect. A general-sound model: scores are not "chance of being right", and a game sound can come back as a nearby label.

| Hit | Top labels (score) | Reading |
|---|---|---|
| 6.51 s (pop-in) | Plop 0.47, Sound effect 0.22 | a soft **plop/pop** on the cookie appearing |
| 7.44 s (tap 1) | **Ding 0.53**, Ding-dong 0.09 | bell-like **ding** |
| 7.89 s | Ding 0.36, Bell 0.06 | ding |
| 8.46 s | Ding 0.36, Tuning fork 0.09, Bell 0.07 | ding |
| 8.89 s | **Ding 0.70**, Clang 0.05 | ding |
| 9.30 s | Music 0.13, Ding 0.12, Chink 0.06, Jingle bell 0.05 | ding, unsure (low scores) |
| 9.66 s | Ding-dong 0.13, Music 0.13, Doorbell 0.08 | ding, unsure |
| **10.03 s (burst)** | **Music 0.46**, Chink/clink 0.11, Breaking 0.04 | a **musical stinger plus a clink or break**, not the same ding |
| 11.42 s | Creak 0.33, Mechanisms 0.20, Typewriter 0.15 | mechanical creak/clicks (Santa or sack reveal, by timing only) |
| 11.85, 12.03, 12.24 s | Finger snapping 0.26 to 0.40 | **short clicks or snaps**, three in a row |
| **12.88 s** | **Jingle bell 0.65** | **sleigh bells** |
| 13.70 s | Music 0.36, Ding-dong 0.18 | a musical chime |
| 17.29, 17.86 s | Plop 0.28; Music 0.35 | plop; then music (gift reveals, by timing only) |
| 1.67 s | Speech 0.21, Sound effect 0.12, Boing 0.07 | unclear: low scores; "speech" may be wrong. **Speech not checked** |

So the six taps are one **bell-like ding at about 624 Hz** (consistent with the pitch measure above). Rule: tap sound = a short bell ding, same pitch each time, slightly louder as the count runs down; pop-in = soft plop; burst = a different, musical sound; sleigh = jingle bells.

## Not studied
Sound **type** is now classified by a free model but not heard by me; no speech transcript (Whisper not installed); text too small to read in the cards; **everything outside 5 to 10 s at frame level** (sleigh entrance, Santa and reindeer reveals, gift boxes, currency tile pops, swirl exit are still 5 fps or less); sheets 1 and 4 not viewed; the "TAP THE COOKIE!" title motion (my crop cut it off); tooltips or hover states.

Related: [[UI Index]], [[Reference Breakdown - Full Store UI]], [[Cartoon Simulator UI Style Recipe]], [[Reference Breakdown - TikTok Roblox Dev Clips (Nov 2026)]], [[UI Textures]].

**Back:** [[UI Index]]
