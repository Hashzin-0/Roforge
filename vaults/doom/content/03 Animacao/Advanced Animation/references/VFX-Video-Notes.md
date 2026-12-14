---
title: VFX video notes (onetupthree)
date: 2026-10-20
tags: [reference, vfx, study]
---

# VFX video notes (onetupthree)

The user's two teaching videos for the slash and the impact. Notes were read from the captions and frames on 2026-10-20.

## Anatomy Of A Slash ([video](https://www.youtube.com/watch?v=QyI8ZS-G9nw), user pointed at 7:07)

- A slash is a **crescent that grows from the blade**. It's thick at the head, where the blade is now, and the tail thins out along the outer arc. The taper says what the weapon is: a longsword gets an aggressive taper.
- **Layers:**
  - **base:** the overall shape;
  - **highlight:** thinner and brighter, the most noticeable part;
  - **support:** low-opacity wind and specks that never outshine the highlight;
  - **impact.**
- **Impact (7:07):** the impact matches the slash's elements. It has a long, thin element, and it moves along the **tangent of the slash at the impact point**.

![taper sketch from the video](media/anatomy-slash-taper-sketch.webp)

## Anatomy Of A Projectile ([video](https://www.youtube.com/watch?v=SkZOXnp0A60))

Chapters: Head 1:12, Trail 2:55, Support 4:17, Buildup 5:38, Muzzle 6:02, Movement 7:37, Impact 9:29.

- **Head:** the part that tells the player what it is, and usually its hit box. A velocity-aligned (stretched) billboard with a little forward velocity. Keep camera angles in mind, because stretched billboards look bad end-on.
- **Trail:**
  - it shows where the thing came from and where it's going;
  - a slow projectile has a shorter trail, a fast one a longer one;
  - draw the look from the theme (smoky, lightning, and so on);
  - use a ribbon trail (width, panning noise texture) and some directional blur.
- **Support:** the small details that tie the head and trail together. Examples are a spiky aura and a cone of wind that break up the shape, and rings. **Close to the ground, add poofs of dust going back and out.**
- **Buildup:** it warns the player and gives them time to react. It is **proportional to the power**: a weak attack may need no buildup at all.
- **Impact (9:29):**
  - "A burst of energy" that signals the end of the projectile.
  - **Emphasise forward directionality**: forward is the velocity *before* the impact.
  - Top it off with **generally outward-moving particles**.
  - **Proportional to the power**: the stronger the attack, the more extreme the impact.
  - It can be gameplay-driven (an AoE, a status effect).
  - **A miss still needs a small "it ran its course" effect.**

## How we used them (slash v3 + impact v3)

| Video rule | In our game |
|---|---|
| A crescent that grows from the blade with an aggressive taper | The in-plane crescent is thick at the head and thins onto the outer arc as it ages ([[VFX Systems|VFX hub]]) |
| Highlight brighter and thinner | The bright outer edge in the texture, plus the camera-facing edge line |
| Support: wind, dust near the ground | The wind lines drift outward; dust is thrown back and out when the tip skims the ground |
| Buildup proportional to power | Light: a glint only. Heavy: the existing charge sound and footfall dust |
| Impact: a burst + forward direction + outward particles | A 2–3 frame flash, an impact slash thrown on along the tangent, shear streaks, outward specks |
| Impact proportional to power | Everything × 1 (light), × 1.4 (strong), × 1.8 (heavy) |
| A miss still gets feedback | A miss shows the crescent and a stone tick on walls |

Related: [[VFX-References|VFX references]], [[VFX-Pack-Study|VFX pack study]]
