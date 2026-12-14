# Vanta Prompt Pack (33 prompts)

Every prompt from the course in one file. Replace the [BRACKETS], send one prompt per message.

## Module 1: Set Up Your Studio

### P01 · Build the vault
```
GOAL     Turn my empty folder into a Roblox dev vault the AI can use.
INPUTS   Vault folder: [VAULT_PATH]
         About me (skills, hours per week, budget): [ABOUT_ME]
STEPS    1. Look at the folder first. Keep anything already there.
         2. Make folders: 00 Inbox, 01 Research, 02 Knowledge, 03 Projects,
            04 Workflows, 99 Templates.
         3. Write Home.md: what each folder is for, plus a line telling me
            to open the graph view (Ctrl/Cmd+G).
         4. Write About Me.md using only what I told you.
         5. Write AGENTS.md (or add to it): read related notes before work,
            label facts vs guesses, save real findings after work, use
            [[wikilinks]].
         6. Add three templates: Research Note, Decision, Bug Fix.
PROOF    List every file you created and read two of them back.
NEVER    Overwrite or delete existing files. Invent facts about me.
REPORT   Files made, and how I open the vault in Obsidian.
```

### P02 · Link the game to the vault
```
GOAL     Make every future chat in my game folder use the vault.
INPUTS   Game folder: [GAME_FOLDER]
         Vault folder: [VAULT_PATH]
         Game name: [GAME_NAME]
STEPS    1. Read any instruction files in both folders (AGENTS.md, CLAUDE.md).
         2. Add a short rule to the game's instruction file: where the vault
            is, read the related notes before big work, save decisions,
            fixes and test results after.
         3. Create Projects/[GAME_NAME]/Status.md in the vault: goal,
            current state, next step.
PROOF    Show the lines you added and the new Status note.
NEVER    Remove existing rules. Put code inside the vault.
REPORT   What future chats will now do automatically.
```

### P03 · Prove the connection
```
GOAL     Prove you can read the vault, write the vault and see Studio.
INPUTS   none
STEPS    1. Read Home.md and tell me one line from it.
         2. Write 00 Inbox/Connection Test.md with today's date, then read it back.
         3. Through Studio MCP, name the open place and count the children
            of Workspace.
PROOF    Three separate results: READ ok/failed, WRITE ok/failed, STUDIO ok/failed.
NEVER    Report a check as passed if you did not run it.
REPORT   The three results and the fix for any that failed.
```

## Module 2: Find a Game Worth Making

### P04 · Trend scan to 3–5 ideas
```
GOAL     Turn a market scan into 3-5 small game ideas I could test.
INPUTS   Games I like or want to make: [INTERESTS]
         My limits (solo/team, hours, budget): [LIMITS]
         Screenshots, recordings or scan data: [RESEARCH_OR_FOLDER]
STEPS    1. Write ONE research question and the decision it informs. STOP for my OK.
         2. Scan the tracker's trending list as a logged-out visitor, sorted by
            lowest visits. Record 50-150 rows with the time you looked.
         3. Work out players per 100k visits. Group titles by theme words.
         4. Open the charts of the strongest 5-10. Label each holding, fading
            or collapsed against its own peak.
         5. Count look-alikes for each theme with a Roblox search. Record the
            search words.
         6. Save it all in my vault under 01 Research/Trend Scan YYYY-MM-DD.
            STOP and tell me what you saved.
         7. Give 3-5 ideas. For each: the fantasy in one sentence, the core loop,
            the first reward the player can USE, the repeated choice, the twist,
            the smallest playable version, and the trend risk.
         8. Compare them in a table (in words, not scores) and recommend one.
            STOP: I choose.
PROOF    Every number has a source and a time. Facts are labelled FACT,
         reasoning is labelled GUESS.
NEVER    Log in, pay or get around paywalls. Promise a hit. Switch trackers
         without asking.
REPORT   What you did, what you saved, what you couldn't check.
```

### P05 · Break down a reference game
```
GOAL     Learn what a reference game does well, from real footage.
INPUTS   Recording or screenshots: [REFERENCE]
         What to focus on: [FOCUS]
         My game, in one line: [MY_GAME]
STEPS    1. Say which files you could actually open.
         2. With timestamps: the player's action, the reward, the next choice,
            and how the loop repeats.
         3. The UI: what's on screen, what's hidden, how buttons react.
         4. The first 3 minutes: how fast is the first reward?
         5. What I should borrow, what doesn't fit my game, and why.
PROOF    Timestamps for every claim. Visible behaviour kept apart from
         guesses about hidden systems.
NEVER    Guess revenue, retention or exact formulas from looks alone.
REPORT   Save it as a study note in the vault, linked to my project.
```

