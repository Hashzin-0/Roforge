> [!tip] Updated guide: [[Anime Combat VFX Guide (2026)]]
# Anime combat VFX study (Vanta's reference clips, 2026-10-25)

Studied from 15 Roblox Studio VFX clips, frame by frame at 30 fps, plus the emitter data from his `os barrage - old.rbxm` (57 ParticleEmitters, parsed property by property). The clips and notes are in the vault at `3D References/VFX/`. This is the bar to beat: anime battlegrounds quality (Demon Slayer, JJK and Bleach-style moves).

## 1. Timing: the hit lands in 2–4 frames and is gone in 0.5 s

Measured on the biggest impacts:

| Clip | Wind-up | Peak | Fade |
|---|---|---|---|
| Fire punch (10.21-23.51) | 0.30 s with no VFX, just the pose | 0.33 s → 0.37 s the full-screen burst appears (**one frame**) | Gone by 0.50 s, leaving sparks and a ring on the floor |
| Fire slash (08.22-00.54) | Pose only | 1 frame at full size (fills ~60% of the screen) | Breaks into ember clumps by +0.13 s, embers only by +0.27 s, clean by +0.5 s |
| Red blood slashes (10.18-22.05) | Two small slash arcs, 0.10–0.15 s | 0.25–0.30 s star flashes, 0.50 s biggest arc | 4 overlapping beats in 0.75 s, then black ink bits drift |
| Brute explosion (10.22-17.14) | **1.3 s charge**: orbiting fire streaks and a glass shield bubble | 1.4 s soft giant fireball, 1.5 s hard spiky explosion | Black crater decal and smoke stay ~1 s |

Rules that come out of this:
- **Anticipation is pose, not particles.** The wind-up is quiet so the hit reads by contrast.
- **The peak is 1–2 frames** at 60 fps. It is a big flat image, not a slowly growing sphere.
- **Break-up phase:** the big shape immediately splits into many small pieces (embers, ink drops, sparks) that fly out and shrink.
- **Linger only on the ground:** cracks, scorch, ring decals and smoke stay; everything in the air is gone in under 0.5 s.
- Big ultimates repeat the beat: charge (1.3 s) → soft flash → hard explosion → aftermath.

## 2. The layer stack of one hit (from the rbxm)

Every hit is 10–20 emitters fired together on the same `EmitDelay`. Group by job:

| Layer | Lifetime | Count | Settings that make it work |
|---|---|---|---|
| **Impact frame** (flat star/flash image) | **0.005–0.009 s** (1 frame) | 1–2 | Speed 0.001 (stays put), Rotation −360..360 (random spin each time), Brightness 10–100 |
| **Hit flash / ring** | 0.05–0.2 s | 1–2 | Size 0 → max → half (`Circle_Mask`), LockedToPart = true so it follows the target |
| **Slash sprites** | 0.005–0.05 s | 1 each, 3–5 different slash textures | `Orientation = VelocityPerpendicular` (flat to the swing), Size 6.5 → 9.3, staggered EmitDelay 0 / 0.1 / 0.15 / 0.2 |
| **Sparks** | 0.2–0.7 s | 20–24 | Size **0.05–0.08** (tiny), Speed 15–30, Drag 5, Acceleration (0, −10, 0), LightEmission 0.5–0.7, **Brightness 120–130** |
| **Streak sparks** | 0.3–1.9 s | 50–70 | `Orientation = VelocityParallel`, Squash curve −0.5 → +0.5 (stretched needles that turn to dots) |
| **Needle star** | 0.05 s | 1 | Squash **−2.8** turns a flash texture into a thin long needle |
| **Flipbook splash / smoke** | 0.2–1.4 s | 1 | Transparency 1 → 0 by 8% → 0 → 1 at the end, Drag 10, Squash 0 → 0.48 |
| **Shockwave rings** | 1–2 s | 10 | Speed 50–100, ZOffset 4 (drawn in front) |

`ZOffset` sorts the layers: background smoke −2/−3, flashes and slashes +1, sparks and rings +3/+4.

## 3. Colour: the negative LightEmission trick

Of the 57 emitters, **35 use LightEmission ≤ 0**, often −10 to **−40**, combined with **Brightness 10–30** and a dark colour (`#c11518`, `#9a0f11`, `#440003`).

