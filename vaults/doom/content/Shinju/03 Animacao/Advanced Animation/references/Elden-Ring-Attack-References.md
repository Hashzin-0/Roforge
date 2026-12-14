---
title: Elden Ring attack references
date: 2026-10-14
tags: [reference, animation, combat]
---

# Elden Ring attack references

The user's reference playlist "Elden Ring Animations" (channel: Video Game Animation References), used to make the attack animations better. Each video shows every attack of one weapon class in one hand and two hands, with time codes in its description.

| Weapon class | Video | Use for |
|---|---|---|
| Dagger | https://www.youtube.com/watch?v=dnWM_0JKWjQ&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=7 | fast light weapons later |
| Straight sword | https://www.youtube.com/watch?v=1WO0ynl4EpI&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=8 | **the longsword (now)** |
| Greatsword | https://www.youtube.com/watch?v=V6O_sMDWxDQ&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=9 | the planned greatsword |
| Colossal sword | https://www.youtube.com/watch?v=JOn-ti7_lNI&list=PLRfMeMrcQ15QbmD9P80X2Q_rL4AGFqrvu&index=10 | very heavy weapons |

## Time codes: straight sword, one-handed (our longsword)

- **Idle 0:00**, equip 0:10, no guard stance
- **Light attacks** (5-hit combo) **0:23**, heavy (2-hit) 1:40, charged (2-hit) 2:10
- **Running light 2:48**, running heavy 3:20
- **Backstep attack 3:52**, crouch / rolling attack 4:22
- **Jump light 5:13**, jump heavy 5:38 (back-ish view at 5:39.7–5:41.2: [[er-jump-heavy-339s.webp]] — coil with the blade back, chop down, deep crouch landing, blade to the ground)
- Guard counter 6:06, backstab 6:20, riposte 6:33 / on the ground 6:54
- Horse light 7:02 / heavy 7:48
- **Two-handed:** idle 8:40, guard 9:05, light 9:26, heavy 10:48, charged 11:20, running light 12:01 / heavy 12:33, backstep 13:04, rolling 13:30, jump light 14:20 / heavy 14:43

Other classes, one-handed:
- **Dagger:** 6-hit light combo 0:23, running light 2:39, jump light 4:54
- **Greatsword:** 4-hit light combo 0:21, heavy 1:34, running light 2:51, jump light 5:32; two-handed light 9:54
- **Colossal sword:** 3-hit light combo 0:25, heavy 1:21, running light 2:41, jump light 5:33; two-handed light 10:27

## What the straight-sword frames show (analysed 2026-10-14)

Frames were captured from the video at 0.2–1 s steps in the built-in browser.

- **Running light (2:48):**
  - The character sprints with the sword low behind.
  - Then, in stride, it swings the sword up over the right shoulder and cuts diagonally down and across to the lower left.
  - The body keeps its momentum through the cut and slows into a walk.
  - → our `RunAttack`.
- **Jump light (5:13):**
  - In the air the sword goes up behind the head and the legs tuck.
  - On the way down a vertical chop, landing in a deep crouch with the blade low in front, then recovery.
  - → our `JumpAttack`, held at the chop until the feet touch down.
- **Light combo (0:23):** alternating diagonal and horizontal cuts with small steps in. Elden Ring uses 5 hits; ours is 3 by the user's choice.

The YouTube player is small in the browser pane, so for finer detail ask the user for short clips, as they did with the GS_*.mp4 references.

## 1080p frame analysis (2026-10-14 evening)

The video was played at hd1080 (60 fps), and frames were cropped around the character.

- **Light R1 (straight sword 0:24):**
  - 24.40 s: press, from the low idle hold.
  - 24.60 s: sword high over the right shoulder.
  - 24.65–24.75 s: a moving hold while stepping in.
  - 24.75–24.85 s: the cut, a big arc.
  - 24.90 s and after: follow-through low left.
  - So: wind-up 0.2 s, hold 0.15 s, cut 0.1 s.
- **Sprint (straight sword 2:49; light-weapon movement video 1:05):**
  - The sword hand rides low at the right hip with the blade pointing forward and down, about 30°.
  - The sword arm barely swings; the left arm pumps.
  - Deep forward lean, high heel kick.
- **Running light attack (straight sword 2:50–2:51):**
  - 170.10–170.30 s: the body drops and twists, and the sword is drawn back past the right hip, low.
  - 170.32–170.47 s: a rising forehand sweep from the hip across the front, a big arc at head height.
  - 170.50–170.90 s: held follow-through, with the arm stretched forward-left at shoulder height, a deep lunge and the left arm back.
  - About 171.5 s: recovered.
- - **Running light attack, second take (straight sword 2:58, the user's screenshots):**
  - While running, the right hand brings the sword across the body to the left hip.
  - The body crouches low with the sword at the left hip, blade trailing back.
  - Then the sweep out to the right; follow-through with the arm stretched forward-right and the left arm back.
  - The user wants this version. It's our `RunAttack`.
- **Idle (user screenshot):** standing upright, the sword held low in the right hand with the blade forward and down, about 35°, tip ahead of the feet. The left arm relaxed.
- The light-weapon movement video (aRRBR4JKEBA) has time codes for every movement in its description: walk 0:11, run 0:38, sprint 1:05, sprint to pivot 1:31, jumps 1:47–4:13, backstep 4:37, roll 4:59, crouch 5:23–6:38, strafes 7:00–14:41, two-handed from 15:20.

- **Heavy and charged attacks:** see [[Heavy-Attack-References|Heavy attack references]].

Related: [[Sword-Animation-Principles|Sword animation principles]], [[Combat|Combat]], [[Animation-References|Animation references]]
