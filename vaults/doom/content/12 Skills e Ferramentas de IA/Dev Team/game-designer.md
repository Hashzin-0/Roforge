---
tags: [dev-team, role, design, balance]
skill: game-designer
updated: 2026-10-19
---
# game-designer

Back to [[Dev Team]] · takes direction from [[game-director]] · hands off to [[luau-engineer]], [[ui-ux-designer]], [[world-builder]], [[animator]] and [[economy-monetization]]

**Owns the rules, numbers and moments.**

Skill files: [[game-designer Skill|SKILL]] · [[design-toolkit]]

## What was studied
- The MDA framework (Hunicke, LeBlanc and Zubek) and flow (Csikszentmihalyi).
- Roblox docs: core loops, onboarding, onboarding techniques, quest design, balancing virtual economies, retention.
- Pecorella, GDC 2015: "Idle Games: The Mechanics and Monetization of Self-Playing Games".
- Genre loops from the top Roblox games.

## Key lessons
1. **Three-layer loop:** minute-to-minute → the most repeated action → the progression engine. Without the third layer, a game is "repetitive, boring, and shallow".
2. **MDA:** design from mechanics to aesthetics; the player feels it the other way round. Pick 2–3 target aesthetics.
3. **Flow:** clear goals, immediate feedback, and challenge matched to skill. Pace difficulty as a sawtooth.
4. **FTUE:** reach the fun in under 5 minutes.
   - Use visual cues, just-in-time tutorials, and timed hints (most players find the button in 10 s, so highlight it at 11 s, and only once).
   - End on a moment of joy.
5. **Keep short, mid and long-term goals visible at all times.** Dailies give a steady "resource drip".
6. **Balance formulas:**
   - EV = Σ value × p
   - cost = base × r^n, with r 1.07–1.15 for idle games
   - XP = a × L^b, with b 1.5–2.2
   - TTK (time to kill) = HP ÷ DPS
   - Walls are deliberate rebirth points.
   - Simulate with Monte Carlo and check the median and p90.
7. **Spec template:** problem → MDA → loop fit → flow and tap count → tunables → social hook → telemetry → experiment → abuse cases → acceptance criteria.

## Applies to Vanta's projects
- IdleOff's BALANCE_SCHEMA and GAME_DESIGN_BIBLE already follow the "numbers in data" rule. Next steps: add a simulation script and p90 checks.
- TIDEBREAK cutlass combat: use the frame-data table in [[animation-craft]].
