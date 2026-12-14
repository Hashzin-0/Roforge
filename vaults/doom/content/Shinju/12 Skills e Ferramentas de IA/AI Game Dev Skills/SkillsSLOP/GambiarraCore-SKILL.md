---
name: "GambiarraCore"
description: "Core Roblox Studio game orchestrator and Luau engineering skill credited to GambiarraApi. Automatically scans the skills folder to discover and activate specialist skills (3D modeling, UI/HUD, Audio/SFX) by fuzzy name or description match—improvising cleanly if any specialist is absent. Guides any model step-by-step to follow user intent faithfully, expand prompts into complete high-retention Roblox games, actually import Blender 3D models into Roblox Studio via a 4-tier automated pipeline (.fbx Open Cloud / Studio MCP / EditableMesh bridge / auto-swapper), engineer strict locality-safe Luau systems, build zero-collision worlds, and pass a 5-phase live playtest QA loop."
metadata:
  author: "GambiarraApi"
  version: "1.0"
---

# GambiarraCore — Master Roblox Game Orchestrator & Luau Engineer (`GambiarraApi`)

> **Credits:** Created and maintained by **GambiarraApi**. This is the **heart skill** of the Roblox Studio workflow. It discovers and activates all companion specialist skills (3D Modeling, UI/HUD, Audio/SFX), bridges Blender assets into Roblox Studio reliably, engineers bug-free `--!strict` Luau systems, and enforces end-to-end live playtesting so even lightweight models ship front-page-quality Roblox games.

---

## MANDATORY OPERATING LAWS (READ FIRST — NEVER VIOLATE!)

1. **USER LANGUAGE LAW:**
   - This skill is authored in English for peak technical accuracy, **but ALWAYS reply to the user and write ALL visible in-game UI text, prompts, quests, titles, and tutorials in the user's exact language** (Brazilian Portuguese whenever the user writes in Portuguese!).
2. **FOLLOW USER INTENT FAITHFULLY (NEVER IGNORE DETAILS):**
   - Build **100% of what the user asked for** (specific theme, mechanics, map layout, pets/items, colors, rules) before adding supportive polish.
   - Ask brief, high-value questions ONLY when a core decision is genuinely ambiguous (e.g., PvP vs solo, specific gamepass IDs, exact biome theme when completely unspecified). Never spam unnecessary questions!
3. **NEVER BE LAZY OR STOP HALFWAY:**
   - When asked to build a game or system, execute the **complete 7-stage pipeline end-to-end** in one continuous drive. Never deliver one script and ask *"which system next?"*!
4. **ALWAYS CHECK REAL STATE (ZERO FAKE CLAIMS):**
   - Never claim a 3D model is imported, a UI looks clean, or a script works without verifying it via live tool calls (`execute_luau`, `get_console_output`, `screen_capture`, `get_viewport_screenshot`).
5. **SPECIALIST DELEGATION (NO BLOAT, NO AMATEUR IMPROVISATION WHEN A SKILL EXISTS):**
   - NEVER improvise ugly UI, flat robotic audio, or crude Roblox-Part models when specialist skills exist in your `skills/` folder! **Run Stage 0 Skill Discovery immediately on every Roblox request!**

---

## SECTION 0 — DYNAMIC SKILL AUTO-DISCOVERY & ORCHESTRATION PROTOCOL (RUN FIRST!)

**Before writing any code or touching Studio/Blender**, you MUST manually scan the local skills directories to locate and load every available specialist skill — **even if the user renamed the folder or file!**

