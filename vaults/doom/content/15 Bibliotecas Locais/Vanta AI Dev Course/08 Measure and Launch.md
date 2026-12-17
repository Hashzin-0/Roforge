# Module 8: Measure and Launch

**Done when:** funnels record real actions and the page is live.

- **Funnel every stage**, not just onboarding. If 40% quit at rebirth 2, rebirth 2 costs too much.
- Thumbnail: one hero, one action. Check it at small size.
- Publish to a **group you own**. Publishing ≠ public: finish the questionnaire, then release.

## Prompts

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
