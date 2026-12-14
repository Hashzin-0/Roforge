---
title: Dodge and i-frames
date: 2026-10-15
tags: [research, combat, dodge]
---

# Dodge and i-frames

## Facts

- **[Wiki]** Elden Ring i-frames (at 30 fps; 1 frame = 0.033 s). Source: [eldenring.wiki.gg/I-frame](https://eldenring.wiki.gg/wiki/I-frame).

  | Action | I-frames | Seconds |
  |---|---|---|
  | Roll, light/medium load | 14 | 0.47 |
  | Roll, heavy load | 13 | 0.43 |
  | Roll + SOTE talismans | 17 / 16 | 0.57 / 0.53 |
  | Backstep (SOTE talismans) | 7–8 | 0.23–0.27 |
  | Quickstep (skill) | 15 (19 in PvP) | 0.50 |
  | Bloodhound's Step | 16 (10 PvP) | 0.53 |
  | Jump | 25, torso and legs only | 0.83 |

- **[Wiki]** Equip load sets the roll type, not its i-frames:
  - light and medium rolls are "equally effective" with the same recovery, but light goes farther;
  - **heavy (≥70 %)** has almost **twice the recovery**;
  - **100 %+** can't roll.

  The wiki gives no exact recovery frames. ([Equip Load](https://eldenring.wiki.gg/wiki/Equip_Load))
- **[Community]** One guide gives light/medium 13 i-frames + 8 recovery and heavy 12 + 16. That conflicts with the wiki's 14/13, so the wiki wins.
- **[Wiki]** I-frames don't stop a status effect that has already built up (frostbite, bleed).
- **[Community]** Locking on turns Bloodborne's dodge into a short **quickstep** that favours sideways movement. No frame data found for it.
- **[Official]** Dodging is the core defence in the move away from shields; see the Automaton piece on FromSoftware's shift from blocking to rolling: [Automaton](https://automaton-media.com/en/column/how-fromsoftware-soulsborne-games-shifted-from-shield-blocking-to-dodge-rolling/).

## Our game now

From [[Quickstep-Dodge|Quickstep dodge]] and `StatsService`:

| | Ours | Elden Ring |
|---|---|---|
| I-frames | **0.4 s** (`Stats.DodgeIFrames = 0.4`; the server sets `IFramesUntil`) | Roll 0.47 s, quickstep 0.5 s |
| Distance | 10 studs forward/side, 8 back | n/a (different scale) |
| Stamina | 18 | Not published |
| Cooldown | 0.6 s | No cooldown; recovery frames instead |

**Found:** the tuning table in the Quickstep-Dodge note says 0.3 s, while the code and the text above it say 0.4 s. The code is right; the table is stale.

## What to do

- [ ] Raise the i-frames to **0.45–0.5 s** (Elden Ring's light-roll/quickstep range) and test them against real enemy attacks once enemies exist. *Assumption:* 0.4 s feels tight on Roblox with 50–150 ms ping, because the i-frames start when the **server** gets the dodge.
- [ ] **Lag-fair i-frames:** start them at the client's dodge time. The client sends `workspace:GetServerTimeNow()` with the dodge; the server clamps it to at most about 0.15 s in the past. Enemy hits are judged against that window.
- [ ] Replace the cooldown with **recovery frames**, as in Elden Ring: you can act again when the animation allows, and the input buffer catches early presses. The user dislikes cooldowns (see [[Learnings|Learnings]]).
- [ ] Later, a weight system: equipment weight → light / medium / heavy dodge (heavy = about 2× recovery).
- [ ] Fix the stale 0.3 s in the Quickstep-Dodge table. ✔ Done in this pass.

Related: [[02-Stamina-Poise-Stagger|02 Poise]], [[14-Bloodborne-Lessons|14 Bloodborne lessons]]