### P06 · Analyse a dev video or transcript
```
GOAL     Turn a creator's advice into claims I can check.
INPUTS   Source (file, link or transcript): [SOURCE]
         My question: [QUESTION]
STEPS    1. Say what you can access: video, audio, transcript or frames only.
         2. List the useful claims with timestamps or quote locations.
         3. Sort them: creator claim / visible proof / your idea.
         4. For anything doubtful, suggest a small test.
PROOF    No timestamp, no claim.
NEVER    Pretend to hear audio you can't access. Invent statistics.
REPORT   Answer my question in five lines, then save the full report in the vault.
```

### P07 · Study thumbnails I like
```
GOAL     Find out why certain game images catch my eye.
INPUTS   Images: [IMAGES]
         What I like about them: [WHAT_I_LIKE]
         What my game really offers: [GAME_PROMISE]
STEPS    1. For each: main subject, framing, contrast, colours, the story in one look.
         2. Shrink each to card size and say what still reads.
         3. Write a reusable thumbnail brief built from my game's real content.
PROOF    Notes taken at card size, not only at full size.
NEVER    Claim an image "performs" without click data.
REPORT   The brief, saved in the vault.
```

## Module 3: Lock the Core Loop

### P08 · Stress-test my concept
```
GOAL     Find the weakest point of my concept before I build it.
INPUTS   Concept: [CONCEPT]
         My limits: [LIMITS]
         Evidence or references: [EVIDENCE_OR_NONE]
STEPS    1. Write the loop sentence. If you can't, say what's missing.
         2. Name the first usable reward and when it arrives.
         3. Name the repeated choice or the reason to come back.
         4. Name the riskiest assumption, and one real game that disproves it.
         5. Design the smallest playable test: what to build, who plays it,
            what to watch.
         6. Say what result would make me change direction.
PROOF    Every mechanic you suggest is labelled PROPOSAL.
NEVER    Treat a popular reference game as proof my idea will work.
REPORT   Verdict in one line (build / tweak / rethink), then the details.
```

### P09 · Write the one-page design doc
```
GOAL     Write the build brief every later chat will follow.
INPUTS   Chosen concept: [CONCEPT]
         Research notes to use: [NOTES]
STEPS    1. Loop sentence, the player fantasy, the target player.
         2. The first 3 minutes, beat by beat (what the player sees and does).
         3. A Must build list and a Later list.
         4. The economy in one table: currencies, where each comes from, what
            each is spent on.
         5. Open questions.
         6. Save as Projects/[GAME]/Design Doc.md and link it from Status.md.
PROOF    Fits on one screen. Every Must build item serves the loop sentence.
NEVER    Add systems that aren't needed for the loop.
REPORT   The doc, and what you need from me.
```

## Module 4: Build the First Playable

### P10 · Build the first playable
```
GOAL     Build the smallest complete version of my loop in Studio.
INPUTS   Design doc: [DESIGN_DOC]
         Place: the Studio place connected right now.
STEPS    1. Read the project instructions and design doc. Look at what
            already exists in the place before adding anything.
         2. Build ONLY the Must build list, with simple parts.
         3. Server owns rewards, currency and saving. Validate every remote
            for type, range, cooldown and ownership.
         4. Press Play and run the full loop yourself through Studio MCP.
         5. Fix what breaks. Run it again.
         6. Save results in the vault: what works, what failed, what's untested.
PROOF    A playtest log: each loop step marked PASS or FAIL, plus the
         Output window showing no errors.
NEVER    Add polish or Later items. Publish. Trust the client with values.
REPORT   Loop status, files changed, what I should test by hand.
```

### P11 · Fix what a playtester got stuck on
```
GOAL     Remove the friction a real player hit.
INPUTS   Where they got stuck (time, place, what they did): [OBSERVATIONS]
STEPS    1. Reproduce each stuck moment in Studio.
         2. Find the cause: unclear goal, slow reward, hidden button, bug.
         3. Make the smallest fix for each one: a clearer prompt, a faster
            first reward, an arrow, a bug fix.
         4. Run the whole loop again from a fresh join.
PROOF    Before/after for each issue.
NEVER    Add a tutorial wall of text as the fix.
REPORT   Fixed / not fixed / needs my decision.
```

