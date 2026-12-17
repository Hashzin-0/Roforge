---
title: Sword animation principles
date: 2026-10-14
tags: [reference, animation, combat]
---

# Sword animation principles

The user sent two videos as references for the sword attacks (2026-10-14). Claude analysed them by reading their captions at many timestamps and by looking at frames; the YouTube transcript panel would not load.

## Video 1: "Tips On How To Animate Sword Attacks: Part 1" (KeydFrame, 3 min)

https://www.youtube.com/watch?v=6s9DaNrjpHM

- **9 targets, 8 directions.** A cut goes in one of 8 directions (down, up, the two horizontals and the four diagonals) at one of 9 target zones.
- **Legs can block the swing.** With the left leg forward, a right-handed cut across to the left gets stopped: the hips can't turn further. Pivoting the front foot gives a little extra rotation, but the leg still limits the motion a lot.
- **Step in with the sword leg.** Right (sword) leg forward opens the hips, so the force of the swing isn't stopped by the legs and the whole body can turn into it.
- **The whole body powers the cut.** The arms, torso and partly the hips move with the sword.
- **Passing step.** If you start with the other leg forward, take a passing step (switch the feet) during the attack. Afterwards, step back to idle, or keep stepping forward.
- **Edge alignment.** A blunt weapon still hits if the angle is off, but a sword has to be precise: the edge must lead the cut.
- **Swinging to your right** (backhand) has a different range of motion: the sword arm is more in line with the torso, but the hips and legs can still get in the way.
- These are rules you can bend; the animation should look good above all.

## Video 2: "How to ANIMATE SWORD COMBAT Part 1" (Gogan, 77 min)

https://www.youtube.com/watch?v=sBNDzqO8ZT8

Chapters: introduction and concepts (0:00), blocking (2:08), timing and rhythm (34:31), refining with splines (39:07), polish and weight (57:21). It builds a 3–4 hit sword combo (stab, slice up, slice down, jump and a downward slash).

- **Spacing = speed = power.** Big gaps between the poses of the cut make it fast and strong. That's on purpose.
- **Leading action.** The sword leads; make that clear. The body follows.
- **Rhythm of a cut.** Anticipate back, **hold about 2 frames**, then strike out fast. Hold the end pose for a moment, then go on. Keep it quick and snappy; don't drag it out.
- **Block fast moves fast.** Time the fast movements first, then the holds. Don't over-key: fix poses and timing later.
- **Ease into direction changes.** Going straight from up to down feels too fast; ease into the up, then ease into the down. Going up takes longer than coming down.
- **Line of action vs path of action.** The line of action is the clear line the body makes in a pose. The path of action is the path the body moves along. Both should read clearly.
- **Planted feet stay put.** When a foot plants, the heel must stay exactly where it landed; any sliding makes the foot feel weak.
- Smear frames (blade blur) add speed in a stylised look.

## How the longsword combo uses this (2026-10-14)

- **Every cut:** a slower wind-up, a 3-frame hold, the cut in about 3 frames (0.045 s), a held end pose, then an eased return to the shoulder carry.
- **Light 1** (diagonal from the right shoulder down to the left): the **right foot steps in** with the cut, which opens the hips, and the chest and hips turn through. Before, the left foot stepped in, which the first video says blocks this cut.
- **Light 2** (backhand to the right): the feet stay where light 1 left them (right foot forward).
- **Light 3** (overhead finisher): the right foot gathers during the long anticipation, then a big lunge on the right foot. Afterwards, step back to idle.
- **The edge leads every cut:** the flat of the blade is set to the swing plane.

Not done yet:
- **Smear frames / blade trails.** A Trail effect on the blade during the hit window would give the same effect.
- **Feet sliding during the attack lunges.** The lunge moves the whole body while a planted foot is still keyed in place, so the foot slides a little. Fix later by moving the lunge into the clip (root motion) or timing it to the stepping foot.

## Heavy attacks: what the user wants (2026-10-20, six rounds of feedback)

Sources: [[Heavy-Attack-References|Heavy attack references]], [[Attack-Animation-Study|Attack animation study]] (spacing contrast, weapon inertia, chained wind-ups, blocky-rig exaggeration, telegraphs). Build notes: [[Combat|Combat]] "Heavy v1–v6".

1. **Force from the feet** (v3–v8; superseded for the heavies by rule 8: step IN). The rear foot takes a real step BACK in the wind-up: lifted and replanted, at least 0.7 studs, never slid. The pelvis travels back over that foot and sinks (knees bent). Then the rear leg pushes: the heel rises while the toe stays put in the world, the front foot strides and plants exactly at the hit. User: *"the feet should create the impression of force through weight transfer and a real push-off."*
2. **The body follows the legs.** The order is legs → hips → chest → arm → sword: the hips turn first while the shoulders stay coiled, then the shoulders catch up. After the hit the body carries on briefly over the planted feet, then the spent rear foot replants. Keep the root glide small (0.5 studs) so the legs do the travelling.
3. **The sword must sit naturally in the hand.** That means the Grip bone turns **under about 60°** relative to the hand, on every frame. Don't aim the blade anywhere and let the grip spin (the user saw it as "awkward", "sits badly", "moves weirdly").
   - Use `solve_wrist=True` and `edge_free=True` in the ATTACKS spec. These run a per-key arm solve, a per-frame forearm roll and wrist flex/deviation search, and pick either edge of the blade.
   - Measure the Grip rotation angle in every clip; it must be part of the checks.
4. **Keep the sword arm on its own side.** A one-handed wind-up that wraps the arm across the body to the opposite hip looks wrong. Draw back on the sword side (low right) or raise it up and back over the right shoulder, in line with the forearm. Never point the blade straight down at the floor during the wind-up.
5. **No freezing.** Charging must never stop the pose. Use a `<name>Charged` clip (`_charged`: a 0.5 s build where the body keeps sinking and coiling) and crossfade into it.
6. **Timing.** Hits at about 0.38–0.42 s, total about 1.25–1.35 s. The user found 1.5 s+ too long. Holding the button chains the next heavy automatically.
7. **Sound with the body.** The charge build is metallic but physical (a blade humming under tension, a scrape, a rumble), not magical. Footsteps go on the StepBack and Plant markers. Swings are regenerated from each clip's blade speed after every change.
8. **Heavy footwork = step IN, not back** (user, 2026-10-20). H1: sink onto the front leg, then the right foot lunges far forward with the thrust. H2: the left foot goes behind and the sword winds up at the left hip (like RunAttack), then the right foot steps in with a backhand sweep. The second charge is shorter (0.3 s). No charge sound.
   **Heavy 1 is a THRUST (Elden Ring 1H R2).** Chamber at the hip pointing at the enemy, then a lunge with the arm fully out. Thrust blades are aimed in the root frame (`world_blade=True`), not the chest frame. Heavy 2 is an overhead chop.
9. **The user stays one-handed.** Reference sheets may show two hands; ask before changing the grip.
10. **Compare from the side, front and back.** The user checks from behind and above in game, so a sheet must include a back view.

Related: [[Heavy-Attack-References|Heavy attack references]], [[Weapons-Longsword|Weapons: longsword]], [[Combat|Combat]], [[Animation-References|Animation references]]
