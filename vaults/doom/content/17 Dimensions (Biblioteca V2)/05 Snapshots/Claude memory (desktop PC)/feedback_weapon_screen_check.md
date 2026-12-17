---
name: feedback-weapon-screen-check
description: "2026-11-15: before calling a weapon done, look at it in first person at hip, aimed, and frozen through every reload/inspect beat; the user found the nail gun's sights and an off-screen knife himself and was furious"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 56a1ddf0-45a2-4249-8691-ec884abbc0e8
  modified: 2026-11-16T00:11:45.400Z
---

The user, 2026-11-15, after the premium weapons shipped: "you also need to fix the down sights of the fucking nail gun lmao", and while watching a test: "THE FUCKING KNIFE ISNT EVEN LEGIT ON THE SCREEN???".

**Why:** the nail gun's Aim was a guess that left it 0.62 studs under the eye line (a sliver at the bottom when aimed), and the knife's new look put the knife off screen through a frame trap. Both were visible in one screenshot; neither had been looked at.

**How to apply:**
- Every new or re-posed weapon gets, in Play, before it's handed over: a hip screenshot, an aimed screenshot (the sight or top edge just under the crosshair; measure the gun's top in camera space), and ReloadPreview / InspectPreview / MeleeDrawPreview frames at each beat.
- Check that the giant block left fist isn't covering the gun or the part it handles (roll the gun, hold props out of the fist's top-right; see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_premium_weapons|dimensions-premium-weapons]]).
- Melee looks on a Melee_Hold weapon: convert keys through the Base turn, or the pose lands rotated (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_premium_weapons|dimensions-premium-weapons]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_weapon_signatures|dimensions-weapon-signatures]]).
- The user may be watching Studio live: verify a risky change numerically (positions in camera space) before letting it run on screen.