## Module 5: Models, Animation and VFX

### P12 · Model from a reference sheet
```
GOAL     Make ONE Roblox-ready model from an approved reference sheet.
INPUTS   Model: [MODEL]
         Game style: [STYLE]
         Size in studs (W x H x L) or ASK: [SIZE]
         Blank sheet or references: [SHEET_AND_REFS]
         Animation needs or NONE: [ANIMATION]
STEPS    1. Check the tools first: Blender, Python with Pillow and numpy, and the
            image tool. Render a test cube and confirm it isn't blank, using code.
         2. Write the brief: role, pose, feature counts, colours (hex), size,
            pivot, facing, and what must NOT appear.
         3. Fill the sheet (the ONLY image you generate). Same pose and features
            in every view, flat orthographic front/side/back. STOP for my approval.
         4. Cut the views out with code. Measure ground line, centre and pixels
            per stud for each view.
         5. Build it in Blender from a script with named parts and materials.
            Save the .blend.
         6. Review picture: sheet view | render | difference, for each side.
            Fix the biggest mismatch. Max 2 rounds, then show me.
         7. Export check: back-face culling, normals, open edges, floating parts,
            pivot, scale. Export FBX or GLB and import it into Studio.
PROOF    The approved sheet, the last review picture, the export check
         picture, and one Studio screenshot.
NEVER    Generate extra images or open more than about 5 without asking.
         Buy credits. Call it finished without looking at it.
REPORT   What matches, what's still off, the commands that worked
         (save them as WORKFLOW.md).
```

### P13 · Study a creature or character reference
```
GOAL     Write a build spec from a model I like.
INPUTS   Media: [SOURCE]
         Details to keep: [DETAILS]
STEPS    1. Shape, proportions, main parts, colour areas, surface details.
         2. Studs, trims, faces: only where visible.
         3. Movement, described apart from the still look.
         4. Mark every estimate, and every hidden or unknown part.
PROOF    Source frames or image names for each feature.
NEVER    Invent triangle counts or rigs you can't see.
REPORT   The build spec, saved in the vault.
```

### P14 · Fix holes in a mesh
```
GOAL     Find and fix why parts of my model turn see-through.
INPUTS   Model file: [MODEL]
         Views that show the problem: [VIEWS]
STEPS    1. Check the cause before fixing it: flipped normals, missing faces,
            single-sided thin parts, or a material setting.
         2. Fix it in the source file.
         3. Render the same views again. Re-import into Studio if connected.
PROOF    Before/after from the exact views that showed the holes.
NEVER    Guess the cause without checking.
REPORT   The cause, the fix, and a one-line prevention rule for the vault.
```

### P15 · Fix an animation
```
GOAL     Fix the weak part of an animation and keep the good parts.
INPUTS   Animation: [ANIMATION]
         Reference or NONE: [REFERENCE]
         Keep: [KEEP]
         Change: [CHANGE]
STEPS    1. Watch it in motion. Check the start, middle, end and loop seam.
         2. Fix only the named problem, with the project's own tools.
         3. Check priority and looping (a common silent bug).
         4. Test it in game on the real character.
PROOF    A short review clip, or a frame strip from the motion.
NEVER    Judge timing from one still frame.
REPORT   What changed, and what to check by eye.
```

### P16 · Build a layered hit effect
```
GOAL     Make one impact effect that hits hard and stays readable.
INPUTS   Effect (e.g. sword slash, fire punch): [EFFECT]
         Colours: [COLOURS]
         Reference clip or NONE: [REFERENCE]
STEPS    1. If there's a reference, write its beat timeline (time -> what appears).
         2. Plan 3-5 layers: flash, main shape, specks, light pop, sound.
         3. Build with ParticleEmitters, Beams or Trails using drawn-style
            textures. Set LightInfluence on purpose.
         4. Fire it 10 times. Check it cleans itself up (no leftover instances).
         5. Fire 5 at once and check it still reads, and the frame rate holds.
PROOF    Capture frames at the hit moment and list every emitter's key values.
NEVER    Use default placeholder textures. Make it fill the whole screen.
REPORT   The layer list with values, and anything to tune.
```

