local packGalleryTool = {}

function packGalleryTool.page(sourceFolder, indices, freezeAt, spacing)
	spacing = spacing or 46
	local vfx = require(game.ReplicatedStorage.CombatVfx.VfxPlayer)
	local gallery = workspace:FindFirstChild("VfxGallery")
	if not gallery then
		gallery = Instance.new("Folder")
		gallery.Name = "VfxGallery"
		gallery.Archivable = false
		gallery.Parent = workspace
	end
	for _, child in gallery:GetChildren() do
		child:Destroy()
	end
	local byIndex = {}
	for _, child in sourceFolder:GetChildren() do
		local index = child:GetAttribute("StudyIndex")
		if index then
			byIndex[index] = child
		end
	end
	local slots = {}
	local cols = math.min(#indices, 3)
	for slot, index in indices do
		local source = byIndex[index]
		if source and source:IsA("BasePart") then
			local col, row = (slot - 1) % 3, (slot - 1) // 3
			local height = #indices <= 3 and 30 or (row == 0 and 44 or 18)
			local position = Vector3.new(700 + (col - (cols - 1) / 2) * spacing, height, 400)
			local clone = source:Clone()
			clone:PivotTo(CFrame.new(position) * source.CFrame.Rotation)
			for _, object in clone:GetDescendants() do
				if object:IsA("ParticleEmitter") or object:IsA("Beam") or object:IsA("Trail") then
					object.Enabled = false
				end
				if object:IsA("BasePart") then
					object.Transparency = 1
				end
			end
			clone.Transparency = 1
			clone.Parent = gallery
			table.insert(slots, clone)
		end
	end
	task.wait(0.4)
	for _, clone in slots do
		vfx.emit(clone)
	end
	task.wait(freezeAt)
	for _, clone in slots do
		for _, object in clone:GetDescendants() do
			if object:IsA("ParticleEmitter") then
				object.TimeScale = 0
				object.Enabled = false
				object:SetAttribute("EmitCount", nil)
				object:SetAttribute("EmitDuration", nil)
			end
			if object:IsA("Beam") then
				object:SetAttribute("EmitDuration", nil)
			end
		end
	end
	return #slots
end

return packGalleryTool
