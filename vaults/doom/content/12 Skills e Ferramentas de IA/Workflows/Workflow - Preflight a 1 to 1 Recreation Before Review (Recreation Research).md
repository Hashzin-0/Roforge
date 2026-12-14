---
tags: [workflow, recreation, qa, failure-catalogue, roblox]
updated: 2026-11-03
sources:
  - Test 007 - TikTok Shop UI Copy
  - Test 008 - TikTok Jet Shop HTML to Roblox Copy
  - Test 009 - Jet Shop Small-Screen Check
  - [[Reference Breakdown - Christmas Shop With Cookie Tap Reveal]]
---
# Workflow - Preflight a 1 to 1 Recreation Before Review (Recreation Research)

**Status:** checklist synthesized from the cited tests and reference study. UI examples are specific evidence; transfer the measurement and review method to maps, animation, VFX, FX and sound without assuming UI dimensions apply.

## Checklist
1. [ ] **Vault was not read before building** — required references and rules were missing; route to the vault, read the task notes, and gate edits on that read. (Test 007 - TikTok Shop UI Copy)
2. [ ] **Emoji or clip-art replaced reference art** — no source-matched art was prepared; make a source-crop redraw for each distinct image and reject placeholders. (Test 007 - TikTok Shop UI Copy)
3. [ ] **Canvas filled the whole screen and clipped decoration** — the design had no Play-mode margin; fit the panel to about 92% of screen height and verify at the target viewport. (Test 007 - TikTok Shop UI Copy)
4. [ ] **Header height and section-band proportions drifted** — the design canvas was copied without measuring major bounds; compare header, section bands, and bottom safe margin against the clearest source crop. (Test 007 - TikTok Shop UI Copy)
5. [ ] **Header silhouettes were too bright, blue, or large** — low-resolution visual guesses misread opacity and scale; sample the sharpest crop and compare each silhouette's size, value, angle, and opacity. (Test 007 - TikTok Shop UI Copy; Test 008 - TikTok Jet Shop HTML to Roblox Copy)
6. [ ] **Card colors were guessed from blurry video** — hues and local gradients shifted; use the sharpest crop and sample colors instead of estimating by eye. (Test 007 - TikTok Shop UI Copy)
7. [ ] **Still artwork was animated or animation was missed** — sparse frames encouraged guesses such as jets flying; step through motion densely and treat a still pose as still. (Test 007 - TikTok Shop UI Copy)
8. [ ] **Mid-roll price numbers were copied as final values** — transient counter states were mistaken for settled state; compare at the same settled timestamp and record transient values separately. (Test 007 - TikTok Shop UI Copy)
9. [ ] **Generic style advice overrode the reference finish** — studs were added to glossy buttons and static lattice drifted; source appearance wins over a stored recipe, and only reproduce motion visible in the source. (Test 007 - TikTok Shop UI Copy)
10. [ ] **Panel body became opaque** — transparency visible through the shop was lost; compare against the world behind the panel and reproduce the translucency. (Test 007 - TikTok Shop UI Copy)
11. [ ] **Buttons or lattice used the wrong finish** — texture was removed or made too strong/moving; inspect the source at the target size, match texture scale/strength, and keep static textures static. (Test 007 - TikTok Shop UI Copy; Test 008 - TikTok Jet Shop HTML to Roblox Copy)
12. [ ] **Card glow, hue outline, or border weight differed** — flat fills and generic borders replaced per-card treatment; measure each card's radial centre and edge profile rather than applying one global style. (Test 007 - TikTok Shop UI Copy; Test 008 - TikTok Jet Shop HTML to Roblox Copy)
13. [ ] **Purchase effect collapsed into one ball** — several items emitted as a clump; separate item instances and check their spacing and order at each beat. (Test 007 - TikTok Shop UI Copy)
14. [ ] **Old corners, labels, or fills remained under the new design** — iterative edits left duplicate UI; remove superseded instances and inspect every corner and overlap at magnification. (Test 007 - TikTok Shop UI Copy)
15. [ ] **Default fonts survived beside the chosen font** — dozens of labels remained on `LegacyArial`; audit every text object and compare typography in the running copy. (Test 007 - TikTok Shop UI Copy)
16. [ ] **Images popped in late or were missing** — one required card image was absent and other assets loaded after the first frame; inventory every visible reference asset, preload it, and verify the first Play frame. (Test 007 - TikTok Shop UI Copy)
17. [ ] **COPY-mode icons became flat sticker art** — one batch style sentence overwhelmed the crop; describe a style per crop, name the shape before its category, and on a repeated miss list the visible differences. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
18. [ ] **Category words substituted the wrong object** — “shoe” produced stock sneakers and “speed blobs” produced multiple shoes; lead with silhouette, proportions, pose, and crop-specific shape cues. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
19. [ ] **A requested painterly finish stayed clean or changed the object** — extensive prompt retries produced no gain and a different aircraft; stop prompting after measured no-gain and log the remaining finish as unresolved. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
20. [ ] **Header/card artwork was stretched to fit** — generated images had different aspect ratios and doubled texture; crop to the target ratio, never stretch, and keep texture either in the image or in the overlay, not both. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
21. [ ] **A global “quiet” pass washed out bold card effects** — one correction was applied to every element; tune loudness per layer and judge the full card at source scale. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
22. [ ] **Procedural shaded balls looked unlike toon VFX** — geometry was smooth and small; use the source's silhouette, outline, fill, and timing as separate measured properties. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
23. [ ] **A puff had a transparent hole absent from the reference** — sprite fill was wrong; inspect against light and dark backgrounds and regenerate/repair the opaque center. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
24. [ ] **Sparse motion checks missed intermediate VFX and one-to-two-frame offsets** — hero frames and 0.2 s samples hid timing errors; inventory every motion event and compare source-rate strips around transition, peak, and settle, leaving the item failed until offsets are fixed. (Test 008 - TikTok Jet Shop HTML to Roblox Copy; [[Reference Breakdown - Christmas Shop With Cookie Tap Reveal]])
25. [ ] **A 403 error page was mistaken for the video** — a tiny HTML response was saved as `.mp4`; verify file size, `ffprobe` stream, dimensions, and duration before treating a download as evidence. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
26. [ ] **Comparison used the wrong resolution/codec chain** — a 576 px encode made the recreation softer than the actual 1080x1920 HEVC source; probe the source and run both sides through the same crop, codec, bitrate, and decode path. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
27. [ ] **Cursor visibility gave judges a free clue** — pointer appeared on one side only; mask the same cursor region on both images. (Test 007 - TikTok Shop UI Copy; Test 008 - TikTok Jet Shop HTML to Roblox Copy)
28. [ ] **Left/right position bias looked like a pass** — judges picked one side regardless of content; show both pair orders and count correct only when both are identified with a real design tell. (Test 007 - TikTok Shop UI Copy; Test 008 - TikTok Jet Shop HTML to Roblox Copy)
29. [ ] **Looping animation was captured at different phases** — particles and glints appeared in mismatched states; match the reference timestamp and loop phase before judging. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
30. [ ] **Small judge samples swung sharply between rounds** — one apparent pass was noisy; use fresh repeated rounds or a pooled, predeclared criterion and report the counts. (Test 007 - TikTok Shop UI Copy; Test 008 - TikTok Jet Shop HTML to Roblox Copy)
31. [ ] **A one-image confidence test was treated as proof of 1:1** — it measures perceived resemblance, not direct indistinguishability; retain the actual owner mix-up test as the finish line. (Test 007 - TikTok Shop UI Copy)
32. [ ] **A copied `UIScale` made phone emulation report false offscreen UI** — the clone kept script scale from a 1914x793 window; strip runtime scale from the clone and apply the game's contain-fit rule, logging that inference. (Test 009 - Jet Shop Small-Screen Check)
33. [ ] **Capped audit output hid per-size failures** — only the first 60 items were printed; group duplicates and report counts by device/viewport. (Test 009 - Jet Shop Small-Screen Check)
34. [ ] **An empty audit could look like a clean pass** — zero inspected objects proves nothing; require and report a nonzero inspected count before trusting results. (Test 009 - Jet Shop Small-Screen Check)
35. [ ] **A heuristic touch-size warning was presented as a Roblox rule** — 44 px was a local guideline; label it as a heuristic and leave a copy-changing decision open for the owner. (Test 009 - Jet Shop Small-Screen Check)
36. [ ] **Emulator results were presented as physical-device proof** — screen emulation did not check real touch, safe areas, rotation, or hardware; list those as untested until a real device pass is run. (Test 009 - Jet Shop Small-Screen Check)
37. [ ] **Text/art clipping passed unnoticed** — the Egg title extended past its card; compare text/image bounds against the clipped card at the reference frame. (Test 008 - TikTok Jet Shop HTML to Roblox Copy)
38. [ ] **Different prompts or animation phases were compared** — capture state was mismatched; align open/close, purchase, hover, and idle states at the same timestamp. (Test 008 - TikTok Jet Shop HTML to Roblox Copy; [[Reference Breakdown - Christmas Shop With Cookie Tap Reveal]])

## Stop before review
- Run the relevant asset, bounds, and text checks; confirm the audit inspected the intended objects and the capture is the live target scene.
- Compare static and moving states at matching crop, resolution, timestamp, and phase. Record measured facts, estimates, and unresolved items separately.
- Use a fair blind protocol, report failures honestly, and reserve the final “indistinguishable” claim for the owner's direct mix-up test.

**Limits:** this catalogue turns the cited UI tests into transferable preflight checks; it is not evidence that every failure applies to every map, animation, VFX, FX, or sound task.
