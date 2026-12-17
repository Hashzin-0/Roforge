# Module 4: Build the First Playable

**Done when:** a stranger finishes the loop with no help.

- **Grey boxes only.** Ugly is fine.
- **The server decides** money, rewards and saves. The client only asks.
- Watch someone play. Say nothing. Fix where they stop.

## Prompts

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
