local ReplicatedStorage = game:GetService("ReplicatedStorage")

local TITLES = {
	H01 = "Twist Fade", H02 = "High Top Fade", H03 = "Cloud Afro", H04 = "Long Locs", H05 = "Box Braids",
	H06 = "Textured Quiff", H07 = "Wolf Cut", H08 = "Undercut Sweep", H09 = "Modern Mullet", H10 = "Curtain Bangs",
	H11 = "Fan Ponytail", H12 = "High Ponytail", H13 = "Low Braid", H14 = "Half-Up Spikes", H15 = "Wild Mane",
	H16 = "Emo Sweep", H17 = "Wild Curls", H18 = "Side Shave", H19 = "Porcupine", H20 = "Banded Bob",
}
local GROUPS = { "Coils", "Classic", "Ronin", "Crimson" }
local STIFF = { crown = 1.4, quiffR = 1.3, quiffC = 1.3, quiffL = 1.3, ponyTop = 1.3, fan = 1.2 }

local Tool = {}

local function rootFor(scope, key)
	for _, d in scope:GetDescendants() do
		if d:IsA("Bone") and d.Name == key .. "_Root" then
			return d
		end
	end
	return nil
end

local function tuning(key, chain)
	if key == "H02" or key == "H03" then
		return 1.6, 0.75
	end
	if key == "H01" then
		return 1.1, 1
	end
	if key == "H19" and chain:sub(1, 4) ~= "bang" then
		return 1.2, 1
	end
	return STIFF[chain] or 1, 1
end

function Tool.run(flip)
	local library = ReplicatedStorage.HairSystem.HairLibrary
	local fix = flip and CFrame.Angles(0, math.pi, 0) or CFrame.identity
	local done = {}
	local imports = {}
	for _, m in workspace:GetChildren() do
		if m:IsA("Model") and m.Name ~= "BarberShop" then
			for _, d in m:GetDescendants() do
				if d:IsA("MeshPart") and d.Name:match("^H%d%d_") then
					imports[m] = true
					break
				end
			end
		end
	end
	for m in imports do
		for _, d in m:GetDescendants() do
			if d:IsA("Animator") or d:IsA("AnimationController") then
				d:Destroy()
			end
		end
		m.PrimaryPart = nil
		local parts = {}
		for _, d in m:GetDescendants() do
			if d:IsA("MeshPart") then
				local key, kind = d.Name:match("^(H%d%d)_(%a+)")
				if key then
					parts[key] = parts[key] or {}
					parts[key][kind] = d
				end
			end
		end
		for key, set in parts do
			local hair = set.Hair
			if TITLES[key] and hair then
				local old = library:FindFirstChild(key)
				if old then
					old:Destroy()
				end
				local n = tonumber(key:sub(2))
				local entry = Instance.new("Model")
				entry.Name = key
				entry:SetAttribute("Title", TITLES[key])
				entry:SetAttribute("Group", GROUPS[math.ceil(n / 5)])
				entry:SetAttribute("Order", n)
				local root = rootFor(hair, key) or rootFor(m, key)
				local origin = root and CFrame.new(root.WorldPosition) or CFrame.identity
				if root and root.Parent ~= hair then
					local wcf = root.WorldCFrame
					root.Parent = hair
					root.CFrame = hair.CFrame:ToObjectSpace(wcf)
				end
				if root then
					for _, start in root:GetChildren() do
						if start:IsA("Bone") then
							local chain = start.Name:sub(#key + 2):gsub("%d+$", "")
							local stiff, swing = tuning(key, chain)
							start:SetAttribute("Stiff", stiff)
							start:SetAttribute("Swing", swing)
						end
					end
				end
				for kind, p in set do
					p.Name = kind
					p.Anchored = true
					p.CanCollide = false
					p.CanQuery = false
					p.CanTouch = false
					pcall(function()
						p.DoubleSided = true
					end)
					p.Material = Enum.Material.Fabric
					p:SetAttribute("HeadOffset", fix * origin:ToObjectSpace(p.CFrame))
					for _, j in p:GetChildren() do
						if j:IsA("JointInstance") then
							j:Destroy()
						end
					end
					if kind == "Hair" then
						p:SetAttribute("Skinned", true)
					elseif kind == "Fade" and p.TextureID ~= "" then
						local sa = p:FindFirstChildOfClass("SurfaceAppearance") or Instance.new("SurfaceAppearance")
						sa.ColorMap = p.TextureID
						sa.AlphaMode = Enum.AlphaMode.Transparency
						sa.Parent = p
						p.Material = Enum.Material.SmoothPlastic
						p.CastShadow = false
					end
					p.Parent = entry
				end
				entry.Parent = library
				table.insert(done, key)
			end
		end
		local leftover = false
		for _, d in m:GetDescendants() do
			if d:IsA("MeshPart") then
				leftover = true
			end
		end
		if not leftover then
			m:Destroy()
		end
	end
	table.sort(done)
	return done
end

return Tool
