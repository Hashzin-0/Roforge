---
tags: [vfx, events, aura, trail, impact, reference, breakdown]
updated: 2026-11-01
sources: [Ocean Event VFX -.rbxm, Candy Event VFX -.rbxm, Disco Event VFX - VIP.rbxm, Events VFX Pack! -.rbxm, A Ton Of VFX (1).rbxl, white anime aura (1).rbxm, Best Quality Slash VFX (1).rbxm]
---
> [!tip] Updated guide: [[Anime Combat VFX Guide (2026)]]
# Reference Breakdown - Event VFX, Auras and Slash Packs

Seven packs from Vanta's Downloads, read with Lune. Raw dumps: the pack dump folder and `scripts/`. A second pass read every emitter's **attributes** (the first dumper skips them) and counted patterns across packs.

This extends [[Reference Breakdown - Pro Sword Slash Kits]]. That note covers one-frame hit bursts. This one covers **long events, map-scale ambience, a body aura, weapon trails and a meteor impact**.

> [!warning] Study material only
> These packs are ripped from other games. The Ocean, Candy and Disco modules start with `-- Decompiled by DecompLabs`. The Events pack scripts say `-- Decompiling is disabled` (a decompiler stub). The white aura script says `Saved by UniversalSynSaveInstance` (an exploit save tool). Copy the **recipe values** only. Never ship these packs, their meshes or their texture ids. Make our own textures (see [[VFX Texture Creation for Roblox Effects]]).

## 1. How the effects are triggered
Almost nothing in these packs runs by itself. In Events, **902 of 975 emitters are `Enabled = false`**. A runtime module (not included) reads attributes and plays them.

**Emitter attributes seen** (names are a shared convention; meanings inferred from values):

| Attribute | Seen in | Typical values | Meaning |
|---|---|---|---|
| `EmitCount` | all 7 packs | 1 (ambient), 2–25 (bursts), 55 (big fog) | particles per `:Emit()` |
| `EmitDelay` | all | 0; 0.05 (tornado smoke); 0.35 (Disco, 4 layers) | wait before firing |
| `EmitDuration` | Events, Disco, Candy | 0 (one burst), 0.6, 2.5, 5, 15 | if > 0, keep `Enabled` on for this many seconds |
| `TimeScale_Duration` | Events, Disco, Candy | 0.05, 0.1, 0.2 | ramp time for `TimeScale` (pairs with `TimeScale_Start/_End`, e.g. 0.6→0.6) |
| `EmitType=attribute`, `Slow`, `phase=first`, `ParticleType=idle` | Disco, Events, Trail pack | — | grouping tags for the player script |

**Beam attributes** (Events, 1108 of 1116 beams): `Width0_Start/_End`, `Width1_Start/_End`, `CurveSize0_Start/_End`, `Speed_Texture_Start/_End`, `Length_Scale_Start/_End`, `Transparency_Scale_Start/_End`, `EffectDuration` (5), `EmitDelay`. So beams are **tweened from a Start to an End value over `EffectDuration`**, not just switched on. In the shipped data Start = End (a hold), so the tween is ready but unused.

**Ocean's water** uses a mesh-particle plugin instead (attributes `Qwinkle=true`, `IsEmitter`, `EmissionMode=Emit`, `LinkMode=Follow`, plus a `PartIcleProperties` Configuration). Its recipe is in section 3.

### Event modules (the timing shell)
Each event is one ModuleScript table. The engine calls hooks; the VFX are `Assets` cloned in.

| Event | DefaultDuration | Cooldown | TickInterval | ShakeSpeed | ShakeAmp |
|---|---|---|---|---|---|
| Ocean | 90 | 5 | 1 | 0.7 | 0.8 |
| Candyland | 60 | 5 | 1 | 3.2 | 0.4 |
| Disco Party | 60 | 5 | 1 | — | — |

