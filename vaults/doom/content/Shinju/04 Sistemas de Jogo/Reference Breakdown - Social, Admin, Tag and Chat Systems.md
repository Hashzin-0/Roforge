---
tags: [game-systems, reference, breakdown, social, admin, chat, nametags, teams, spectate, npc, security]
updated: 2026-11-01
sources: [TeamMenu.rbxm, TeamSystem.rbxm, Global Announcement V1.6 PAID (5).rbxm, Ownertag REPLICATED STORAGE.rbxm, Account Age Blacklist Roblox Leaks.rbxm, Nametag System.rbxm, Player Loot System.rbxm, Verified System by R7M and MLN94.rbxm, UpdatedAdminSystemjarvis (1).rbxl, RoChat - V1.0.rbxm, Overhead_UI_V2.rbxm, spectatesystem.rbxm, +1 Speed System by R7M !!!.rbxm, Civilian AI Systam.rbxm, a chat-tag script Vanta pasted (third-party free/paid/leaked packs; dumps in project folder: the pack dump folder)]
---
# Reference Breakdown - Social, Admin, Tag and Chat Systems

Fourteen small social and player-system packs were taken apart, plus one pasted chat-tag script. Every script in each dump was read (`_report.txt` plus `scripts/*.luau`). A Lune probe read the BillboardGui and font values the report leaves out. A script count in each file matched the dump, so nothing is hidden.

**These are third-party packs. Some are paid or leaked.** Study the ideas and numbers, then write our own code. Never insert these models into a real game.

## Rights and security first

### Rights

| Pack | What the file says | Status |
|---|---|---|
| Global Announcement V1.6 **PAID** (5) | File name says paid; "(5)" is a repeat-download suffix, so this is a passed-around copy | Redistributed paid content. Do not use |
| Account Age Blacklist **Roblox Leaks** | Reposted from a leak site; credits silvxrlol / Ro-Tech | Leaked. The code is 7 lines anyway |
| TeamSystem (Kingdoms Way) | `READ ME` L9-10: "YOU MUST NOT SHARE OR DISTRIBUTE THE PRODUCT" | Paid product, shared against its licence |
| Overhead UI V2 (Mr. boon) | "© 2022" in every script | Copyrighted free model |
| RoChat V1.0 (BeanInTheStars) | `READ_ME` L23: share allowed, "DO NOT SELL" | Free, but see the chat-rules problem |
| Civilian AI (UltraEngineStudios) | `OPEN` L3: use without credit | Free |
| Nametag, Player Loot (VenexLua), Verified and Speed (R7M), TeamMenu, Spectate, Ownertag, Jarvis admin | No licence text | Free models |

### Security verdicts

**No backdoors in this batch.** A grep of every script for `require(<number>)`, `getfenv`, `loadstring`, `GetProductInfo`, `:byte()`, `JobId`/`IsStudio` guards, webhooks, `PostAsync`/`RequestAsync` and `HttpService:Get*` found nothing. The real problems are trust and rules.

| Pack | Trust | Admin check | Remotes validated | Text filtered | Rate limit | Verdict |
|---|---|---|---|---|---|---|
| Jarvis admin | Server | **Username** (`AdminConfig` L3-14) | Yes, `IsAdmin` on the server (`AdminServer` L292) | **No**: global message is raw (L223-250) | None (admin only) | No backdoor. Name-based bans can be evaded |
| RoChat | Server filters | n/a | Type check only (L66) | Yes, but with the wrong API and context (L17-18) | 1.2 s cooldown (L69-72) | **Breaks the chat rules**, plus rich-text spoofing and an ad loop |
| Global Announcement | Server | **Username** (L6-14) | No remote in; `Chatted` | **No** (L27); client renders RichText (L61) | None | Unfiltered broadcast. Paid copy |
| Overhead UI V2 | Mixed | Group rank ≥ 15 (good) | **No**: `device` and `AFK` take any value | **No**: `:nick`, `:customtag` (`Commands` L78-121) | None | Tag mix-ups between players; unfiltered tags |
| TeamMenu | Server | n/a | Partly; checks the client's instance | n/a | **None** on `LoadCharacter` | Respawn spam and free team switching |
| Nametag | Server | **Username** (L17-35) | No remotes | Display names only | n/a | Safe, but `AlwaysOnTop` shows players through walls |
| Verified | Server + client | **Username** (`VerifiedUsername` L7, L17) | No remotes | n/a | n/a | Safe code; fake Roblox verified badge is a policy risk |
| Player Loot | Server | n/a | ProximityPrompt (engine) | n/a | 3 s hold | Safe. No `pcall` on the pass check |
| Speed (+1 per step) | **Client position** | n/a | No remotes | n/a | n/a | **Exploitable**: teleport = huge speed. Log spam |
| Civilian AI | Server | n/a | No remotes | n/a | n/a | Safe. No network-owner lock |
| TeamSystem | Server | n/a | No remotes | Group role names only | n/a | Safe but broken: tags never appear |
| Account Age | Server | n/a | No remotes | n/a | n/a | Safe. Leaked copy |
| Spectate | Client only | n/a | No remotes | n/a | n/a | Safe but broken: errors on first click |
| Ownertag | No script | n/a | n/a | n/a | n/a | Just a BillboardGui |

