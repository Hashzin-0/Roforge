# Parry and guard: research and our design (2026-10-21)

The user's sources: the [Elden Ring Parry skill wiki](https://eldenring.wiki.fextralife.com/Parry_Skill), the [Sekiro Deflection wiki](https://sekiroshadowsdietwice.wiki.fextralife.com/Deflection), and three Sekiro videos (below). **Read this before touching parry, guard or block animations.** Related: [[Combat|Combat]] "Parry + guard v1", [[Animation-Master-Prompt|Animation master prompt]], [[Sword-Animation-Principles|Sword animation principles]].

## 1. Elden Ring: Parry (Ash of War)

- A timed tap "in time with a foe's melee attack" deflects it and breaks the foe's stance; then a critical (riposte) is possible. 0 FP.
- Works on daggers, curved and thrusting swords, fists, claws, small and medium shields. A left-hand parry beats the right-hand skill.
- **Frames (30 fps; ×2 for 60 fps):**

| Item | Startup | Active | Active (s) |
|---|---|---|---|
| Small shields (bucklers) | 4 | 5 | 0.17 |
| Daggers | 4 | 4 | 0.13 |
| Medium shields, thrusting/curved swords, fists, claws | 4 | 2 | 0.07 |

- Startup is about 0.13 s everywhere.
- **Recovery (30 fps), small shield:** roll 15, attack 13, block 14, walk 17. That is 0.43–0.57 s of commitment after a whiff, which is the parry's real risk.
- Shield parries sweep the off-hand outward. We have no shield, so we use a sword deflect instead (the user chose this).

## 2. Sekiro: Deflection

- **Input:** tap Guard as the attack lands. A press too early just guards (no deflect).
- **Window:** 12 frames, which is **0.2 s before the hit**.
- **Spam penalty:** each recent press shrinks the window, down to 4 frames (0.067 s), or 0 when mashing. It resets after 30 frames (0.5 s) or right after a successful deflect. Hold, release and re-press also counts as a press.
- **Success:** no damage, a clang and big orange sparks, enemy posture damage and a short stagger. **We use deflect without posture or stagger** (the user's choice).
- **Perilous attacks** (red kanji) can't be deflected. That's an idea for future enemy grabs and sweeps.
- **Guard:** blocks most damage, with chip from fire and terror.
- **Tips:** press slightly early rather than late, and don't mash except against flurries.

## 3. Videos (frames grabbed at 1080p, back camera)

**Sekiro – Quickdraw vs Deflect** (https://www.youtube.com/watch?v=7A0hj5IdF4A, 28 s).
Overview: ![[parry-sekiro-quickdraw-overview.webp]] Deflect at 21.3–22.9 s: ![[parry-sekiro-deflect-21s.webp]]
- The deflect reads mostly through effects: a radial orange spark burst and a white flash ring at the contact point.
- The pose is the blade angled up across the front, the body braced, with almost no travel.

**As long as you DEFLECT, Posture Never Break** (https://www.youtube.com/watch?v=yHC_S7NW9co, 54 s, guard vs deflect side by side). ![[parry-sekiro-guard-vs-deflect-overview.webp]] ![[parry-sekiro-guard-vs-deflect-closeup.webp]]
- **Guard:** the blade is held across the body, the body is pushed back on each hit, and there are small sparks with no burst.
- **Deflect:** the blade snaps to meet the strike with a big spark burst. The enemy's blade bounces off and Wolf barely moves.

**SEKIRO Parry Timing Visualized** (https://www.youtube.com/watch?v=bejKX5vw2-Y, 73 s): ![[parry-sekiro-timing-visualized.webp]] Deflect pose from behind: ![[parry-sekiro-deflect-pose-back.webp]]
- A green bar shows the window opening about 0.2 s before the red hit mark.
- Timing is read from the enemy's wind-up.
- **Pose from behind:** the blade is upright and tilted left in front of the face. The hand is at the right chest, the elbow bent and the body square.

## 4. Lessons for our game

1. **Timing comes from the attacker's telegraph.** Enemies need a readable wind-up (pose plus sound) a consistent time before the hit. Our sparring dummy plays Light 1 at 0.8× speed, so the hit lands 0.43 s after the wind-up sound.
2. **The deflect animation is small and fast** (blade up in about 3 frames). The effects and sound sell it: spark burst, flash and clang. Guard hits push the blade and body back a little with smaller sparks.
3. **The server judges the window, never the client.** Compensate latency by opening the window earlier, never by trusting a client timestamp.
4. **Spam must cost something:** the shrinking window (Sekiro), plus a short whiff recovery (Elden Ring).
5. **Only hits from the front** can be parried or blocked.

## 5. Our design v1 (CombatConfig.Defense)

| Setting | Value | Source |
|---|---|---|
| Startup | 2 frames (0.033 s) | snappier than Elden Ring's 4 at 30 fps, to feel like Sekiro |
| Active | 0.20 s | Sekiro, 12 frames |
| Spam (v1.1) | −0.1 s per press in the last 0.6 s: a 2nd press gets 0.1 s, a 3rd+ gets **no window** (mashing only guards); cleared on success | Sekiro (mashing = 0 frames); user: "spamming still parries" |
| Whiff recovery | 0.30 s with no attacks after a tap | Elden Ring-like |
| Hold to guard | 0.18 s | — |
| Guard | 50% chip, 14 stamina per hit; not enough stamina = guard break (chip plus a 0.9 s stagger) | user brief; stamina is the user's choice |
| Guard walk | speed 8, no sprint, no attacks while guarding | — |
| Front arc | ±100° | — |
| Latency allowance | 0.12 s | — |

Animations ([[Combat|Combat]]): `Parry` (deflect snap), `ParryHit` (the blade knocked out right on a successful deflect), `Guard` (upper-body loop), `GuardHit` (upper body). Sheet: ![[parry_guard_v1_vs_sekiro.webp]] v2 (low deflect, 9-frame startup, no overhead pose into the guard): ![[parry_guard_v2_vs_sekiro.webp]]

## 6. Sparks (2026-10-21)

Built from section 3 with VFX Forge: a deflect gets a white-hot burst thrown back at the attacker, a flash and a light; a guard gets small amber sparks sliding along the blade. Details: [[VFX Systems|VFX hub]] "Parry and guard sparks".
