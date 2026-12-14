---
tags: [ui, loading-screen, intro, menu, transition, reward, event, reference, breakdown, security]
updated: 2026-11-01
sources: [LoadingGui_By_Pazze_FIXED_V2 (1).rbxm, loading brainrot.rbxm, TeleportLoadingScreen (2).rbxm, ADVANCED_GTA_LOADING_SCREEN (1).rbxl, HOOD INTRO v1 (2) (1).rbxl, 1.2_Intro.rbxl, Quataun Loading Screen (1).rbxl, TransitionGui.rbxm, Reward Screen by arnavdabest (1).rbxl, Update Countdown (1).rbxm, Cyber Active event gui and Net.rbxm (Vanta's Downloads), dumped with Lune (packdump.luau + property probes), not run]
---
# Reference Breakdown - Loading Screens, Intros and Transitions

Eleven downloaded files:
- 5 loading screens;
- 2 intro/menu cameras;
- 1 screen transition;
- 1 reward reveal;
- 1 world-space countdown;
- 1 active-events banner strip.

None of them puts its loading screen in ReplicatedFirst. That is the most common mistake in this batch. The most useful parts are the **1.2 Intro menu** (staged real loading plus a cinematic menu camera), the **reward reveal**, the **blur + exposure "flash in"**, and the **GTA two-layer counter-pan**.

## Rights and security (read first)
- **Study only.** Every image, sound and font id here belongs to someone else. Several files are ripped from live games. Do not reuse the ids, the art or the code, and do not publish these files.
- **Do not insert HOOD INTRO into a game.** It phones home to Discord and hands out free guns (see below).

| File | Verdict | Evidence |
|---|---|---|
| LoadingGui_By_Pazze | Clean code, no network. Has an offensive slur in its credit header. | `001_...Handler.luau` L99 fires `ReplicatedStorage.IntroFinished`, which is not in the file. L92 needs `Lighting.Blur`, which is not in the file either. Tips are copied from a PLS DONATE clone. |
| loading brainrot | **Ripped and decompiled.** No backdoor. | L1 "Saved by UniversalSynSaveInstance", L4 "Decompiled with Konstant V2.1". L32–41 has `CF ANALYSIS FAILED` blocks. Taken from a live brainrot game. |
| TeleportLoadingScreen | Clean. | 1 LocalScript, 26 lines; it only picks a random tip and image. "PLS DONATE Z" branding in the tips. |
| ADVANCED_GTA_LOADING_SCREEN | Clean code, no network. **Uses Rockstar and GTA IV images** (third-party IP). | 5 scripts. The only "risky" calls are `SetCoreGuiEnabled(All,false)` (`005` L6) and `PlayerModule:GetControls():Disable()` (`004` L8). |
| HOOD INTRO v1 | **Unsafe. Leaks player data and has open exploits.** | See "HOOD INTRO problems" below. 198 scripts, mostly a free-model "DowntownRP1 Guns And Scripts" kit. |
| 1.2 Intro | **Ripped from Criminality** (title text "CRIMINALITY", ToLoad/ATM/armour scripts). Decompiled with Synapse X. No backdoor, no network. | `string.char` is an unused anti-tamper helper. The `_G` flags are only read. Details below. |
| Quataun Loading Screen | **Repack of the Pazze kit** with the credits removed. It advertises a leak group. No backdoor. | `002_...Handler.luau` is identical to Pazze and uses the same asset ids. `003_...TipsScript.luau` L4–7 says "gg/leaksdev" and "Join Our Discord Server DevLeaks", and its table is never closed, so the script does not compile. `001_FreecamScript` is Roblox's freecam with a name whitelist (`{"c0rtus"}`, L2). It sits in Workspace, so it never runs. |
| TransitionGui | Clean. | 1 ModuleScript, 1 LocalScript and a disabled read-me. |
| Reward Screen (arnavdabest) | Clean. | `PlaySound` RemoteEvent is server→client only, and nothing on the server fires it. |
| Update Countdown | Clean. | 2 server Scripts, no remotes. |
| Cyber Active event gui and Net | No scripts. **Ripped from Steal a Brainrot** (event names such as "La Vacca Saturno Saturnita", "Los Matteos"). | 2 RemoteEvents named in the Net/Knit style: `RE/CyberEventService/Spin`, `RE/GameService/CyberBeaconAnimation`. 62 banner image ids. |

### HOOD INTRO problems
1. **Discord webhook with a token.** `scripts/078_...Ragdoll_On_Death..luau` L5 holds the URL. L25 does `HttpService:PostAsync`. The token is not copied into this note. Nobody visited or called the URL.
   - **What it sends:** an embed titled "Key Access/Feedback" with the text "Key has been accessed." and one field: `"User <Player.Name> with ID <Player.UserId>"`. So it leaks the **username and UserId** of each player who uses the panel.
   - **How it is hidden:** a server Script named `" "` (a single space) under a RemoteEvent named `"..."`, inside a ScreenGui `Search`, inside a ClickDetector Script, inside a Script called "Ragdoll On Death". The names are chosen to look harmless.
   - **Trigger:** `076` L5 checks game pass `13932047`, then the server clones `Search` into that player's PlayerGui. When the player clicks No or Done (`077` L37 and L46), it fires the hard-coded key `"5489JNTG..."`. Because the key sits in client code, anyone holding the GUI can spam the webhook.
2. **Free gun giver.** `002_....._1_.luau` L1–4 listens on `ReplicatedStorage["...."]`. It clones **any tool name the client sends** from `ReplicatedStorage.Tools` into the backpack, with no checks. Any exploiter can fire it. The pass check exists only on the client. L4 also misspells `:Destory()`.
3. **Client-trusted damage.** `080_...VisualizeBulletSc.luau` L19–28: `InflictTarget.OnServerEvent` takes `TargetHumanoid` and `Damage` from the client, then calls `TakeDamage(Damage)`. A client can kill anyone. Lifesteal (`Misc[2]`) is trusted too.
4. **Silent kick of new accounts.** `011_...Drop.luau` L21–22 kicks every account aged 30 days or less, with an empty message.
5. **Broken temp-ban that uses `_G`.** `027_...SimulateBulletScript.luau` L2 sets `_G.TempBannedPlayers = {}`. L111 and L229 store the **Player object**, but L314 compares it with `player.Name`, so the ban never matches. `_G` is shared by every server script, so this is also a global anyone's script can edit.
6. **Other notes:**
   - `127_...RemoteHandler.luau` keeps counters in `_G.ids`; L1 is a junk line (`if nil then repeat until nil ...`).
   - `083_JOINED_GAME_SCRIPT` is decompiled.
   - `124_RbxUtility` uses `string.char` only for JSON decoding (Roblox's old library, harmless).

### 1.2 Intro checks (`string.char` and `_G`)
- **`string.char`:** `004_...IntroMain.luau` L148–170 defines a Caesar-shift key scrambler (`u1`/`u2`) and a `newproxy` "protected table" (`u3`). These are leftovers from Criminality's anti-tamper code. `u33` (L293) is never called. Harmless.
- **`_G`:** it only reads `_G.ClientLoaded` and `_G.GSettings` (L380 and L483). Nothing in the file sets them. The ripped ToLoad modules read `_G.SMains` (for example `032_BuyCheck`). Those LocalScripts sit in ReplicatedStorage, so they never run.
- **No network.** It waits for a remote `Events.BRBRBRRBLOOOL` (L173) that has no server handler and is never fired.
- **Dead settings:** the settings toggles are server `Script`s (RunContext Legacy) inside StarterGui (`006`–`009`). GUI clicks do not reach the server, so they never work.

## Technique ranking (best first)
Look = how good it looks. Correct = how correctly it is built.

| # | Technique | File | Look | Correct | Main weakness |
|---|---|---|---|---|---|
| 1 | Staged real loading text + cinematic menu camera (letterbox, grain, mouse parallax, music-driven FOV, game audio muted) | 1.2 Intro | 5 | 3.5 | Client sets its own `GameLoaded` and then waits a fixed 5 s. Ripped. |
| 2 | Reward reveal: bar expands with a tilt, cards pop one by one with rising pitch and a camera bump, shine sweep | Reward Screen | 4 | 4 | `InputBegan:Wait()` closes on any input, even gameProcessed input. |
| 3 | Blur + exposure "flash in" when the world appears | Pazze / Quataun | 4 | 3 | Errors if `Lighting.Blur` is missing. Flipbook speed depends on frame rate. |
| 4 | GTA IV two-layer counter-pan (Ken Burns) slideshow | GTA | 4.5 | 2 | Shuffle bug, ~60 s unskippable, images not oversized, so black edges show. |
| 5 | Menu room with camera-part tweens and a FOV pulse on PlaybackLoudness | HOOD INTRO | 3 | 2 | 100+ lines of hand-stepped fades, a FOV loop that never ends, unsafe kit. |
| 6 | Rounded box expand + FOV zoom transition | TransitionGui | 3 | 3 | It is a rounded rectangle, not a circle. |
| 7 | Full-bleed teleport card with a bottom gradient | TeleportLoadingScreen | 3 | 3 | Never calls `SetTeleportGui`. |
| 8 | Bottom-right event banner strip | Cyber | 3 | n/a | No logic included. |
| 9 | Fake "Loading x/2500" counter + skip | loading brainrot | 2 | 1 | Fake. As decompiled, it never reaches 2500. |
| 10 | Neon rainbow box + SurfaceGui countdown | Update Countdown | 2 | 2 | Server loops every frame, days wrap at 30, colour bug. |

## Recipes with exact values

### 1. 1.2 Intro: loading screen and cinematic menu (Criminality style)
**Loading stage**
- `RemoveDefaultLoadingScreen()` is the first thing it does (L140). That is right, but the script lives in StarterGui, so the default screen still shows until PlayerGui loads.
- **Real loading:**
  - It gathers every `Animation`, `ParticleEmitter`, `Decal`, `Texture`, `ImageLabel`, `ImageButton`, `MeshPart`, `SpecialMesh` and `Sound` under the menu scene, the GUI, ReplicatedStorage and Lighting.
  - It calls `ContentProvider:PreloadAsync(list, callback)` and counts loaded assets in the callback (L315–326).
  - Then it waits 5 s and sets `Values.GameLoaded = true`. This is client-side, so it is really just "preload done + 5 s".
  - A sibling script (`005`) waits a random 10–18 s; that line is commented out (an old fake timer).
- **Status text loop, every 0.2 s:** `LOADING` → `LOADING SERVER` (after `game:IsLoaded()`) → `LOADING ASSETS` (GameLoaded exists) → `LOADING FRAMEWORK` (preload done) → `LOADING DATA` (`_G.ClientLoaded`). It adds 1–3 dots. Each stage shows only after it has held for one tick. It shows `TELEPORTING` while `Values.ShuttingDown` is set.

| Load screen item | Value |
|---|---|
| `LoadFrame` | black, `{1,1.1}` at `{0,-0.1}` (oversized to hide the inset), ZIndex 100 |
| `LoadLabel` | GothamSSm Bold, TextScaled, `{1,0.05}` at y 0.52 |
| Label pulse | TextTransparency 0 ↔ 0.5, 0.5 s Linear InOut, repeat 10000, reverses |
| Notes | `{0.3,0.04}` at y 0.9 / 0.85. Fade in 2 s Quad Out, delays 2 s and 4 s, to transparency 0.5. |
| On load | text "LOADED"; `boom` sound (Volume 1.5, PlaybackSpeed 0.85); text fades 1.75 s Quad In (delay 0.25); wait 2.5 s; LoadFrame fades 2 s Linear |
| ScreenGui | `DisplayOrder 50`, `ResetOnSpawn false`, `ZIndexBehavior Global`, `ScreenInsets DeviceSafeInsets` |

**Menu stage**
- **Hidden set:** the menu scene is built at Y ≈ 70,346, far above the map. Two invisible 1-stud parts mark the camera: `Menu` (pitch -20°, yaw -100°) and `MenuEnd` (pitch +15°, yaw 0°), about 12.7 studs apart.
- **Camera move:** 1 s after load the music starts. 3 s later the `Menu` part's CFrame tweens to `MenuEnd` over **10 s Cubic InOut**. The camera reads that part every frame through `BindToRenderStep("MenuCam", 1)`.
- **Mouse parallax:** offset = (mouse − screen centre) / **200** degrees. It goes through a SmoothValue spring (speed **0.15**) and is applied as pitch/yaw on top of the part CFrame.
- **Music FOV pulse:** FOV = **70 + 6 × spring(PlaybackLoudness × 0.05)**, spring speed 0.2. It adds a tiny random roll scaled by loudness.
- **Film grain:** `GrainImage`, ScaleType Tile, ImageTransparency **0.6** (set in code). Every **0.025 s** the TileSize is randomised to 0.267–0.333 scale, so the grain crawls.
- **Letterbox:** `CinBar1`/`CinBar2`, black, `{1,0.08}` top and bottom, ZIndex 10.
- **Vignette overlay:** a full-screen image at `{1.0055,1.0055}`.
- **Post FX on the camera:**
  - DepthOfField: FarIntensity 1, FocusDistance 0, InFocusRadius 7.085, NearIntensity 0.
  - A ColorCorrection "punch" at 3.5 s: Contrast → 0.2, **0.55 s Sine In, reverses**, delay 0.35.
- **Game audio muted during the menu:** an `EqualizerSoundEffect` with Low/Mid/High gain **-1000**, Priority 1000, on the `Main` and `Radios` SoundGroups. On Play it tweens to 0 over 2.5 s Quint Out.
- **Core UI hidden:** TopbarEnabled false (retried for up to 5 s), Chat/Backpack/Health off, reset off. It restores them on Play.

| Menu UI | Value |
|---|---|
| Title image | `{0.462,0.15}`, AnchorPoint `(0.5,0)`. Enters from y -0.25 to y 0.1, **Back Out 1 s**, with a 1 s linear fade. Version text in Inconsolata. |
| Buttons | `ButtonsFrame` `{0.175,0.45}` at y 0.725, ClipsDescendants. Each row `{1,0.1}` is black at 0.5, Inconsolata, TextScaled. Rows slide from x -1 to 0, **Quint Out**, staggered by 0.2 × duration. |
| Hover | an inner white Frame goes to BackgroundTransparency **0.75** in 0.5 s Quint Out, plus a hover sound (Volume 0.75) |
| Click | green flash `#a2ff85`, 0.25 s, reverses |
| Play handoff | `BlackFrame` (`{1.5,1.5}` at -0.5, ZIndex 1000) fades **in over 2.5 s Quint In** while the music fades out over 2.5 s. The camera switches to Custom. EQ and FOV restore. BlackFrame fades **out over 2.5 s Quint Out**. |

### 2. Reward reveal (arnavdabest)
- **API:** `RewardScreen.Show(rewards)`. Each reward can carry a `setup(clone)` callback that fills the card. The module states it is visual only and does not give items.
- **Order:**
  1. The HUD slides off: y → 1.2, **0.3 s Quint In**.
  2. The backdrop CanvasGroup GroupTransparency goes 1 → **0.1** in **0.3 s Exponential Out**. The backdrop is black at 0.55 with a vertical gradient (transparency 0 → 0.1125) and a dark pattern image.
  3. The bar starts at `{0.05,0.01}` and grows to `{1.5,0.3}` with **Rotation 0 → 2**, in **0.5 s Back Out**. The bar is black at 0.35. A horizontal UIListLayout centres the cards with 0.01 padding.
  4. **Each card** starts at size 0 and grows to template size in **0.25 s Back Out**, one after another (it waits for `Completed`).
     - The unlock sound plays at PlaybackSpeed **1 + (i−1) × 0.2** (1.0, 1.2, 1.4…), Volume 0.35.
     - Each card fires a camera shake "Hard Bump": magnitude 2.5, roughness 4, fade in 0.1, fade out 0.5, position influence 0.15, rotation influence 1.
  5. "Click Anywhere To Continue": GothamSSm Heavy, `{328×43 px}` at y 0.962, UIStroke 0.07 **ScaledSize**.
  6. **Close:** the bar's height goes to 0 and Rotation to 0 in **0.3 s Back In**. The backdrop goes back to 1. The HUD slides back in 0.3 s Quint Out.

| Card template | Value |
|---|---|
| Card | `{0.1,0.859}` of the bar, UIAspectRatio 0.99. Back colour `#623908`. Border UIStroke 4 px `#533307` at 0.1 with a gradient `#fbff18 → #ff9d13`. |
| Face | gradient `#f7f19c → #ffcc4b` (90°). A tiled pattern image at TileSize `{0.07,0.08}` with gradient `#fbff18 → #ff9d13`, ZIndex -5. A sunburst image `{1.33,1.33}` in a clipping CanvasGroup. Icon `{0.85,0.85}`. |
| Title / rarity | GothamSSm Heavy, TextScaled, `{0.927,0.174}` at y 0.105 / 0.892. Gradient `#ffffff → #fdff77`. Stroke 3.25 px `#3a2604`, LineJoin Bevel. |
| Shine sweep | a white Frame over the card with a UIGradient at **Rotation 30**. Transparency keys `0:1, 0.38:1, 0.4:0.3, 0.6:0.3, 0.62:1, 1:1`. Offset −1 → 1 in **0.4 s Linear**, every **2 s**. |
| Button feel (UITweening) | hover ×**1.1** size, press ×**0.8**, 0.1 s tweens. Original size is kept in an `OriginalSize` attribute. Frame open: 0.05 → full, **0.5 s Back Out**, with camera FOV → 65 (0.5 s Exponential Out). Close: **0.3 s Back In**, FOV → 75. |

Weak points:
- `UserInputService.InputBegan:Wait()` closes on any input, including chat typing.
- The shine LocalScript sits inside a template in ReplicatedStorage. It only runs once cloned into PlayerGui. It also stacks a new `Completed` connection every loop.

### 3. Blur + exposure "flash in" with a flipbook logo (Pazze, repacked as Quataun)
- **ScreenGui:** Enabled false in the file (the script turns it on), `DisplayOrder 677777`, `ResetOnSpawn false`, ScreenInsets DeviceSafeInsets.
- **Background:** a full-screen ImageLabel, black BackgroundColor, image at **ImageTransparency 0.755**, ScaleType Crop, ZIndex 0.
- **Text:** "Loading" (GothamSSm Regular) and a tip (GothamSSm Light). Both TextScaled, `{1,0.018}`, AnchorPoint `(0.5,1)`, at y 0.875 and 0.906. The tip changes every **10 s** (random pick, can repeat).
- **Flipbook logo:**
  - `Icon` is `{1,0.35}`, centred, ScaleType Fit. It uses **6 sheets of 3×3 cells**, `ImageRectSize 341×341`, and steps `ImageRectOffset` by 341 each frame.
  - **Preload trick:** it clones a hidden 10×10 ImageLabel per sheet and waits until `ImageLabel.IsLoaded`, so the first play does not flicker.
  - Bugs: it plays `9×6−10 = 44` frames, and the cap is 1/120 s but it runs on RenderStepped, so it plays at the monitor rate. At 60 fps it finishes in 0.73 s and then freezes for the rest of the 1.75 s hold. 1024/3 is 341.33, so cells drift by up to 1 px.
- **Order** (after `game.Loaded`):
  1. Icon fades in 0.25 s and the start-up sound plays (Volume 0.5).
  2. Hold 1.75 s.
  3. Icon fades out 0.25 s.
  4. The background and text fade out over 0.5 s.
  5. **At the same moment it sets `Lighting.Blur.Size = 20` and `Lighting.ExposureCompensation = 2`, then tweens Blur → 0 over 2 s and exposure → 0 over 1.5 s.** Both use the default Quad Out. The world appears bright and blurred, then settles.
  6. After 2 s the GUI is disabled and RenderStepped disconnects.
- **Bugs:**
  - It needs a `BlurEffect` named `Blur` in Lighting. If it is missing, L92 errors and the GUI never disables.
  - L99 fires a remote that does not exist, so `RemoveDefaultLoadingScreen()` on L104 never runs. It would be too late anyway.

### 4. GTA IV two-layer counter-pan slideshow
- **Layers:** a black Frame, then a full-screen `Background` ImageLabel (scene art), then `Icone` (a character cutout, `{0.6,0.701}`, ZIndex 2).
- **Counter-pan:** each "combo" pans the two layers **in opposite directions**. That gives a 2.5D parallax look.

| Direction | Background start → end (x) | Cutout start → end (x, y 0.35) |
|---|---|---|
| Left | -0.07 → 0.1 | 0.1 → 0.3 |
| Right | 0.1 → -0.03 | 0.285 → 0.2 |

- **Tween:** **10 s Linear**, but each slide shows for only ~5.2 s and then the tween is paused. That is a trick: the move stays slow and never looks like it stops.
- **Fades:** 10 steps of `wait()` (about 0.33 s at 30 Hz).
- **Intro cards:** Rockstar → Roblox → custom logo. Each one:
  - fades in;
  - holds 1 s;
  - squashes with `TweenSize({0.1,100},{0.04,100})` over 0.8 s Sine In;
  - fades out;
  - waits 1.2 s.
- **Text:** "Loading Game" in TitilliumWeb 30 px `#dddddd` at bottom left, with a spinner that adds 5° every `wait()`. The game name is in DenkOne 62 px.
- **Real loading:**
  - `PreloadAsync({Background, Sound})`, then `game.Loaded`.
  - Then `repeat wait() until #PlayerGui:GetDescendants() >= #StarterGui:GetDescendants()`. That last check is a fragile hack.
  - After that it is a fixed show of about **60 s** (2 + 3 + 3 cards × ~2.9 + 3 + 7 slides × ~5.9 + 5 s). It cannot be skipped. Controls and **all** CoreGui are off the whole time.
- **Bugs:**
  - `randomizarCombos` uses the starting counts `TD`/`TE` instead of the current list sizes. A later pick can hit an empty slot, so a slide is skipped, or `table.remove` errors.
  - Background images are `{1,1}`, Stretch. When they pan, black shows at the edge and the art is squashed to the screen's aspect ratio.
  - At the end it re-enables **all** CoreGui, including types the game may want off.

### 5. HOOD INTRO menu room (look only, kit unsafe)
- **Set:** a hidden room built under the baseplate (Y ≈ −31), with invisible camera parts:

| Part | Orientation |
|---|---|
| `IntroCam` | pitch 7.9°, yaw 143° |
| `StatsCam` | yaw 16.8° |
| `UpdateCam` | yaw 180° |
| `CreditCam` | yaw −90° |

- **Moves:** each menu button tweens the camera to its part in **1 s Sine Out**. A sign's SurfaceGui text fades in by hand.
- **Order:**
  1. Black frame up; the music fades in over 1 s (10 × 0.1 s steps).
  2. After 5.5 s the logo, the "O" and "POWERED BY" fade in.
  3. The "O" turns 15° in 5 steps with a "Ding".
  4. Hold 5 s, fade out, then cross-fade the music to an in-world speaker sound.
- **FOV pulse:** `FOV = 70 − speaker.PlaybackLoudness / 400` every frame (about −2.5° at full loudness). The loop never ends, so it fights any later FOV change.
- **Cover frame:** the black frame is **`{101,101}` at `{−50,−50}`**, a crude way to cover any inset.
- **Buttons:** image buttons `{0.0996,0.0811}` on the left. Hover reveals a −35° tilted tip in Oswald with a `#101010` text stroke.
- **Locking the player:** WalkSpeed and JumpPower are set to 0 on the client, then restored to 16/50.

### 6. TransitionGui (Zyless)
- A `#1e1e1e` Frame, AnchorPoint centre, with a UICorner left at the **default 8 px**.
- **Start:** size `fromScale(0,0)` → `fromScale(1.25,1.25)` in 1 s (default Quad Out). At the same time camera FOV → **50**.
- **Stop:** BackgroundTransparency → 1 and FOV → **70**, in 0.45 s. Then it hides and resets.
- **Correction:** because the corner stays 8 px and the scale follows screen aspect, **this is a growing rounded rectangle, not a circle**.
  - For a true circle: use a square (`UIAspectRatioConstraint 1`), `CornerRadius (0.5,0)`, grow to about 2.3× the screen's long side, and keep it centred.
  - For an iris-out, tween a ring image instead.
- **Other issue:** the ScreenGui uses `ScreenInsets CoreUISafeInsets`, so the topbar strip is never covered.

### 7. Teleport loading card
- **ScreenGui:** `ScreenInsets None` (true full screen, the right choice for a cover), DisplayOrder 5.
- **Layers:**
  - a full-screen `Display` image, ScaleType Crop;
  - over it a black Frame, ZIndex 2, with a UIGradient: transparency 0 → 1 at **Rotation −90**, so black at the bottom fading to clear at the top;
  - a logo at bottom left (`158×83 px`, AnchorPoint `(0,1)`, at `{0,80|1,−80}`);
  - "Teleporting..." (24 px Medium, at `{0.5,0|1,−100}`);
  - a tip (18 px Light, `{0.7,0}` wide, at `{0.5,0|1,−70}`). Both use a custom font asset.
- **Gap:** no code calls `TeleportService:SetTeleportGui`. The random tip and image script only works if the GUI is in PlayerGui first. Do not count on scripts running on the teleport screen. At the destination, `TeleportService:GetArrivingTeleportGui()` from ReplicatedFirst keeps the same card up.

### 8. Cyber active-events strip
- **Container:** `ActiveEvents` Frame, **AnchorPoint `(1,1)`, at `{0.995,0.99}`, Size `{0,0.07}`** (zero width).
- **Layout:** a horizontal UIListLayout, **HorizontalAlignment Right**. Each banner is `{1,1}` with **`SizeConstraint RelativeYY`**, so every banner is a square as tall as the strip. They stack leftwards from the bottom-right corner, and the zero-width parent never needs resizing.
- **62 banners:** all `Visible=false`. Each has a LayoutOrder priority (100, 300, 400…). One ("La Vacca Saturno Saturnita") is tilted with Rotation 3.
- **Inside each banner:**
  - a `Main` ImageLabel parked at **y 1.5** (off the bottom; the game's code slides it up to 0.5 to pop it in);
  - a "15:00" timer, GothamSSm Bold, TextScaled, `{1,0.3}` at the bottom, stroke 2.13 px black.
  - The `OriginalThickness = 2` attribute shows that the game rescales stroke thickness with screen size.

### 9. Fake counter + skip (loading brainrot)
- **Frame:** `{2,2}`, centred (oversized cover), gradient `#000000 → #383838` at 90°. Art image `{0.37,0.4}` with UICorner.
- **Text:** Comic Neue Angular Bold Italic. White, plus yellow `#e5ff00` for "Click to skip!". UIStroke **3.2 px** black, LineJoin Round.
- **Tagline:** wobbles −2° ↔ 2°, 1 s Sine InOut each way. Tips rotate every 2.5 s.
- **Counter:** "Loading N/2500" steps by `random(1,20)` every 0.02–0.04 s.
  - As decompiled (L89), it does not add to a running total, so it never reaches 2500 and only Skip ends it.
  - The original probably took about 7 s (2500 ÷ 10.5 average × 0.03 s).
- **Skip:** turns on after **5 s**. The whole screen is the button.
- **Fade:** fades every child, but tweens `TextTransparency` on non-text children too. Nothing waits for real loading.

### 10. Update countdown board
- **Board:**
  - a black MeshPart with a SurfaceGui on its Back face (`PixelsPerStud 60.75`, `LightInfluence 0`, so it glows at night);
  - "NEW UPDATE" in Guru Bold;
  - a timer in GothamSSm Heavy, `"Xd:Xh:Xm:Xs"`.
- **Rim:** a Neon MeshPart behind the board cycles through the rainbow.
- **Bugs:**
  - Both are **server** loops that run every `wait()`, so every step replicates.
  - Days use `% (30 days)`, so anything over 30 days wraps.
  - `Color3.new(0/255, 255, i/255)` passes 255 instead of 1.
  - The target date is `os.time{...}` in server local time (UTC on Roblox).
  - **Better:** one server attribute holding the end time; the client formats it once a second; a UIGradient or client tween for the rainbow.

## Where each file loads and what it waits for
| File | Container | Real loading check | ReplicatedFirst | RemoveDefaultLoadingScreen | SetTeleportGui |
|---|---|---|---|---|---|
| Pazze / Quataun | StarterGui | `game.Loaded` + `ImageLabel.IsLoaded` for its own sheets | no | yes, but after the intro, and never reached | no |
| loading brainrot | StarterGui | none (fake counter) | no | no | no |
| Teleport card | StarterGui (meant for teleport) | none | no | no | **no** |
| GTA | StarterGui | `PreloadAsync({Frame, Sound})`, `game.Loaded`, descendant-count hack, then a ~60 s fixed show | empty | no | no |
| HOOD INTRO | StarterGui | none (fixed waits) | no | no | no |
| 1.2 Intro | StarterGui | `PreloadAsync` (big list, counted), `game:IsLoaded()`, `GameLoaded`, then a 5 s pad | only a chat config | **yes, first thing** | no |
| Transition | StarterGui + ReplicatedStorage module | n/a | no | no | no |

## Correct loading screen checklist
Built from what these packs got right (✓) and wrong (✗).

1. **Put the script and ScreenGui in ReplicatedFirst.** Parent the GUI to PlayerGui at once, then call `RemoveDefaultLoadingScreen()`. ✗ None of the 11 do this. ✓ 1.2 Intro at least removes the default screen first.
2. **Cover the whole screen.** Use `ScreenInsets None` (✓ Teleport card) instead of a giant oversized frame (HOOD's `{101,101}`, brainrot's `{2,2}`). Use a high `DisplayOrder` (✓ Pazze 677777), `ResetOnSpawn false`.
3. **Wait for real things:**
   - `game:IsLoaded()` / `game.Loaded`;
   - `ContentProvider:PreloadAsync` on a **short, chosen list** (menu art, first sounds, logo sheets). Count it in the callback for a true progress bar (✓ 1.2 Intro);
   - a **server-set** "data ready" signal (an attribute on the player), not a client-set value (✗ 1.2 Intro sets its own `GameLoaded`).
   - Add a timeout so a failed asset cannot trap the player.
4. **No fake counters and no long fixed shows.** ✗ brainrot's 2500 counter; ✗ GTA's ~60 s with no skip. Keep only a short minimum time (about 1–2 s) so it does not flash, and offer Skip after a few seconds (✓ brainrot's 5 s skip, the one good idea there).
5. **Staged status text** that names the real step (✓ 1.2 Intro: LOADING SERVER / ASSETS / DATA).
6. **Use TweenService, not `for … wait()` fades.** Hand-stepped fades depend on frame rate (✗ GTA, HOOD).
7. **Time-based flipbooks.** Pick the frame from elapsed time, not "one per RenderStepped". Preload the sheets first (✓ Pazze's `IsLoaded` trick).
8. **Do not assume scene objects exist.** Create a `BlurEffect` if `Lighting.Blur` is missing (✗ Pazze). Use `WaitForChild` with a timeout for remotes, or skip them.
9. **Restore exactly what you changed.** Save the CoreGui types, controls, camera type and FOV you touched, then put those back. ✗ GTA turns all CoreGui back on. ✗ HOOD's FOV loop never stops.
10. **Clean up.** Disconnect RenderStepped and loops, `UnbindFromRenderStep`, destroy the GUI and the temporary post effects (✓ 1.2 Intro).
11. **A soft hand-off into the world:** fade to black, swap the camera, fade from black (✓ 1.2 Intro, 2.5 s Quint In / Out), or blur + exposure settle (✓ Pazze).
12. **Teleports:** call `TeleportService:SetTeleportGui(gui)` before teleporting, and use `GetArrivingTeleportGui()` in the destination's ReplicatedFirst so the same card stays up. ✗ No pack does this.
13. **Test on a phone:** text at a TextScaled height under 0.02 (Pazze's 0.018) is tiny on phones. Use a UITextSizeConstraint or a larger box.

## Compared with our other studied UIs
- **[[UI Motion and Tween Recipes]]:** the reward reveal and the 1.2 menu reuse the same Back Out / Quint Out patterns. The reveal adds rising pitch and a camera bump per item.
- **[[Menu, Lobby, Loadout, and Deploy Screens]]:** the 1.2 Intro menu is a full example of a "hidden set + camera rig + slide-in buttons" main menu.
- **[[CanvasGroup Clipping Fades and Cost]]:** the reward backdrop and the card sunburst use CanvasGroups for one-tween fades and clipping.

## How to use this in our games
Options with tradeoffs. Vanta picks.

- **Loading screen style:**
  - **(a) Black card + staged status text + tips:** cheapest and most honest. Needs no art.
  - **(b) Art card with a two-layer counter-pan:** looks premium (GTA IV feel). Needs 2 images per slide, oversized so no edges show.
  - **(c) Straight into a cinematic menu:** best first impression. Needs a hidden set, a camera rig and music, and takes the most work.
- **World reveal:**
  - **Blur 20 → 0 over 2 s plus exposure 2 → 0 over 1.5 s:** cheap, no art, reads as "waking up".
  - **Black fade with 2.5 s Quint In / Out:** calmer, and it hides camera swaps.
- **Reward screens:** copy the method of the arnavdabest reveal:
  - tilt the bar 2°;
  - pop items one by one with Back Out 0.25 s;
  - raise the pitch by 0.2 each item;
  - add a light camera bump and a 30° shine sweep.
  - Tradeoff: one at a time feels great for 3–5 items but is slow for 20+. Batch or speed it up past ~6.
- **Transitions:** for a true circle, use a square frame with `CornerRadius (0.5,0)` or a ring image. Pair it with a small FOV change (70 → 50 → 70), which sells the move.
- **Event banners:** the zero-width, AnchorPoint `(1,1)`, RelativeYY square strip is a clean pattern for timed buffs and events. Drive it from server attributes and format the timers on the client.
- **Menu camera:** for a game with a main menu, put the set far away (Y 70k in Criminality, under the map in HOOD). Move the camera by tweening an invisible part, and add mouse parallax (/200, spring 0.15) for life.
- **Never** take code from HOOD INTRO, 1.2 Intro, brainrot or Cyber; they are ripped or unsafe. **Any art needs uploads,** and uploads need Vanta's OK.
- **Build our own loading screen from the checklist above.** Put it in ReplicatedFirst and use real loading signals, and test it with the Studio MCP.

**Back:** [[UI Index]]