### Flags in the dump that turned out harmless

| Flag | Where | What it really is |
|---|---|---|
| `HttpService` | Jarvis `AdminServer` L5 | `JSONEncode` (L239) and `JSONDecode` (L253) for MessagingService payloads. **No URL is fetched. No remote control.** |
| `GetAsync` | Jarvis `AdminServer` L44, L57 | DataStore reads for bans and stats |
| `:Kick(` | Jarvis L142, L162, L263; Account Age L5 | Admin kick/ban and the join-time ban check; account-age gate |
| `MarketplaceService` | Player Loot L61; Overhead `Tags` L20 | `UserOwnsGamePassAsync` and `PromptGamePassPurchase` |
| `Discord` | Account Age `Instructions`, TeamSystem `READ ME`, RoChat `READ_ME` | Support links in comments. **RoChat also posts its Discord code into live game chat** (see RoChat) |
| `shared.` | Overhead `Leaderboard` L34-36 | Calls `shared.kills(killer, victim)` if any script defines it. A global hook, not a backdoor |

## The pasted chat-tag script

The script sets `TextChatService.OnIncomingMessage` and adds `[Developer]` (red) for UserId 6005757859 or `[Member]` (green) for a group.

| Question | Answer |
|---|---|
| Where must it run? | **A LocalScript** (StarterPlayerScripts). `OnIncomingMessage` is a client callback. In a server Script it does nothing. |
| Owner check | By **UserId**. Good: UserIds never change. |
| Nil-player risk | `Players:GetPlayerByUserId` returns `nil` if the sender left before the message reached this client. `player.UserId` in the owners loop then throws inside the callback, and the tag is lost. Guard with `if not player then return properties end`, or compare `textSource.UserId` directly (no Player needed). |
| `IsInGroup` per message | `player:IsInGroup` is a web call. The first call for each player **yields inside the callback**. Roblox says this callback must not yield, so the message can be delayed or lose its tag. Later calls hit the engine's cache, but the cache lasts the whole session, so rank changes are not seen until rejoin. |
| Caching fix | Look up the group once, on the server, at `PlayerAdded` (in `pcall`), and set `player:SetAttribute("ChatTag", "Member")`. The client callback reads only the attribute. It never yields and every client agrees. |
| `groupId = nil` | `[Member]` can never show until a real ID is set. |
| Hidden conflict | **Only one `OnIncomingMessage` callback can exist.** Verified (`VerifiedInChat` L11), Jarvis (`chatTags` L6) and this script all assign it. The last one to run wins and the others' tags vanish with no error. Use one tag script that reads attributes. |
| Future | The vault's [[TextChatService Architecture]] note says platform-integrated chat (planned for May 2027) does not support `OnIncomingMessage` or `Player.Chatted`. Recheck before relying on either. |

A safe shape, written for us:
```lua
-- Server: decide the tag once
Players.PlayerAdded:Connect(function(p)
	if OWNER_IDS[p.UserId] then p:SetAttribute("ChatTag", "Developer") return end
	if GROUP_ID then
		local ok, inGroup = pcall(p.IsInGroup, p, GROUP_ID)
		if ok and inGroup then p:SetAttribute("ChatTag", "Member") end
	end
end)
-- Client (LocalScript): read only, never yield
TextChatService.OnIncomingMessage = function(message)
	local props = Instance.new("TextChatMessageProperties")
	local source = message.TextSource
	local player = source and Players:GetPlayerByUserId(source.UserId)
	local tag = player and player:GetAttribute("ChatTag")
	if tag and TAG_STYLE[tag] then props.PrefixText = TAG_STYLE[tag] .. " " .. message.PrefixText end
	return props
end
```

## 1. Jarvis admin system (UpdatedAdminSystemjarvis, .rbxl)

