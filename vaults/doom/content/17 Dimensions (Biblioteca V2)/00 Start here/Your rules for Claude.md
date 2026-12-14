# Your rules for Claude

Everything you've told Claude about how to work, collected from your own corrections. It applies in every session.
The same rules live in Claude's memory (`05 Snapshots/Claude memory`).

## UI (the retro HUD and every screen)
- **Copy references 1:1; never invent a style.** An invented "polished" Store was rejected ("oh hell no i like the old
  look better"). With a reference, measure it and copy it exactly, swapping in Dimensions' own icons and content.
  Without one, keep the look the game already has. A screenshot of our own UI ("like this") names which UI to work on.
- **Options first.** For a visual change, show options A, B and C on the canvas, rendered the way they'll look in game,
  and build only the one you pick. Letter each item separately, because mixing across sets is normal: the grid icons
  were set B with C's Mobs icon, and the ROLL plate took option 1's plate with option 2's sparks.
- **Every UI change goes on the canvas** with in-game captures, as part of the same task
  (https://claude.ai/artifact/TaSKqxRoHSzwmaE2SYHYCo). It's one canvas with no pages: a new screen is a new section at
  the bottom.
- **Icons are always retrofied**: chunky pixel art made from studio-grade renders (Google's Noto Emoji 3D, run through
  `retrofy.ps1`). Never a smooth icon in the retro UI, and no Creator Store rips.
- **No reused icons.** A new thing gets a new icon (drawn in `pixelicons.js` or a new render), never one the game
  already shows somewhere else. The map buffs' borrowed coins, sword, heart and arrows were rejected.
- **An icon must say what it does:** Vitality heals, so it's a green medkit, not a chestplate.
- **No repeated colours or effects.** Pink belongs to ROLL alone. Rays belong to the x2 Cash offer.
  - **Rainbow:** the x2 Cash offer, plus (since 2026-11-09, when you asked for the rainbow shine) the rainbow **shine**
    on things bought with Robux and on the top rarity, Mythic.
- **1:1 doesn't mean dull.** If a copy reads duller than the reference in game, brighten it (the Store basket,
  2026-10-23).
- **MOB ROSTER stays exactly as it was** (the wave HUD). The remake is the HUD around it. The one addition you asked
  for: on a kill, the head spins once and a red "-1" pops.
- **No boxes or panels** behind the wave tracker, the kill feed or the map buffs list.
- **No "AI text" (2026-11-15).** No taglines, explainer subtitles or dash-joined filler lines in any window ("BUY ONCE,
  KEEP FOREVER - ONLY THE GRIP YOU WEAR GIVES ITS BUFF", "THE CLASSIC", "FREE - ANY TIME", "Your upgrades grow from
  here" were all cut). Only names, numbers and short plain labels ("+5% MELEE DAMAGE", "NOT ENOUGH CASH"). Read every
  visible string before showing a window; when in doubt, leave it empty.
- **No "AI" fonts (2026-11-15).** The rounded Fredoka One in the Grips window was an "AI ass font". Windows use the
  game's pixel face (Arcade / Press Start 2P) at 14, 28, 42 or 56 so the pixels stay square. The Store keeps the heavy
  face you picked from its reference.
- **No smooth vector shapes in the retro UI (2026-11-15).** The Grips reveal's thin UICorner/UIStroke shockwave circles
  were "AI ass circles". Shapes are pixel art drawn pixel-sharp (a stepped ring with a dark ink edge,
  `Dimensions_handoff/upgrade_tree_2026-11-15/ring/make_pixelring.ps1`), the same as the icons and text.
- **The HUD cash counter keeps its coin stack.** The new Store coin is the cash symbol elsewhere (windows, the upgrade
  tree, wave tallies), not on the HUD counter or the Roll strip (you reverted it there, 2026-11-15).
- **"Retro" means the game's own pieces (2026-11-15):** RetroHudArt's notched pixel strip, RetroKit, Press Start
  lettering with the hard black outline and drop, pixel 9-slices. A plain box with a smooth outline or rounded corners
  isn't retro.
- **Crisp, never blurry:** no CanvasGroups around HUD art (they blurred everything on your 175% laptop), and pixel art
  and lettering sit on whole screen pixels.
- **The new HUD shows in Studio's Edit viewport too** ("get rid of all this ugly UI ... in edit mode"). Re-run the bake
  after a look change, then remind you to save the place.

## Quality
- **No "AI slop".** Studio-quality VFX and UI only. Study first, check every frame, and fix it before showing you.
- **The VFX pipeline is the Roblox VFX Assistant kit (2026-11-02):** "this is the best vfx pipeline you should follow
  everything it does". It's in `Documents\GitHub\roblox-vfx-assistant` (a private repo, cloned with GitHub Desktop).
  Claude follows its process for every effect: a design pass, generated textures, a build on the kit's own Baseplate,
  stills scored by a strict critic, a blind judge, then a recorded clip. It replaces the older roblox-vfx-animation
  skill. Its Studio plugin is Plugins > VFX Assistant.
- **Build effects from the QP2 Inventory**, not plain parts. Effects made "too much from scratch" were rejected.
  (2026-11-02: for kit work, the kit's own parts win; QP2 only where the kit has nothing that fits.)
- **Restraint:** a few strong, clean strokes moving together beat lots of layers. "Make the animation and VFX move
  satisfyingly together": one beat, one direction, one motion.
- **Smooth and long enough:** effects that end too fast aren't satisfying (the slam runs about 1.5 s). A gun pull-out
  cut to 0.3 s read as no animation at all.
- **Not too much:** spins on many guns were too much, so only the PYTHON and WINCHESTER kept one.
- **Use the game's own colours** for a boss's effects, measured off the model (the Mutant Warden's heart blue
  `#1E46D7`, soul cyan `#5AE1FF`, sculk `#0B2730` / `#5E6E62`).
- Your reference for "proper and clean VFX" is `Downloads/2026-06-03 19-01-22.mp4`: thin tapered crescent strokes, one
  hue, curved motion, breaking up as they die. Frames from it are in [[Open items]].

## Working style
- **Believe bug reports.** Reproduce them the way you saw them (recorded from the instant of the click, on your screen)
  before saying something is fixed. The black blob and the "skipped" pull-outs were real every time.
- **Use subagents and skills** for big jobs. Keep Qwinkle's Particles 2 at the centre of VFX.
- **Write every lesson down** in this vault and in Claude's memory, so nothing depends on a chat.
- **Don't delete work you're not using:** move it out of the way (practice effects, the library, old models go to
  ServerStorage).
- **Never archive the machine cabinets** (the `Workspace.AuxScene` models). A cleanup did once, and the Upgrade and
  Melee buttons vanished.
- **Playtests save to your real save:** never grant cash or weapons to test.

## Look and feel
- Players found the slot machines **blinding**: keep machine glow soft (lamps at 60%, reveal flare at most about 3.5).
- Studio betas (UIShadow text/inset, radial/conic gradients) only show in Studio until Roblox releases them. Anything
  live needs a fallback that looks right.

## Added on the desktop PC (2026-10-21..23)
- **Verities never laugh.** Every verity uses only the "Hello I'm Verity" line (105657053308781). Check a sound's real
  name (MarketplaceService:GetProductInfo) before trusting its label: the old "Voice" was a laugh.
- **The Verity Orbs roll, they don't bounce,** and they attack by standing, squashing and jumping at you.
- **Keep the old blocky verities** (Verity, Friendly Verity, Scary Verity) as they are. Don't offer to rebuild them.
- **One lobby track:** "Minecraft Cave" only.
- **Shadows:** no soft or blurred text shadows on the HUD (they read as dark bars). Use outlines or the hard pixel drop.
- **SCP-096 sounds:** the scream that's shared with the Warden is never reused on the SCP bosses.
- **Your PC is yours:** read-only checks unless you say otherwise. You make BIOS and security changes yourself.
- **Visual options are built IN the game, never as flat mock boxes.** Render A/B/C over the live playtest with the real HUD art (RetroHUD plates, icons, fonts) and screenshot each. Flat gallery mocks were rejected as "ass". (2026-10-26)
- **Be ambitious (would a little kid like it?).** Juicy animations, VFX and SFX on UI moments. Detailed, layered foley (the user asked for "detail to detailed sfx").
- **Subagents:** general-purpose and review subagents run on **Sonnet** to save usage. UI/visual design stays on Opus.
- **Difficulty:** only whoever pressed Start Wave picks.
- **Props, not primitives (2026-10-29, armory rooms).** A cube skull with red squares "looks AI": carve real shapes (CSG) or draw our own pixel art, and offer A/B/C. No neon halo rings behind things ("crescent shit"). A holder must visibly touch what it holds: measure the item, don't trust its bounding box. Check builds in Play too, not just Edit.
- **Putting a weapon away never moves the camera (2026-10-31).** The bug hunt added a zoom-out on put-away so the HUD could be clicked; you called it annoying and it's gone. V and dying still zoom out. If the locked mouse after a put-away needs solving, it gets solved some other way, not by moving the camera.
- **Always keep the vault updated, and run the kit (2026-11-03).** After any meaningful work, unprompted: update the notes it touches (History, Open items, Roadmap, What's in the game, Dev commands, these rules), then run `Kit/Make kit.ps1 -Project <project folder>`. A one-line History entry isn't enough.
- **A caught weapon sounds like a hand, not metal (2026-11-03).** Metal clanging is metal hitting metal. If a real game has the sound (the CoD Ray Gun's reload), use its own files instead of stacking library sounds.
- **Only replace what you called out (2026-11-03).** "All the sounds are bad" still leaves the good ones alone: the syringe's ending was fine and got swapped anyway. Claude can't hear audio, so a blind swap can only make a good sound worse. Keep the old id so it can go back exactly.
- **VFX textures: Codex paints them, Claude only edits (2026-11-08).** Hand-drawn shapes (the first blades and shards) read as lightning bolts; the Codex-painted ones "definitely look way better". Claude keys, rotates, crops, recolours and cuts holes, nothing more.
- **Match a reference frame by frame, with numbers (2026-11-08).** Use the kit's `fx refmatch` loop (`vfx/REF_MATCH.md`): measure the reference, read every layer at 60 fps (holes, gradients, rims, colours and layout all count), run an independent critic every few laps, and close up on the hero element. A "1:1" look-alike that only matches the beats was rejected again and again.

## Added 2026-11-09 (the night shift)
- **Codex is only for image generation.** You're on the Claude 20x plan, so Claude does all the building, logic and design, with subagents and skills, and isn't limited. Codex paints images (textures, character art), and the VFX kit keeps its own Codex steps.
- **Every major effect goes through the VFX kit** (boss intros, abilities, admin events, big moments), at max effort.
- **Options become mocks you pick in the morning** when you're away: Claude builds 2-3 versions in game, captures them, and puts them on one page.
- **Everything gets written into this vault, and a page (artifact) summarises the night's work.**

## Added 2026-11-14
- **Sound and action go together.** A designed sound with several beats must have something happening on screen for every beat, on the sound's own clock: "there needs to be some action for it... make it correlate... it feels stagnant". The MINI TURRET deploy is the model: slam = ground ring, each bolt = sparks at that foot + a jolt, servo = the head lifting, steam = vent puffs, armed = the lamp flashing on. Measure the timing in Play (a per-frame log), don't eyeball it.
- **Designed sounds sit under the guns.** The turret deploy at -16 LUFS felt "kinda loud": it plays at Volume 0.6 (about -4.5 dB). Start ability and gadget sounds quieter than a shot.
- **Studs must be visible.** A studified model that doesn't visibly read as studs is not done ("you didn't apply the stud thingie"). Judge studs on a close render of the live material before baking.

## Added 2026-11-15
- **Look at a weapon on screen before calling it done:** at the hip, aimed down the sights, and frozen at every beat of its reload and inspect. The nail gun's sights sat under the screen and the knife flips happened at the bottom ("you also need to fix the down sights of the nail gun"). The big block left fist hides whatever it reaches over: roll the gun instead, and hold small parts out past the fist.
- **The turret rule covers reloads and inspects too:** every sound is a step you can see, on the same frame.
