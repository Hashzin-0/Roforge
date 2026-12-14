---
name: dimensions-gunfire-polish
description: "Gunfire VFX polish, started 2026-11-02 with the VFX kit: the live code path for the real guns, A and B in the game behind a Studio H switch (picked: B4 on primaries, B on pistols), how to port a kit effect by hand, what the final port must keep"
metadata:
  node_type: memory
  type: project
  originSessionId: 62d1a1af-3a4d-424a-bf9f-1798a204d9d7
  modified: 2026-11-03T20:18:57.043Z
---

The user picked gunfire VFX (muzzle flash, tracers, bullet impacts) as the first polish item on 2026-11-02. It's done with [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_vfx_kit|reference-vfx-kit]]: options built on the kit's Baseplate, then the pick ported into Dimensions and checked frame by frame in a playtest.

**The live path for the real (IK, Weapon_Data) guns isn't WeaponController/GunVFX.PlayLocalShot.** That's the Halo-style GunConfig system. For the real guns:
1. The server's `Weapons.Remotes.Tracer` reaches `FPS/TracerVFX`.
2. `Effects_Handler.Play_Tracer` draws:
   - the muzzle, from each gun's authored `Effects.Assets.Weapons[gun].Flash`, plus a shared `Muzzle_Pop` (Library Glow and Burst, about 0.05 s) and `Pulse_Muzzle_Light`;
   - the streak, from each gun's `Tracer` emitter template, pooled 8 per barrel and recoloured from a hot core.
3. `GunVFX.Impact.Play` lands the hit (`Combat/VFX/Impact.luau`): material profiles plus the `WeaponImpacts` accent (Vivid, VividHeavy for shotguns, VividPrecise for snipers).

**A port must keep:**
- the tracer tints (Overdrive gold, Pack-a-Punch purple, DamageBoost red, RapidFire gold);
- pooling, so nothing is allocated per shot;
- the Graphics level gates;
- the Signature guns' own effects (`FPS/SignatureFX`, RETRO-RAY's beam). The user called them finished.

**Option builds (2026-11-02):** kit quick builds on one rifle scene, a 6-round burst at dummies and the ground:
- `gunfire-a-pixel`: retro pixel arcade;
- `gunfire-b-anime`: clean anime strokes, like the user's reference video;
- `gunfire-c-punchy`: punchy blockbuster.

Experiments are in the kit's `experiments/`; logs in `experiments/.logs/`.