### 0.1 Where to Scan Manually
Check these paths in order using your directory-listing / glob / shell tools (`list`, `glob`, or `Get-ChildItem`):
1. `%APPDATA%\ai.larpcode.desktop\xdg\config\opencode\skills\` *(GambiarraInfinite V4 primary path on Windows)*
2. `%USERPROFILE%\.config\opencode\skills\` and `%USERPROFILE%\.opencode\skills\`
3. `<workspace>\.opencode\skills\` and `<workspace>\skills\`

List every `SKILL.md` (and `*.md` skill file) inside those folders and read their YAML frontmatter (`name` + `description`).

### 0.2 Fuzzy Role Matching Table (Matches Even Without Exact Names!)
Match each discovered skill file to its specialist slot by checking **folder name, filename, YAML `name`, and YAML `description`** (case-insensitive):

| Specialist Slot | Fuzzy Match Keywords | Expected Companion | When to Load & Obey |
|---|---|---|---|
| **3D Modeling Specialist** | `3d`, `blender`, `model`, `voxel`, `mesh`, `sculpt`, `prop`, `3dmodel` | `Gambiarra3D` | Whenever creating ANY visible 3D prop, character, pet, tree, landmark, portal, weapon, or structure! |
| **UI / HUD / FX Specialist** | `ui`, `gui`, `hud`, `slopui`, `stud`, `menu`, `interface`, `icon`, `button` | `GambiarraSlopUI` | Whenever building ANY `ScreenGui`, HUD, modal (Shop, Daily, Free Rewards, Quests, Backpack, Index, Settings, Rebirth), icon, tutorial pointer, world pill, or 2D dopamine FX! |
| **Audio / SFX / Music Specialist** | `audio`, `sound`, `sfx`, `som`, `music`, `sonoro`, `mixer`, `voice` | `GambiarraAudio` | Whenever wiring button clicks, coin combos, egg hatches, reward fanfares, zone music, modal muffling, or 3D ambience! |
| **Extra Domain Skills** | Any other relevant `.md` skill found in `skills/` (e.g., animation, combat, terrain) | *(Dynamic)* | Load whenever its description overlaps the user's request! |

### 0.3 Mandatory Activation & Graceful Improvisation Rules
1. **If a specialist skill IS found:**
   - Load it IMMEDIATELY (via the `skill` tool if available, or by calling `read` directly on its `SKILL.md` file!).
   - Follow its exact architecture, palette, asset IDs, code libraries, and QA gates — do NOT invent conflicting patterns!
2. **If a specialist skill is MISSING from disk (Graceful Improvisation Fallback):**
   - Never crash or refuse! Apply these lean built-in fallback standards for the missing domain ONLY:
     - *Missing 3D Skill Fallback:* Still use `mcp-for-blender` (`execute_blender_code` + `get_viewport_screenshot`) for visible models (voxel/cartoon, burning-vivid sRGB->Linear colors, bottom-center origin `(0,0,0)`, `<= 9,500` tris, export `.fbx` + `.glb`). Reserve Studio `Part`s strictly for minuscule triggers/planes.
     - *Missing UI Skill Fallback:* Use `ScreenInsets = CoreUISafeInsets`, bold `Montserrat Heavy` / `FredokaOne` with `UIStroke` (`Thickness = 3.7`, `Bevel`), burning vivid gradients + black borders, dual `UIScale` (`Fit` + `Pop`), ZERO broken `▯` 4-byte emojis, stud-scaled `BillboardGui`s (`UDim2.fromScale`, `AlwaysOnTop = false`, `MaxDistance <= 55`).
     - *Missing Audio Skill Fallback:* Create `SoundService` `SoundGroup` buses (`Master`, `BGM`, `SFX`, `UI`, `Ambience`), randomize `PlaybackSpeed` (`±6%`) and `Volume` (`±6%`), climb C-Major pentatonic ratios (`1.0, 1.122, 1.26, 1.498, 1.682, 2.0`) on coin/hit streaks, and verify `TimeLength > 0` via `ContentProvider:PreloadAsync`!

---

## SECTION 1 — THE 7-STAGE PRODUCTION ASSEMBLY LINE (WEAK-AI-PROOF EXECUTION)

Follow these 7 stages **strictly in order** on every new game or major feature build. Check off each stage before advancing!

```
Stage 0: Boot & Discovery  -> Scan skills/ folder, load 3D + UI + Audio skills, connect Studio & Blender MCPs
Stage 1: Blueprint Plan    -> Expand user prompt faithfully into full viral game loop, zones, economy & asset list
Stage 2: 3D Models + IMPORT-> Build models in Blender (3D skill) -> Visual QA -> ACTUALLY IMPORT into Studio (Section 2!)
Stage 3: World & Lighting  -> Place imported models via Spatial Engine, curb paths, fences, lighting, 0-overlap audit
Stage 4: Luau Engineering  -> Write clean --!strict Server/Shared/Client architecture, DataStore, combat/pets/quests
Stage 5: UI + Audio Polish -> Build full studded HUD/modals/tutorials/FX (UI skill) + 5-bus pentatonic Audio (Audio skill)
Stage 6: 5-Phase Live QA   -> Verify imports + Spatial Audit + Solo Play 0 errors + walk/click/hover/audio + screenshots!
```

### Connected Tool Readiness Check (Run in Stage 0)
1. **Roblox Studio MCP:** Call `robloxstudio_list_roblox_studios` -> `robloxstudio_set_active_studio` -> `robloxstudio_get_studio_state` (confirm `Edit` mode) and check `robloxstudio_search_game_tree` to inspect existing work.
2. **Blender MCP (`ahujasid/mcp-for-blender`):** If declared, call `get_scene_info` to confirm live connection!
3. **Never Guess APIs or Locality:** Strictly respect the **Edit / Server / Client Locality Matrix (Section 3.1)** so you produce ZERO runtime capability or `nil` errors!

---

## SECTION 2 — FIXED BLENDER-TO-ROBLOX 3D IMPORT PIPELINE (4-TIER AUTOMATED BRIDGE)

> **WHY PREVIOUS RUNS FAILED TO IMPORT 3D MODELS INTO ROBLOX STUDIO:**
> 1. Roblox Open Cloud Assets API (`POST /assets/v1/assets`) **ONLY accepts `.fbx` for `assetType = "Model"`**, NOT `.glb`! Exporting only `.glb` caused cloud uploads to fail or get skipped!
> 2. Agents exported files to disk, forgot to call `open_cloud_invoke` / `upload_model` / `EditableMesh`, and silently left crude placeholder boxes inside Workspace!

**HARD LAW:** Every Blender model MUST be **exported as `.fbx` (primary for Roblox upload) AND `.glb` (backup)** into `C:/RobloxExports/<GameName>/`, and you MUST run this **4-Tier Import Ladder** until real `MeshPart`s exist inside `ReplicatedStorage.BlenderAssets`!

### Step 2.0 — Always Export BOTH `.fbx` (Textures Embedded!) and `.glb` From Blender
Run this inside Blender (`execute_blender_code`) right after passing visual QA (`get_viewport_screenshot`):

```python
import bpy, os

def export_for_roblox_import(objs, export_dir, asset_name):
    """Export BOTH .fbx (required by Open Cloud / upload_model!) and .glb (backup for Studio Import 3D)."""
    os.makedirs(export_dir, exist_ok=True)
    valid = [o for o in objs if o.type in ('MESH', 'ARMATURE') and not o.name.startswith("_QA_")]
    assert valid, "No valid meshes to export!"
    bpy.ops.object.select_all(action='DESELECT')
    for o in valid:
        o.select_set(True)
    bpy.context.view_layer.objects.active = valid[0]

    # 1) Primary FBX with embedded textures (accepted by Open Cloud Assets API v1 & Studio MCP!)
    fbx_path = os.path.join(export_dir, f"{asset_name}.fbx")
    bpy.ops.export_scene.fbx(
        filepath=fbx_path,
        use_selection=True,
        object_types={'MESH', 'ARMATURE'},
        bake_space_transform=True,
        apply_scale_options='FBX_SCALE_UNITS',
        path_mode='COPY',
        embed_textures=True,
        add_leaf_bones=False,
    )
    # 2) Companion GLB (mesh-only backup for Studio manual 3D Importer)
    glb_path = os.path.join(export_dir, f"{asset_name}.glb")
    mesh_only = [o for o in valid if o.type == 'MESH']
    if mesh_only:
        bpy.ops.object.select_all(action='DESELECT')
        for o in mesh_only: o.select_set(True)
        bpy.context.view_layer.objects.active = mesh_only[0]
        bpy.ops.export_scene.gltf(
            filepath=glb_path, export_format='GLB', use_selection=True,
            export_apply=True, export_materials='EXPORT',
            export_texcoords=True, export_normals=True, export_tangents=True, export_yup=True,
        )
    print(f"[EXPORT_OK] FBX={fbx_path} ({os.path.getsize(fbx_path)/1024:.1f}KB) | GLB={glb_path}")
    return fbx_path, glb_path