```lua
return { Name = "Ocean", DefaultDuration = 90, Cooldown = 5, TickInterval = 1,
  ShakeSpeed = 0.7, ShakeAmp = 0.8,
  onStart, onTick, onStop, clientStart, clientStop }
```
- **Ocean** = slow, big sway (0.7 speed, 0.8 amp). **Candy** = fast, small jitter (3.2, 0.4). Shake is part of the mood.
- **Order:** server `onStart` (lighting, rigs) → client `clientStart` (VFX, colour loops) → `onTick` every 1 s → `onStop` / `clientStop` restore everything.
- **Disco `onStart`:** sets `Lighting.ClockTime = 0` and re-forces it from a `GetPropertyChangedSignal`. Saves the old value for `onStop`. Plays one looped Action-priority dance on every player and on a `DiscoRig` scaled up by its `RigScale` attribute (default 10).
- **Disco `clientStart`, rainbow floor:** every tile on `RenderStepped` gets `Color3.fromHSV((phase + os.clock()*0.25) % 1, 0.9, 1)` with `phase = (X + Z) * 0.013`. That makes a diagonal rainbow wave with a 4 s cycle. `clientStop` restores each tile's saved colour.

## 2. The map-scale skeleton
Every event pack does the same thing. **Invisible boxes cover the whole play area**, with emitters on them. Sizes are huge.

| Box | Size (studs) | What it carries |
|---|---|---|
| Ocean `Lingering` / `Fish` / `Ground` | 419×134×400 / 419×134×382 / 419×0.001×400 | 14 float specks, 3 fish, 2 floor bubbles |
| Candy `Specs` | 419×38×400 | 5 candy and pixel layers |
| Thunderstorm `Part` / `rain` | 512×15×512 / 512×1×512 | clouds and lightning / rain |
| Solar `Specs` / `Smoke/Mist` | 979×177×1010 / 870×86×990 | embers / brown mist |
| Events `Fog` / `Sky` | 400×12×400 / 400×0.5×400 | fog banks / falling themed objects |

A flat box (0.001–1 thick) with `EmissionDirection = Bottom` gives rain, leaves or snow. A thick box gives floating specks.

### Shared "Lingering" speck template (Ocean and Disco, same values)
Same author, same curves, recoloured.
- Size bell: `[0:0.575, 0.499:1.28, 1:0.5]`. Transparency: `[0:0.503, 0.792:0, 1:1]`, so it gets *more* opaque over life, then pops out.
- `LightEmission 1`, `Brightness 1`, `LightInfluence 0`, `ZOffset -5` (always behind gameplay), `SpreadAngle (-360,360)`. `Acceleration.Y` is about equal to the speed, so specks drift up.
- **Ocean:** Rate 100 (star 160), Life 0.8–1.2, Speed 2.5–5, all one tint `#1f60b5`. Gentle.
- **Disco:** Rate 200 (star 320), Life 0.4–0.6, Speed 5–10, six different hues (`#ff1a1a #2185ff #8419ff #ffde25 #1d74ff #ff21e1`). Twice the rate at half the life is what makes it a party instead of underwater.
- **Halftone overlay:** Size 43→97→38 studs, Rate 5–10, Brightness 5, `VelocityParallel`. A giant screen-dot texture slowly crossing the view.

### Ocean layers
| Layer | Values |
|---|---|
| God rays (×6 lamps, 4 beams each) | Width0 ≈6 → Width1 ≈100 (a cone), Segments 3, `FaceCamera`, Transparency `[0:0, 0.3:0.6, 0.8:1, 1:1]` (bright at the top), `#0091ff`, LE 0.25, LI 0.1, Br 2.2, TextureSpeed 0.16, TextureLength 0.125–0.2, ZOffset 0 / 0.1 / 0.25 / 0.5 per beam |
| Lamp extras | SpotLight Br 1, Range 32, Angle 60; Vignette decal T 0.2; InnerSpawn decal T 0.7 |
| Fish | Rate 4.5, Life 4.4–6.7, Speed 9–18, Spread 10, `VelocityParallel`, Rotation −90, Grid4x4 OneShot swim cycle, LE 0, Br 12, Size 4.6→10.3→4, ZOffset −5 |
| Floor bubbles | Rate 3.4, Life 2.4–3.6, Speed 1.6–3.2, Accel Y 0.54 |
| Water mesh particle | 30-stud mesh, a 16-decal mesh flipbook at 30 fps OneShot, Life 6, random yaw ±360, yaw spin 0→160 °/s over life, Transparency 1→0.77→0.77→0.97, `#4278ff`, Br 2.5 |

