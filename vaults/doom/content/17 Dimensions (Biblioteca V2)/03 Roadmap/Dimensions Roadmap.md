# Roadmap

What's being built, what's next, and what's waiting on a decision. Ask the developer what to do first. Without other
instructions, work down "Now", then "Next".

Last updated: 2026-11-05 (desktop PC).

## Where we left off (2026-11-05, desktop PC)
- **Special-gun VFX, made with the VFX kit, behind the Studio P switch:** all seven are in the game (FISHBONES, RAY-GUN, GUN-FISH, ICE-GUN, SYRINGE-GUN, GRAVITY-GUN, RETRO-RAY). Videos of each are in `Downloads/Dimensions_handoff/special guns`. Waiting on your verdict. See [[Open items]] under "Special-gun VFX".
- **Lessons from porting kit effects into the game** (in [[Dimensions/History]]): the kit's dark stage hides overbright colours, so cut brightness for the white floors; never swap its 3D shapes for blocks; a first-person tracer needs a line back to the gun; don't stretch a texture over a zone.

## Where we left off (2026-11-03, laptop)
- **Sounds for the 10 new weapons, two passes.** First pass: a sound for every step. Second, after you listened: Fishbones
  redone as metal, the Retro-Ray's slap-on and its whole beam (it was using the Ray Gun's power-down), the Ice Gun's
  cut-off, a catch when a thrown melee weapon comes back, layered impacts. The syringe's ending went back to its
  original sounds. All still picked by name and measurement: see [[Open items]].
- **Melee pull-outs:** the pistol slide all 12 shared is gone, on pull-outs and throw returns. Each has its own sound, set
  by `.ai/melee-draw-sounds.luau` (`REVERT = true` puts it back). They live only in the place: save it.
- **RAY-GUN reload rebuilt as the CoD one:** the barrel tips down, the green tube slides out through the breech, a full
  one goes in, the barrel is flicked shut. Three meshes were cut for it (place only; the uncut gun is
  `ServerStorage.RAY-GUN_PreSplit`).
- **Inspect Mode:** inspecting a weapon clears the screen; a Settings switch turns it off.
- **Gunfire VFX (2026-11-14):** live = "O" Original Soft (the game's own effects, softer light). B4 and A (pixel) are kept in the vault for later; see [[Open items]] under "VFX kit".

## Where we left off (2026-11-02, desktop PC)
- **The new guns are FINISHED** (your call, 2026-11-02). The 10 Sketchfab weapons have their abilities (rounds 1-2), their own pull-outs, inspects, reloads, living parts and kill looks (round 3). See [[Dimensions/History]]. Don't keep working on them unless asked; the leftovers in [[Open items]] are only if you want them.
- **Next focus:** polishing the underlying VFX and SFX, some UI, and some models. You picked **gunfire VFX first**
  (muzzle flash, tracers, bullet impacts: the oldest effects, built in early September without QP2).
- **New VFX pipeline set up (evening):** the Roblox VFX Assistant kit, which you said to follow for everything. All
  its checks pass on this PC and its test clip was made. What's left for you is in [[Open items]] under "VFX kit".
- **Gunfire (late evening):** three looks built with the kit on your AK47; you narrowed it to **A or B**. Both are now
  in the game behind a Studio-only switch (H in Play) and were checked frame by frame. **Waiting on your pick**, then
  the real build. See [[Open items]] under "VFX kit".

## Where we left off (2026-11-01, laptop)
- **11 new models imported:** RAY-GUN (pistol), RETRO-RAY (pistol), ICE-GUN (pistol), GUN-FISH (SMG), SYRINGE-GUN (SMG), FISHBONES (rocket launcher), GRAVITY-GUN (heavy gun), SUPER-SLEDGE (melee), LEAD-PIPE (melee), WRENCH (melee), gun crate (prop).

## Before that (2026-10-31, laptop)
- **Stopped mid-test:** the bug hunt (log: `.ai/bughunt-2026-10-31.md` in the project). The last thing under test was a solo run that once respawned the player into the same run after a bleed-out instead of ending it; the retry ended correctly, so it's unconfirmed. Next: start a wave with `DevStartWave = 1`, get downed twice, and watch the server's InRun/Downed timeline.
- **Done this session (all checked in play):** the slide rebuild (Oct 29), touch run + slide button, phone strips at the top right, 44 px touch areas (Oct 30), the slide's head and arms held still (Oct 31), and the 14 bug-hunt fixes (History, Oct 31).
- **Waiting on you:** mob texture permissions (15 ids), the KARAMBIT's game pass (it's a premium weapon, deliberately in no gacha pool), six more passes for the 2026-11-15 premium weapons and bundles (see [[Open items]]), and the design calls in Open items.
- **Still to do:** the phone visual pass with Studio's Device emulator (HUD, Roll, Maps, Arsenal at 801x392); the read-only code review of phone-only paths and server remotes (the subagent stopped at a usage limit); untested: trading and parties (need two players), Pack-a-Punch and perk pickups (they spend or grant real cash).

## Now
1. **Armory rooms:** all picks made 2026-10-29 (Mk III Bone skulls, Mk I Steel with its layout, Mk II and Mk III keep
   their current rooms). Left: a play check of the Melee room, the Melee 0/8 FIRE-AXE question and merging the two
   kits. See [[Open items]].
