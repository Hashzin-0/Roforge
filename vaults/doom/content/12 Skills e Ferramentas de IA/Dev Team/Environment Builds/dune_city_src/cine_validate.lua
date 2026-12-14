local shots = require(game.ReplicatedStorage.DuneCineShots:Clone())
local boxes = {}
for _, p in workspace.DuneCity:GetDescendants() do
	if p:IsA("BasePart") and p.Transparency < 1 and p.Size.Magnitude > 0.8 then
		table.insert(boxes, {cf = p.CFrame, half = p.Size / 2, name = (p:FindFirstAncestorWhichIsA("Model") or p).Name})
	end
end
local function inside(p, pad)
	for _, b in boxes do
		local l = b.cf:PointToObjectSpace(p)
		if math.abs(l.X) < b.half.X + pad and math.abs(l.Y) < b.half.Y + pad and math.abs(l.Z) < b.half.Z + pad then return b.name end
	end
end
local function ease(x) return x * x * (3 - 2 * x) end
local out = {}
for _, s in shots do
	local path, view = {}, {}
	for i = 0, 60 do
		local e = ease(i / 60)
		local p = s.p0:Lerp(s.p1, e)
		local look = (s.l0:Lerp(s.l1, e) - p).Unit
		local hit = inside(p, 0.9)
		if hit then path[hit] = true end
		local _, occ = workspace.Terrain:ReadVoxels(Region3.new(p - Vector3.one * 2, p + Vector3.one * 2):ExpandToGrid(4), 4)
		if occ[1][1][1] > 0.05 then path.TERRAIN = true end
		for d = 2, 14, 3 do
			local h = inside(p + look * d, 0)
			if h then view[h .. "@" .. d] = true break end
		end
	end
	local a, b = {}, {}
	for k in path do table.insert(a, k) end
	for k in view do table.insert(b, k) end
	table.insert(out, string.format("%s path:%s view:%s", s.name, #a == 0 and "clear" or table.concat(a, ","), #b == 0 and "clear" or table.concat(b, ",")))
end
return table.concat(out, "\n")