### Candy layers
| Layer | Values |
|---|---|
| Galaxy dome | Neon MeshPart sphere 974 studs `#a362ff`. Emitter on `Shape=Sphere, Surface`: Size 62.5 constant, Life 7, Rate 125, `VelocityPerpendicular` at Speed 0.005, Rotation ±75, RotSpeed ±4, Grid4x4 OneShot, LE 0, Br 9.3, ZOffset 10 |
| Swirl beams (2 pairs) | Width 396, **CurveSize0/1 = ±495, opposite signs per pair** (an S-curve), Segments 25, TextureSpeed 0.1, LE 0, Br 10, ZOffset 11, Transparency `[0:1, 0.204:0, 0.803:0, 1:1]` |
| Candy sprites | Rate 15–30, Life 1.1–2.75, Speed 5–15, Spread 25, Size 4.8→1.1, RotSpeed ±163, Drag 1.7, **LE 0.3, LightInfluence 1** (lit by the scene, so they read as objects) |
| Pixel star flipbook | Rate 90, Speed 9.7–29, colour `#ff8bff → #69ffda → #ff8bff` |

## 3. Events pack (15 weather/boost events)
**One template, recoloured per event.** The same `Wind` model is reused in 13 of the 15 events: pairs of curved beams (Width 16.8 / 30.6, CurveSize ±21 / ±38.2, Segments 50, LE 1, Transparency `[0:1, 0.5:0.856, 1:1]`) plus soft spec and star particles (Size 4.4–52, LE 1, Br 1–10). The same `Sky` and `Fog` parts are reused too. Only the hex changes:

| Event | Tint |
|---|---|
| Lucky Restock | `#33ff3e` |
| Thunderstorm | `#ffbe76` |
| Ultra Lucky | `#5d4aff` |
| Mythical | `#8a2bff` / `#9147ff`, fog `#484848` |
| Rare Eggs | `#388eff` / `#4596ff` |
| Training Frenzy | `#f2ff00` / `#fff045` |
| Evil Mode | `#893030` / `#ff3434` |
| Solar | `#ff5500 → #ffaa7f → #ff5500` |
| Purple Aurora | `#c557ff` |

**Falling-sky layer** (Sky box, EmissionDirection Bottom): Rate 30–70, Life 1–2, Speed 60, Accel X ±35 (wind), `TimeScale 0.3–0.5` (slow motion = dreamy). Size wobble `[0:0, 0.179:5.07, 0.276:3.06, 0.354:5.36, 0.481:1.82 …]` makes a twinkle with no flipbook.

**Fog layer:** Rate 8, Life 2–5, Speed 28–50 sideways, Size 64.7, **LE 1 with Brightness 0.01**, Transparency `[0:1, 0.223:0.469, 0.772:0.481, 1:1]`, flipbook 24 fps random start, TimeScale 0.5, EmitCount 15.

### Thunderstorm
| Layer | Values |
|---|---|
| Rain streaks (4) | Rate **5,120–17,900**, Life 0.05–0.15, Speed 240–1400, `VelocityParallel`, Rotation ±90, **Squash 1–2**, Size 0→3 (thin) or 0→17 (sheet), Drag 4–10 |
| Floor splashes (6) | Box 512×0.001, Rate 6,400, Life 0.05–0.5, Size 0→4.4…20.8 on an ease-out curve, Grid8x8/4x4 OneShot |
| Lightning `Ln` (4) | Size 50, LE 1, Br 15, Grid4x4 at 4 fps; one falls at Speed −200 with Squash 1, one flashes 0.25–0.3 s at Speed 200 with Squash 2 |
| Cloud sheets (12) | `VelocityPerpendicular`, Speed 0.0002–0.03, LockedToPart, Sizes 12 / 25 / 45 / 62 / 89 / 211 / 264 / 350 / 394 / 500 / 787 / **1420** studs, Rate 3–6, Life 3, RotSpeed ±10, LE 0, Br 1–2 |

All 101 Thunderstorm emitters and beams use one warm hue (`#ffbe76`, the wind `#ffa32a`). The rain is cheap because each drop lives only 0.15 s.

### Purple Aurora
Beams with **Segments 1000**, Width 200–2400, CurveSize −2000 / −8000, `FaceCamera`, LE 0, Br 4–10, TextureSpeed 0.5, TextureLength 1–3. Transparency has a floor of 0.7 with denser edges (`[0:1, 0.008:0.356, 0.125:0.55, 0.2–0.8:0.7, 0.979:0.512, 1:1]`). There are 9 stacked widths at ZOffset −2…1.