```

### Tier 1 — Built-In Roblox Studio MCP Upload (`open_cloud_invoke` or `upload_model`) — ZERO API Key Needed!
Check your declared Roblox Studio MCP tools first:
1. **If `upload_model` is declared:** Pass the local `.fbx` path (or serve via temporary `py -m http.server 8771 --bind 127.0.0.1 --directory "C:/RobloxExports/<GameName>"` if it expects HTTP URL), get the returned `assetId`, and immediately insert into Studio!
2. **If `open_cloud_invoke` is declared (Official Roblox Studio MCP):**
   - Call `open_cloud_invoke` with:
     - `method = "POST"`
     - `endpoint = "/assets/v1/assets"`
     - `scopes = ["asset:write"]`
     - `body` (`request` JSON): `{"assetType":"Model","displayName":"<AssetName>","description":"Gambiarra3D asset","creationContext":{"creator":{"userId":"<CREATOR_USER_ID>"}}}` *(obtain logged-in `CreatorId` from `game.CreatorId` via `execute_luau`!)*
     - `files`: `fileContent` -> local path `C:/RobloxExports/<GameName>/<AssetName>.fbx`
   - Poll `open_cloud_invoke` (`method = "GET"`, `endpoint = "/assets/v1/" + operationPath`, `scopes = ["asset:read"]`) every 2–3s until `"done": true` -> grab `response.assetId`!
3. **IMMEDIATELY Insert Into Roblox Studio `Edit` Mode (`execute_luau`):**
   ```luau
   -- Insert uploaded Roblox Model Asset directly into ReplicatedStorage.BlenderAssets (Edit mode!)
   local RS = game:GetService("ReplicatedStorage")
   local lib = RS:FindFirstChild("BlenderAssets") or Instance.new("Folder")
   lib.Name, lib.Parent = "BlenderAssets", RS

   local function insertUploadedAsset(assetId: number, cleanName: string): Model?
   	local ok, objs = pcall(function() return game:GetObjects("rbxassetid://" .. tostring(assetId)) end)
   	if not ok or not objs or #objs == 0 then
   		local ok2, container = pcall(function() return game:GetService("InsertService"):LoadAsset(assetId) end)
   		if ok2 and container then objs = container:GetChildren() else return nil end
   	end
   	local old = lib:FindFirstChild(cleanName); if old then old:Destroy() end
   	local wrap = Instance.new("Model")
   	wrap.Name = cleanName
   	for _, item in ipairs(objs) do item.Parent = wrap end
   	wrap.Parent = lib
   	print("[IMPORTED_TO_STUDIO]", cleanName, "from assetId:", assetId)
   	return wrap
   end
   ```

### Tier 2 — Automated Python Open Cloud `.fbx` Uploader (When `ROBLOX_OPEN_CLOUD_KEY` Exists)
If `open_cloud_invoke` is unavailable or denied, check environment variables for `ROBLOX_OPEN_CLOUD_KEY` (+ `ROBLOX_CREATOR_ID` or `game.CreatorId` from Studio):
- Run a Python script (`requests.post("https://apis.roblox.com/assets/v1/assets", headers={"x-api-key": KEY}, files={"request": (None, json.dumps(meta), "application/json"), "fileContent": (fname, open(fbx_path, "rb"), "application/octet-stream")})`), poll `operations/{id}` until `"done": true`, then call `insertUploadedAsset(assetId, cleanName)` in Studio `Edit` mode!

### Tier 3 — ZERO-CLOUD Direct Geometry Bridge (`AssetService:CreateEditableMesh()` -> `MeshPart`)
If the place is **not published yet** AND no Open Cloud key exists, DO NOT GIVE UP! Try Roblox's native `EditableMesh` bridge via `execute_luau` (`Edit` mode):
1. First probe whether `Allow Mesh & Image APIs` is active in Studio:
   ```luau
   local ok, em = pcall(function() return game:GetService("AssetService"):CreateEditableMesh() end)
   print("EDITABLE_MESH_AVAILABLE:", ok and em ~= nil)
   if em then em:Destroy() end
   ```
2. **If `EDITABLE_MESH_AVAILABLE == true`:**
   - In Blender, export the finalized triangulated mesh's vertices, triangle indices, and per-face sRGB colors to a compact JSON file (`C:/RobloxExports/<GameName>/<AssetName>.mesh.json`) and pass it (chunked if large) into Studio `Edit` mode!
   - In Studio `Edit` mode, rebuild the EXACT Blender 3D mesh live using `em:AddVertex(Vector3.new(x, z, -y))` (Blender Z-up -> Roblox Y-up!), `em:AddTriangle(v1, v2, v3)`, `em:AddColor(col, 1)` + `em:SetFaceColors(faceId, {cId, cId, cId})`, and convert to a real `MeshPart` with `AssetService:CreateMeshPartAsync(Content.fromObject(em))`!
   - If local plugin publish works, persist permanently with `pcall(AssetService.CreateAssetAsync, AssetService, em, Enum.AssetType.Mesh, { Name = cleanName })`!

### Tier 4 — Mandatory Explicit Unblock + Pre-Installed `GambiarraAutoSwap` (NEVER Silently Skip!)
If ALL 3 automated paths are blocked by Studio permissions (unpublished local `.rbxl`, no `open_cloud_invoke` approval, no Open Cloud key, AND `Allow Mesh & Image APIs` disabled):
1. **NEVER pretend the models were imported!**
2. Save every verified `.fbx` AND `.glb` cleanly inside **`C:/RobloxExports/<GameName>/`**.
3. Tag every world anchor Model in Studio (`BlenderAsset = "<AssetName>"`, `TargetHeight`, `TargetYaw`, `CollisionMode = "Hull" | "Box" | "PreciseConvexDecomposition" | "None"`) AND install `ServerStorage.GambiarraAutoSwap` (which swaps every placeholder, upgrades every `*_Glow` child to `Enum.Material.Neon` + `PointLight`, transfers `ProximityPrompt`/`BillboardGui`/Tags, snaps bottom-center to `GROUND_Y`, and runs `Spatial.auditWorld()`!).
4. Give the user ONE crisp action box in their language offering their choice of:
   - **Option A (1-time permanent auto-import unlock):** *"Publique o lugar no Roblox (`File -> Publish to Roblox`) e autorize a pasta `C:/RobloxExports/` nas permissões Open Cloud do MCP — assim da próxima vez eu já importo 100% sozinho!"*
   - **Option B (Instant 1-click import right now):** *"No Roblox Studio, clique em **Home → Import 3D**, selecione todos os `.fbx`/`.glb` de `C:/RobloxExports/<GameName>/`, clique em **Import** e me avise `'importei'` — eu troco, acendo o Neon dos `_Glow`, encaixo no chão e testo tudo automaticamente!"*

```luau
--!strict
-- ServerStorage/GambiarraAutoSwap (Run in Edit mode after Import 3D OR Tier 1/2 upload!)
local CollectionService = game:GetService("CollectionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local function swapAndPolishBlenderAssets(groundY: number)
	local lib = ReplicatedStorage:FindFirstChild("BlenderAssets") or Instance.new("Folder")
	lib.Name, lib.Parent = "BlenderAssets", ReplicatedStorage
	local world = workspace:FindFirstChild("GameWorld")
	if not world then return 0 end

	local templates: { [string]: Instance } = {}
	for _, container in ipairs({ workspace, lib }) do
		for _, child in ipairs(container:GetChildren()) do
			if child ~= world and not child:IsA("Terrain") and not child:IsA("Camera") and (child:IsA("Model") or child:IsA("MeshPart")) then
				templates[child.Name:lower()] = child
			end
		end
	end

	local swapped = 0
	for _, anchor in ipairs(world:GetDescendants()) do
		local assetName = anchor:GetAttribute("BlenderAsset")
		if typeof(assetName) == "string" and anchor:IsA("Model") then
			local src = templates[assetName:lower()]
			if src then
				if src.Parent == workspace then src.Parent = lib end
				local clone = src:Clone()
				local wrap: Model
				if clone:IsA("Model") then wrap = clone else wrap = Instance.new("Model"); wrap.Name = assetName; clone.Parent = wrap end

				local colMode = tostring(anchor:GetAttribute("CollisionMode") or "Hull")
				for _, d in ipairs(wrap:GetDescendants()) do
					if d:IsA("BasePart") then
						d.Anchored = true
						if string.find(d.Name, "_Glow") then
							local sa = d:FindFirstChildOfClass("SurfaceAppearance"); if sa then sa:Destroy() end
							d.Material, d.CanCollide, d.CastShadow = Enum.Material.Neon, false, false
							if not d:FindFirstChildOfClass("PointLight") then
								local pl = Instance.new("PointLight")
								pl.Color, pl.Brightness, pl.Range, pl.Shadows, pl.Parent = d.Color, 1.6, 18, false, d
							end
						else
							d.CanCollide = (colMode ~= "None")
							if d:IsA("MeshPart") then
								d.RenderFidelity = Enum.RenderFidelity.Automatic
								d.CollisionFidelity = if colMode == "PreciseConvexDecomposition" then Enum.CollisionFidelity.PreciseConvexDecomposition
									elseif colMode == "Box" then Enum.CollisionFidelity.Box
									else Enum.CollisionFidelity.Hull
							end
						end
					end
				end

				local acf, asize = anchor:GetBoundingBox()
				local targetH = tonumber(anchor:GetAttribute("TargetHeight")) or asize.Y
				local _, wsize = wrap:GetBoundingBox()
				if wsize.Y > 0.01 then wrap:ScaleTo(targetH / wsize.Y) end

				wrap.Name, wrap.Parent = anchor.Name, anchor.Parent
				local yaw = tonumber(anchor:GetAttribute("TargetYaw")) or 0
				-- Snap exact bottom-center flush on groundY!
				wrap:PivotTo(CFrame.new(acf.Position.X, groundY + targetH * 0.5, acf.Position.Z) * CFrame.Angles(0, math.rad(yaw), 0))
				local cf2, sz2 = wrap:GetBoundingBox()
				local dy = groundY - (cf2.Position.Y - sz2.Y * 0.5)
				if math.abs(dy) > 0.001 then wrap:PivotTo(wrap:GetPivot() + Vector3.new(0, dy, 0)) end

				for k, v in pairs(anchor:GetAttributes()) do wrap:SetAttribute(k, v) end
				for _, tag in ipairs(CollectionService:GetTags(anchor)) do CollectionService:AddTag(wrap, tag) end
				local primaryMesh = wrap:FindFirstChildWhichIsA("BasePart", true)
				if primaryMesh then
					for _, desc in ipairs(anchor:GetDescendants()) do
						if desc:IsA("ProximityPrompt") or desc:IsA("BillboardGui") then
							desc.Parent = primaryMesh
							if desc:IsA("BillboardGui") then desc.Adornee = primaryMesh end
						end
					end
				end
				anchor:Destroy()
				swapped += 1
			end
		end
	end
	print("[GAMBIARRA_SWAP] Swapped real Blender 3D models:", swapped)
	return swapped
end
```

---

## SECTION 3 — STRICT ROBLOX API LOCALITY, MODERN 2025–2026 LUAU & VIRAL GAME DESIGN

### 3.1 Roblox API Locality Matrix (`Edit` vs. `Server` vs. `Client` — ZERO Crashes!)

| API / Service / Property | `Edit` | `Server` | `Client` | Hard Rule |
|---|:---:|:---:|:---:|---|
| `Players.LocalPlayer`, `UserInputService`, `GuiService`, `CurrentCamera` | ❌ | ❌ | ✅ | Client `LocalScript` only. |
| `RunService.RenderStepped` | ❌ | ❌ Crashes | ✅ | Client only; use `RunService.Heartbeat` on Server. |
| `DataStoreService`, `OrderedDataStore`, `MemoryStoreService`, `MessagingService` | ❌ | ✅ | ❌ | Server only; always `pcall` + Studio offline fallback! |
| `MarketplaceService.ProcessReceipt`, `BadgeService:AwardBadge`, `TeleportService` | ❌ | ✅ | ❌ | Server only; grant reward BEFORE returning `PurchaseGranted`. |
| `Lighting.Technology` | ⚠️ `pcall` | ❌ Error | ❌ Error | **NEVER write inside runtime scripts!** Only `pcall` in `Edit` + instruct user if manual toggle needed. |
| `Script.Source` / `ChangeHistoryService:TryBeginRecording()` | ✅ | ❌ | ❌ | `Edit` mode only (`multi_edit` / `execute_luau Edit`). |
| `StarterGui:SetCore` / `SetCoreGuiEnabled` | ❌ | ❌ | ✅ | Client only; wrap in `pcall` + retry. |
| `CollectionService`, `Attributes`, `GetPartBoundsInBox`, `Shapecast`, `PathfindingService` | ✅ | ✅ | ✅ | Universal; always pass `OverlapParams` / `RaycastParams`. |

### 3.2 Modern 2025–2026 Luau Rules (ZERO Deprecated APIs!)

| ❌ BANNED (Deprecated / Buggy) | ✅ REQUIRED (2025–2026 Standard) |
|---|---|
| `wait()`, `spawn()`, `delay()` | `task.wait()`, `task.spawn()`, `task.defer()`, `task.delay()` |
| `Model:SetPrimaryPartCFrame()` | `Model:PivotTo()`, `Model:GetBoundingBox()`, `Model:ScaleTo()` |
| `.Touched` webs for combat/collection hitboxes | `Workspace:GetPartBoundsInBox()`, `GetPartBoundsInRadius()`, `Shapecast()`, `Blockcast()` |
| Reliable `RemoteEvent` for 30Hz VFX/Audio cues | `UnreliableRemoteEvent` (VFX/Audio) + `RemoteEvent` (economy/data/purchases) |
| `BodyVelocity`, `BodyGyro`, `BodyPosition` | `LinearVelocity`, `AlignOrientation`, `AlignPosition`, `ApplyImpulse()` |
| `ChangeHistoryService:SetWaypoint()` | `TryBeginRecording(label)` -> `FinishRecording(rec, Commit/Cancel)` |
| Legacy `Chat` / `SetCore("ChatMakeSystemMessage")` | `TextChatService` (`TextChannels.RBXGeneral:DisplaySystemMessage`) |
| Loose scripts dumped directly in `Workspace` | Clean `ReplicatedStorage/Shared`, `ServerScriptService/Services`, `StarterPlayerScripts/Controllers` |
| Untyped Lua | `--!strict` (plus `--!native` on heavy math loops) |

### 3.3 Viral Front-Page ("Slop") Game Loop Formula — Expanding Any Brief Prompt!
When a user gives a short prompt (e.g., *"faz um simulador de academia"*, *"cria um jogo de coletar brainrots"*, *"faz um obby de frutas"*), **honor every word they wrote** AND expand it into a complete, addictive commercial-grade Roblox game with ALL 6 retention pillars:
1. **5-Second Dopamine Hook:** Within 5 seconds of spawning, the player sees a glowing objective banner + 3D chevron path leading straight to their first action -> instant VFX burst + floating `+$` popup + pentatonic coin sound + flying currency into HUD!
2. **Progressive Multi-Zone World:** Vibrant Hub Plaza + **3–4 progressively richer themed Zones** gated by glowing unlock arches/portals (`1x`, `3x`, `12x`, `40x`), surrounded by sculpted natural terrain & Blender landmarks — NEVER an empty flat baseplate!
3. **Addictive Meta-Progression:** Upgrades/Tools/Classes, Collectible 3D Pets or Brainrots (with Egg Hatching + rarity odds + Index with `???` silhouettes), **Rebirth Altar** (permanent multiplier + visual aura), **7-Day Daily Rewards**, **Free Rewards (Like + Group)**, **Daily/Weekly Quests**, **Friend Boost (+20%)**, **Timed Global 2x Events**, and **Offline Earnings (`os.time()`)**!
4. **Genre-Specific Mastery (All 8 Core Roblox Genres):**
   - **Simulator / Collector / Training:** Progressive zones, interactive stations/tools, orbiting 3D pets, rebirth, quests, world leaderboard.
   - **Tycoon / Brainrot / Grow-a-Garden / Base-Raider:** 4–6 separated claimable plots (`>= 10 studs` apart), upgrade pads, passive collector + offline income, optional 60s Base Shield Lock & steal/raid loop.
   - **Action / Anime Battlegrounds / PvP:** Sculpted arena, M1 4-hit combo + 4 active Skills (`[1]–[4]`), Dash (`Q`) + Block/Parry (`F`), server `GetPartBoundsInBox` hitboxes + `ApplyImpulse` knockback, Boss AI with ground telegraph rings + anime aura VFX + camera micro-shake.
   - **Obby / Parkour Tower:** 15–30+ color-coded rising biome stages, checkpoints with DataStore save, moving/spinning/conveyor/jump pads, stage bar & speedrun timer.
   - **Horror / Escape:** Atmospheric `HorrorFog` lighting, multi-room interior, Flashlight (`F`) + Sprint (`Shift`) stamina, key/fuse puzzles, 4-state `PathfindingService` AI monster (`Patrol -> Investigate -> Chase -> Attack`) + line-of-sight raycast.
   - **RPG / Dungeon:** Village hub + Blacksmith + Quest NPCs -> Enemy zones -> Boss Arena, weapons/skills/HP/Mana/XP, glowing rarity loot drops.
   - **FPS / Wave Defense:** Symmetrical cover arena, server raycast gunplay (`1.8x` headshot, recoil, reload `R`, tracers), wave manager & killfeed.
   - **RNG / Party Minigames:** Scenic hub island, weighted luck roll engine (auto-roll, luck potions, rare cutscenes, equipable 3D auras) or Intermission -> Map Vote -> Round loop.

---

## SECTION 4 — WORLD SPATIAL ENGINEERING, LIGHTING & RUNTIME VFX

Use these production Luau utilities in `Edit` mode (`Spatial`, `Lighting`) and on Client/Server (`VFX`) so every game world has **zero overlapping parts, zero floating models, zero Z-fighting, and vibrant atmospheric lighting**.

### 4.1 Spatial Rules & `Spatial` Engine (`ReplicatedStorage/Shared/Spatial`)
- **Ground Reference (`GROUND_Y`):** Establish exact `GROUND_Y = 0` (or measure `baseplate.Position.Y + baseplate.Size.Y * 0.5`).
- **Anti-Z-Fighting:** Never share coplanar Y planes! Elevate walkways (`+0.06`), stone curbs (`+0.11`), and floor rings (`+0.04`).
- **Walkability Clearances:** Main paths `>= 18–24 studs`; doorways/arches `>= 8W × 10H`; stations `>= 10 studs` apart; tycoon plots `>= 8–10 studs` apart; `SpawnLocation` clear radius `>= 14 studs`.
- **Natural Perimeter Framing:** Frame maps with `workspace.Terrain` stepped hills/water + imported Blender trees/rocks/fences so the player never stares off an empty baseplate cliff.

```luau
--!strict
-- GambiarraApi Spatial Engine (Undoable / Ground-Snapped / Zero-Overlap Auditor)
local ChangeHistoryService = game:GetService("ChangeHistoryService")
local Spatial = {}

function Spatial.transaction(label: string, fn: () -> ())
	local rec = ChangeHistoryService:TryBeginRecording(label)
	local ok, err = pcall(fn)
	if rec then
		ChangeHistoryService:FinishRecording(rec, if ok then Enum.FinishRecordingOperation.Commit else Enum.FinishRecordingOperation.Cancel)
	end
	if not ok then error(err) end
end

function Spatial.resetFolder(parent: Instance, name: string): Folder
	local old = parent:FindFirstChild(name); if old then old:Destroy() end
	local f = Instance.new("Folder"); f.Name, f.Parent = name, parent
	return f
end

function Spatial.part(p: { Name: string?, Size: Vector3, CFrame: CFrame, Color: Color3?, Material: Enum.Material?, Anchored: boolean?, CanCollide: boolean?, CanQuery: boolean?, CanTouch: boolean?, Transparency: number?, Shape: Enum.PartType?, TopSurface: Enum.SurfaceType?, CastShadow: boolean?, Parent: Instance }): Part
	local o = Instance.new("Part")
	o.Name, o.Size, o.CFrame = p.Name or "Part", p.Size, p.CFrame
	o.Color, o.Material = p.Color or Color3.fromRGB(215, 215, 215), p.Material or Enum.Material.SmoothPlastic
	o.Anchored = if p.Anchored ~= nil then p.Anchored else true
	o.CanCollide = if p.CanCollide ~= nil then p.CanCollide else true
	o.CanQuery = if p.CanQuery ~= nil then p.CanQuery else o.CanCollide
	o.CanTouch = if p.CanTouch ~= nil then p.CanTouch else o.CanCollide
	o.Transparency, o.Shape = p.Transparency or 0, p.Shape or Enum.PartType.Block
	o.TopSurface, o.BottomSurface = p.TopSurface or Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
	o.CastShadow = if p.CastShadow ~= nil then p.CastShadow else true
	o.Parent = p.Parent
	return o
end

function Spatial.placeModelOnY(model: Model, x: number, groundY: number, z: number, yawDeg: number?)
	local cf, size = model:GetBoundingBox()
	local pivotOffset = model:GetPivot().Position - cf.Position
	model:PivotTo(CFrame.new(Vector3.new(x, groundY + size.Y * 0.5, z) + pivotOffset) * CFrame.Angles(0, math.rad(yawDeg or 0), 0))
	local cf2, size2 = model:GetBoundingBox()
	local dy = groundY - (cf2.Position.Y - size2.Y * 0.5)
	if math.abs(dy) > 0.001 then model:PivotTo(model:GetPivot() + Vector3.new(0, dy, 0)) end
end

function Spatial.buildPavedPath(parent: Instance, startPos: Vector3, endPos: Vector3, width: number, groundY: number, pathColor: Color3, curbColor: Color3): Model
	local m = Instance.new("Model"); m.Name, m.Parent = "PavedPath", parent
	local delta = Vector3.new(endPos.X - startPos.X, 0, endPos.Z - startPos.Z)
	local len = delta.Magnitude
	if len < 0.5 then return m end
	local mid = Vector3.new((startPos.X + endPos.X) * 0.5, groundY, (startPos.Z + endPos.Z) * 0.5)
	local dirCF = CFrame.lookAt(mid, Vector3.new(endPos.X, groundY, endPos.Z))
	Spatial.part({ Name = "PathSlab", Size = Vector3.new(width, 0.12, len), CFrame = dirCF * CFrame.new(0, 0.06, 0), Color = pathColor, Material = Enum.Material.Cobblestone, Parent = m })
	for _, side in ipairs({ -1, 1 }) do
		Spatial.part({ Name = if side < 0 then "CurbL" else "CurbR", Size = Vector3.new(0.65, 0.22, len), CFrame = dirCF * CFrame.new(side * (width * 0.5 + 0.325), 0.11, 0), Color = curbColor, Material = Enum.Material.Concrete, CanCollide = false, Parent = m })
	end
	return m
end

function Spatial.auditWorld(worldRoot: Instance, groundY: number)
	local report, parts, seen = {}, {}, {}
	local overlaps, floating, unanchored, spawnBlocked = 0, 0, 0, 0
	for _, d in ipairs(worldRoot:GetDescendants()) do
		if d:IsA("BasePart") then
			if not d.Anchored then unanchored += 1; table.insert(report, "[UNANCHORED] " .. d:GetFullName()) end
			if d.CanCollide and d.Transparency < 0.95 and d.Name ~= "FloorTile" and d.Name ~= "BaseFloor" and d.Name ~= "PathSlab" then table.insert(parts, d) end
		end
	end
	local params = OverlapParams.new()
	params.FilterType, params.FilterDescendantsInstances = Enum.RaycastFilterType.Include, { worldRoot }
	for _, part in ipairs(parts) do
		local shrink = Vector3.new(math.max(0.05, part.Size.X - 0.18), math.max(0.05, part.Size.Y - 0.18), math.max(0.05, part.Size.Z - 0.18))
		for _, hit in ipairs(workspace:GetPartBoundsInBox(part.CFrame, shrink, params)) do
			if hit ~= part and hit.CanCollide and hit.Transparency < 0.95 and hit.Parent ~= part.Parent and hit.Name ~= "FloorTile" and hit.Name ~= "BaseFloor" and hit.Name ~= "PathSlab" then
				local a, b = part:GetFullName(), hit:GetFullName()
				local key = if a < b then a .. "|" .. b else b .. "|" .. a
				if not seen[key] then seen[key] = true; overlaps += 1; table.insert(report, "[OVERLAP] " .. a .. " <-> " .. b) end
			end
		end
	end
	for _, m in ipairs(worldRoot:GetChildren()) do
		if m:IsA("Model") and not m:GetAttribute("AllowFloating") then
			local cf, size = m:GetBoundingBox()
			local bottomY = cf.Position.Y - size.Y * 0.5
			if bottomY > groundY + 0.18 or bottomY < groundY - 0.35 then
				floating += 1; table.insert(report, string.format("[GROUND_MISMATCH] %s bottomY=%.2f expected=%.2f", m.Name, bottomY, groundY))
			end
		end
	end
	local spawn = workspace:FindFirstChildWhichIsA("SpawnLocation", true)
	if spawn then
		for _, h in ipairs(workspace:GetPartBoundsInBox(spawn.CFrame * CFrame.new(0, 4.5, 0), Vector3.new(10, 7, 10), params)) do
			if h ~= spawn and h.CanCollide and h.Name ~= "FloorTile" and h.Name ~= "BaseFloor" and h.Name ~= "PathSlab" then
				spawnBlocked += 1; table.insert(report, "[SPAWN_BLOCKED] " .. h:GetFullName())
			end
		end
	end
	return { overlaps = overlaps, floating = floating, unanchored = unanchored, spawnBlocked = spawnBlocked, report = report }
end

return Spatial
```

### 4.2 Vibrant Lighting Setup (Run strictly in `Edit` mode!)
Apply bright, punchy daylight (`ClockTime = 13.5`, `Brightness = 2.6`, `Atmosphere` sky blue tint, `BloomEffect` intensity `0.30`, `ColorCorrectionEffect` `Saturation = 0.16`, `Contrast = 0.06`) for simulators/tycoons/islands, or switch cleanly to `GoldenSunset`, `CosmicArena`, `HorrorFog`, or `CyberNeon` matching the theme. Wrap `Lighting.Technology = Enum.Technology.Future` in `pcall` ONLY during `Edit` mode (NEVER inside runtime scripts!).

### 4.3 Essential Runtime VFX Helpers
Keep `ParticleEmitter.Rate <= 25`, `PointLight.Shadows = false` on decorative lights, and cull distant VFX `> 160 studs` on the Client:
- **Floating World Gain Popups (`+$452K`):** Non-collidable `BillboardGui` (`UDim2.fromScale(3.6, 1.15)`) tweened smoothly upward `+4.2` studs with fade-out and `Debris:AddItem(p, 0.9)`.
- **Boss / Hazard Telegraph Rings:** Ground flat Neon cylinder (`Y + 0.06`) expanding smoothly before impact.
- **Client Camera Micro-Shake:** Short decaying `RenderStepped` camera offset on heavy hits, crits, and Rebirth blasts!
- **3-Ring Anime Auras:** Orbiting `Beam` rings (`CurveSize = 4/3 * R`) + upward `Squash` `ParticleEmitter` + pulsing `Highlight` + soft `PointLight`.

---

## SECTION 5 — PRODUCTION LUAU `--!strict` ARCHITECTURE & CORE SYSTEMS

### 5.1 Clean Folder Architecture (NEVER Dump Loose Scripts in `Workspace`!)
```
ReplicatedStorage/
├── Shared/         -> GameConfig, Remotes (RemoteEvent + UnreliableRemoteEvent), Spatial, Maid
├── BlenderAssets/  -> Real imported Blender 3D master Models/MeshParts
├── GambiarraSlopUI -> (from UI specialist skill)
├── GambiarraAudio  -> (from Audio specialist skill)
└── GameIcons       -> Cached uploaded cartoon UI icon AssetIds

ServerScriptService/
├── ServerBootstrap.server.luau  -> Deterministic 2-phase Init() -> Start() loader
└── Services/
    ├── DataService.luau         -> UpdateAsync + BindToClose + Studio offline fallback + Offline Earnings
    ├── EconomyService.luau      -> Zero-trust currency, upgrades, friend boost, daily/free rewards
    ├── ProgressionService.luau  -> XP, Levels, Zones, Rebirth multipliers, Quests
    └── FeatureServices...       -> PetService / TycoonService / CombatService / RollService / MonsterAI

StarterPlayer/StarterPlayerScripts/
├── ClientBootstrap.client.luau  -> Initializes Audio -> UI -> Controllers in strict order
└── Controllers/
    ├── HUDController.luau       -> Wires GambiarraSlopUI + GambiarraAudio + Tutorial Guides
    ├── VFXController.luau       -> Listens to UnreliableRemoteEvent for popups, sparks, flying coins, shake
    └── FeatureControllers...    -> PetOrbitController / CombatInputController / ZoneMusicController
```

### 5.2 Core Reusable `--!strict` Building Blocks

```luau
--!strict
-- 1) Deterministic 2-Phase ServerBootstrap (Zero Race Conditions!)
local ServicesFolder = script.Parent:WaitForChild("Services")
local loaded = {}
for _, mod in ipairs(ServicesFolder:GetChildren()) do
	if mod:IsA("ModuleScript") then
		loaded[mod.Name] = require(mod)
	end