- `LightEmission` above 0 is additive: it glows but washes out to white on a bright sky.
- Strongly **negative** LightEmission plus high Brightness gives a deep, saturated, almost solid colour that reads on any background. This is the black-and-red "ink" look of the Gyutaro clip.
- Only the tiny sparks and core flashes use positive LightEmission (0.5–0.7) for heat.
- Colour pairs seen: red + black ink, orange-yellow fire with a white core, cyan + purple (butterfly/insect breathing), green + black + white (cursed energy), blue + white (lightning, ice).
- **Black is a colour.** Almost every strong clip mixes dark shapes (ink, crescents, cracks, black lightning) into the bright ones. All-bright effects look cheap.

## 4. Screen-level tricks (seen in most clips)

- **Darken the world on the hit.** At the peak the whole scene goes darker and more saturated for 1–3 frames (ColorCorrection Brightness down, Contrast and Saturation up), then snaps back. Fire punch, fire slash, ice blast and green burst all do it.
- **Impact frame inversion:** one frame of pure black-and-white (cutscene clip at 16.8 s).
- **Bloom on the core only.** The white-hot centre blooms; the outer flames stay crisp.
- **Ground stamp:** every ground hit leaves a ring, crack or scorch decal (10.21, 10.22, 10.18, 08.23-10.07).

## 5. Shapes and textures

- Hand-drawn anime textures: crescent slashes with tapered ends, spiky starbursts, ink splats, clumpy flames, butterfly sprites.
- **Mesh slashes** (thin crescent MeshParts with a texture, tweened in scale and rotation) for big sword arcs: the Gyutaro arcs, the cyan/purple breathing slashes and the white wind spirals.
- Kanji or symbol decals for status effects (a red "死" mark over the target with a dome ripple, 08.22-05.25).
- Aura on the body: dark red blood blotches as particles locked to each limb, rate-based and looping (08.23-02.30).
- Elemental props: ice spikes, a snowflake decal on the ground, a white dragon mesh trailing off the arm (10.17-23.14).

## 6. The authoring pattern in the rbxm

Every emitter carries attributes that a VFX player script reads:
- `EmitCount`: how many to `:Emit()` (0 means it is rate-based while enabled).
- `EmitDelay`: when to fire, relative to the move (0.2–0.3 s, matching the animation's hit frame).
- `EmitDuration`: how long rate-based emitters stay enabled.
- `TimeScale_Start/End/Duration`: an optional slow-motion ramp on the emitter.
- `Size_Start/End/Curve`: an eased size curve baked into the `Size` NumberSequence (9 keypoints).

So the effect is **data** (a model of attachments and emitters), and one generic player does `task.delay(EmitDelay, emitter.Emit, emitter, EmitCount)` for every descendant. Copy this: build effects as models, never hand-code each emitter.

```lua
local function playVfx(template: Instance, cf: CFrame, parent: Instance)
	local fx = template:Clone()
	fx:PivotTo(cf)
	fx.Parent = parent
	local life = 0
	for _, e in fx:GetDescendants() do
		if e:IsA("ParticleEmitter") then
			local count = e:GetAttribute("EmitCount") or 1
			local delay = e:GetAttribute("EmitDelay") or 0
			life = math.max(life, delay + e.Lifetime.Max, delay + (e:GetAttribute("EmitDuration") or 0))
			if count > 0 then
				task.delay(delay, e.Emit, e, count)
			else
				task.delay(delay, function() e.Enabled = true end)
				task.delay(delay + (e:GetAttribute("EmitDuration") or 0.2), function() e.Enabled = false end)
			end
		end
	end
	game:GetService("Debris"):AddItem(fx, life + 0.5)
end
```

## 7. How to beat these clips

What even the best clips miss, and what to add:
1. **Sound on the frame.** Most clips are silent. Hit sound, whoosh and bass layer, all on the peak frame (see `audio.md`).
2. **Hit-stop:** freeze both rigs for 0.05–0.08 s on the peak (AnimationTrack speed 0, then back to 1). None of the clips sell weight on the victim.
3. **Camera:** a 0.1 s shake and 2–4° FOV punch on the peak; the cutscene clip proves how much this adds.
4. **Readability in a crowd:** keep the 1-frame flash big, but cap lingering particles so 6 players casting at once stay under budget (`vfx-engine.md` budgets).
5. **One palette per character or move:** every great clip sticks to 2 colours plus black and white.

## Self-check before showing Vanta

- Does the peak happen in 1–2 frames, with the wind-up quiet?
- Are there at least 4 layer types (impact frame, slash or shape, sparks, ground stamp)?
- Is there black or dark ink in it? Does it read on a bright sky and a dark floor?
- Is everything in the air gone by 0.5 s (ultimates excepted)?
- Is it built as an emitter model with EmitCount/EmitDelay attributes and played by the generic player?