### Solar sun (10 layers on one attachment)
- `MainGlow`: Size 142→187, Life 0.125, Rate 30. A short-lived glow re-spawned constantly = **flicker**.
- `Orb`: 200→426, Life 0.3, ZOffset 10.3. `Rays`: `VelocityPerpendicular`, Squash −1.35→2.62, RotSpeed 100.
- `Shadow`: black, **LE −2**, Br 9, ZOffset −0.82 (disabled in the shipped file).
- All on the gradient `#ff5500 → #ffaa7f → #ff5500`, LockedToPart.

### Meteor impact (Volcano Rock `ImpactVFX`, one burst, all EmitDelay 0)
| Layer | EmitCount | Life (s) | Size curve | Notes |
|---|---|---|---|---|
| Flash3 | 2 | 0.09–0.19 | `0:0, 0.243:146, 0.407:61, 0.627:87, 0.721:18, 1:0` | **double-pulse** flash, ZOffset 5, `VelocityParallel` Squash −1 |
| Flare | 14 | 0.07–0.14 | same shape, peak 37 | Br 25, LE 0.3 |
| SpikyWave | 1 (Rate 63) | 0.33 | 0→41 at 0.1→69 | white, LE 1, flat, Transparency 0→0.39 by 0.04 |
| Circles / Large | 6 / 6 | 0.16–0.23 / 0.2–0.41 | 17→30 / 28→50 | flat rings, Grid4x4 |
| Specs | 16 | 1–4 | 1.7→0 | Speed 170–283, Drag 9, Accel −13 |
| SmokespreadMid | 12 | 1.1–2.4 | 18.8→13 | Speed 153–382, **Drag 17** (shoots out, stops dead), `#818275` |
| Dirt | 24 | 0.9–1.7 | 0.43→0.29 | Speed 36–383, Accel −138, Drag 7 |

The rock itself carries two Trails (`TopHalf`/`BottomHalf`, Life 0.4, LE 1, Br 4, `#ff481a`) plus fire and an `Exp1` streak (Speed 60, Accel Z −200, Squash −3→−1).

### Other recipes worth keeping
- **Ice storm blizzard:** Rate 1600, Life 3–4, Speed 103, **Acceleration (−117, −6…−15, 0)**. Strong sideways wind, small fall.
- **Tornado sand ring:** Rate 900, Speed 900–1400, Drag 4, `VelocityPerpendicular`, `ShapeStyle Surface`, LockedToPart, RotSpeed ±990.
- **DJ searchlight beam:** Width 24 / 92, LI 1, Transparency `[0:1, 0.161:0.946, 0.884:0.136, 0.96:0, 1:1]` (bright at the lamp end). Five lamp colours per group.
- **Speaker pulse rings:** `circle3` Life 0.3, Size 14→33→41 (ease-out), Br 25.

## 4. Disco extras
- **Air streaks (`SpecsAir`):** Brightness **312**, LE 1, Speed 150–600, Accel (200, −100, 0), `VelocityParallel`, **Squash −4**, ZOffset −3. A very high Brightness makes small sprites read from far away.
- **Rainbow dome beams (12):** Width 500–600, CurveSize 1000, Segments 50, a six-stop rainbow `#ff0004 #e100ff #0022ff #00f2ff #18ff00 #5e5e5e`, LE 0.4, LI 0.17, Br 5.2, **ZOffset −50**, TextureSpeed 0.4–1.
- **Boombox fire:** LE −1, Br 12, Drag 26, Accel Y 51–70, Size 0→~19 ease-out.

## 5. White anime aura (25 emitters on a torso, Rate-driven)
| Layer | Job | Key values |
|---|---|---|
| AwakeningD | dark under-copy | Rate 12, Life 0.25, Speed 33, Size 20, `#d6d6d6`, **LE 0**, ZOffset **0.8**, `FacingCameraWorldUp` |
| AwakeningL | glow copy (same texture) | Rate 12, Life 0.25, Speed 38, Size 18, white, **LE 1**, ZOffset **1** |
| Light1 | flash | Size 20, Grid2x2 Loop, `VelocityPerpendicular`, LE 1, Br 3.5, ZOffset 3 |
| Wind ×2 | swirl rings | flat, Size 8→30 or 0→16.7→40.7, RotSpeed 500–1000, Drag 5 |
| Shockwave Wave / Rings | ground pulse | Wave Size 8.3→49, Life 0.5–0.75, Accel −8; Rings Speed 13–17, Size 3→3.75→2.85 |
| Ground Trace ×3 | crack lines | Rate 100 / 200 / 400, Speed 28 / 32 / 68, Size 0→0.94→0, `VelocityParallel`, Accel Y 10–70 |
| Energy Flare ×2 | rising wisps | Transparency delayed `[0:1, 0.123:1, 0.265:0, 0.572:0, 1:1]`, Squash 0→−3, Accel Y 70–100 |
| Embers1 | sparks | Rate 92, Speed 100, Drag 4, Br 3, `VelocityParallel` |
| Lines L / D | speed lines | Rate 150–200, Life 0.1–0.2, **Brightness 0** (draws black), Accel Y 400–500, Drag 10–40 |
| Dust ×2 | grit | Speed 48, Drag 3, Size 1.2→3.18; one white Br 0.3, one `#515151` |
| Rocks ×4 | pebbles | **Speed −10 (pulled inward)** with **Drag −2** (speeds up), Accel Y 30, pop-in at 0.325 |
| Extras | — | PointLight white Br 1.6, Range 8; Highlight outline only (Fill T 1, Outline T 0, AlwaysOnTop) |