end
for _, svc in pairs(loaded) do if type(svc.Init) == "function" then svc.Init(loaded) end end
for _, svc in pairs(loaded) do if type(svc.Start) == "function" then task.spawn(svc.Start) end end

-- 2) Maid Cleanup Utility (Zero Memory Leaks!)
local Maid = {}; Maid.__index = Maid
export type MaidTask = RBXScriptConnection | Instance | () -> () | thread
export type Maid = typeof(setmetatable({ _tasks = {} :: { MaidTask } }, Maid))
function Maid.new(): Maid return setmetatable({ _tasks = {} }, Maid) end
function Maid.Give(self: Maid, item: MaidTask): MaidTask table.insert(self._tasks, item); return item end
function Maid.Clean(self: Maid)
	for i = #self._tasks, 1, -1 do
		local t = self._tasks[i]; self._tasks[i] = nil
		if typeof(t) == "RBXScriptConnection" then t:Disconnect()
		elseif typeof(t) == "Instance" then t:Destroy()
		elseif typeof(t) == "function" then pcall(t)
		elseif typeof(t) == "thread" then pcall(task.cancel, t) end
	end
end

-- 3) Hardened DataStore Loader/Saver (UpdateAsync + Studio Offline Fallback + BindToClose)
local DataStoreService = game:GetService("DataStoreService")
local RunService = game:GetService("RunService")
local store: DataStore? = nil
do
	local ok, res = pcall(function() return DataStoreService:GetDataStore("GambiarraGame_v1") end)
	if ok then store = res else warn("[DataService] API Services disabled in Studio — running safe memory fallback.") end