2. **The first 90 seconds** (audit 2026-10-25, `.ai/FIRST_90_SECONDS.md`): the audit's four fixes and tutorial v2 were
   built on 2026-10-25/26 (see [[Dimensions/History]]). Left: (the first-join intro cutscene: built 2026-11-10),
   the Quests lock's look, and the untested bits in [[Open items]].
3. **Push the project to GitHub** once the developer has signed in with `gh auth login` (the GitHub CLI isn't
   installed on the second PC yet): commit what's pending, create a private repo, push. See [[1. Set up a new PC]].

Done on 2026-10-24: **the Store tile's icon** (A++, [[Step by step]] step 16) and **the map column's glyphs** (Active A
pin, Owned B check box, For sale B price tag, Locked A padlock; step 17). Done on 2026-10-25: **the tutorial** (Set A:
the banner strip, blur + dim spotlight on every click; step 18). Done on 2026-10-26 (laptop): **tutorial v2**, the **F4
admin panel** and the **Quests lock**. Done on 2026-10-29 (laptop): the **Mk II, Mk III and Melee armory rooms**.

## Next: the rest of the HUD remake
From the canvas cover's Next list and the remake plan:
- **Phones:** the touch layout for the HUD, the Roll screen and the Maps screen. Done 2026-10-30: the strips are at the
  top right on phones, retro buttons take 44 px touches, touch players run (stick at its rim) and slide. Done
  2026-11-04 (checked in the Device Simulator, iPhone XR): ROLL and Start Wave are 44 px tall on a phone (were 24),
  the strips, timer banners and challenge strip never draw below the rail's touch floor, the challenge strip sits
  beside the strips (it covered the ammo readout), and the thumbstick and jump button go away over the Roll and Maps
  screens. **Still to do:** a phone layout for the Roll and Maps screens: their smallest lettering is 6-9 px there, and
  the win view's fixed heights leave no room to scale them up. Needs your eye on a real phone.
- ~~Boss bars~~ built 2026-11-05: under the roster, red plate and bar for bosses (A), banner and orange bar for mini
  bosses (B: the Warden and SCP-096). The phase words and SCP-682's tags are back.
- ~~Perk chips~~ built 2026-11-05 (A): the reference's bare icons with the seconds as a caption.
- ~~The challenge strip~~ built 2026-11-04 (`UI/ChallengeHUD`).
- ~~Banner timers~~ built 2026-11-04 (`UI/RetroTimers`), then switched off on 2026-11-06 at your call: they overlapped the callouts, and the perk chips and the roster already show those times.
- ~~More world prompts~~ built 2026-11-04: the gacha machines and the defense nodes.
- ~~Replace the last CanvasGroups~~ done 2026-11-04 (`UI/GroupFade`): the challenge, the party list, the revive hint and
  callout, the headshot callout. HealthHUD's and WaveBar.Track's are never drawn (their parents are switched off or
  hidden at runtime), so they were left.
- **Not checked yet:** the Roll screen's refused-spin message, gamepad and phones; the Maps screen on gamepad and
  phones.
- **Offers, once sales go live:** the right-side offer tiles.
  - The x2 Cash offer gets a slowly rotating sunburst behind its rainbow tile (a ui-resources.com Sunbursts texture).
  - Notification badges use the pixel stepped circle.

## Open items in the game
See [[Open items]]:
- ~~The MutantSlam isn't wired into the Mutant Warden's slam.~~ Wired 2026-10-29.
- The mob stud-texture bug.
- Wave 20 spawning two SCP-682s.
- The stud T-rex.

## Later, not decided
- **The windows in the retro look** (Arsenal, Store, Quests, Trade, Settings, Rewards, Bestiary, Rebirth…). Nobody has
  asked for this yet, so ask first and show options.
- **Feedback audit, phase 2,** from Oct 2: pending and timeout states (gacha, claims, trades, settings, store), and
  Escape and gamepad focus. It's rows 5–8 and 13–31 of `.ai/AUDIT.md`. Check what still applies after the remake
  before doing it.
- **Launch:** [[Launch checklist]].

## Done
The full story is in [[Dimensions/History]]. The retro UI's is in [[Retro UI]] and [[Step by step]].

## From the desktop PC (2026-10-23)
- **Now:** save and publish the desktop's place (SCP-096, the three new verities, the lineup, the reward coins and the
  lobby track). Then play a real run through waves 3–10 to see the verities in action. See [[Open items]].
- The desktop's Claude memory is snapshotted in `05 Snapshots/Claude memory (desktop PC)`. Its project folder is
  `Downloads\Dimensions`.

## From the desktop PC (2026-10-26)
Done today:
- Easy/Medium/Hard difficulty: unlock at wave 10, juicy picker with a cash tag and unlock progress, under the wave timer, starter-only pick.
- New song every wave, plus five phonk tracks in the shuffle.
- Roll music (Four Seasons) that dims during the spin.
- Self revive is a held Octane-style first-person stim with 25-sound foley.
- 5 s immunity after a self revive (lime Stim Rush) and after escaping SCP-999's hug (cyan Overshield), with BLOCKED!/NO DAMAGE! pops.
- Phone scaling and a reviewed bug pass (11 fixes).

**Next:** save and publish, a 2-player test, then a real-phone check. See [[Open items]].