Every lifetime is ≤ 0.9 s, so the aura flickers instead of floating. The outline Highlight does the "powered up" silhouette.

## 6. "Best Quality Slash VFX" = a weapon trail pack
It is really 9 trail showcases. Each part orbits on `Heartbeat` at radius 15, 3 rad/s (≈45 studs/s), so the trails draw circles.
- **Trail base:** Lifetime 1, `TextureMode Stretch`, TextureLength 1, **WidthScale `[0:1, 0.792:0.562, 1:0]`** (holds wide, then tapers), LE 0, LI 0, **Brightness 15–20**, FaceCamera false.
- **Stacks per blade:** a full-width trail (6.4–8 studs) + an offset partial trail (4 studs, one edge only) + two **1-stud rim trails** on the outer edges. Up to 5 trails per part, each with a different texture, same tint.
- **Black + white pair:** one white and one black trail (Br 10), with WidthScale `[0:0, 0.15:1 …]` so the head grows in.
- **Extras on the tip:** `Orbs` (EmitCount 25, Br 25, Squash wobble ±0.26), `stars` with Size blinking 0↔1.85↔0↔2.71, flame flipbooks Grid8x8, an emitter at **LE −5 / Br 15**.

## 7. A Ton Of VFX (8,431 emitters, sampled)
This is mostly older free-model work. Its `VFX.Folder` (910 emitters) has **0 flipbooks, median Brightness 1, LE 1 on 75%**. That is the "old look" baseline.

| Effect | Recipe |
|---|---|
| BasicHit | 4 layers × 2 sizes, Life 0.25–0.3, Size 0→3.5…9.8 or 1.1→3.7…6.9, star burst Speed 28–100 with Drag 15, warm `#ffe6aa` |
| Parry burst | 7 layers, all Life 0.45, Size `0 → 2.4 by 0.04 → 5.3 by 0.15 → 6.6` (fast ease-out), white, ZOffset 1.5, LockedToPart |
| Block Break | `BreakFlash` **strobe**: Transparency `0:0, 0.27:0.46, 0.35:0.99, 0.47:0, 0.55:1, 0.62:0, 0.70:1, 0.78:0, 1:1`, colour white→`#ff3e3e`→black; Specs EmitCount 25 |
| Guard break | 3 rings Size 0→4.6 / 9.6 / 16.2, Life 0.3, EmitCount 2 each; Lines EmitCount 25, Br 10, `#ff5500` |
| Kaioken aura | `VelocityParallel` flames, Accel Y 150–475, Size `0, 0.1:0, 0.39:4.8, 0.9:0` (spawns late), TimeScale 0.5, VelocityInheritance 1; PointLight `#ff0000` Br 8, Range 7 |

Demo scripts loop `emitter:Clear() emitter:Emit(N) wait(1)`. Spinning meshes use `CFrame * CFrame.fromEulerAnglesXYZ(0, 0.05, 0)` every frame.