## Module 6: UI and Monetization

### P17 · Build a screen from a reference
```
GOAL     Rebuild one UI screen so it reads like the reference.
INPUTS   Screen: [SCREEN]
         Reference images: [REFERENCES]
         States to check (empty, full, locked, owned...): [STATES]
STEPS    1. Look at the current screen and the references.
         2. List what matters in the reference: layout, spacing, colours,
            fonts, motion.
         3. Rebuild it in the existing UI system with my game's real content.
         4. Open it in Play mode and click every control. Check every listed state.
PROOF    Before/after captures from Play mode, not only edit mode.
NEVER    Break working logic. Call a static preview an interaction test.
REPORT   What changed, what's left to check.
```

### P18 · Polish the shop
```
GOAL     Make my shop clearer and more tempting without touching purchase logic.
INPUTS   Reference images or NONE: [REFERENCES]
         Main problems: [PROBLEMS]
STEPS    1. Look at the current shop. List its problems.
         2. Improve the hierarchy: one clear title, big item art, readable
            prices, one obvious buy button per offer.
         3. Add light motion only where it helps: a hover lift, a soft shine
            on featured items.
         4. Test open, close, scroll, buy, owned and can't-afford states.
PROOF    Captures of every state.
NEVER    Invent discounts, fake timers or fake scarcity. Change prices. Spend Robux.
REPORT   What changed, and which purchase cases are still untested.
```

### P19 · Small-screen check
```
GOAL     Make sure my UI works on phones and tablets.
INPUTS   Screens to check: [SCREENS]
STEPS    1. Open each screen in the real game UI, in the device emulator:
            phone portrait, phone landscape, tablet.
         2. Look for overlap, clipped text, unreadable sizes, buttons under the
            notch or the Roblox top bar, controls you can't reach.
         3. Tap through every control, not just look at it.
         4. Fix the problems in the existing UI system. Recheck after each fix.
PROOF    Final captures for each size, and which checks were emulated vs
         done on a real device.
NEVER    Claim "works on all devices" from one size.
REPORT   Pass/fail per screen per size.
```

### P20 · "Can't afford it? Buy it with Robux"
```
GOAL     Offer the right currency pack when a player is short, safely.
INPUTS   Currency name or FIND: [CURRENCY]
         Developer product IDs and prices or NONE: [PRODUCTS]
STEPS    1. Find the currency, where it's saved, the shop, and any existing
            receipt handler. Report them before editing anything.
         2. The client sends only the item ID. The server checks the price and
            balance.
         3. If the player is short: work out the gap and offer the smallest pack
            that covers it (or the biggest one, clearly labelled as not enough).
         4. Prompt the purchase only after a clearly labelled Robux button
            click. No auto-pop-ups. Don't re-prompt after a cancel.
         5. Receipts: grant, save, THEN confirm. Handle duplicate receipts and a
            player leaving mid-purchase.
         6. Audit the other offers: what's missing, what's priced oddly, what
            could break.
PROOF    A test log covering afford / short / cancel / duplicate receipt /
         leave-and-rejoin, with simulated and live tests listed separately.
NEVER    Create products, change prices or publish. Build a second save system.
REPORT   What was built, the test results, and the audit findings.
```

## Module 7: Fix, Save and Keep Moving

### P21 · Diagnose a script error
```
GOAL     Find the real cause of an error and prove the fix.
INPUTS   Full error text: [ERROR]
         Steps that caused it: [STEPS]
         What should have happened: [EXPECTED]
         Related scripts: [FILES_OR_FIND]
STEPS    1. Read the error and the code. Trace the cause before editing anything.
         2. Make the smallest fix that fits the project's style.
         3. Repeat the exact steps in Studio. Check the Output window.
         4. Check the nearby features the fix could affect.
PROOF    The failing steps run clean after the fix, plus the Output window.
NEVER    Rewrite unrelated systems. Guess at a script you can't see (ask for it).
REPORT   The cause in plain words, files changed, tests run.
```