**Design:** `AdminClient` registers `TextChatCommand`s (`/ban`, `/kick`, `/unban`, `/freeze`, `/unfreeze`, `/givestats`, `/removestats`, `/globalmessage`) only for admins (L12-36). Each command fires `AdminRemotes.ChatCommand` with the raw text. `AdminServer` re-checks `IsAdmin`, parses words and runs the command.
- Bans go to DataStore `AdminBanData_v1` under `BAN_<lowercase name>` with an optional expiry in hours. They are checked at join (L261).
- Global messages use MessagingService topic `GlobalAdminMessage`, so they reach every server.
- It also creates `leaderstats` (Cash, Wins) and saves them, and every player gets a Q hoverboard (`Hoverboard`, not admin-gated).

**Security:**
- **Good:** the server checks admin on every command (L292). The client-side gate (L12) is only cosmetic.
- **Admins by name** (`AdminConfig` L3-14), and the list sits in ReplicatedStorage where every client can read it. An admin who renames loses admin.
- **Bans by name** (L18-20). A banned player who buys a rename walks back in. `/ban` also writes any typed string, so a typo bans nobody.
- **Partial name match** (`FindPlayer` L104-112): `/kick a` kicks the first player whose name contains "a". `/ban` then stores the key for the typed text, not for the matched player, so the kicked player is **not** banned. The self-protection check compares exact names only (L128, L154), so `/kick serg` kicks the admin.
- **Global message is not filtered** (L223-250). Every text shown to other players must be filtered, admins included.
- `MessagingService:SubscribeAsync` has no `pcall` (L252). If it fails at start, the whole admin script stops.
- `LoadData` returns defaults on a DataStore error (L57-61), then `SaveData` overwrites the real save on leave. Same data-loss bug as the Fishing pack.
- The sender headshot uses the old web URL `https://www.roblox.com/headshot-thumbnail/image?...` (`GlobalMessageClient` L35). Use `rbxthumb://type=AvatarHeadShot&id=<id>&w=420&h=420`.
- The hoverboard uses deprecated BodyVelocity and BodyGyro (L42-53).

**UI values:**

| Element | Values |
|---|---|
| Global message card | `MessageHolder` {0.362,0 \| 0.21,0} at (0.724, 0.222), aspect 2.68; text GothamSSm Bold, UIStroke 2 #000000; fade in 0.5 s Quad Out, hold = given seconds (default 10), fade out 0.8 s Quad In; sound volume 0.5 |
| "Can't use on yourself" toast | {0.346,0 \| 0.0748,0} at (0.708, 0.087), aspect 7.19; gradient #ff0000 → #ff7d7d, rotation −90; starts at 50% size, Back Out 0.25 s to full, fade in 0.12 s, hold 5 s, fade out 0.8 s |
| Chat tag | `<font color="#49007e"><b>ADMINISTRATOR</b></font>` |
| Bubble chat config | bg #fafafa at 0.1, text #393b3d, BuilderSans Medium 20, MaxDistance 100, BubbleDuration 15 |

**Correct version:** UserId list in a server-only module; bans through `Players:BanAsync` (UserId-based, has alt detection; see [[Roblox Ban API and Moderation Lifecycle]]); exact match or a picker for targets; filter announcements; `pcall` the subscribe; safe saving.

## 2. RoChat V1.0 (a custom chat window)

**Design:** `chatUI.LocalScript` turns off the Roblox chat (`SetCoreGuiEnabled(Chat, false)`). The client sends the TextBox text on Enter through `SendMessage`. `SystemServer` checks the type, applies a 1.2 s cooldown, handles `/mute` and `/unmute`, filters the text and sends it to each receiver who hasn't muted the sender. The UI is a near copy of Roblox's own chat (RCTScrollView, Foundation style sheet, BuilderIcons font, a bubble named `BubbleChat_2217657609`).

**Filtering, checked:**
- It calls `TextService:FilterStringAsync(text, player.UserId)` **with no context** (L17), so Roblox uses the default, PrivateChat. Public chat needs `Enum.TextFilterContext.PublicChat`.
- It then calls `GetNonChatStringForBroadcastAsync()` (L18). That is the API for signs and names, not conversation.
- On failure it shows "[Message could not be filtered]" instead of the raw text (L20). **That part is right.**
- **The bigger problem:** Roblox's chat rules require conversation to go through TextChatService (see [[Filter User-Generated Text]]). A custom remote chat skips TextChatService's per-user chat permissions, so players whose chat is turned off (parental controls, age settings) can still chat. The author's own README (L27-28) calls it "a grey area". **Do not use this pattern.**

**Spam and abuse:**
- One message per 1.2 s per player, on the server (L69-72). Good, but there is **no length cap**, so one message can be huge.
- **Rich-text injection:** the client renders `<b>Name</b>: text` with `RichText = true` (L103-112). Filtering does not remove tags, so a player can type `<font size="100">` or fake a grey italic "System" line.
- **Ad loop:** the server posts the author's Discord invite code and YouTube handle into chat every 250 s and 750 s, forever (L56-62). Off-platform links in chat break Roblox rules.