## 8. Cross-pack counts
| Pack | Emitters | Flipbook | OneShot of flipbooks | LE 0 + Br > 1 | LE < 0 | LightInfluence 0 | Fades in (T starts 1) | Median life | Median Br |
|---|---|---|---|---|---|---|---|---|---|
| Ocean | 19 | 8 | 8 | 3 | 0 | 19 | 3 | 1.2 | 1 |
| Candy | 6 | 3 | 3 | 1 | 0 | 1 | 6 | 2.75 | 1 |
| Disco | 382 | 233 | 233 | 128 | 18 | 382 | 145 | 0.68 | 6 |
| Events | 975 | 483 | 423 | 173 | 2 | 970 | 751 | 2.0 | 5 |
| White aura | 25 | 1 | 0 | 3 | 0 | 25 | 18 | 0.55 | 1 |
| Trail pack | 48 | 34 | 24 | 15 | 2 | 45 | 13 | 1.25 | 8 |
| A Ton (whole place) | 8,431 | 3,208 | 3,064 | — | 776 | 7,129 | 3,406 | 1.0 | 1 |
| MEGA aura (round 2, for comparison) | 605 | 433 | 352 | — | 118 | 567 | 220 | 1.0 | 10 |

## What this teaches
1. **Set `LightInfluence = 0` on effect particles.** It is 0 on 19/19 Ocean, 382/382 Disco, 970/975 Events and 25/25 aura emitters. Use LI 1 only when the sprite should look like a lit object (Candy's sweets, DJ searchlights).
2. **Build glow plus a dark twin.** Use the same texture twice: a glowing copy (LE 1) on top, and an LE 0 (or negative) copy just behind at a lower ZOffset. This gives contrast on bright skies. Found in 6 of 10 kits (white aura, trail pack, wind slash, auraOS, MEGA aura 35 pairs, A Ton 325 pairs).
3. **Use negative LightEmission for ink and shadow layers.** Values are −1 to −5 with Br 1–15: MEGA aura 118 emitters, A Ton 776, Disco 18, Events 2 (the sun shadow at −2), trail pack 2. It darkens what is behind it, so black smoke reads even on a bright map.
4. **Drive colour with Brightness, not LightEmission.** Newer packs have median Br 5–10 (Disco 6, Events 5, trail pack 8, MEGA 10). The old A Ton baseline is 1. LE 0 with Br > 1 appears on 128 Disco and 173 Events emitters. Tiny far sprites go up to Br 312 (Disco).
5. **Default flipbook = Grid4x4 OneShot.** OneShot is 423/483 flipbooks in Events, 233/233 in Disco and 3,064/3,208 in A Ton. Loop, PingPong and Random are rare.
6. **One hex per event, one template for all events.** All 101 Thunderstorm emitters and beams are `#ffbe76` or `#ffa32a`. The same Wind model is reused in 13 of 15 events with only the tint changed. Colour is the event's identity, so build one template and recolour it.
7. **Cover the map with invisible boxes.** Use 400–1000-stud boxes around the play area, not many small emitters. Make them 0.001–1 thick with EmissionDirection Bottom for falling stuff, and thick for floating stuff. Cloud sheets go up to 1420 studs.
8. **Ambient fades in; bursts start opaque and at size 0.** Transparency starts at 1 on 751/975 Events and 18/25 aura emitters. Hit layers (Parry, BasicHit, meteor flash) start at Transparency 0 and grow from Size 0 on a fast ease-out (most of the size by 10–25% of life).
9. **Flat rings and clouds = `VelocityPerpendicular` at Speed 0.001–0.03.** The speed only gives the sprite a facing. Seen on 61 Events, 93 MEGA and 482 A Ton emitters.
10. **Streaks = `VelocityParallel` + Squash.** Most Squash use is on VelocityParallel (Events 120/148, MEGA 92/142). Positive Squash stretches along the motion (rain 1–2, tornado lines 4). Negative Squash makes fat, short streaks (Disco −4, meteor `Exp1` −3→−1).
11. **Put the flicker in the curve.** Double-pulse flash sizes (meteor `0→146→61→87→18→0`), strobe Transparency (Block Break), Size blinking (trail-pack stars, Events sky twinkle), or a very short life re-spawned constantly (Solar glow, 0.125 s at Rate 30). None of these need a script.
12. **Long events emit for a duration; hits fire once.** Events use `EmitDuration` 2.5/5/15 s with EmitCount 1. The meteor and the slash kits fire every layer at EmitDelay 0 and let lifetimes (0.07–4 s) do the timing. Give mood through `TimeScale` 0.3–0.5 on sky layers, and through camera shake per event (Ocean 0.7/0.8 slow, Candy 3.2/0.4 jittery).
13. **Use Drag to stop debris dead.** Meteor smoke goes out at 153–382 studs/s with Drag 17, and the hit stars use Drag 15. Negative Drag (−2) makes the aura's inward rocks speed up.

**Back:** [[VFX Index]]
