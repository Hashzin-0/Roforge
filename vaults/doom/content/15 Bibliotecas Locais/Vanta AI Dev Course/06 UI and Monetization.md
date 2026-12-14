# Module 6: UI and Monetization

**Done when:** every screen fits a phone and every purchase is delivered once.

- One reference per screen. Test long names, huge numbers and phone portrait.
- Sell at the moment of need: can't afford it → offer the smallest pack that covers it.
- Receipts: **grant → save → confirm.**

**2026:**
- DevEx is $0.0038 per Robux ($0.0054 for verified US 18+ buyers).
- Rewarded video ads need 2,000+ monthly visitors.

## Prompts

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
