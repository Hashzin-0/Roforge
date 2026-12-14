local C = {}
C.lib = game.ServerStorage.DuneAssets
C.O = Vector3.new(0, 0, 700)
C.rng = Random.new(7)
function C.r(a, b) return a + (b - a) * C.rng:NextNumber() end
function C.pick(t) return t[C.rng:NextInteger(1, #t)] end
function C.chance(p) return C.rng:NextNumber() < p end
function C.folder(parent, name)
	local f = parent:FindFirstChild(name)
	if not f then f = Instance.new("Folder") f.Name = name f.Parent = parent end
	return f
end
C.JAR = {Color3.fromRGB(140, 72, 82), Color3.fromRGB(116, 126, 140), Color3.fromRGB(140, 146, 108), Color3.fromRGB(226, 214, 190), Color3.fromRGB(196, 120, 86), Color3.fromRGB(150, 176, 180), Color3.fromRGB(110, 82, 96)}
C.CLOTH = {Color3.fromRGB(226, 212, 186), Color3.fromRGB(120, 160, 172), Color3.fromRGB(118, 150, 104), Color3.fromRGB(170, 96, 100), Color3.fromRGB(196, 146, 92), Color3.fromRGB(104, 116, 138), Color3.fromRGB(150, 110, 140), Color3.fromRGB(214, 190, 120)}
function C.tint(model, suffix, color)
	for _, p in model:GetDescendants() do
		if p:IsA("MeshPart") and p.Name:sub(-#suffix) == suffix and p.Material == Enum.Material.Fabric and p.TextureID == "" and not p:FindFirstChildOfClass("SurfaceAppearance") then
			p.Color = color
		elseif p:IsA("MeshPart") and p.Name:sub(-#suffix) == suffix then
			local sa = p:FindFirstChildOfClass("SurfaceAppearance")
			if not sa then
				sa = Instance.new("SurfaceAppearance")
				sa.ColorMap = p.TextureID
				p.TextureID = ""
				sa.Parent = p
			end
			sa.Color = color
		end
	end
end
function C.put(parent, name, cf, scale)
	local src = C.lib:FindFirstChild(name)
	if not src then warn("missing asset " .. name) return nil end
	local m = src:Clone()
	if scale and scale ~= 1 then m:ScaleTo(scale) end
	m:PivotTo(cf)
	m.Parent = parent
	return m
end
function C.at(x, z, y) return C.O + Vector3.new(x, y or 0, z) end
function C.cf(x, z, yawDeg, y) return CFrame.new(C.at(x, z, y)) * CFrame.Angles(0, math.rad(yawDeg or 0), 0) end
function C.facing(x, z, tx, tz, y)
	local p = C.at(x, z, y)
	return CFrame.lookAt(p, C.at(tx, tz, y))
end
return C