### P22 · Save what we learned
```
GOAL     Put this session's real learning into the vault.
INPUTS   Project: [PROJECT]
         What we worked on: [WORK]
STEPS    1. Read the project's notes first.
         2. Record: what was asked, what changed, the test results (failures
            too), and open questions.
         3. Keep MY decisions apart from YOUR suggestions, and DONE apart
            from DISCUSSED.
         4. Update Status.md. Add a dated correction to anything now out of date.
         5. If a lesson applies to other games, add it to 02 Knowledge.
PROOF    Read back every note you changed.
NEVER    Dump the whole chat. Save secrets.
REPORT   Files changed, and what's still uncertain.
```

### P23 · Commit the verified work
```
GOAL     Make a clean Git checkpoint of this task only.
INPUTS   Task: [TASK]
STEPS    1. Check the repository state and list the changed files.
         2. Pick only the files that belong to this task and passed their checks.
         3. Commit them with a clear message.
PROOF    The commit ID and the file list.
NEVER    Include secrets or unrelated work. Reset or discard anything. Push or
         publish.
REPORT   The commit ID, files included, anything left out and why.
```

### P24 · Hand off to a fresh chat
```
GOAL     Write a handoff so a new chat continues without re-explaining.
INPUTS   Game: [GAME]
         Next task: [NEXT_TASK]
STEPS    1. The current goal and the latest CONFIRMED state.
         2. Key decisions I made, and why.
         3. Open bugs and untested work.
         4. Where the instructions, design doc and latest notes live.
         5. A ready-to-paste opening message for the new chat.
         6. Save the handoff in the project folder of the vault.
PROOF    Every "done" item links to its test or note.
NEVER    Copy the whole conversation. Include secrets.
REPORT   The opening message, in a code block.
```

### P25 · Empty the Inbox
```
GOAL     Turn loose links, clips and screenshots into useful notes.
INPUTS   Items (or "everything in 00 Inbox"): [ITEMS]
STEPS    1. Open each item. Record where it came from and what you inspected.
         2. Search for an existing topic note before making a new one.
         3. Add the findings and link them to the related projects.
         4. Mark each item: processed / partly processed / blocked (and say why).
PROOF    The list of notes you changed.
NEVER    Mark something done just because you saved its link. Delete originals.
REPORT   Status per item.
```

### P26 · Audit the vault
```
GOAL     Find gaps and contradictions without cluttering the vault.
INPUTS   What I need the vault to support: [NEEDS]
STEPS    1. Read the instruction files and related notes.
         2. Mark each need: covered / partly covered / missing / contradicting.
         3. Flag old summaries that newer notes disagree with.
         4. Add only small, well-supported fixes. Leave the rest as questions.
PROOF    A link to the evidence for each finding.
NEVER    Rename, move or delete notes.
REPORT   The table, and every file you touched.
```

## Module 8: Measure and Launch

### P27 · Add gameplay funnels
```
GOAL     Track the steps that show where players leave.
INPUTS   Player journey (join -> ... -> repeat): [JOURNEY]
         Other stages to track (rebirths, shop...): [STAGES]
STEPS    1. Look at any existing analytics code. Extend it, don't duplicate it.
         2. Check the current Roblox docs for the analytics API before using it.
         3. Add a funnel per stage, with step names that describe the action.
         4. Make each step fire on the ACTION, not on opening a screen.
            Repeated actions mustn't inflate the counts.
         5. Write an Events note in the vault: each event name and what it means.
PROOF    A local test showing every step fires once, in order.
NEVER    Collect personal data you don't need. Say a drop-off proves WHY
         players left.
REPORT   Funnels added, what still needs live data.
```

### P28 · Launch readiness review
```
GOAL     Find release blockers before players do.
INPUTS   Version to release: [VERSION]
STEPS    1. Read the project status. Look at what you can check yourself.
         2. Check: the core loop, the first 3 minutes, the main UI on a phone,
            saving and rejoining, purchases, multiplayer (2+ players), and the
            Output window for errors.
         3. Sort the findings: BLOCKER / fix soon / later.
         4. Mark how each one was checked: code read, Studio test, live server,
            real device.
PROOF    A checklist where untested items say UNTESTED.
NEVER    Publish, buy ads or spend Robux. Turn an untested item into a pass.
REPORT   The short checklist, in priority order.
```

