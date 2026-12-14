# Roblox security reference (Creator Docs, read 2026-10-19)

## Contents
1. Threat model
2. Principles
3. Remote validation checklist
4. Remote limits
5. Network ownership and movement anti-cheat
6. Detection and consequences
7. The Server Authority model (beta)
8. Data and purchases
9. Secrets
10. Backdoors and free models
11. Text filtering
12. Sources

## 1. Threat model: what an exploiter controls
Treat every piece of data from the client as manipulated or fabricated. An exploiter can:
- Decompile any replicated LocalScript, any `RunContext.Client` Script and any **ModuleScript the client can see**, even if it never runs there. Server-only code lives in ServerScriptService or ServerStorage.
- Own and teleport their own character and any unanchored part they gain ownership of. This covers fly, speed, noclip and setting WalkSpeed, which is invisible to local checks.
- Replicate NaN or Inf CFrames, and fling other players with extreme velocity.
- Fire Touched and ProximityPrompt events at any range or rate.
  - Touched follows network ownership, so a "sword hit from across the map" is possible.
- Fire any Remote at any rate with any arguments. Only the first `player` argument can be trusted.
- Change anything in their local DataModel and rewrite local code.
- Teleport to any place in the universe. Fix this with **Creator Dashboard → Access Control for Places → "Secure within universe only"**.
  - Keep dev and test places in a separate private universe.
  - Check group role or badge on the server.
  - Use `Players:BanAsync` when needed.

## 2. Principles
- **The server is the source of truth** for state, rules, currency, damage, inventory and progression.
  - Purchase example: the server checks the true price, the player's money and the player's distance to the shop.
- **Threat-model every feature.** Ask:
  - What happens if any value is sent?
  - What if it's called 1,000 times a second?
  - Can it grief others?
  - What is the worst-case cost?
  - What is the minimum state the client must see?
- **Defensive design beats detection:**
  - Server-validated sequential checkpoints.
  - Damage from server weapon stats plus server raycasts.
  - Trade validation against the current inventory.
  - No points for spawn kills.
- **Never mix server and client code in one replicated ModuleScript.** Decompiling it reveals the server branch.

## 3. Remote validation checklist (server side, in this order)
1. **Context and permission:**
   - The player is alive, in range, owns the tool or skill, and the state allows the action.
   - Example: `player:GetAttribute("HasLightningSpell")`.
2. **Type and shape:**
   - Check types with `typeof(x) == "Vector3"`.
   - For instances: `typeof(i) == "Instance" and i:IsDescendantOf(allowedFolder)`, plus the ClassName.
   - Watch for fake instance tables such as `{ClassName="NumberValue", Value=0}`.
   - Cap string lengths and table sizes.
3. **Values:**
   - Enforce ranges and check that IDs exist.
   - Reject NaN and Inf with **`math.isfinite(v)`**.
   - **NaN passes `typeof=="number"` and fails every comparison**, so it slips past `< 0` and `> max` range checks.
4. **Rate limit every client-triggerable path:** remotes, Touched, ProximityPrompt, ClickDetector and DragDetector.
   - Use a token bucket, e.g. `TokenBucket.new(5, 10)` for a burst of 5 refilling one token every 2 s.
   - Clear it on `PlayerRemoving`.
   - Client cooldowns are cosmetic only.
5. **Sanity checks: distance, time, line of sight.**
   - The reported origin must be near the server character, with latency tolerance.
   - The hit position must be near the hit part.
   - Raycast against static geometry only.
   - Check fire rate, ammo, team, target alive, and not reloading.
6. **Client→client relays:** the server is a gatekeeper, not a relay. Validate before `FireAllClients`.
7. **Never let a remote name a path or instance** for the server to modify, delete, `require` or load.
8. **Prompt and detector holes:**
   - Only `ProximityPrompt.Triggered` has a server distance check. `PromptButtonHoldBegan` and `TriggerEnded` have none.
   - Prompt properties can be spoofed.
   - ClickDetector: the server checks nothing.
   - Anchor parts that hold prompts, or set the network owner to nil.
