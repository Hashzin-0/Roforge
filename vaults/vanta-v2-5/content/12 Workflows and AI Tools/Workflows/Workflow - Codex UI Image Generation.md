---
tags: [workflow, ui, images, codex, icons]
updated: 2026-11-02
sources: [Fighter jet tests run 2026-11-01 (codex-ui-image skill), a pro dev - "Claude will prompt Codex for any images it needs", TikTok jet shop copy run 2026-11-02 (Test 008; skill SKILL.md and MASTER_PROMPT.md "What failed" sections)]
---
# Workflow - Codex UI Image Generation

Claude makes UI images by sending a filled master prompt to Codex's built-in image tool. A script then trims the result to a clean transparent PNG. Use this for item icons, shop, pet and weapon art, badges and card art.

**Skill:** `codex-ui-image` (`~/.claude/skills/codex-ui-image/`): `MASTER_PROMPT.md`, `gen.sh`, `fit.py`, `match.py`, `examples/`.

## Pick the mode
| Mode | When | How |
|---|---|---|
| **Design** | A GUI made from scratch from Claude's plan, or a reference used only for style | Claude describes the image in full: subject, measurable view, palette hex, outline colour, accent glow |
| **Copy** | Vanta sends a reference he wants copied one-to-one | Crop to the subject, upscale to about 1000 px wide, attach it, and use the short copy prompt: "recreate 1:1, same design/angle/colours, remove only background and text" |

## Steps
1. **Only the picture goes in the image.** Titles, prices, descriptions and buttons are Roblox UI (TextLabels and Frames). A plain card background is a Frame; a **painted** one (flames, smoke, light bursts, sparkles) is an image made with the CARD ART prompt, with the item, a lattice/stud tile and the UI layered on top. (2026-11-01 shop test: the flat-gradient cards were the most obvious difference from the reference.)
2. **Fill in the right block** of `MASTER_PROMPT.md` and save it as `prompt.txt`.
3. Run `bash ~/.claude/skills/codex-ui-image/gen.sh prompt.txt out.png [reference.png]`.
4. **Check it** on dark and on the card colour: angle, proportions, palette, outline, no text.
5. **Fix the wording and re-run.** One image per call.

## Settings (Pro plan friendly)
- **Codex agent model:** `gpt-6-luna` at low effort. It only passes the prompt along; the image tool does the drawing.
- **Image quality:** medium, never high. Low only for throwaway drafts.
- **Cost measured:** about 9k tokens and about 40 s per image with a reference.
- **Framing:** `fit.py` crops to the subject, adds an 8% margin and makes a 1024 square with real alpha. The image tool ignores padding requests.

## Test results (fighter jet card, 2026-11-01)
| Run | Prompt | Result |
|---|---|---|
| v1 Design | "side 3/4 view, slightly from above" | Too top-down and chunky. 19.5k tokens, because Codex tried to copy files and falsely said it had. |
| v2 Design | "almost pure side profile, camera about 15° above, body about 3.5× longer than tall" | Matched style and palette. 9.2k tokens. |
| v3 Copy | Cropped reference ×6, short 1:1 prompt | Close to 1:1 on the first try. It rebuilt the fins the text had covered. 8.8k tokens. |

## Lessons
- **Describe the view in measurable words:** degrees, length-to-height ratio, which parts are hidden. "3/4 view" alone drifts.
- **In copy mode, keep the text short.** Long descriptions pull Codex toward its own version.
- **Upscale tiny screenshots before sending.** The 213×71 reference needed ×6.
- **Don't ask Codex to copy files.** `gen.sh` collects the image from `~/.codex/generated_images/` itself.
- **Uploading to Roblox image assets is pre-approved** (Vanta, 2026-11-02: "I approve everything"). Still ask before publishing a game, Marketplace, or spending Robux or credits.

## Lessons from the TikTok jet shop copy (2026-11-02, Test 008 - TikTok Jet Shop HTML to Roblox Copy)
Vanta rejected 29 COPY-mode icons as flat stickers and the card art and header as wrong. Each rule below came from a rejected pair (`examples/rejected_*`).

