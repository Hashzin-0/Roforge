---
title: Animation references
date: 2026-10-13
tags: [reference, animation]
---

# Animation references

Material the user sent as references for this game's animations. Use them as references for timing and posing only. Never copy Elden Ring or Dark Souls animation data.

## What the user wants (feedback so far)

- Grounded, heavy, medieval soulslike movement. No cartoon motion, no arcade snapping.
- Legs and arms must move at a human pace (judged in real-world time), even when the game speed is fast. A little foot slide is better than frantic legs.
- Jumps: sit down first, then jump. Arms swing naturally (back on the sit, up on the push). Landings must absorb and recover, never snap to idle.
- Running jumps need a full flight (no frozen pose) and a visible landing.

## Videos

| File | What to take from it |
|---|---|
| GS_Walk_Arrogant_v1 | slow, confident walk with a greatsword sheathed on the back (85 frames at 60 fps): relaxed arms, steady head, chest up |
| GS_Sprint_Sheathed_v1 | idle-to-sprint start with sheathed greatsword (37 frames at 60 fps): strong forward lean, big arm pump |
| GS_Slash | greatsword slash (236 frames at 60 fps): wind-up, committed swing through the hips, long recovery |

All three are blocky-rig Blender dailies shown from 3/4, side and back (in-game) views, which is a good review layout to copy.

YouTube references:
- [Jump Animation (Explained in 50 seconds)](https://www.youtube.com/watch?v=S9v7pzeO6G4)
- [Animation playlist part 1](https://www.youtube.com/watch?v=PVVQSZ6Lk44&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu)
- [Animation playlist part 2](https://www.youtube.com/watch?v=aRRBR4JKEBA&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=2)

## Images

### Bloodborne quickstep / sidestep sheet
Left, right, forward and backward quicksteps in 8 poses each: idle, anticipation, push off, mid dash, movement, end of dash, recovery, ready. Key points: slight crouch, strong push from the planted foot, compact upper body, not a roll, ends in a balanced stance, no floating or skating. Used for the [[Quickstep-Dodge|quickstep dodge]].

![](media/bloodborne-quickstep-sheet.webp)

Video links the user gave: [Bloodborne Dodges for Animation Reference](https://www.youtube.com/watch?v=0dTAnREfiP4), [Bloodborne Dodge in Elden Ring](https://www.youtube.com/watch?v=mU5S-qJJGs0).

### Quickstep v2 pose references (lunges)
Deep lateral lunges with the arms used for balance, and a low ready crouch. Used for the deep dip and the "lunge balance" arms of the [[Quickstep-Dodge|quickstep dodge]].

![](media/lunge-defensive-slide.webp)
![](media/lunge-lateral-shuffle.webp)
![](media/lunge-deep-arms-out.webp)
![](media/crouch-ready-sketch.webp)

### Walk: contact, down, passing, up
The body goes down just after contact and up just after the passing position.

![](media/walk-contact-down-pass-up.webp)

### Walk keys and inbetweens
Stride, squash, passing, stretch, stride. Head and hips are highest at the passing position.

![](media/walk-keys-inbetweens.webp)

### Movement cycles of a two-legged figure
Walk, double bounce, strut, shuffle, sneak, run, jump, fast run, tiptoe, skip. The sneak row is a good guide for the crouch walk.

![](media/two-legged-movement-cycles.webp)

### Run cycle key poses
Straight leg, down (passing), push, up, straight leg.

![](media/run-cycle-key-poses.webp)

### Standing jump
Neutral, anticipation, jump, apex, fall, recovery, neutral.

![](media/standing-jump-poses.webp)

### Walk into jump
A step-in, plant and push, airborne, then contact, recovery into a walk.

![](media/jump-sketches-walk-into-jump.webp)

### Sprint start, running and long jump (silhouettes)

![](media/sprint-start-run-long-jump.webp)

### Jumps: (a) hurdle step, (b) jump from a walk, (c) running long jump
The main reference for the 2026-10-13 jump redesign.

![](media/jump-sequences-standing-walking-running.webp)

## Combat references (2026-10-13)

The user's Elden Ring movement reference playlist. Use it for idle, walk and run style per weapon weight class:
- Unarmed: https://www.youtube.com/watch?v=PVVQSZ6Lk44&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=1
- Lightly armed: https://www.youtube.com/watch?v=aRRBR4JKEBA&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=2
- Medium weapon (the longsword class): https://www.youtube.com/watch?v=GF-daRUnvxE&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=3
- Heavy weapon (for the greatsword later): https://www.youtube.com/watch?v=UBxqHGD4NGY&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=4

Enemy health bar references (the user wants this look and behaviour for the dummies):
- Video: "Health Bar And Everything - Elden Ring Funny Moments": https://www.youtube.com/shorts/1YEX8onuWbk
- What the screenshots show:
  - a thin red bar floating above the enemy, with a dark frame;
  - the lock-on dot on the enemy;
  - no stamina or mana for enemies.
  - Bosses use a big bar at the bottom of the screen instead; that's not for the dummies.

![](media/er-enemy-healthbar-lockon.webp)

![](media/er-boss-hud-parry.webp)

Longsword animation references: see [[Weapons-Longsword|Weapons: longsword]].

## Heavy attacks (2026-10-20)

All the heavy material is in [[Heavy-Attack-References|Heavy attack references]]:
- the Elden Ring heavy and charged time codes, from the side and back;
- the user's sketch sheet and two reference sheets ([[heavy-ref-sketch-poses.webp]], [[heavy-ref-sheet-v1.webp]], [[heavy-ref-sheet-v2-onehanded.webp]]);
- three bug screenshots of what NOT to do ([[heavy-bug-blade-at-floor.webp]], [[heavy-bug-blade-sideways.webp]], [[heavy2-bug-arm-across.webp]]).

The lessons are in [[Sword-Animation-Principles#Heavy attacks: what the user wants (2026-10-20, six rounds of feedback)|Sword animation principles]].

## Attack study: other games (2026-10-20)

See [[Parry-and-Guard|Parry and guard]] for parry/deflect/guard references. See [[Animation-Master-Prompt|Animation master prompt]] first: the user's standing brief for all animation work.

See [[Attack-Animation-Study|Attack animation study]]: 6 videos plus Mixamo sword attacks, analysed frame by frame, with the distilled rules.

Related: [[Attack-Animation-Study|Attack animation study]], [[Heavy-Attack-References|Heavy attack references]], [[Jump-and-Landing|Jump and landing]], [[Learnings|Learnings]]