### P29 · Thumbnail and icon options
```
GOAL     Make thumbnail options that show what my game really offers.
INPUTS   What my game promises: [GAME_PROMISE]
         Real game screenshots: [SCREENSHOTS]
         Style references or NONE: [REFERENCES]
STEPS    1. Write 3 distinct briefs from real actions and rewards. For each:
            the focal point and the story in one look.
         2. Generate them if an image tool is available (Codex works well here).
         3. Shrink each to card size. Fix unclear focus or visual errors.
PROOF    The options at card size, with strengths and weaknesses.
NEVER    Show rewards the game doesn't have. Invent click-rate results.
REPORT   The final options, saved with their briefs.
```

### P30 · Release checklist and page copy
```
GOAL     Get the game page ready and release the right version.
INPUTS   Game: [GAME]
         Tested version: [VERSION]
STEPS    1. Draft an honest title, description, and icon and thumbnail briefs.
         2. Check the current Roblox publishing and audience requirements.
            List anything my account hasn't met.
         3. Give me the release steps in order: publish to the group, the
            questionnaire, audience, release.
         4. AFTER I release it myself: check the live version, the page and
            joining from an allowed account.
PROOF    Each requirement shown as met / not met, with a link.
NEVER    Release, change the owner or spend Robux yourself.
REPORT   The checklist, and anything you couldn't check.
```

## Module 9: Shorts and Trailers

### P31 · One organic short
```
GOAL     Make one short video about my game that sounds like me.
INPUTS   Game facts (checked today): [FACTS]
         Footage: [FOOTAGE]
         My past videos or a style description: [STYLE]
         Platform and length: [PLATFORM_LENGTH]
         Voice: MY VOICE / TEXT ONLY / ASK
STEPS    1. Check which tools you really have (open video, edit, export,
            review). Test each on a small sample. STOP and tell me.
         2. Learn my style: line length, words I use and never use, how I
            open and close, my energy. List AI-sounding phrases to avoid.
         3. Pitch your best idea plus one backup: hook text, first shot, why it
            might work (labelled GUESS), the footage needed. STOP: I pick.
         4. Write the script and shot list. STOP for approval.
         5. Edit it: big safe-zone text, music under the voice. Export, then
            watch the export.
PROOF    The exported file, checked at phone size, with timestamps of any issues.
NEVER    Post or schedule. Promise views. Show features players can't get yet.
REPORT   The file path, and what to fix before posting.
```

### P32 · Game trailer
```
GOAL     Cut a trailer that shows what players actually do.
INPUTS   Hero subject and must-show shots: [SUBJECTS]
         Format (or SUGGEST): [FORMAT]
         Name, logo and call to action: [BRANDING]
         Music file (and my right to use it): [MUSIC]
         Reference trailers or NONE: [REFERENCES]
STEPS    1. Check the inputs and the tools. Confirm the music is cleared where
            I'll post it.
         2. Study the references: length, cut count, average shot length, cuts
            vs beats, camera speed.
         3. Pick a style (showcase, glide, beat-cut, orbit, overhead) and map
            the music: tempo, first beat, big hits.
         4. Write the shot plan. STOP for approval.
         5. Record on a test copy. Log every temporary change.
         6. Edit to the music. Export it and watch the export.
         7. Undo every temporary Studio change.
PROOF    The final file, plus a cut list with timestamps lined up to the beats.
NEVER    Swap music without asking. Reuse footage or music from the references.
         Leave test changes in the real game.
REPORT   The files, and known issues with timestamps.
```

## Module 10: Ads That Teach You Something

### P33 · Plan and read an ad test
```
GOAL     Turn an ad budget into a clear answer about my game.
INPUTS   Game and current funnels: [GAME_AND_FUNNELS]
         The question to answer: [QUESTION]
         Loss cap and dates: [BUDGET_AND_DATES]
         Thumbnail variants: [THUMBNAILS]
STEPS    1. Check the funnels fire correctly. If not, STOP. Fix those first.
         2. Write the test plan: thumbnail test, then the main test, the
            budget split, the stop rules, the review date. STOP for my OK.
         3. Give me the Ads Manager settings to enter (I enter and launch them).
         4. During the test: read the funnels and thumbnail click rates daily,
            and flag the worst drop-off step.
         5. Propose ONE fix per round for the worst step. Re-read after the change.
         6. At the end: answer the question, then recommend
            continue / fix / move on, with the evidence.
         7. Save it as a dated Ad Test note in the vault.
PROOF    Every recommendation points to a funnel number and its date.
NEVER    Launch, change budgets or enter payment details. Promise players or profit.
REPORT   The answer, the numbers, and the next step.
```
