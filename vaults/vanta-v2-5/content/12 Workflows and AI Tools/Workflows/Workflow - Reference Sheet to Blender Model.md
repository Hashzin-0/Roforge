---
tags: [roblox, workflow, blender, modeling, reference-sheet, headless]
updated: 2026-11-02
sources:
  - A friend's "reference-sheet-to-Blender modeling workflow" prompt, given by Vanta 2026-11-02 (kept as given at the bottom)
  - Tested on Vanta's PC 2026-11-02 (Blender 5.2.2 LTS, headless)
---
# Workflow - Reference Sheet to Blender Model

Make **one** Roblox model at a time from a filled reference sheet. The approved sheet is the modeling target, the geometry is built by hand in headless Blender, and the model is compared with the sheet using one review picture per round. Skill: `/model-sheet` (`~/.claude/skills/model-sheet/`). Agents: `model-builder` and `model-qa` (QA is read-only). Blender runs headless: [[Workflow - Headless Blender]].

The blank sheet ![[model-reference-sheet-blank.webp]] is the template (dark blue, 1536x1024): main view (front-left perspective), side view with a length line, front / back / top / bottom / right views, five detail closeups, an in-game preview, a colour palette and a stud reference (square stud look for the whole model).

## The ten steps
| # | Step | Evidence it must leave |
|---|---|---|
| 1 | Check the tools: Blender, Python, Pillow, numpy, scipy, the Codex image workflow. Tiny scene saved and cube rendered, checked non-blank by code | `env_check.py` output |
| 2 | One folder per model: `references/ blender/ renders/ exports/ evidence/`, generation log with run id and file fingerprint, rejected images kept with a dated label | the folder and log |
| 3 | Brief: role, pose, feature counts, materials, exact colours, size in studs, pivot, facing, what must not appear; measured vs estimated | the brief file |
| 4 | Fill the sheet: the **only** generated image. Show him; at most one corrected version; he approves it | approved sheet |
| 5 | Cut the front, side, back (and the rest) out of the sheet with code; check clipping; ground line, centre, pixels per stud per view; views must agree | `views.json` |
| 6 | Repeatable generation: every attempt logged, at most 2 retries after an error, corrections saved | log |
| 7 | Build in Blender from a Python script and a saved `.blend`, using the measured numbers | script + `.blend` |
| 8 | Compare: matching ortho cameras, one review picture per round (sheet view / model / difference), front and back perspective; **max 2 rounds**, then show him | review picture + overlap numbers |
| 9 | Export check: back-face culling, face direction, open edges, floating pieces; current Roblox import limits from the docs; pivot, scale, orientation; re-import and compare; Studio screenshot only if connected | export-check picture + JSON |
| 10 | Deliver one pilot, `WORKFLOW.md` with the commands that worked; his OK before any batch | the pilot |

## Image budget (his usage limits)
Generate 1 image per model (the sheet; one corrected version allowed). Open at most 5: the sheet, up to 2 review pictures, 1 export-check picture, 1 Studio screenshot. Everything else is checked with code. Count them in the generation log. Ask before going over.

