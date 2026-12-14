---
tags: [workflow, digest, references, lune, security, registry]
updated: 2026-11-02
sources: [Vanta's standing request "study these like Corey says... and then add to the vault", the 2026-10/11 study batches (packs, flipbooks, 88 TikTok clips), tests run 2026-11-02]
---
# Workflow - Digest

The `/digest` skill: the repeatable way to turn anything Vanta sends (packs, Figma files, flipbooks and images, videos, TikTok and YouTube links, scripts, models, archives) into vault knowledge. Digesting a batch counts as a standing OK to write to the vault for that batch. It lives at `~\.claude\skills\digest\`.

## The loop
1. **Intake and dedupe.** `digest.py intake <files/folders/links>` fingerprints each input (sha1, or the normalised URL for links), skips what's already digested and says which note it went into, then groups the new items by kind with the tool to use.
2. **Plan.** A small or single-kind batch is done directly. A big or mixed batch is split by kind across parallel readers; one writer merges, so the notes stay consistent.
3. **Extract with the right tool** (table below).
4. **Security triage** every pack and script, with a verdict per item. Never run, insert, publish or upload a digested pack, and never visit a webhook or product id found in one.
5. **Measure, don't describe.** Every number comes from the file or a measurement; estimates are labelled "by eye".
6. **Write the note** from the Reference Breakdown template, or add a dated section to the existing note on the same thing. Lessons become rules, and options come with tradeoffs for Vanta to choose.
7. **Index and register.** One line in the area index, and `digest.py add` for every input so it's never redone.
8. **Report briefly:** new vs skipped, notes written, security verdicts first, the few best lessons, anything not studied.

## Tools per kind
| Kind | Tool | Pulls out |
|---|---|---|
| Pack (.rbxm/.rbxl) | `lune run scripts/packdump.luau <file> <outdir>` | class counts, tree, every script (saved and scanned for backdoor patterns), asset ids, the look values of effects, lights, materials and UI |
| Figma (.fig, or a "pack" that's really a zip) | unzip, then `node scripts/figdecode.mjs canvas.fig out.json` | frames, sizes, fills, strokes, radii, fonts, auto-layout |
| Image or flipbook | `python scripts/measure.py <files> --sheet sheet.png` | grid, frames used, coverage curve (burst timing), alpha vs black background, value split, colours, needed fixes |
| Local video | `bash scripts/frames.sh <file> <outdir>` | overview sheet, the busiest ~5 s at 5 fps, sound timing |
| Animation detail (video) | `python -I scripts/everyframe.py <file> <outdir> --start S --dur 5 --crop x0,y0,x1,y1` | EVERY frame of a busy window at the real fps, as numbered contact sheets plus `activity.csv`; exact time of each hit, pop-in, squash, overshoot, 1-2 frame flash. `frames.sh` at 5 fps misses these |
| Sound (video) | `python -I scripts/listen.py <file> <outdir> --zoom t0,t1 --marks time:label` | every sound hit: time, loudness, brightness, strongest tone, decay, plus a spectrogram. Measures, does not recognise |
| Moments (video) | `python -I scripts/moments.py <file> <outdir>` (frames.sh runs it) | every moment of motion in the whole clip with start, peak, end, where, and a row of 8 frames each |
| Timeline check (video) | `python -I scripts/check_timeline.py moments.json timeline.txt --sound onsets.json` | fails and lists every detected moment or sound hit with no timeline entry; run until it exits 0 |
| Sound names (video) | same python, `scripts/hear.py <file> <listen_outdir>` | free local AST AudioSet classifier (MIT, ~350 MB): top-5 labels per hit ("Ding", "Plop", "Jingle bell"). General-sound model, not told what to expect. No speech (Whisper not installed) |
| TikTok / YouTube | the embed-player method in `references/video-links.md` | frames and timing; never log in, mute and pause when done |
| Script | read as text, grep the flags in `references/security.md` | what it does, how it's structured, trust problems |

## The registry
- `~/.claude/digest/registry.jsonl`, one line per digested source: fingerprint, path, kind, the note it went into, security flags, date. `digest.py find <text>` answers "did we already study X?" and `stats` summarises.
- **Seeded 2026-11-02 with 293 sources:**
  - 233 files from the earlier hand-off list (116 packs, 8 audio, 1 Figma file, 1 script, 1 archive, 106 others);
  - the 58 flipbook sheets;
  - the sky-dive clip and the shop TikTok.
- The other 247 files on that hand-off list were not seeded (missing on disk, or no vault note names them), so they still show as new.
- Batches Vanta pasted only into chat, never saved as files, can't be fingerprinted.

## Tested 2026-11-02
- `intake` on the sky-dive video, the shop TikTok link and the folder of 58 flipbook sheets: all 60 reported as new before registering, then recorded.
- `measure.py` found the 4×4 grid with no hint from the file name on two sheets, the 1×1 on a single image, and reported the 6×3 black-background sheet's fixes (not 1024, wrong grid, no alpha), reading that 6×3 from the file name.
- `frames.sh` on the sky-dive clip found the busiest window at 4–8.8 s and sound from 3.0 s to 26.2 s, which matches the hand analysis.

## Animation and sound pass (added 2026-11-02)
**This is the default for every video, for Claude and Codex, whether Vanta sent it or it was found. `frames.sh` now runs it automatically.** After the sheets, write the beat timeline and run `check_timeline.py` until it passes (the completeness check from a pro dev page 10, built 2026-11-02). It is wired into the prompt router (a `video` route), the Codex instructions, the builder agents and `references/video-links.md`.
When the clip is about animation: run `frames.sh` first to find the busy window, then `everyframe.py` on that window (keep `--dur` about 5 s, about 5 sheets at 30 fps), look at the sheets, then `listen.py` and `hear.py` for the sound and line the hit times up with the frame times. Tested on `dx7zy.mov`: it found a hard cut, a pop-in overshoot, uneven tap spacing, a 2-frame burst flash and a 0.1 s sound lag that the 5 fps pass missed (see [[Reference Breakdown - Christmas Shop With Cookie Tap Reveal]]).

## Known limits
- Every-frame and sound passes cost more usage than a skim: use them on busy windows, not the whole clip.
- Sound is measured and classified by a general model; I do not hear it, and speech is not checked until Whisper is installed.
- Lune isn't a Roblox runtime: an offline read shows structure, not behaviour.
- The grid guess trusts an `NxM` in the file name first, then looks for empty borders. Glance at the sheet.
- Not done: a per-game coverage record (what was captured and what's still missing for each game). It came from another setup's idea: Vanta's vault is organised by topic, so it's his call.

## Backdoors this workflow found (study only)
Full detail and the tells to search for are in the skill's `references/security.md`. Findings so far: ACSM 1.0.0 (friend-triggered `require` of a product description, Discord webhook, 11 stranger admins), Low Poly Textures Pack (`require(Pose.Value)`, skips Studio), HOOD INTRO (webhook, client-trusted damage), AdminAbusePack (hidden requires, outsider admin), WaterSystemV5 and TraversalSystemV1 (require backdoors), Farm Assets (F3X auto-update require).

**Related:** [[Workflow - Analyze Roblox Files Offline with Lune]] · [[Workflow - Study a User-Provided Video with FFmpeg]] · Workflow - Builder and QA Agents, Audits and Evidence Checks

**Back:** [[Workflow Index]]
