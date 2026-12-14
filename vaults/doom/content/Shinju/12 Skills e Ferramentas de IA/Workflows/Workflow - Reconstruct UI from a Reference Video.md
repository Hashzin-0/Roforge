---
tags: [workflow, roblox, ui, reference-video]
updated: 2026-11-02
sources:
  - Test 008 - TikTok Jet Shop HTML to Roblox Copy (blind test rounds 1 to 6, 2026-11-02)
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/reference/engine/classes/GuiBase2d
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://ffmpeg.org/ffmpeg.html
  - https://ffmpeg.org/ffmpeg-filters.html
---
# Workflow - Reconstruct UI from a Reference Video

## Goal

Turn a user-provided UI click-through video into a buildable screen, state, and asset specification without guessing at unseen behavior.

## Tools

- User-provided video file; do not download other videos
- [[Workflow - Study a User-Provided Video with FFmpeg]] for muted FFmpeg frame extraction
- Muted video player for visual review
- A copy of [[Roblox UI Reference Capture Sheet Template]]
- [[UI Reference Evidence and Layout Measurement]]
- Roblox Studio device emulator for later layout checks

## Steps

1. **Inventory the clip.** Duplicate the capture-sheet template. Record filename or local path, duration, native resolution, orientation, visible device, viewport/crop, interaction indicators, and evidence limits. **Done when:** source provenance is complete and unknown fields are explicitly marked unknown.
2. **Watch the full clip with audio muted.** Focus on screen order, scrolls, taps, open/close, disabled states, and transitions. Label each row Observed, Measured, Inferred, Decision, Unknown, or Verified. **Done when:** every distinct visible state and interaction has a timestamped row and unseen behavior is not presented as observed.
3. **Extract reference frames only if needed.** Follow [[Workflow - Study a User-Provided Video with FFmpeg]] on the user-provided local file and record timestamp, extraction, crop, and resize in the sheet. **Done when:** the muted frame set covers each distinct state without unnecessary images and at least one uncropped comparison frame is kept when available.
4. **Build a screen/state map.** For each timestamp, record hierarchy, text, icons, selected/focused control, visible values, preceding action, result, and exit. Distinguish visible result from implementation event or server response. **Done when:** each visible state has entry/action/result/exit fields and hidden behavior is marked Unknown or Inferred.
5. **Measure relative layout.** Follow [[UI Reference Evidence and Layout Measurement]]. Record source-frame bounds and normalized x/y/width/height against a named reference content rectangle, plus confidence and crop caveats. **Done when:** major components have a repeatable relative layout and the source viewport's limits are stated; no one-viewport pixels are treated as universal offsets.
6. **Create an asset list.** Fill the sheet's asset table for icons, character/item renders, backgrounds, and simple shapes. Record local source, catalog key, asset ID, owner/permission, and creation status. **Done when:** every visible image is traceable or has an explicitly unknown source and new-asset brief.
7. **Write the implementation spec.** Define component tokens, screen navigation, data fields, loading/empty/error/owned states, and input behavior from observed evidence plus separately labeled decisions. **Done when:** a second developer can recreate the observed flow without watching the clip and can identify every unresolved assumption.
8. **Verify against the source.** Compare matching states at the reference viewport, then phone and desktop layouts; record build revision, test mode, screenshots, and results in the sheet. Align the runtime content rectangle before comparing `AbsolutePosition` or `AbsoluteSize`. **Done when:** every observed transition has a recorded result and every implementation claim marked Verified has reproducible build evidence.

## Quality checks

- Keep audio muted during video inspection and frame extraction.
- Link the source clip locally only if the user has placed it in the project; do not redistribute it.
- Separate visible evidence from inferred data or hidden server behavior.
- Keep an uncropped provenance frame and record any transformed frame's timestamp and crop/resize operation.
- Treat normalized layout fractions as estimates when source pixels or crop bounds are uncertain; state the denominator.
- Check mobile safe areas, text scale, and gamepad navigation even if the source clip shows only one device.

## Pitfalls