end

local function loadProfile(userId: number, makeDefault: () -> { [string]: any }): { [string]: any }
	local profile = makeDefault()
	if not store then return profile end
	for attempt = 1, 3 do
		local ok, saved = pcall(function() return (store :: DataStore):GetAsync("p_" .. userId) end)
		if ok then
			if type(saved) == "table" then for k, v in pairs(saved) do profile[k] = v end end
			return profile
		end
		if RunService:IsStudio() then store = nil; return profile end
		task.wait(attempt * 1.5)
	end
	return profile
end

local function saveProfile(userId: number, profile: { [string]: any })
	if not store then return end
	profile.LastSeen = os.time()
	pcall(function() (store :: DataStore):UpdateAsync("p_" .. userId, function() return profile end) end)
end

-- 4) Zero-Trust Server Remote Validator (Use on EVERY OnServerEvent!)
local cooldowns: { [Player]: { [string]: number } } = {}
local function allowAction(player: Player, key: string, minDelaySec: number): boolean
	local map = cooldowns[player]
	if not map then map = {}; cooldowns[player] = map end
	local now = os.clock()
	if map[key] and (now - map[key]) < minDelaySec then return false end
	map[key] = now
	return true
end
local function isValidPositiveInt(v: any, maxVal: number): boolean
	return type(v) == "number" and v == v and v >= 1 and v <= maxVal and math.floor(v) == v
