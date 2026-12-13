---
name: dimensions-weapon-signatures
description: "The ten Sketchfab weapons' signature mechanics (2026-11-01): where they live, the KeyCode \"None\" input bug, MCP test recipe and traps"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-11-02T22:08:25.371Z
---

**STATUS: FINISHED (the user's call, 2026-11-02).** Don't keep improving the new guns unasked; the vault's unticked leftovers are only if they ask. Next focus: polishing underlying VFX/SFX, some UI and some models.

Built 2026-11-01. Server: `Combat/MobStatus` (freeze/stun/poison/slow/launch/grab, model attributes for clients) and `Combat/WeaponSignatures` (each weapon's trick, `Signature_FX` remote). Numbers live in ONE `SIGNATURES` block in Weapon_Data before the gun-scale loop (signature damage is NOT scaled x1.4). Client: `FPS/SignatureFX` (status looks via one BulkMoveTo, beam, lock reticles, grab beam, charge orb), `VFX/WeaponVFX` (templates per weapon palette). Reload part swaps are PACK_HINTS rows. See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_fps_gotchas|dimensions-fps-gotchas]].

**Why it matters:** Roblox renamed `KeyCode.Unknown` to "None" (value 0). `Input_Receiver` only checked "Unknown", so `Pressed_Keys.MouseButton1/2` were never set, and every "is the button still held" feature was dead until the fix. Any code comparing KeyCode names must accept both.

**How to apply (testing in Play):**
- Kills pay nothing with `ServerScriptService:SetAttribute("DevNoKillCredit", true)` (Studio only).
- Drive the trigger from an injected PlayerGui LocalScript firing `Controls.Remotes.Send`. A client-side `SetAttribute` doesn't replicate, so vary the server-set value each time or the change never fires.
- A fresh mob spawned by DevSpawnMob is rising (`RisingUntil`) and can't be held or frozen for about 4 s. Wave-1 Zombies have 100 HP; raise Humanoid health to test statuses.
- Mobs walk into the camera and screen_capture goes black or full of skin. Anchor test mobs at 15-20 studs, and clear the "You Can Rebirth" popup (it blurs the view).
- Floats: 10 x 0.1 chill = 0.9999…, so compare thresholds with slack.
- Additive (LightEmission 1) gold beams vanish over the white arenas. Use solid colour (LightEmission ~0.35) and LensFlare 14684195806 stretched; never the round Glow texture tiled along a beam.
- First-person muzzle FX need about 0.2x scale (the muzzle is a stud from the eye).

**Melee looks (2026-11-01):** SUPER-SLEDGE, LEAD-PIPE, WRENCH have A/B/C looks in Melee_Animator MELEE_LOOKS (camera-space keyframes; `Ship` picks the default). Studio chip `DevMeleeLooks` (Y key) cycles them live. The user asked to pick in game rather than on a page, so build pickers in game first. Poses that point down or straight ahead hide in this view model: the grip sits under the screen edge, so a weapon has to rise into view, with the grip at least 1.5 studs from the camera.
- **Trap:** Melee_Animator takes a melee weapon's rest angle from its MODEL (`Rotation` = asset Handle, `RestDir` = asset tip), but `Melee_Hold` turns the hold toward its Dir. A Base turned far from the model's own angle throws every pose off: the LEAD-PIPE laid across ended up under the screen. Leave Base near the model's angle; the look's Hold is what's shown, and the idle blends back to it after a swing.
- Picks (2026-11-01): SUPER-SLEDGE C (raised), LEAD-PIPE B (bo-staff spin pull-out), WRENCH D "BUILDER" (A/B/C rejected; the bouncy style of the user's clip `Downloads/D4OpEwr8B7DwGMQE.mp4`, own keyframes) with short "Bash" swings.

**Round 3 (2026-11-02), the seven guns' own moves and living parts:**
- `FPS/SignatureMoves` (data: each gun's Draw recipe, Flair "Signature", Inspect, Reload overlay, as keys/shakes/hand keys/cues) is played by Reload_Animator. `FPS/GunLife` animates the guns' own parts from cues + `Reload_Animator.State()`: RAY-GUN needle = ammo gauge, vial drains; RETRO filament; ICE bulb light + vapour; GUN-FISH creature breathes/squeezes/gulps + slime drip; SYRINGE serum level + slosh; FISHBONES shark sway + paint drip; GRAVITY stripes/arcs. GUN-FISH reload = fed a shrunk FISHBONES shark (PACK_HINTS Treat, buildTreat).
- GunLife writes Motor6D **C1** (Reload_Animator owns Transform; they compose), sizes, colours. Props are named `Life_` (excluded from modelComplete) and use Welds, not Motor6Ds. Never write Transparency on a part the reload hides (check `< 0.99` first: Reload_Animator re-hides it each frame before GunLife runs).
- **At rest you see these guns from behind:** muzzle-end effects (ICE nozzle, FISHBONES jaw, GUN-FISH mouth) only show in inspects/reloads. Put idle life on top/back parts. The RAY-GUN's model needle doesn't sit on its knob: seat its inner end on the dial face's bottom centre, then turn.
- **Live tuning in Play:** `ReloadTune_<Key>` (profile values, with ReloadPreview), `SigMoves_<WEAPON>` JSON (clips), DrawPreview / InspectPreview / ReloadPreview to freeze frames. Feeding/handling poses: swing the gun side-on (RPG-7 style) and hold props out past the glove; the giant left arm covers anything it reaches over.
- **Studio stops rendering when the user's displays sleep** (RenderStepped 0, ViewportSize 1x1, screen_capture times out). A zero-move mouse_event wakes them; scratchpad round3/keep_display_on.ps1 holds them on (kill it when done).
- **Kill looks:** `DamageService.SetKillStyle` (WeaponSignatures registers it) marks `DeathStyle`/`DeathStyleAt` on the mob just before the killing hit; `SignatureFX.DeathStyle/PlayDeath` draw Melt (GUN-FISH), Paint (FISHBONES), Atomize (RAY-GUN), Disintegrate (RETRO beam), Ice (frozen). screen_capture lands 1-2 s late, so short effects need a still copy or a polling log to judge.
- Another session also edits these files (SignatureMoves got scripted reloads: HandPath/MagPath, jaw keys, serum keys). Re-read before editing, and never stop a Play you didn't start.