- Treating a short clip as proof of every backend rule.
- Recreating a screen without recording its loading, empty, error, or selected states.
- Sampling too few frames to notice a tab or carousel transition.
- Using fixed pixel positions from one viewport as universal layout values.
- Treating a visible success animation as proof of a server grant or saved state.
- Comparing screenshot coordinates without aligning the reference and runtime content rectangles.

## Lessons from tests
From Test 007 - TikTok Shop UI Copy (rounds 0–6):
- **Redraw every picture with `codex-ui-image` COPY mode.** Painted card backgrounds count as pictures (CARD ART prompt). Emoji and placeholders were the round-0 failure.
- **The reference's finish beats recipes.** Adding studs or drift that the video doesn't show made it less faithful.
- **Read the reference before instructing the builder:**
  - Step through the video every 0.2 s. The prices roll, so 1,518 / 1,077 were mid-roll values, and the "flying" jets were really still.
  - Sample Vanta's sharpest crops, not blurry saved frames.
- **Check sizing in Play mode at the real screen size,** with about a 92% height fit and nothing cut off.
- **Clip every layer to its rounded outline** (CanvasGroup + UICorner + UIStroke), delete old instances, and check all corners at 3x.
- **Preload all images.** Fix leftover default-font (LegacyArial) labels.
- **One Studio place per chat.**
- **Done means passing the blind test:** a fresh judge can't tell ours from the reference on 2 tries in a row, section by section.

## Lessons from Test 008 (TikTok jet shop, 2026-11-02, blind test rounds 1 to 6 all failed)
Full numbers and images: Test 008 - TikTok Jet Shop HTML to Roblox Copy. Exact recipes:

### Lattice (the diamond pattern on cards)
1. **Measure the period with a 2D autocorrelation of a flat, masked area. Don't eyeball it, and don't use one row.**
   - Crop an area with no text, items or big shapes (for the header, between the title and the planes; for a card, the empty side away from the swirls).
   - Band-pass it (blur 1 px minus blur 4 px), apply a Hann window, take the autocorrelation with zero padding (`A = pad(a); ac = ifft2(fft2(A) * conj(fft2(A)))`, shifted and divided by the window overlap).
   - A diamond lattice is a centred lattice with repeat vectors (P/2, +P/2) and (P/2, -P/2). Score every P from 10 to 40 px by the mean autocorrelation at the points (k*P/2, l*P/2) with k+l even, and take the best. Script: `Tests/img/test-008/scripts/lattice_period_fit.py <crop.png> x0,y0,x1,y1` (run with `python -I`).
   - Result on this clip (1080x548 stage px): the header (780x90 crop) and the Server Luck card (729x179 crop) both measure **30 px** (best P 30.0; score at 27, 15 and 13.5 is near zero or about half). The lattice points show as 2D peaks at lag (0, 30), (0, 60), (15, +/-15), (30, 0). Table and caveats: Test 008 - TikTok Jet Shop HTML to Roblox Copy.
   - **Do not read the period from the horizontal lags of one row of a whole strip.** That gave "13, 27, 40, 54" on the header, which is the planes, title and X, not the lattice, and led to a wrong 27 px claim. Text also shows lags of 12 to 13 px.
   - Sanity check: count diamond widths across a 4x crop (about 8 across the 249 px Server Luck band at 30 px). By eye this cannot tell 27 from 30.
2. **The diamonds are rotated squares.** One tile of P x P with a single diamond through the edge midpoints, so neighbours join into a continuous lattice. Draw it at 4x, line width about 1.5 px, blur about 0.9 px at 1x, then export. White on transparent.
3. **Line colour is a darker shade of the card's own hue**, set per card with ImageColor3. Fighter #0046b8, halloween #bc1e02, starter #8211bb, luck #20b342, green #aec308, cash #adc60b, VIP #bc6604, egg #1d44ba, speed #148dbb. Fainter at the top of each card. Two layers with crossing diagonal fades make the strength vary across the card in 2D, as the clip's does.
4. **Never pale grey line art.** The old tile (grey, TileSize 34x26) read as a different pattern. It was rejected and removed.
5. **Check:** a 2 to 3x side-by-side per card colour (clip on top, Roblox below).

