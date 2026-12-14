-- r6-muscle-body: turn the imported character ("Scene" from File > Import of export_vN/<name>.glb) into a RIGGED R6
-- character (user rule: always rig). Run in the Studio command bar or through the Studio MCP (execute_luau, Edit).
--   1) scale so the torso is 2 studs, apply the look (matte, no self-shadow, hair DoubleSided, tiny button = flat colour)
--   2) a standard R6 rig (Humanoid, HumanoidRootPart, 6 limbs + Motor6Ds) facing -Z, torso on the mesh torso
--   3) every MeshPart welded (WeldConstraint) to its limb: Handle/Head -> Head, Arm/Sleeve -> arm, Leg/Pants/Shoe/Hem ->
--      leg (side by position: facing -Z, his right is +X), everything else -> Torso. Limb parts hidden, meshes massless.
-- Gojo v4 (2026-11-30): limb-to-mesh offsets 0.02-0.04 studs; a test pose moved sleeves/legs/hair correctly.
-- Set NAME / PLACE_X below. For a playable avatar, copy the result into StarterPlayer as "StarterCharacter" and set
-- HumanoidRootPart.Anchored = false (ask the user first: it replaces every player's avatar).
local NAME, PLACE_X, BUTTON_RGB = "Character", 8, Color3.fromRGB(214, 168, 64)
local Players = game:GetService("Players")
local SCENE = nil   -- set to the imported model; nil = the selected model. NEVER grabs an unselected "Scene": it gets DESTROYED after rigging
local scene = SCENE or game:GetService("Selection"):Get()[1]; assert(scene and scene:IsA("Model"), "select the freshly imported model first")
local function meshes(m) local t = {} for _, d in m:GetDescendants() do if d:IsA("MeshPart") then t[#t+1] = d end end return t end
local torsoM; for _, d in meshes(scene) do if d.Name:find("Body_Torso") then torsoM = d end end
scene:ScaleTo(scene:GetScale() * (2 / torsoM.Size.Y))
for _, d in meshes(scene) do
	d.Material = Enum.Material.SmoothPlastic; d.Reflectance = 0; d.CastShadow = false
	if d.Name:find("Handle") then d.DoubleSided = true end
	if d.Name:find("Button") then d:SetAttribute("OriginalTextureID", d.TextureID); d.TextureID = ""; d.Color = BUTTON_RGB end
end
local rig = Players:CreateHumanoidModelFromDescription(Instance.new("HumanoidDescription"), Enum.HumanoidRigType.R6)
for _, c in rig:GetDescendants() do
	if c:IsA("Accessory") or c:IsA("Clothing") or c:IsA("BodyColors") or c:IsA("ShirtGraphic") or (c:IsA("Decal") and c.Name == "face") then c:Destroy() end
end
rig.Name = NAME; rig.Parent = workspace
local lv = rig.Torso.CFrame.LookVector; local yaw = math.atan2(-lv.X, -lv.Z)
rig:PivotTo(CFrame.Angles(0, -yaw, 0) * (rig:GetPivot() - rig:GetPivot().Position) + rig:GetPivot().Position)
rig:PivotTo(rig:GetPivot() + (torsoM.Position - rig.Torso.Position))
local tx = rig.Torso.Position.X
for _, d in meshes(scene) do
	local n = d.Name; local limb
	if n:find("Handle") or n:find("Hair") or n:find("Head") or n:find("Horn") then limb = rig.Head
	elseif n:find("Arm") or n:find("Sleeve") or n:find("ClawHand") then limb = (d.Position.X > tx) and rig["Right Arm"] or rig["Left Arm"]
	elseif n:find("Leg") or n:find("Pants") or n:find("Shoe") or n:find("Hem") or n:find("Boot") or n:find("Skirt") or n:find("ClawFoot") or n:find("FurHip") then limb = (d.Position.X > tx) and rig["Right Leg"] or rig["Left Leg"]
	else limb = rig.Torso end
	d.Anchored = false; d.CanCollide = false; d.CanQuery = false; d.CanTouch = false; d.Massless = true; d.Parent = rig
	local w = Instance.new("WeldConstraint"); w.Part0 = limb; w.Part1 = d; w.Parent = d
end
scene:Destroy()
for _, p in {"Head", "Torso", "Left Arm", "Right Arm", "Left Leg", "Right Leg"} do rig[p].Transparency = 1 end
rig.HumanoidRootPart.Anchored = true
rig.Humanoid.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
local cf = rig:GetBoundingBox(); local minY = math.huge
for _, d in rig:GetDescendants() do if d:IsA("MeshPart") then minY = math.min(minY, d.Position.Y - d.Size.Y / 2) end end
rig:PivotTo(rig:GetPivot() + Vector3.new(PLACE_X - cf.Position.X, 0 - minY, 0 - cf.Position.Z))
game:GetService("ChangeHistoryService"):SetWaypoint(NAME .. " imported + rigged")
print("RIGGED", rig:GetFullName())