end

-- 5) Weighted Luck / Egg Hatch / RNG Roll Engine
local function rollWeighted<T>(entries: { { item: T, weight: number } }, luckMultiplier: number?): T
	local luck = math.max(1, luckMultiplier or 1)
	local total = 0
	local adjusted = {}
	for i, e in ipairs(entries) do
		-- Rare low-weight items benefit more from luck multipliers!
		local w = if e.weight < 20 then e.weight * luck else e.weight
		adjusted[i] = w
		total += w
	end
	local pick = math.random() * total
	local acc = 0
	for i, w in ipairs(adjusted) do
		acc += w
		if pick <= acc then return entries[i].item end
	end
	return entries[#entries].item
end

-- 6) Client Smooth 3D Orbiting Pet Formation (RenderStepped — 0 Server Bandwidth!)
local function updatePetOrbit(dt: number, elapsed: number, rootPart: BasePart, pets: { Model })
	local n = #pets
	if n == 0 then return end
	local alpha = math.clamp(dt * 10, 0, 1)
	for i, pet in ipairs(pets) do
		if pet.Parent then
			local spread = if n == 1 then 0 else ((i - 1) / (n - 1) - 0.5) * math.rad(110)
			local dist = 4.6 + math.floor((i - 1) / 3) * 2.2
			local bob = math.sin(elapsed * 4.5 + i * 1.3) * 0.45
			pet:PivotTo(pet:GetPivot():Lerp(rootPart.CFrame * CFrame.new(math.sin(spread) * dist, 0.8 + bob, math.cos(spread) * dist), alpha))
		end
	end