### Header (and any strip that has detail the redraws keep missing)
1. Pick 25 frames where the header is clean and average them: that removes cursor, sparkles and compression noise and keeps the clip's own gradient, lattice and plane silhouettes (sizes, angles, mid-blue colour, low opacity).
2. Mirror-fill the zones that carry other UI ("Shop" title, X) so the strip is plain. Add the top light line as its own layer.
3. Upload it as one image, put the live basket, "Shop" text and X over it.
4. Why: every redraw missed the plane variety and opacity, and Codex's 2.6:1 output cannot make an 8.7:1 strip. The pixel build was the only one that fooled a judge in round 6.
5. Known difference: the title and X zones are filled, so they differ from raw clip pixels.

### Blind test (R05), fair version
1. **Mask the cursor on both sides** at the same spot (a blur). A visible cursor in clip frames is a free tell.
2. **Put our capture through the clip's own encode,** not a guessed one. Read the clip with `ffprobe` (this clip: HEVC Main, yuv420p, 1080x1920, 60 fps, 419,478 b/s). Then:
   - paste the 1080x548 Play capture into the clip's own 1080x1920 frame at the clip's crop offset (y 686) so the surround is the clip's pixels;
   - `ffmpeg -an -loop 1 -framerate 60 -i src.png -t 1 -c:v libx265 -profile:v main -pix_fmt yuv420p -b:v 419k -x265-params keyint=60`;
   - decode frame 30 (a B-frame, as most clip frames are) and crop the game area back out.
   Edge strength clip against ours was then within -9% to +12% per section with no tuning.
3. **Don't guess a scale chain.** Test 007's 576 px chain with h264 CRF 29 was tried again here and made ours softer than the clip (edge strength 30 against 37). The clip is 1080x1920 HEVC, not a 576 px source (`ffprobe` on the clip file).
4. **Match the loop phase at each test timestamp.** Ambient loops (clover puffs, twinkles, glints) must be in the same state as the clip frame. Where the clip frame shows none, ours shows none. Pin the glint position if the clip has one (shoe at 16.22 s, stage 347, 267). Don't add particles the clip doesn't show at that moment (R16).
5. **Show every pair in both orders.** A judge that answers "A" for every first-order pair (one did in round 3) has position bias; count a section only if the judge is right in both orders with a real design reason.
6. **Keep a table per round:** sections told apart out of 8 per judge, confidence, tells. Confidence fell from 85-95% in round 1 to a low of 52% in rounds 3 and 4, then went back up to 55-95% in round 6, and judges still picked the clip in most sections, so confidence alone is not a pass.
7. **Fix what the judges name that is real** (the clipped egg title, borders, clover fill) and skip what is test unfairness (cursor, frame state). When both judges name the same tell two rounds running, it is the tell that matters: here the clip's softer painterly art against the clean glossy redraws.
8. **Stop and bring Vanta the options** when the remaining tell is outside what the tools can do (Codex's image finish, see [[Workflow - Codex UI Image Generation]]). Don't keep spending tokens on prompt wording: the painterly pilot cost 48,234 tokens and changed nothing.

### Process
- **Clip download:** if the downloader returns a tiny file (521 bytes was a 403 page), it is not the reference. Check the size and `ffprobe` first.
- **Fresh start means fresh:** if Vanta says to disregard an earlier test, don't reuse its art, crops or builder.
- **Don't take "done" from the builder.** Supervisor observation in this run: at 03:12 local the lead session's turn result read "done (success), 122 turns" while its own `REPORT.md` said the blind test had failed 16/16. Whoever supervises checks the finish line (the blind test, twice in a row at chance) against the evidence.
- **Roblox image uploads are pre-approved** (2026-11-02), so don't stop to ask. "Allow once" prompts wake Vanta mid-run.
- **HTML+CSS first** lets motion and timing be checked in a browser against the clip, then the same time-based script is ported to Roblox. Measure press feel on the clip (0.883 scale in 0.13 s, spring back by 0.27 s, effect 0.28 s after release).


**Back:** [[Workflow Index]]

> **Default for every video (2026-11-02):** do not rely on 5 fps or 1 fps frames alone. Run the every-frame and sound passes in [[Workflow - Digest]] (`frames.sh` does it): numbered sheets of every frame in the busy window, sound hits with a spectrogram, and sound names.