**Bugs:**
- `/unmute` never works: it compares `sub(1, 6)` ("/unmut") with the 7-letter "/unmute" (L87). The text is broadcast instead.
- `/clear` never clears: the message template is a **TextBox**, but `clearChat` only removes TextLabels (client L53).
- Two `FocusLost` handlers both read and clear the TextBox (client L30-39 and L70-90). Which runs first is not guaranteed, so `/help` and `/clear` can be sent to everyone instead.
- The client mute table is never filled (L49, L95).
- `mutedByPlayer[receiver]` can be nil for a player who is leaving, and that error stops the broadcast loop (L119).

**UI values (matches Roblox's chat):**

| Element | Values |
|---|---|
| Window | `appLayout` {0.4,0 \| 0.25,0} at (8 px, 4 px), max 475 × 275; chat window #32363a at 0.3 |
| Input bar | #191b1d at 0.2, padding 8/8/8/1, inner 10; TextBox BuilderSans Medium 18, white; placeholder "To chat click here or press / key" #b2b2b2; ClearTextOnFocus false |
| Messages | SourceSansPro Bold 20, #e2e2e2; list padding 4 px; right padding 42 px; scrollbar 8 |
| Borders | rbxasset `TopRoundedRect8px.png` / `BottomRoundedRect8px.png`, Slice, 8 px tall, #191b1d |
| Chat button | #2a2a2b; hover Sine Out 0.3 s to {0.041 \| 0.071}; highlight #d0d9fb at 0.92 |

**Correct version:** keep TextChatService and restyle it with `ChatWindowConfiguration`, `ChatInputBarConfiguration` and `BubbleChatConfiguration`. Mute with `TextSource.CanSend` or a channel `ShouldDeliverCallback`. See [[TextChatService Channels Commands and Delivery]].

## 3. Global Announcement V1.6 (PAID copy)

**Design:** a server `Chatted` handler (L35-42). If the speaker's **username** is in `Admins` (L6-10, each with a name colour), `/globalannounce <text>` or `/serverannounce <text>` fires the text to all clients. The client stacks cards top-centre and fades each out after 6 s.

**Security and bugs:**
- Admin by username (L12-14).
- **Raw text** goes to `FireAllClients` (L27) and is drawn with `RichText = true` (client L61, L69). Unfiltered and open to tag injection.
- "Global" is false: both commands do the same thing on one server (L26-31). There is no MessagingService.
- The command line also shows in normal chat.

**UI values:** card {0.6 \| 0.07} anchor (0.5, 0) from Y 0.1, spacing 0.09; width re-set to `TextBounds.X + 40` px; black bg with a UIGradient transparency 1 → 0 (0.1) → 0 (0.9) → 1, faded to 0.5 in 0.5 s; text Cartoon 24 (scaled), white, stroke 0; name in the admin's colour; hold 6 s, fade 0.5 s, reflow 0.3 s. The edge-faded black strip is a nice look.

## 4. Overhead UI V2 (group ranks, regiments, tags, commands, AFK)

**Design:** `Bind` requires five modules. `Tags` builds a head BillboardGui per spawn from group rank, regiment groups, two gamepasses, Premium and a client-reported device. `Commands` gives rank ≥ 15 `:auth`, `:vip`, `:clear`, `:kos`, `:unauth`, `:unclear`, `:customtag`, `:nick`. `AFK` adds "[AFK]" to the rank when the window loses focus. `Leaderboard` is the 2008 Roblox KO script plus Rank and Division strings.

**Security and bugs:**
- **Good:** the command gate is group rank, checked on the server (`Commands` L26), so it is UserId-based.
- **Shared template mutation:** `Tags` sets visibility and text on the one `script.HeadGui` template (L22-87), then clones it (L109). `UserOwnsGamePassAsync` and the group calls yield between those steps, so a player who spawns at the same time can get **someone else's** VIP or rank tag. Build each player's own clone first, then fill it.
- **Device handler leak:** every spawn of every player connects a new `device.OnServerEvent` (L89-106). It ignores who fired it (`plr2`) and edits the template, so any client can set the device icon on the next player to spawn.
- **No type or rate check** on `AFK` (module L74-77) or `device`.
- `:customtag` and `:nick` put **unfiltered** admin text on everyone's head (`Commands` L78-121). `:nick` with no name errors (`#nil`, L29).
- `UserOwnsGamePassAsync` has no `pcall` (L22, L28). One web error and that spawn gets no tag.
- `Leaderboard` looks for a `Wipeouts` stat it never creates (L41-42), so it errors on every death.
- `PlayerDeviceDetect` checks keyboard first and prints the wrong labels (L23-31).
- Settings ship placeholders: GroupID 1, pass IDs 99 and 98, HQ icon `rbxassetid://1`.

**UI values (HeadGui):**

| Property | Value |
|---|---|
| Size | {3.5, 0 \| 2.75, 0} (studs) |
| StudsOffset / StudsOffsetWorldSpace | (0, 2.5, 0) / (0, 0.5, 0) |
| MaxDistance / AlwaysOnTop / LightInfluence | 40 / false / 0 |
| Rows (each 0.2 tall) | Auth at Y 0 (GothamSSm Bold, black, no stroke), Tags at 0.2, Username at 0.4 (SourceSansPro **Italic**), Rank at 0.6 (SourceSansPro Bold); all white with stroke 0 |
| Tag icons | 0.15 wide each, laid out by UIGridLayout: Developer 5759662818, VIP 5715165682, Access 7678781050, KOS 264596039, Mobile 10925639970, PC 10925641473, Console 10925638209, Premium 10937028357 |
| Regiment bar | {0.9 \| 0.16} at (0.05, 0.85), bg transparency 0.45, UICorner; UIGradient #323232 → #ffffff (0.1) → #ffffff (0.9) → #323232; icon {0.22 \| 1.54} at (−0.07, −0.294), so it sticks out of the bar |
| Colours | HQ gold #efb838 (239, 184, 56); RMP #b30709 |

## 5. TeamMenu (BLUFOR / INDEPENDENT / OPFOR picker)

**Design:** server `TeamLoad` moves `mss_RequestTeam` (a RemoteFunction) to ReplicatedStorage and puts the menu in each PlayerGui. With `CharacterAutoLoads = false` the player has no character until they pick. Each Team holds `FlagID`, `GroupID` and a value named after its side. The client lists teams in three columns. "join" sets the team and calls `LoadCharacter`.

**Security and bugs:**
- **No rate limit or state check on "join"** (L66-90). An exploiter can invoke it in a loop. Each call runs `LoadCharacter` (a costly server respawn) and can switch teams mid-match to escape death or reposition.
- The group lock reads `GroupID` from the instance the **client** passed (L72), not from `Teams[team.Name]`. Look up the team on the server by name and read its values there.
- `Teams[team.Name]` throws if the name doesn't exist (L70). `IsInGroup` has no `pcall` (L74).
- Client waits with `repeat wait() until` (L64).

**UI values:** full-screen frame with a three-band UIGradient #60baff (0-0.3), #c7c7c7 (0.35-0.65), #b10000 (0.7-1), transparency 0.8; BlurEffect size 24 while open; columns 0.333 wide; titles font asset 12187375422 SemiBold, scaled, {0.825 \| 0.065} at (0.5, 0.6), white 2 px divider; team rows {0.9 \| 0.15}, white at 0.5, UIStroke 2 white, flag 0.2 wide (max 65 px), name Medium 40; list padding 0.044; error text Medium 25-45 px, shown 1.5 s then fades 1 s (Exponential).

## 6. Nametag System (VenexLua)

**Design:** a server Script makes one BillboardGui per player with a rank line and a name line. Lists **by username** add an emoji or a rainbow (L17-35).

**Problems:**
- `AlwaysOnTop = true` (L73): tags show **through walls** within 50 studs. In any game with hiding or shooting, that is free wall-hack information.
- The rainbow runs on the **server**, setting `TextColor3` every Heartbeat (L112-116). That property change replicates to every client about 60 times a second per tagged player, and the loop never stops, even after the player leaves. Animate colour on the client.
- `GroupId = nil` (L12) makes `GetRoleInGroup(nil)` fail; the `pcall` turns that into "No Rank" with Transparency 1 (L143-144).
- One billboard is made once and re-parented on each spawn (L148-153). If the old character is destroyed (`Workspace.PlayerCharacterDestroyBehavior`), the billboard goes with it and re-parenting fails.
- The default Roblox name still shows, so players get two names.

**UI values:** Size {5, 0 \| 2.5, 0} studs; StudsOffset (0, 2, 0); MaxDistance 50; rank row at Y 0.2 and name row at 0.4, each 0.2 tall; GothamBlack, white, TextStrokeTransparency 0.5 black; rainbow `Color3.fromHSV(hue, 1, 1)`, hue += 0.1 × dt (a full cycle every 10 s).

## 7. TeamSystem (Kingdoms Way) and Ownertag

**TeamSystem design:** at join the server checks `IsInGroup(GroupId)`, sets the team colour, and clones `OverHeadGui` onto the HumanoidRootPart with rank, team and name.
- **Broken as shipped:** `addTag` runs at `PlayerAdded` (L31), before a character exists. `character:FindFirstChild` on nil throws (L5), and that stops the handler **before** `CharacterAdded` is connected (L32). Tags never appear. `player.Team.Name` (L12) also throws for a player with no team.
- Values: Size {6, 0 \| 1.65, 0} studs; StudsOffset (0, 3.85, 0); MaxDistance 42.5; AlwaysOnTop false; LightInfluence 1; ZIndexBehavior Global; font **Fondamento**, stroke 0 black; Rank top (0.225 tall, #e2bc72), TeamName middle (0.425 tall, set to TeamColor), PlayerName bottom (0.3 tall at Y 0.75, #e5ff85). The name row runs 0.05 past the bottom.

**Ownertag:** only a BillboardGui, no script. Size {0, 200 \| 0, 50} **pixels**, so it stays the same size at any distance; StudsOffset 0 (it would sit inside the head); MaxDistance 0 (no limit); LightInfluence 1 (goes dark at night). Text "[👑] OWNER", SourceSansPro 40, #ffaa00, black stroke.

## 8. Verified System (R7M and MLN94)

**Design:** the server appends `utf8.char(0xE000)` to `Humanoid.DisplayName` for two hard-coded **usernames** (L3-24). The client adds the same glyph in chat (L6-26).
- U+E000 draws Roblox's own verified badge. Showing it on an account Roblox has not verified can mislead players about who is official. Treat this as a policy risk and check the current rules first.
- The client overwrites `PrefixText` with plain text (L21), dropping the name colour.
- It assigns `OnIncomingMessage`, so it conflicts with any other tag script.

## 9. Player Loot System (VenexLua)

**Design:** on death the server moves held tools to the Backpack and adds a ProximityPrompt "Loot <name>" to the HumanoidRootPart (hold 3 s, distance 5, no line of sight). Triggering moves every non-blacklisted Backpack tool to the looter. An optional gamepass lock prompts a purchase.
- Safe: server-only, and the engine runs the prompt.
- `UserOwnsGamePassAsync` has no `pcall` (L95).
- `wait(CleanupTime)` (15 s) sits inside the Died handler (L125). The README says to set it just under the respawn time, because the loot reads `player.Backpack` at trigger time (L97, L110). Copy the tool list at death instead.
- Options: loot on prompt (social, slower) or auto-drop on death (faster, clutter). A gamepass lock on looting is pay-to-win in PvP; record the choice for Vanta.

## 10. Account Age Blacklist (leaked)

`if player.AccountAge < 3 then player:Kick(...)` at join (L1-7). `AccountAge` comes from Roblox, so it can't be faked.

| Option | Upside | Downside |
|---|---|---|
| Kick new accounts (this pack) | Slows throwaway alts and spam bots | Blocks real new players, who are most of a game that goes viral. Alts just wait 3 days |
| Limit instead (no chat, no trading, no ranked for N days) | New players can still play | More code |
| No gate; rely on `BanAsync` alt detection | Zero friction | Alts can play until caught |

## 11. Spectate System

**Design:** a LocalScript. Next/Previous step through players. With `SmoothTransitions` on, a RenderStepped loop puts the camera 10 studs behind, 7 up, pitched −30°, and eases it there over 0.5 s Quad Out.
- **Broken as shipped:** `GetPlayerList()` is empty (L13-15), so `#PlayerList` throws on the first click (L103).
- It makes a **new Tween every frame** (L72-79). That gives a smooth chase by accident, but it is wasteful. Use `cam = cam:Lerp(target, 1 - math.exp(-k * dt))`.
- Next/Previous loop forever if nobody has a character (L131-140).
- Fairness: only allow it when the viewer is dead or out, or it gives free scouting in team games.

**UI values:** gradient #19b6ff → #157aff (rotation −90) on buttons and strokes; UIStroke 2.1 #a0a0a0 (Border); FredokaOne, white, "Spectating" label #cacaca; open button {0.0617 \| 0.121} at left-middle, aspect 1; bar {0.6 \| 0.138} at (0.5, 0.9), aspect 8.56, list padding 0.02; Next/Prev 0.2 wide, aspect 1; name panel 0.4 wide, #a1a1a1. Motion: press squish to 0.7 then Back Out 0.24 s back; bar slides from Y 1.1 to 0.9 (Back Out 0.24 s, out Back In 0.23 s); hover tweens the background to white in 0.2 s, back to #a1a1a1.

## 12. +1 Speed System (R7M)

**Design:** the server adds +1 Speed per 3 studs walked and sets `WalkSpeed = 16 + Speed`.
- **Exploitable:** it measures the client-owned HumanoidRootPart with no cap (L42-55). An exploiter who teleports 3000 studs gains 1000 Speed in one frame, and that Speed makes them faster, so it feeds itself. Cap the distance counted per frame at about `WalkSpeed × dt × 1.5` and ignore larger jumps. See [[Server-Side Cheat Detection Signals]].
- **Log spam:** `print("Scripted by R7M !")` runs four times per Heartbeat per player (L41, L46, L50, L56). That is about 240 lines a second per player and will slow the server.
- Each spawn adds another `speedStat.Changed` connection (L26). WalkSpeed has no maximum. Nothing is saved.
- UI: frame 387 × 100 px at (0.012, 0.86); number GothamSSm Heavy, gradient #00aaff → #64ffff (−90), UIStroke 3 #003550; icon on the left. The template text "$1.24K" suggests abbreviation, but the script shows the raw number.

## 13. Civilian AI (UltraEngineStudios)

**Design ("carrot on a stick"):** an R6 NPC with an invisible `MovePart` welded 4 studs ahead and 2.1 studs down (L88-98). Every Heartbeat it calls `Humanoid:MoveTo(MovePart.Position)`, and a BodyGyro (MaxTorque 4000, P 3000, D 500) turns the root toward the current destination (L102-109). Touching a destination part moves it to the next, walking 1 → N → 1 and back.
- Reactions: an invisible 52 × 5.85 × 52 hitbox looks at anything moving over 76 studs/s (L149-172). Being hit by a part over 53 studs/s kills it (L110-114). Damage or a nearby corpse makes it run at 15 for 10-20 s with a scared face, dropping its briefcase (1 in 6 spawn chance).
- Values: walk 5, run 15, respawn 5.5 s (clones itself), sounds volume 0.65 and roll-off 150 (run loop at 1.85 speed); destination markers neon yellow 1 × 6.9 × 1 at 0.71 transparency, hidden at runtime.

**Problems:**
- No `SetNetworkOwner(nil)`: an unanchored NPC near a player can become that player's to simulate, so an exploiter can fling or kill it. See [[Vehicles and Network Ownership]].
- A new `Touched` connection on the destination every lap (L214, L222) and `while not touched do wait() end` polling (L215).
- The `Animate` copy is a **server** Script that calls `game.Players.LocalPlayer.Chatted` (L540). On the server that is nil, so the script errors there and never runs its idle start or `move()` loop (L575-581). Walk and idle still work through events.
- Deprecated `CreateCollisionGroup` and `SetPartCollisionGroup` (L78-87); use `RegisterCollisionGroup` and `part.CollisionGroup`. A `LogService` hook just to skip its credit print (L73-77).
- The better path for town NPCs is in [[Enemy AI and Pathfinding]] (PathfindingService waypoints, server-owned).

## Correct patterns

| Need | Wrong way seen here | Correct way |
|---|---|---|
| Admin check | Username list (Jarvis, Global Announcement, Nametag, Verified), list in ReplicatedStorage | A **server-only** module of **UserIds**, plus optional group rank. Check on the server for **every** command. Client UI gating is cosmetic only |
| Bans | DataStore keyed by lowercase name (Jarvis) | `Players:BanAsync` by UserId, with duration, reasons and alt detection. See [[Roblox Ban API and Moderation Lifecycle]] |
| Command targets | Partial match on name (`find`, prefix) | Exact username or display name match, or a picker. Refuse ambiguous matches. Never let the target be the admin by accident |
| Player chat | Custom remote chat (RoChat) | **TextChatService only**, restyled with its configuration objects. Commands via `TextChatCommand` |
| Admin announcements and tags typed by admins | Raw text (Global Announcement, Jarvis, Overhead `:nick`) | `TextService:FilterStringAsync(text, admin.UserId, Enum.TextFilterContext.PublicChat)` then `GetNonChatStringForBroadcastAsync()`, in `pcall`. Show nothing on failure. See [[Filter User-Generated Text]] |
| Rich text | User text inside `RichText = true` labels | Escape `&`, `<`, `>`, `"`, `'` before inserting user text, or keep user text in a label with RichText off |
| Rate limits | None (TeamMenu join, Overhead AFK/device) | Per-player cooldown or token bucket on the server for every remote, plus a length cap. Drop extra calls quietly and count them. Shared signs: at least one minute between edits |
| Remote arguments | Trusting a client-passed instance (TeamMenu) or any value (AFK) | `typeof` checks, then look up the real object on the server by name or id. Use an allow-list of values |
| Chat tags | Several scripts each setting `OnIncomingMessage`; name lists; `IsInGroup` inside the callback | Server sets attributes at join (`ChatTag`, colour). **One** client LocalScript sets `OnIncomingMessage`, nil-checks the player, reads attributes, never yields |
| Overhead tags | Editing one shared template across yields (Overhead), server rainbow loops (Nametag) | Clone first, fill your own clone, parent last. Animate colours on the client. Read the same attributes the chat tag uses |
| Group-rank caching | `GetRankInGroup` many times per spawn, no `pcall` | Call once per player at join on the server, in `pcall` with one retry; store as an attribute. The engine caches results for the session, so a rank change needs a rejoin (or a deliberate refresh) |
| Gamepass checks | `UserOwnsGamePassAsync` with no `pcall`, every respawn | `pcall` at join, cache the result, update on `PromptGamePassPurchaseFinished` |
| Stats from movement | Uncapped client position (Speed) | Cap per-frame distance by expected speed; ignore teleports |
| NPC physics | Default network ownership (Civilian) | `root:SetNetworkOwner(nil)` on server NPCs |
| Join-time loads | Defaults on a failed DataStore read, then overwrite on leave | Retry, then kick or lock saving if the load failed. See the roblox-datastores rules |

## Options for Vanta (no choice made)

| Decision | Option A | Option B | Tradeoff |
|---|---|---|---|
| Overhead tags through walls | `AlwaysOnTop = false` | `AlwaysOnTop = true` | B is readable in crowds but leaks positions in PvP |
| Tag size | Stud-scaled (Nametag, Overhead) | Pixel-sized (Ownertag) | Studs shrink with distance (natural, tiny far away). Pixels stay readable but clutter the screen |
| Tag range | 40-50 studs (these packs) | No limit | Short ranges cut clutter and info leaks |
| Who gets a tag | Staff only | Staff + VIP/Premium/group | More tags give status and sales, but more clutter |
| New-account gate | Kick | Limit features | See the Account Age table |
| Spectate | Only when dead or out | Any time | Any time helps social play, hurts competitive play |
| Looting | Prompt (3 s hold) | Auto-drop | Prompt is social and slower; auto-drop is faster but litters the map |

## What this teaches

1. **No backdoors this batch, but almost every pack fails trust or rules.** "Safe from a backdoor" is not "safe to ship".
2. **Never trust names.** Usernames change. Admins, bans, tags and verified lists must use UserId (or group rank, which is tied to UserId).
3. **Filter every string another player sees, admins included,** and escape rich text. Three packs broadcast raw text.
4. **Conversation goes through TextChatService.** A custom remote chat skips Roblox's per-user chat permissions.
5. **`OnIncomingMessage` is client-only, single-owner and must not yield.** Decide tags on the server once, store them as attributes, read them in one callback.
6. **Don't edit a shared template across a yield.** Clone first, then fill.
7. **Every remote gets a type check, a rate limit and a server-side lookup** of the object it names.
8. **Anything measured from the client's character is client data.** Cap it before it becomes a stat.
9. **Many "broken as shipped" packs** (TeamSystem, Spectate, RoChat's /unmute and /clear, Overhead leaderboard). Don't assume a free model was ever tested.

## How to use this in our games

- **Admin:** build one server-only admin module (UserIds + group rank), wire commands with `TextChatCommand`, moderate with `BanAsync`, and filter any announcement text. Reuse the Jarvis card timings (0.5 s in, hold, 0.8 s out) or the Global Announcement edge-faded strip for the look.
- **Chat tags:** use the safe shape above. One tag script per game; nothing else may set `OnIncomingMessage`.
- **Overhead tags:** start from the Overhead V2 layout (rows of 0.2, regiment bar with an edge gradient, icon strip) at Size {3.5 \| 2.75}, StudsOffset (0, 2.5, 0), MaxDistance 40, LightInfluence 0. Fill it from the same attributes as chat.
- **Team picker:** the TeamMenu three-band gradient plus blur 24 is a clean military look. Rebuild the remote with a cooldown, a "not yet chosen / between rounds" state check and a server-side team lookup.
- **Spectate:** keep the 10 back, 7 up, −30° framing, drive it with an exp-lerp, and gate it on death.
- **NPC walkers:** keep the Civilian reaction ideas (look at fast objects, panic and drop items), but move with pathfinding waypoints and lock network ownership.
- For any simulator-style HUD built from these, read a pro dev UI Breakdown - How the Simulator UI Is Built first.

**Back:** [[Game Systems Index]]