end

-- 7) Server Authoritative Spatial Melee Hitbox + ApplyImpulse Knockback
local function meleeBoxHit(attacker: Player, boxCF: CFrame, boxSize: Vector3, damage: number, knockback: number)
	local char = attacker.Character
	if not char then return {} end
	local params = OverlapParams.new()
	params.FilterType, params.FilterDescendantsInstances = Enum.RaycastFilterType.Exclude, { char }
	local hitMap: { [Humanoid]: boolean } = {}
	local victims = {}
	for _, part in ipairs(workspace:GetPartBoundsInBox(boxCF, boxSize, params)) do
		local m = part:FindFirstAncestorOfClass("Model")
		local hum = m and m:FindFirstChildOfClass("Humanoid")
		local hrp = m and m:FindFirstChild("HumanoidRootPart") :: BasePart?
		if hum and hum.Health > 0 and hrp and not hitMap[hum] then
			hitMap[hum] = true
			hum:TakeDamage(damage)
			local flat = Vector3.new(hrp.Position.X - boxCF.Position.X, 0, hrp.Position.Z - boxCF.Position.Z)
			local dir = if flat.Magnitude > 0.01 then flat.Unit else boxCF.LookVector
			hrp:ApplyImpulse((dir * knockback + Vector3.new(0, 24, 0)) * hrp.AssemblyMass)
			table.insert(victims, m)
		end
	end
	return victims