9. **`RemoteFunction:InvokeClient`** can error, throw on disconnect, or **yield forever**. Avoid it. If you must use it, wrap it in a timeout.
10. **Argument facts:**
    - Functions arrive as nil and metatables are stripped.
    - Non-string keys are stringified, and mixed tables lose entries.
    - Non-replicated instances arrive as nil.

## 4. Remote limits
- About **500 requests/s per client**, shared by all remotes of the same type.
- **RemoteEvent:** reliable and ordered. Over the limit, events are delayed. With no handler connected, they queue, then are dropped.
- **UnreliableRemoteEvent:**
  - No delivery or ordering guarantee.
  - Payloads over **1000 bytes are dropped**.
  - Dropped under congestion.
  - Dropped if no handler is connected.
  - Use it for VFX and aim, and add sequence numbers yourself.
- **No ordering** between RemoteFunction and RemoteEvent traffic.

## 5. Network ownership and movement anti-cheat
- **API:** `BasePart:SetNetworkOwner(player|nil)` (server only), `SetNetworkOwnershipAuto()`.
- **Rules:**
  - Anchored parts are always owned by the server.
  - Ownership propagates across the whole assembly.
  - `nil` (server ownership) can make physics jittery, so use it only for gameplay-critical parts.
- **Vehicle pattern:** when `VehicleSeat.Occupant` changes, set the owner to the driver. When the seat empties, call `SetNetworkOwnershipAuto()`.
- **Visualising ownership:** Visualization Options → Network owners. Green = yours, red = buffer, white = server or another client.
- **Movement checks have no universal solution.**
  - Average position over time.
  - Use leaky-bucket accumulators.
  - Measure speed on the XZ plane so jumps and falls aren't penalised.
  - Whitelist legitimate teleports.
  - Tune per game. Lag will trigger naive checks.

## 6. Detection and consequences (server only, never client)
- **Prefer quiet mitigation**, e.g. rubber-band the player back to their last valid position.
- **Heuristics:**
  - Fastest completion time (a 5 s run when the record is 30 s).
  - Rate of gain (100 coins/min is normal, 10,000 in one second is not).
  - Action cadence (100 casts at exactly 2.500 s intervals).
- **Suspicion score:** act only on several varied signals.
  - **Honeypot remotes:** an unused remote that gets fired is high confidence.
  - Also watch for remotes fired in the wrong direction.
- **Consequence ladder:** log → mitigate → restrict → kick → `BanAsync`.
  - Delay visible consequences and prefer reversible ones.
  - Version your detection rules.

## 7. Server Authority model (beta per docs, 2025–26)
- **How it works:** the server owns all state and clients send only inputs. Clients predict, then roll back and resimulate on a mismatch.
- **Setting it up:**
  - `Workspace.AuthorityMode = Server`. This auto-sets NextGenerationReplication, PlayerScriptsUseInputActionSystem, `SignalBehavior = Deferred`, UseFixedSimulation and StreamingEnabled.
  - Put the core logic in `RunService:BindToSimulation(fn)`, in a ModuleScript required by both server and client.
- **Inside BindToSimulation:**
  - Use `time()`, never `tick`, `os.time` or `os.clock`.
  - Only APIs marked "Simulation Access" are allowed.
  - `task.defer` escapes the restrictions.
- **Inputs:** use **InputActions** for anything that affects the simulation. `InputContext` must be a descendant of the Player.
- **Replicated attributes:** they must be among the first 64 on the instance, with names and string values of 50 characters or fewer.
- **Debugging:**
  - Ctrl+Shift+F6 opens the visualizer: prediction success, input accept rate, and "RCC heartbeat FPS" (below 59 means the server is behind).
  - Network Simulator: 100–300 ms is typical player latency.
- **Templates:** Racing, Soccer and Laser Tag server-authority templates.

## 8. Data and purchases
For full code, see the `roblox-dev:roblox-datastores` and `roblox-monetization` skills.
- **Data in memory:**
  - Keep data in memory. Read once, then autosave (about 180 s, with jitter).
  - Do the final save in `PlayerRemoving` and `BindToClose`. BindToClose has **30 s**, so save players in parallel.