### COPY mode, per image
- **Write the style line per crop.** One shared line ("flat cartoon cel shading, one shadow tone, one highlight") plus "don't make it more 3D" turned glossy 3D simulator icons into flat vector stickers. The text beat the attached crop. Look at each crop: flat cel or glossy 3D render, hard or soft outline, glow. Say what you see.
- **Name the shape before the category.** "Shoe" or "sneaker" pulled a stock side-view sneaker when the crop showed a puffy blue blob. "Glossy blue puffy blob shaped like a cloud, a shoe in the game" keeps the crop in charge.
- **Mirrored pair: generate one side and flip it.** Two generations of left and right corners came out different. Vanta approved the flipped one.
- **On a second miss, write the 3 visible differences into the prompt** (outline weight, proportions, gloss, how much of the frame it fills) instead of re-describing the subject. Round 2 chest and shoes came back clean but small and thin-outlined; the reference has a thick black outline, chunky inflated proportions, saturated gloss and fills its card.
- **Check every output next to its crop** before showing it.
- **The finish can't be prompted.** Codex's image tool keeps a clean, glossy finish whatever the words say. A "soft painterly, darker, denser" pilot on 3 items cost 48,234 tokens and the chest and shoe came back near-identical; the Halloween jet became a different aircraft. If the reference is rougher or more painterly than the tool's output, stop prompting. Options are another image model, hand painting, or the reference's own pixels (needs Vanta's OK, see R11).

### Card art, headers and strips
- **The tool returns about 2.6:1.** A 4:1 card or 8.7:1 header gets stretched if you let the page fill it, and every motif is squashed. Ask for a seamless, evenly spread background with motifs small enough that any band a third of the image tall looks like the reference, then **crop (never stretch)** a band to the card's exact ratio.
- **Loudness is per element.** "Quiet" fixed the header jets and washed out the card swirls, flames and glows, which are bold in the clip. Give each element's count and size relative to the card height (for example "about 12 jets, each about a quarter of the bar height").
- **Leave the lattice out of the art** when the lattice tile goes on top, or it doubles.
- **Colour-match with a script, not words:**
  `python -I ~/.claude/skills/codex-ui-image/match.py gen.png ref_crop.png out.png x0,y0,x1,y1 [x0,y0,x1,y1 ...]`
  - Boxes are clean background areas in the reference crop, clear of text, buttons and items.
  - It moves the output's per-channel mean and spread onto the reference. It asserts that every box lies inside the reference. It prints "ref mean | gen mean -> out mean".
  - Fighter card test: mean RGB 51/215/255 became 18/165/232, against the reference's 18/165/241.
- **Judge as a full card:** art, lattice tile, item, text and buttons at the card's size next to the reference card. Bare art next to a finished card always looks wrong.
- **Fixed-position glows or sparkles** (behind each item) land evenly spread, not where the prompt says. Generate the plain background and add each glow as its own layer at the measured position.
- **For a header, building from the clip's own pixels beat every redraw.** See [[Workflow - Reconstruct UI from a Reference Video]].



## Image-generation rules (Vanta's friend's prompt, adopted 2026-11-03)
Taken from the image sections of the friend's reference-sheet modeling prompt and built into the skill (`gen.sh`, `reject.sh`, `review.py`; full list in the skill's SKILL.md):
- **Check first.** Codex must be signed in with `image_generation` on; if not, stop that step and say why. Plan usage can't be read from the CLI, so never assume a batch is covered.
- **Budget.** One image per asset plus at most one corrected version. Going over needs Vanta's yes (`ALLOW_OVER=1`). Open **one combined review picture per round**, not each image, and report how many images were generated and opened.
- **Each output belongs to its own run.** The image is read from that Codex session's folder, never "the newest file". Every attempt is logged to `generation_log.jsonl` with run id, fingerprints, prompt, references, Codex version and tokens.
- **Retries only on errors, at most twice.** A finished image you don't like uses up the correction.
- **Keep rejects** with a dated `_rejected_` label; never delete them.
- **One sample before a batch;** quality medium (low for drafts), never high.

Why: the 2026-11-03 Christmas shop copy (`dx7zy.mov`) used about 35 images with no cap. Four runs returned nothing while the old script picked "the newest file". Vanta scrapped the build ("the backgrounds dont look the same"; the price icon should just be the Robux symbol). The per-image lessons from that run are in the skill's "What failed" list.

## Related
- [[Workflow - Autonomous Game Pipeline]]: images are requested from inside build tasks.
- [[Workflow - Build Code-Only Cartoon UI Icons]]: the no-image alternative.
- [[Reference Breakdown - Glossy and Studded Icon Styles]]: icon style recipes.
