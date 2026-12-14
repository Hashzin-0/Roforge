# Module 7: Fix, Save and Keep Moving

**Done when:** bugs are fixed with proof and any new chat can pick up the work.

- Bug report = **full error + exact steps + what you expected.**
- Use these prompts any time, in any module.

## Prompts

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
