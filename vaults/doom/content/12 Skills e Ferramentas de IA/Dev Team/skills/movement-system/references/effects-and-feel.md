> [!tip] Updated guide: [[Movement Systems Guide (2026)]]
# Effects and feel

Movement "feel" is three layers on top of correct physics and poses: **camera**, **VFX** and **audio**. Each move gets a beat sheet. Effects are cheap, short-lived, and relayed to other players through a guarded remote.

## Beat sheet (what the reference implementation does)
| Move | Camera | VFX | SFX |
|---|---|---|---|
| Sprint | FOV 70 → 80 with speed; turn lean | dust puff on each Run footstep; speed lines above sprint speed | default footsteps |
| Jump | – | small dust ring at the feet | default jump |
| Double jump | – | horizontal ForceField ring 2 → 9 studs under the feet, sparkle burst + light flash | jump sound pitched 1.25 |
| Soft land | shake 0.012 | dust ring tinted to the floor colour | default land |
| Hard land | shake 0.05; movement locked 0.45 s | big dust ring, floor-coloured debris chunks, ground shockwave ring 2 → 14 | land sound, volume 1, pitch 0.7 |
| Roll | shake 0.02 | dust ring | land, pitch 0.7 |
| Dash | FOV kick +16 decaying | vertical ring behind, afterimage every 0.05 s, hand/foot trails, ground dust | whoosh |
| Slide | camera down 1.6, FOV +6 | debris + dust burst at start, dust spray ahead of the feet every 0.07 s, trails | scrape loop (footsteps at pitch 0.55) |
| Wall run | camera roll ±10° away from the wall | dust on the wall at entry and each footstep, trails, speed lines | wind loop |
| Wall jump | – | vertical ring at the wall, dust burst | jump, pitch 1.1 |
| Climb | – | dust where each hand grabs (`Grab` marker) | – |
| Ledge grab | – | dust at the hands | land, quiet, pitch 1.4 |
| Mantle / vault | – | dust where the hand plants | whoosh (vault) |
| Glide | FOV with speed | burst on open, trails | wind loop |

What the reference videos add, if a game wants more:
- a purple **blob shadow** under the character (SkaterStudios)
- **contextual input prompts** that light up when a move is available, e.g. "LCTRL + SPACE" for slide-jump
- a **keybind bar**
- vertical stamina bars beside the character
- weapon-specific locomotion poses (Gladiators)

## Camera rules
- Apply after the default camera: `BindToRenderStep(name, Enum.RenderPriority.Camera.Value + 1, ...)`, then multiply `camera.CFrame` by the roll and shake. The default camera rebuilds its CFrame each frame, so nothing accumulates.
- **FOV** follows speed (sprint +10) plus kicks (dash +16) that decay exponentially. Never snap it.
- **Roll** at most 10–12°, eased at rate 6. It tilts *with* the body (away from the wall).
- **Shake:** Perlin noise rotation, amplitude in radians (0.01 a soft cue, 0.05 heavy), decaying at rate 6. Keep it short; long shake causes motion sickness. Let players turn it off in settings for a real game.
- **Height:** lerp `Humanoid.CameraOffset` (crouch −1.3, slide −1.6).
- **Speed lines:** screen-space frames radiating outward, opacity from speed above sprint. Zero cost when hidden.

## VFX rules
- Use built-in textures only (`rbxasset://textures/particles/smoke_main.dds`, `sparkles_main.dds`) or IDs Vanta provides. Never invent asset IDs.
- One-shot emitters: create the holder, `Emit(n)`, then `Debris:AddItem` 0.8–1.5 s. Never leave emitters running.
- **Dust:**
  - EmissionDirection Front on a part facing the surface normal, so an up normal gives a radial floor ring.
  - Spread 80°, drag 5, size grows 0.6 → 2× over the lifetime, transparency 0.45 → 1.
  - Tint it with the floor part's colour.
- **Rings:** a flat Cylinder part with ForceField material (it glows at the rim) tweening size out and transparency to 1 over 0.25–0.4 s.
- **Afterimages:** clone each visible BasePart, ClearAllChildren, anchor, Neon, transparency 0.55 → 1 over 0.35 s. About 15–25 parts each, 4 per dash. Clear MeshPart TextureID so the ghost reads as light, not a second character.
- **Debris:** at most 16 small Slate chunks, random outward + up velocity, fade at 0.8 s, removed at 1.4 s.
- **Trails:** created once per character on the hands and feet (two attachments 0.3 apart at the limb's bottom), lifetime 0.18, toggled by state.
- Keep effect spawning in a `workspace.MovementFX` folder, and exclude it from movement raycasts.

## Audio rules
- Positional sounds parented to the HumanoidRootPart, RollOffMaxDistance 80.
- Pitch variation conveys weight: heavier impacts are lower (0.7), quick moves higher (1.1–1.25).
- Loops (wind, scrape) are owned by the state and destroyed in `enter()`.
- Built-in sounds that load: `action_jump`, `action_jump_land`, `action_footsteps_plastic`, `action_falling` (wind), `action_get_up`, `action_swim`, `impact_water`, `snap.wav`, `button.wav`, `collide.wav`. `swoosh.wav` no longer exists. For release quality, get Vanta's own whoosh, scrape, wind and impact sounds (vfx-audio-artist skill).

## Replication
- `Effects.Play(name, ...)` runs locally at once, then fires `FX`. The server checks the effect and forwards it to everyone else, who run `Effects[name]` in a `pcall`.
- The first argument anchors it:
  - a Vector3 or CFrame within 60 studs of the sender
  - or the sender's own character (afterimage, trails, sound)
- Server checks:
  - name whitelist
  - 40 per second per player
  - at most 6 extra arguments
  - numbers finite and under 1000
  - strings 32 characters or fewer
  - only Vector3, CFrame, Color3, boolean, number, string or nil
- HUD, speed lines and camera are local only. Looped sounds are local only.

## Budgets
| Effect | Cost |
|---|---|
| Dash | about 4 × 20 ghost parts for 0.4 s, 1 ring, 1 emitter |
| Slide | about 14 dust holders per second |
| Hard land | 16 debris parts, 1 ring, 1 emitter |
| Everything | short-lived, no Heartbeat loops besides the controller |

On low-end mobile, halve the afterimage rate and dust frequency through Config if needed.