- **Writes and locking:**
  - Use `UpdateAsync` with a session lock (a LockId in metadata).
  - Use ordered per-key retries with exponential backoff and jitter.
- **When a load fails:** use default data and mark the profile errored. **Never save over the real data, and block purchases.**
- **ProcessReceipt:**
  1. Set it once.
  2. Check the PurchaseId has not already been granted.
  3. Grant the item, record the PurchaseId, and save.
  4. Only then return `PurchaseGranted`. Otherwise return `NotProcessedYet`.
  - It can run on two servers at once.
  - Never grant on `PromptProductPurchaseFinished`.
  - The newer API is `MarketplaceService:BindReceiptHandler(...)`, which returns `Enum.ReceiptDecision`.
- **Client data going into stores:**
  - Validate UTF-8 with `utf8.len`.
  - Reject NaN and Inf, nil keys and instances.
  - Cap lengths.
  - Trades must validate both sides, then commit both or neither.
- **DataStore limits:**
  - Key, name and scope: 50 characters each. Value: 4 MB.
  - Per key: 25 MB/min read, 4 MB/min write.
  - Per server: 60 + 40 × players requests/min each for read and write.
  - Per experience: 300 + 40 × CCU read and 300 + 20 × CCU write per minute.

## 9. Secrets (HttpService)
- Create them in Creator Dashboard → Secrets: 500 per game, 1024 characters each, each bound to a domain.
- Read with `HttpService:GetSecret(name)`, which returns a `Secret` that prints as `Secret(name)`. Build URLs with `:AddPrefix()` / `:AddSuffix()`.
- Secrets can go only in **URLs and headers**, never in the request body.
- **Availability:** live servers and Team Test only. For local testing, use Game Settings → Security → Local Secrets.
- Never put API keys in scripts or attributes.

## 10. Backdoors and free models
- **Sandbox Toolbox assets:** set `Workspace.SandboxedInstanceMode = Experimental` (experimental), then on the model set `Sandboxed = true` and grant only the Capabilities it needs.
- **Capabilities to withhold:** Network, DataStore, AssetRequire / LoadUnownedAsset, LoadString, CapabilityControl, AccessOutsideWrite.
- **Audit grep:**
  - `require(` with a number
  - `getfenv`, `setfenv`, `loadstring`
  - `HttpService`, `MarketplaceService:Prompt`, `TeleportService`
  - `string.char` chains, long encoded strings
  - code pushed off-screen with whitespace
  - scripts hidden inside Parts or Welds
- **Load-time symptom:** unknown scripts that spawn thousands of instances.

## 11. Text filtering (mandatory)
- **What to filter:** all text you don't control, such as TextBox input, generated words, web text and text read back from DataStores.
  - Roblox **removes games that don't filter**.
- **Flow:** client → remote → server `pcall(TextService.FilterStringAsync, TextService, text, fromUserId)` → `TextFilterResult`.
  - `:GetNonChatStringForBroadcastAsync()` for text everyone sees.
  - `:GetNonChatStringForUserAsync(userId)` for one viewer.
- **Rules:** filter on submit, not per keystroke. **If the filter fails, show nothing.**

## 12. Sources
- create.roblox.com/docs/scripting/security/security-tactics (B)
- …/security/client-server-boundary (I) — validation, token bucket, NaN
- …/security/network-ownership (I), …/security/access-control (I), …/security/server-side-detection (I), …/security/defensive-design (B), …/security/third-party-vulnerabilities (B)
- …/scripting/capabilities (A), …/projects/server-authority and …/server-authority/techniques (A)
- …/scripting/events/remote (B), reference UnreliableRemoteEvent (I)
- …/cloud-services/data-stores/player-data-purchasing (A), …/data-stores/error-codes-and-limits (I), reference MarketplaceService (I)
- …/cloud-services/secrets (B), …/ui/text-filtering (B)
- Not covered here (search them yourself): Hyperion / Byfron anti-tamper scope, and the Community Standards page (returned 403).