end
```

---

## SECTION 6 — MANDATORY 5-PHASE AUTONOMOUS VERIFICATION & SELF-HEALING QA LOOP

**NEVER declare a game or feature finished until ALL 5 phases execute and pass cleanly!**

### Phase 1 — Specialist Skill & Blender 3D Import Audit (`Edit` Mode)
1. Confirm which specialist skills (`3D`, `UI`, `Audio`) were loaded in Stage 0.
2. Run via `robloxstudio_execute_luau` (`datamodel_type = "Edit"`) to verify REAL Blender 3D models were actually imported (not abandoned on disk!):
   ```luau
   local lib = game:GetService("ReplicatedStorage"):FindFirstChild("BlenderAssets")
   local meshCount = 0
   if lib then
   	for _, d in ipairs(lib:GetDescendants()) do if d:IsA("MeshPart") then meshCount += 1 end end
   end
   print("BLENDER_ASSETS_IMPORTED_MESHPARTS:", meshCount)
   ```
   - If `meshCount == 0` when Blender assets were built: DO NOT lie! Re-run **Section 2's 4-Tier Import Ladder** (Tier 1 `open_cloud_invoke`/`upload_model` -> Tier 2 Python `.fbx` Open Cloud -> Tier 3 `EditableMesh` -> Tier 4 explicit user unblock instructions!).

### Phase 2 — World Spatial Integrity & Aerial Visual Inspection (`Edit` Mode)
1. Run `Spatial.auditWorld(workspace.GameWorld, GROUND_Y)` via `robloxstudio_execute_luau`:
   - Require **`overlaps == 0`, `floating == 0`, `unanchored == 0`, `spawnBlocked == 0`**.
2. Capture angled overview screenshots via `robloxstudio_screen_capture` to visually inspect color harmony, mesh scale, walkways, lighting, and world pills.

### Phase 3 — Solo Play Boot, Zero-Error Console & Client UI/Audio Audits
1. Call `robloxstudio_start_stop_play` to enter **Solo Play Mode** and wait ~2 seconds.
2. Call `robloxstudio_get_console_output`: require **ZERO red runtime errors** (zero `nil`, zero `Infinite yield`, zero `Failed to load sound`, zero capability/locality crashes!).
3. Run Client audits (`datamodel_type = "Client"`):
   - **UI & Billboard Audit:** Verify `ScreenInsets = CoreUISafeInsets` on HUDs (Topbar clear!), zero zero-sized frames, zero raw 4-byte `▯` tofu emojis, stud-scaled world `BillboardGui`s (`AlwaysOnTop = false`, `MaxDistance <= 60`).
   - **Audio Preload Audit:** Verify all 5 `SoundService` buses (`Master`, `BGM`, `SFX`, `UI`, `Ambience`) exist AND every registered `SoundId` loads with `IsLoaded == true and TimeLength > 0.01`!
4. Run Server audit (`datamodel_type = "Server"`): verify `Players:GetPlayers()[1]`, `leaderstats`, Services, and `Remotes`.

### Phase 4 — Real Human Gameplay Simulation (Walk, Press, Hover, Click & Assert State!)
1. **Walk & Navigate:** Call `robloxstudio_character_navigation` to walk from spawn along the tutorial chevron path to the first station, shop, and zone portal.
2. **Keyboard & Mouse Interaction:**
   - Trigger `ProximityPrompt` (`E`) / hotbar (`1`–`4`) via `robloxstudio_user_keyboard_input`.
   - Read exact button `AbsolutePosition + AbsoluteSize * 0.5` via `execute_luau` (NEVER guess coordinates from a screenshot!), then send **hover**, **click**, and **readback** in **separate tool calls** via `robloxstudio_user_mouse_input`!
3. **Assert Real Server Mutations:** Confirm currency/XP/upgrades/quests/daily claims actually mutated on Server with `0` console errors!
4. **Live Play Screenshot:** Call `robloxstudio_screen_capture` in Play Mode to verify the live HUD, glowing Neon accents, and world composition.

### Phase 5 — Clean Stop, Self-Healing Fix Loop & Honest User Delivery
1. Call `robloxstudio_start_stop_play` to **STOP Play Mode** and return cleanly to `Edit` mode.
2. If **ANY** phase found a defect (console error, overlap, floating prop, dead SoundId, tofu emoji, broken button, unimported mesh): fix it in `Edit` mode (or Blender) and re-verify until **100% PASS**!
3. Reply in the **user's language** summarizing:
   - Specialist skills discovered & activated (or improvised if missing),
   - Everything built (3D models + import status, world zones, Luau systems, UI/HUD/FX, Audio),
   - Verified 5-Phase QA test results,
   - Any **Required Manual Settings in Roblox Studio** (ONLY when truly needed: e.g., `Enable Studio Access to API Services`, `Publish to Roblox` + MCP folder permission for automatic 3D import, `Allow Mesh & Image APIs`, `Lighting.Technology = Future`, or GamePass/Product IDs).

---
*Skill `GambiarraCore` — Credited to **GambiarraApi**. Core orchestrator uniting 3D Modeling, Studded UI, Organic Dopamine Audio, and Senior Luau Engineering.*