**Status (2026-11-02, 23:50): A and B are in the game as a preview; waiting on the user's pick.**
- The user narrowed it to A or B (C is out) and wanted to see both IN the game.
- `ReplicatedStorage/Combat/VFX/GunfireLooks.luau` draws look A or B while `workspace.GunfireLook` is "A"/"B". Hooks: `Effects_Handler.Play_Tracer` (muzzle + tracer; `Shot_Tint` extracted and exported for the tints) and `FPS/TracerVFX` (the hit). It hides the gun's own Flash/Smoke puffs on this client. Not pooled: a preview.
- Studio-only switch `StarterPlayerScripts/DevGunfireLook.client.luau`: H cycles game's own → A → B, U toggles `GunfireLookSlow` = 0.1. The module runs on its own clock (`clock` += dt × slow), and B's emitters take `TimeScale`, so slow motion covers everything.
- Hits near the camera shrink (`nearScale`, NEAR_SHARE 0.22 of the view height): the "huge squares" capture was a zombie at point blank plus A's uncapped 2.6-stud star.
- Page v2 (same URL, emateo273): https://claude.ai/artifact/9TLPJV8xmtJYyt42YkhkSw. In-game frames A beside B at the same moments, the H/U how-to, silent kit clips; C removed.
- Labelled 1.9 s videos (with the rejected sound) are in `Downloads\Dimensions_handoff\gunfire\`.
- B's 6 shape textures were uploaded at the user's yes (2026-11-02). The ids are in `GunfireLooks.SHAPES`: crescent 77270711272446, starburst 106929400364935, starburstThin 97145763357469, needle 102263187035969, ringBroken 100977006559271, specs 97641796080721. The edit was made while the user was in Play: it syncs when Play stops, and the ids' load wasn't checked yet.
- After the pick: the real port (pooling, per-class variety, tints kept); remove the switch and the unused look. If B, ask about the dark-red spark tails. Not checked: other players' shots, the tints.

**2026-11-03: A judged not good enough; B is the main candidate.**
- The kit's critic loop on B: 7 rounds scored 5.8 → 7.2, and round 3 (7.2) was kept. It's ported into the game's B: crescents 0.75, B_TRAVEL 0.02, a 0.045 s line hold, quicker ring, sparks and specs, warmSeq colours instead of the hue ramp, no PointLight.
- The H switch now cycles own → O → A → B → B2 → B3 → B4. The variants live in `B_VARIANTS`:
  - B2: heavy muzzle, 1.6x with 4 strokes
  - B3: long tracer (hold 0.14, 5-stud head, 1.8x line)
  - B4: big hit, 1.45x with 7 sparks
- "O" = the user's original gunfire, which "was good for the gun models, just too blinding". `GunfireLooks.Soft()` makes Effects_Handler drop the muzzle light from 6/16 to 2/10 and the Muzzle_Pop's LightEmission from 1 to 0.25. The impacts are unchanged.
- Written while the user was in Play: syncs when Play stops. Not seen in game yet.
- **User picked B4** ("I really like B4"), but asked for better tracers. B's tracer is now a comet for all B variants:
  - flies at B_TRACER_SPEED 420
  - a 4-stud orange sheath and white core, see-through at the tail
  - a starburst BillboardGui on the head (the flat ribbon end read as a triangle in first person)
  - a faint white wake from the muzzle
  - the tail catches up over v.hold after it lands
  Flight is now dist/420, so hits land later on far shots. Written while the user was in Play; not seen in game yet.
- **Final split (user, 2026-11-03): "Keep the regular B for pistol and B4 for the primary guns".** `GunfireLooks.ForClass(look, class)` maps B4 → B for Weapon_Data Class "Pistol" (10 pistols, including RAY-GUN, RETRO-RAY and ICE-GUN). Both call sites apply it: Effects_Handler.Play_Tracer and TracerVFX. The chip labels B4 "PISTOLS B".
- **2026-11-03, ADS and smoothness (user: the muzzle "is a little to much ... flashes ... overwhelming"; "the impact vfx needs to ... disappear more smoother"; "this thing" = the 3-crescent pinwheel).**
  - In first person, B's muzzle is now short needles in an 18° forward cone instead of crescents. FacingCamera crescents seen from behind the barrel always drew a full pinwheel. Third person keeps the crescents.
  - Aimed (view model Actions has an "Aim" folder): muzzle at 0.3 instead of 0.6, glow 0.55, no white core.
  - The head star is hidden for its first 3 studs.
  - The kit's round 8 is ported though its judge reverted it (6.6 vs 6.8, noise): `fadeOut(from)` ease-out transparency and `settle()` sizes on every impact layer. Ring 0.18 s, sparks 0.14-0.2 s, body ring 2.1. Muzzle layers 0.035 s, crescents brightness 3.5, core 3 at size 0.3.
  - Written while the user was in Play; not seen in game yet.
- **Then (same day):** the user preferred the PREVIOUS hits, so the impacts went back to popSize/cliffAlpha/NS(0): ring 0.11 s, sparks 0.1-0.15 s, body ring 3.2. The muzzle keeps fadeOut.
  - The scoped flash was invisible: aimed, the forward needles go end-on. Aimed now = s 0.45, glow 0.75, a 38° cone, and a dim core (brightness 1.8).
- Next: the special-gun VFX (RAY-GUN, FISHBONES first), the user's request.

**Porting a kit effect by hand (learned on B):**
- Port the kit's `Rc.emit` defaults with it, from `vfx/Pro.luau`: `popSize`, `easeOutCurve`, `cliffAlpha`, `brakeSquash`, `hueRamp`, SpreadAngle 180, ZOffset 1. With plain constant sizes and flat colours, B's sparks flew as long fixed needles and looked nothing like its clip.
- The kit's attachments are world-aligned, and its ground hits sit 0.08 studs above the floor.
- `tune.json` holds the real sizes. A's FlashSize is 3, not 2.4.

**Recipe: a game model in the kit's test place (worked 2026-11-02).**
1. In a Dimensions playtest (Server datamodel, read-only), `SerializationService:SerializeInstancesAsync({model})` gives the buffer (AK47 was 156 KB).
2. Base64 it in Luau and `HttpService:PostAsync` it to a 127.0.0.1 receiver (`scratchpad/receiver.py`). The data never passes through the chat.
3. `make_ak_loader.py` wraps it into a Luau loader. `ak_inject.py <exp> <loader>` runs that loader through the kit's own Studio class: it stops Play and rebuilds the model in Edit as `ReplicatedStorage.DimensionsAK47`.
4. Then `fx edit` or `fx build`.

Gotchas:
- `fx studio-rt exec` refuses Studios opened by `fx studio`.
- MCP `HttpService` in Edit needs `HttpEnabled` set on the kit place.
- AK47: the pivot is the grip, the barrel runs along LookVector, `Barrel_End` is 3.33 studs ahead. Hide `Handle` and `Handle_2`.

**User verdict 2026-11-02: "dont import the sounds they are shit".** Never put these Sonniss sounds in the game, and don't offer them again. The pick is down to A or B, shown IN Dimensions on the real guns. The game keeps its own gun sounds.

**SFX for clips (rejected, see above)** (Sonniss GDC mirror at ftpmirror.your.org/pub/misc/sonniss20xx/individual/; royalty-free, no attribution):
- Shots: Watson Wu "BR AK47 Burst With Tail" (3 shots ~0.11 s apart ×3 bursts).
- Hits: Gamemaster `bullet_impact_body_thump_02`, `bullet_impact_concrete_brick_01`.
- Brass: SculpTunes 7.62x39 casings on tile.
- Tools: `gunfire_mix.py` (shot per flash, hit +0.06 s, brass +0.36 s, last shot with tail), `detect_flashes.py`, `finalize_clip.ps1` (mix, trim, Arcade label, save).

**B's bug (fixed by hand):** the pop-in scale starts at k=0, which the shrink-away check took for "gone" and destroyed the gun on frame 1. That's why B never showed a rifle.

**Lessons from the first round (2026-11-02):**
- **The variation card drifts.** Quick builds draw a random "variation card" from the idea's words. "dark grey parts" made all three ideas "Element: Dark/Void" with an inward collapse. A got a stray cyan ground square, B dark-red crescents. For precise briefs, run with `VFX_QUICK_VARIETY=0`; it's the kit's own switch, and edits honour it too.
- **Camera.** The quick builder ignored "close framing" (A far, B blocked by foreground dummies). Spell it out: a still shot about 14 studs behind-left of the rifle at shoulder height, nothing between the camera and the rifle or target. Also repeat the burst every 1.6 s so a 5 s clip isn't mostly idle.
- **Dummy hits.** The kit's default turns the whole dummy white-hot for about 0.3 s. For gunfire, ask for hits shown only at the hit point. Dimensions' own MobFX does the body flash anyway.
- **Usage.** The kit's headless Claude uses the signed-in account. The first account hit its 5-hour limit mid-run (C failed: "You've hit your 5-hour limit"). The user then switched to [email removed], a Pro plan. Keep builds few and targeted.
- **Checking frames.** Make ffmpeg sheets from the clip: `fps=10,tile=8x8` for an overview, plus 8 consecutive 60 fps frames cropped around a burst for detail.

**2026-11-14 FINAL PICK: live gunfire = "O" Original Soft** (user: "for the gunfire I wanna use Original Soft, but lets keep b4 and the pixel in the vault"). Plan: `GunfireLooks.Soft()` returns true when `workspace.GunfireLook` is nil OR "O" (place-only module ReplicatedStorage.Combat.VFX.GunfireLooks, edit .Source in Edit). B4/B and A stay in the module + the H switch as the vault's options; vault Open items updated. Do NOT delete the looks module or DevGunfireLook.