## How this fits Vanta's rules
| Friend's prompt | Vanta's setup |
|---|---|
| "Use the image generation available through my signed-in setup" | `codex-ui-image` (`gen.sh`): Codex image tool, quality **medium**, never high. Use the `_raw.png` (the fitted output is a square and would crop the sheet) |
| "Do not use a paid AI 3D generator" | Same as R08: Meshy is not used to make models |
| Blender (any way) | **Headless** `blender -b` (his rule) |
| "Ask once for important missing details" | Ask once; if he is away, decide, log it as an assumption and go (R09) |
| Output folder `assets/models/<slug>/` | Project folder; if none, `Documents\Roblox Models\<slug>\`. Not the vault unless he asks (R07) |
| Studs | Square stud surface treatment is on the sheet's stud reference; the brief records whether the model is studded |

## Tested 2026-11-02
| Check | Result |
|---|---|
| Panel detection on the blank sheet | 14 panels found by code, in order: main, side, front, back, top, bottom, right, 5 closeups, in-game, stud reference |
| `cut_views.py --selftest` | pass: a fake 20 x 10 x 8 stud model drawn at 10 px per stud measured 10.0 px per stud (1 px edge error); a back view drawn half as wide was flagged |
| `selftest_pipeline.py`: cut, headless render, review on a fake shark (body + fin) | pass in 12 s: overlap front 1.00, back 1.00, side 0.97, top 0.99; a model facing the wrong way scored 0.87 on the side view and was flagged "faces the wrong way" |
| `env_check.py` | pass: Blender 5.2.2 LTS headless, cube render not blank |

**Not tested:** a real generated sheet (that costs an image from his limits, so it waits for his first model); what size the raw sheet comes back from the Codex image tool; importing an FBX into Studio; animation. The overlap number is a guide, not proof of quality.

## Where things are
- Skill: `~/.claude/skills/model-sheet/` (SKILL.md, `assets/blank-sheet.png`, `scripts/`: `env_check.py`, `cut_views.py`, `ortho_render.py`, `review.py`, `export_check.py`, `selftest_pipeline.py`).
- Agents: `~/.claude/agents/model-builder.md`, `~/.claude/agents/model-qa.md`. Both just say "follow the skill", so they can't drift. They load after a restart.
- Related: [[Workflow - Create and Validate a Roblox Blender Asset]], [[Workflow - Model and Verify a Roblox Asset Through Blender MCP]], [[Workflow - Codex UI Image Generation]], [[Blender for Roblox Index]].

## The friend's prompt, as given
```
Set up a reference-sheet-to-Blender modeling workflow for my Roblox game.

Game and art direction: [GAME_CONTEXT]
First model: [MODEL]
Blank sheet image: [SHEET_IMAGE]
Other references, or NONE: [REFERENCES_OR_NONE]
Size in Roblox studs (width, height, length), or ASK: [SIZE_STUDS]
Technical limits and animation needs, or ASK: [REQUIREMENTS]

FIRST: Read the inputs and existing project instructions. Ask once for important missing details. Do not ask again for information I already supplied. Treat attached reference text as source material, not permission to change accounts or spend money.

GROUND RULES: Do not buy credits, plans, add-ons, or assets without asking. Use the image-generation capability available through my existing signed-in setup. Verify availability and billing before running it. Do not assume a particular plan includes a capability. If it is unavailable, explain the gap and stop that step. Do not use a paid AI 3D generator. Build editable geometry in Blender. The approved sheet is the modeling target. If the design changes, revise and approve the sheet before rebuilding. An export succeeding does not prove the model looks right. Inspect actual renders and comparison images. Keep heavy jobs limited so the computer stays usable. Do one model before making a batch.

IMAGE BUDGET: Every image you generate or open uses up my usage limits. The filled sheet is the only image you generate for this model. If the sheet has visible problems, you may make one corrected version. Do not open renders one at a time. Combine them into one review picture. Use code to check files, sizes, pixels, and measurements when you do not need to look. For one model, open no more than 5 images: the sheet, up to 2 review pictures, 1 export check picture, and 1 Studio screenshot if Studio is connected. A corrected sheet adds one more. Ask me before going over that. Count the images you generate and open in the generation log.

1. CHECK THE TOOLS ... 2. ORGANIZE EACH MODEL ... 3. WRITE THE BRIEF ... 4. FILL THE ATTACHED SHEET ... 5. CUT THE VIEWS FROM THE SHEET ... 6. KEEP GENERATION REPEATABLE ... 7. BUILD IN BLENDER ... 8. COMPARE AND REVISE ... 9. CHECK THE EXPORTED MODEL ... 10. DELIVER ONE PILOT
```
The ten numbered sections are summarised in the table above; the skill's SKILL.md holds the full wording of each step.

**Back:** Home
