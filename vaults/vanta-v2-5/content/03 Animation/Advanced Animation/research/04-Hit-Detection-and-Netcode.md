---
title: Hit detection, hitboxes and netcode
date: 2026-10-15
tags: [research, combat, hitbox, network]
---

# Hit detection, hitboxes and netcode

## Facts: how FromSoftware does it

- **[Wiki]** Attacks are defined in **AtkParam**. Each entry has up to 4 hitboxes (`hit0_Radius` … `hit3_Radius`), placed on **dummy polygons** (DmyPoly, attachment points on the weapon or body model).
  - One DmyPoly gives a **sphere**.
  - Two give a **capsule** between them.
  - Source: [Souls Modding Wiki, AtkParam](https://soulsmodding.wikidot.com/param:atkparam), [DS1 AtkParam](https://soulsmodding.com/doku.php?id=ds1-refmat%3Aparam%3Aatkparam).
- **[Community]** Animation (TAE) events switch these hitboxes on and off for a range of frames: the "active frames". Not confirmed by the sources found; it fits the modding tools' structure. ([ER reference material](https://soulsmodding.com/doku.php?id=er-refmat%3Amain))
- **[Assumption]** So a FromSoftware weapon hit is "sphere or capsule along the blade, swept by the animation, active for a frame range". That is the same model as ours (sphere casts along the blade, during the hit window).

## Facts: Roblox

- **[Community]** DevForum consensus ([melee lag compensation](https://devforum.roblox.com/t/melee-client-lag-compensation/1211822), [ideal melee system](https://devforum.roblox.com/t/what-is-the-most-ideal-way-for-a-melee-system/3915571), [HitQuery](https://devforum.roblox.com/t/hitquery-%E2%80%94-a-stateful-hitbox-module-powered-by-roblox-spatial-queries/3050810)):
  - **Single-frame overlap queries miss fast blades.** They only see where the blade is now, so a blade can pass through a target between frames. Swept casts (Shapecast, Blockcast, Spherecast) or raycasts from each point's last position to its current one fix that.
  - `GetPartBoundsInBox` uses bounding boxes, which costs a little accuracy. Posters disagree on how much.
  - A shapecast returns only its **first** hit, so hitting several targets needs several casts.
  - Real lag compensation: the server keeps a short **position history** and rewinds to the attack's timestamp. Clamping or allowing slack is "not true lag compensation".
- **[Official]** Roblox has `RemoteEvent` and `UnreliableRemoteEvent`. Both are limited to about **500 requests per second per client**. ([Remote events](https://create.roblox.com/docs/scripting/events/remote))

## Our game now

From `CombatController` and `CombatService`, 2026-10-15:
- **Client sweep.** 10 points along the blade, 3 sub-steps per frame following the arc, sphere casts as wide as the blade, a ray along the blade, and an overlap test of the blade's box. The hurtboxes are the targets' real body parts.
- **Server checks:**
  - the attack exists and its timing is inside the window (±0.35 s);
  - the target is alive and not already hit by this swing;
  - **part-relative point:** the point fits the struck part, and the server rebuilds it on its own copy of that part (lag-safe; fixed 2026-10-15);
  - reach is at most 9 studs + target speed × 0.3 + attacker speed × 0.15;
  - the target has no i-frames.
- Every refused attack and rejected hit is printed in Studio.
- **Result:** 5 of 5 hits counted on a moving target, and the full chain at low stamina (see [[Combat-FX|Combat-FX]]).

| Topic | Ours | Recommended |
|---|---|---|
| Sweep | swept spheres along the blade ✔ | the same as Elden Ring's sphere/capsule model ✔ |
| Authority | client detects, server validates | fine for PvE. PvP would need a server rewind |
| Lag compensation | part-relative points + speed allowance | a rewind history (about 1 s of root and part CFrames at 30 Hz) **if PvP comes** |
| Multi-target | one report per model per swing ✔ | ✔ |
| Hurtboxes | real body parts ✔ | ✔ add a per-part damage multiplier later (headshots? Elden Ring has none for most enemies [Assumption]) |

## What to do

- [ ] PvE now: keep this. It's tested and lag-safe for moving targets.
- [ ] **When enemies attack the player:** run **enemy** hitboxes on the **server** (the enemies are server-owned), as swept spheres between the enemy weapon's attachments, active on the enemy clip's markers. The player's i-frames are judged with the lag-fair window (see [[03-Dodge-and-IFrames|03 Dodge]]).
- [ ] If PvP ever comes: add a server rewind buffer, and stop trusting the client's part-relative point except as a hint.
- [ ] Optionally, decouple the 0.35 s `WindowSlack`: measure each player's ping and use a slack of ping + 0.1 s, so it is tighter on good connections. *[Assumption]*

Related: [[12-Performance-and-Networking|12 Performance and networking]], [[Combat|Combat]]
