local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local UserInputService = game:GetService("UserInputService")
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")

local player = Players.LocalPlayer
local camera = workspace.CurrentCamera
local system = ReplicatedStorage:WaitForChild("HairSystem")
local library = system:WaitForChild("HairLibrary")
local setHair = system:WaitForChild("SetHair")
local barber = system:WaitForChild("Barber")

local BG = Color3.fromRGB(9, 9, 11)
local BONE = Color3.fromRGB(200, 192, 174)
local DIM = Color3.fromRGB(128, 122, 112)
local GOLD = Color3.fromRGB(196, 164, 104)
local HEAD = Enum.Font.Fondamento
local BODY = Enum.Font.Garamond
local VIGNETTE = "rbxassetid://128629773301432"
local GROUPS = { "All", "Coils", "Classic", "Ronin", "Crimson" }

local function tween(o, t, props, style, dir)
	local tw = TweenService:Create(o, TweenInfo.new(t, style or Enum.EasingStyle.Quint, dir or Enum.EasingDirection.Out), props)
	tw:Play()
	return tw
end

local function new(class, props, parent)
	local o = Instance.new(class)
	for k, v in props do
		o[k] = v
	end
	o.Parent = parent
	return o
end

local function stroke(parent, color, thick, transp)
	return new("UIStroke", { Color = color, Thickness = thick or 1, Transparency = transp or 0, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }, parent)
end

local function diamond(parent, pos, size, color, z)
	local d = new("Frame", {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = pos,
		Size = UDim2.fromOffset(size, size),
		Rotation = 45,
		BackgroundColor3 = BG,
		BorderSizePixel = 0,
		ZIndex = z or 5,
	}, parent)
	stroke(d, color, 1)
	new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromScale(0.4, 0.4), BackgroundColor3 = color, BorderSizePixel = 0, ZIndex = (z or 5) + 1 }, d)
	return d
end

local function ornateFrame(parent, props)
	local f = new("Frame", props, parent)
	f.BackgroundColor3 = BG
	f.BackgroundTransparency = props.BackgroundTransparency or 0.12
	f.BorderSizePixel = 0
	stroke(f, BONE, 1, 0.25)
	local inner = new("Frame", { Name = "Inner", Position = UDim2.fromOffset(6, 6), Size = UDim2.new(1, -12, 1, -12), BackgroundTransparency = 1 }, f)
	stroke(inner, BONE, 1, 0.7)
	for _, c in { Vector2.new(0, 0), Vector2.new(1, 0), Vector2.new(0, 1), Vector2.new(1, 1) } do
		diamond(f, UDim2.fromScale(c.X, c.Y), 12, BONE, 6)
	end
	return f
end

local function rule(parent, pos, width)
	local holder = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = pos, Size = UDim2.fromOffset(width, 10), BackgroundTransparency = 1 }, parent)
	for _, s in { -1, 1 } do
		local line = new("Frame", { AnchorPoint = Vector2.new(s < 0 and 1 or 0, 0.5), Position = UDim2.new(0.5, s * 10, 0.5, 0), Size = UDim2.new(0.5, -14, 0, 1), BackgroundColor3 = BONE, BorderSizePixel = 0 }, holder)
		new("UIGradient", { Transparency = NumberSequence.new(s < 0 and 1 or 0.1, s < 0 and 0.1 or 1) }, line)
	end
	diamond(holder, UDim2.fromScale(0.5, 0.5), 8, GOLD, 7)
	return holder
end

local gui = new("ScreenGui", { Name = "BarberUI", ResetOnSpawn = false, IgnoreGuiInset = true, ZIndexBehavior = Enum.ZIndexBehavior.Sibling, Enabled = false, DisplayOrder = 10 }, player:WaitForChild("PlayerGui"))
local scale = new("UIScale", {}, gui)
local function rescale()
	local v = camera.ViewportSize
	scale.Scale = math.clamp(math.min(v.X / 1920, v.Y / 1080) * 1.0, 0.45, 1.4)
end
rescale()
camera:GetPropertyChangedSignal("ViewportSize"):Connect(rescale)

local root = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1 }, gui)
local vig = new("ImageLabel", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Image = VIGNETTE, ImageColor3 = Color3.new(0, 0, 0), ImageTransparency = 1, ZIndex = 0 }, root)
local barTop = new("Frame", { Size = UDim2.new(1, 0, 0, 70), Position = UDim2.new(0, 0, 0, -70), BackgroundColor3 = Color3.new(0, 0, 0), BorderSizePixel = 0, ZIndex = 1 }, root)
local barBot = new("Frame", { AnchorPoint = Vector2.new(0, 1), Size = UDim2.new(1, 0, 0, 70), Position = UDim2.new(0, 0, 1, 70), BackgroundColor3 = Color3.new(0, 0, 0), BorderSizePixel = 0, ZIndex = 1 }, root)

local title = new("Frame", { Position = UDim2.new(0, 70, 0, 96), Size = UDim2.fromOffset(620, 120), BackgroundTransparency = 1 }, root)
local kicker = new("TextLabel", { Size = UDim2.new(1, 0, 0, 26), BackgroundTransparency = 1, Font = BODY, Text = "THE  SHEAR  &  STROP", TextSize = 22, TextColor3 = DIM, TextXAlignment = Enum.TextXAlignment.Left, TextTransparency = 1 }, title)
local heading = new("TextLabel", { Position = UDim2.fromOffset(0, 24), Size = UDim2.new(1, 0, 0, 70), BackgroundTransparency = 1, Font = HEAD, Text = "Choose Your Cut", TextSize = 64, TextColor3 = BONE, TextXAlignment = Enum.TextXAlignment.Left, TextTransparency = 1 }, title)
local underline = new("Frame", { Position = UDim2.fromOffset(2, 102), Size = UDim2.fromOffset(0, 1), BackgroundColor3 = BONE, BorderSizePixel = 0 }, title)
new("UIGradient", { Transparency = NumberSequence.new(0, 1) }, underline)

local info = new("Frame", { AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 70, 1, -110), Size = UDim2.fromOffset(560, 150), BackgroundTransparency = 1 }, root)
local infoGroup = new("TextLabel", { Size = UDim2.new(1, 0, 0, 24), BackgroundTransparency = 1, Font = BODY, Text = "", TextSize = 22, TextColor3 = GOLD, TextXAlignment = Enum.TextXAlignment.Left, TextTransparency = 1 }, info)
local infoName = new("TextLabel", { Position = UDim2.fromOffset(0, 22), Size = UDim2.new(1, 0, 0, 64), BackgroundTransparency = 1, Font = HEAD, Text = "", TextSize = 56, TextColor3 = BONE, TextXAlignment = Enum.TextXAlignment.Left, TextTransparency = 1 }, info)
local hint = new("TextLabel", { Position = UDim2.fromOffset(0, 92), Size = UDim2.new(1, 0, 0, 24), BackgroundTransparency = 1, Font = BODY, Text = "Drag to turn  ·  Scroll to lean in  ·  Q / E to browse", TextSize = 20, TextColor3 = DIM, TextXAlignment = Enum.TextXAlignment.Left, TextTransparency = 1 }, info)

local panel = ornateFrame(root, { AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, 600, 0.5, 0), Size = UDim2.fromOffset(560, 820) })
new("TextLabel", { Position = UDim2.fromOffset(0, 18), Size = UDim2.new(1, 0, 0, 44), BackgroundTransparency = 1, Font = HEAD, Text = "Barber", TextSize = 40, TextColor3 = BONE }, panel)
rule(panel, UDim2.new(0.5, 0, 0, 72), 420)

local tabs = new("Frame", { Position = UDim2.fromOffset(24, 88), Size = UDim2.new(1, -48, 0, 40), BackgroundTransparency = 1 }, panel)
new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Center, Padding = UDim.new(0, 6) }, tabs)
local tabMarker = new("Frame", { Size = UDim2.fromOffset(60, 2), Position = UDim2.fromOffset(0, 132), BackgroundColor3 = GOLD, BorderSizePixel = 0 }, panel)

local grid = new("ScrollingFrame", { Position = UDim2.fromOffset(24, 146), Size = UDim2.new(1, -48, 1, -262), BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 3, ScrollBarImageColor3 = BONE, AutomaticCanvasSize = Enum.AutomaticSize.Y, CanvasSize = UDim2.new(), ScrollingDirection = Enum.ScrollingDirection.Y }, panel)
new("UIGridLayout", { CellSize = UDim2.fromOffset(160, 186), CellPadding = UDim2.fromOffset(12, 14), HorizontalAlignment = Enum.HorizontalAlignment.Center, SortOrder = Enum.SortOrder.LayoutOrder }, grid)
new("UIPadding", { PaddingTop = UDim.new(0, 8), PaddingBottom = UDim.new(0, 8) }, grid)

local function makeButton(parent, text, primary, pos, size)
	local b = new("TextButton", { AnchorPoint = Vector2.new(0.5, 0.5), Position = pos, Size = size, BackgroundColor3 = primary and Color3.fromRGB(22, 14, 14) or BG, BorderSizePixel = 0, AutoButtonColor = false, Text = "", ClipsDescendants = true }, parent)
	local s = stroke(b, primary and GOLD or BONE, 1, 0.2)
	local inner = new("Frame", { Position = UDim2.fromOffset(4, 4), Size = UDim2.new(1, -8, 1, -8), BackgroundTransparency = 1 }, b)
	stroke(inner, primary and GOLD or BONE, 1, 0.75)
	local label = new("TextLabel", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Font = HEAD, Text = text, TextSize = primary and 32 or 26, TextColor3 = primary and GOLD or BONE, ZIndex = 3 }, b)
	local sheen = new("Frame", { Size = UDim2.new(0.35, 0, 1, 0), Position = UDim2.new(-0.4, 0, 0, 0), BackgroundColor3 = Color3.new(1, 1, 1), BackgroundTransparency = 0.88, BorderSizePixel = 0, Rotation = 0, ZIndex = 2 }, b)
	new("UIGradient", { Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.5, 0.2), NumberSequenceKeypoint.new(1, 1) }) }, sheen)
	local us = new("UIScale", {}, b)
	local dl = diamond(b, UDim2.new(0, 14, 0.5, 0), 8, primary and GOLD or BONE, 4)
	local dr = diamond(b, UDim2.new(1, -14, 0.5, 0), 8, primary and GOLD or BONE, 4)
	b.MouseEnter:Connect(function()
		tween(us, 0.25, { Scale = 1.05 })
		tween(s, 0.25, { Transparency = 0 })
		tween(label, 0.25, { TextColor3 = Color3.new(1, 0.95, 0.86) })
		tween(dl, 0.35, { Rotation = 225 })
		tween(dr, 0.35, { Rotation = -135 })
		sheen.Position = UDim2.new(-0.4, 0, 0, 0)
		tween(sheen, 0.55, { Position = UDim2.new(1.1, 0, 0, 0) }, Enum.EasingStyle.Sine)
	end)
	b.MouseLeave:Connect(function()
		tween(us, 0.25, { Scale = 1 })
		tween(s, 0.25, { Transparency = 0.2 })
		tween(label, 0.25, { TextColor3 = primary and GOLD or BONE })
		tween(dl, 0.35, { Rotation = 45 })
		tween(dr, 0.35, { Rotation = 45 })
	end)
	b.MouseButton1Down:Connect(function()
		tween(us, 0.08, { Scale = 0.96 })
	end)
	b.MouseButton1Up:Connect(function()
		tween(us, 0.2, { Scale = 1.05 }, Enum.EasingStyle.Back)
	end)
	if primary then
		task.spawn(function()
			while b.Parent do
				task.wait(2.6)
				if gui.Enabled then
					sheen.Position = UDim2.new(-0.4, 0, 0, 0)
					tween(sheen, 0.9, { Position = UDim2.new(1.1, 0, 0, 0) }, Enum.EasingStyle.Sine)
				end
			end
		end)
	end
	return b
end

local randomBtn = makeButton(panel, "Random", false, UDim2.new(0, 132, 1, -58), UDim2.fromOffset(200, 56))
local confirmBtn = makeButton(panel, "Confirm", true, UDim2.new(1, -150, 1, -58), UDim2.fromOffset(250, 62))
local toss = makeButton(info, "Toss Hair", false, UDim2.new(0, 100, 1, -4), UDim2.fromOffset(200, 50))

local entries = {}
local cards = {}
local selected = "None"
local currentGroup = "All"
local tabButtons = {}

local function headModel()
	local head = Instance.new("Part")
	head.Size = Vector3.new(2, 1, 1)
	head.Color = Color3.fromRGB(196, 160, 128)
	head.Anchored = true
	local m = Instance.new("SpecialMesh")
	m.MeshType = Enum.MeshType.Head
	m.Scale = Vector3.new(1.25, 1.25, 1.25)
	m.Parent = head
	return head
end

local function buildEntries()
	table.clear(entries)
	for _, m in library:GetChildren() do
		table.insert(entries, { id = m.Name, title = m:GetAttribute("Title") or m.Name, group = m:GetAttribute("Group") or "Classic", order = m:GetAttribute("Order") or 99, model = m })
	end
	table.sort(entries, function(a, b)
		return a.order < b.order
	end)
	table.insert(entries, 1, { id = "None", title = "Bare", group = "All", order = 0 })
end

local function setInfo(e)
	infoGroup.Text = string.upper(e.group == "All" and "Clean Shave" or e.group)
	infoName.Text = e.title
	infoName.TextTransparency = 1
	infoName.Position = UDim2.fromOffset(-20, 22)
	tween(infoName, 0.4, { TextTransparency = 0, Position = UDim2.fromOffset(0, 22) })
end

local function refreshCards()
	for id, c in cards do
		local on = id == selected
		tween(c.stroke, 0.25, { Color = on and GOLD or BONE, Transparency = on and 0 or 0.55, Thickness = on and 2 or 1 })
		c.mark.Visible = on
		tween(c.name, 0.25, { TextColor3 = on and GOLD or BONE })
	end
end

local function choose(id)
	selected = id
	for _, e in entries do
		if e.id == id then
			setInfo(e)
		end
	end
	refreshCards()
	setHair:FireServer(id)
end

local function makeCard(e, i)
	local card = new("TextButton", { LayoutOrder = i, BackgroundColor3 = Color3.fromRGB(14, 13, 14), BorderSizePixel = 0, AutoButtonColor = false, Text = "" }, grid)
	local st = stroke(card, BONE, 1, 0.55)
	local us = new("UIScale", { Scale = 1 }, card)
	local vp = new("ViewportFrame", { Position = UDim2.fromOffset(6, 6), Size = UDim2.new(1, -12, 1, -48), BackgroundColor3 = Color3.fromRGB(26, 23, 22), BorderSizePixel = 0, Ambient = Color3.fromRGB(150, 140, 130), LightColor = Color3.fromRGB(255, 236, 214), LightDirection = Vector3.new(-1, -1, -1.4) }, card)
	new("UIGradient", { Rotation = 90, Color = ColorSequence.new(Color3.fromRGB(255, 255, 255), Color3.fromRGB(120, 110, 104)) }, vp)
	local vcam = new("Camera", { FieldOfView = 30 }, vp)
	vp.CurrentCamera = vcam
	local head = headModel()
	head.CFrame = CFrame.new()
	head.Parent = vp
	local low = -0.9
	if e.model then
		local m = e.model:Clone()
		for _, p in m:GetDescendants() do
			if p:IsA("BasePart") then
				p.Anchored = true
				p.CFrame = p:GetAttribute("HeadOffset") or CFrame.identity
				low = math.min(low, p.Position.Y - p.Size.Y / 2)
			end
		end
		m.Parent = vp
	end
	local span = math.clamp(-low, 0.9, 2.6)
	local target = Vector3.new(0, 0.55 - span * 0.35, 0)
	vcam.CFrame = CFrame.lookAt(target + Vector3.new(3.4, 1.6, -4.6).Unit * (5.8 + span * 1.6), target)
	local name = new("TextLabel", { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -8), Size = UDim2.new(1, -10, 0, 30), BackgroundTransparency = 1, Font = BODY, Text = e.title, TextSize = 22, TextColor3 = BONE, TextTruncate = Enum.TextTruncate.AtEnd }, card)
	local mark = diamond(card, UDim2.new(0.5, 0, 0, 6), 12, GOLD, 8)
	mark.Visible = false
	card.MouseEnter:Connect(function()
		tween(us, 0.2, { Scale = 1.06 })
		if e.id ~= selected then
			tween(st, 0.2, { Transparency = 0.1 })
		end
		tween(vcam, 0.6, { CFrame = CFrame.lookAt(target + Vector3.new(4.6, 1.4, -2.8).Unit * (5.8 + span * 1.6), target) })
	end)
	card.MouseLeave:Connect(function()
		tween(us, 0.2, { Scale = 1 })
		if e.id ~= selected then
			tween(st, 0.2, { Transparency = 0.55 })
		end
		tween(vcam, 0.6, { CFrame = CFrame.lookAt(target + Vector3.new(3.4, 1.6, -4.6).Unit * (5.8 + span * 1.6), target) })
	end)
	card.MouseButton1Click:Connect(function()
		tween(us, 0.08, { Scale = 0.95 }).Completed:Wait()
		tween(us, 0.25, { Scale = 1.06 }, Enum.EasingStyle.Back)
		choose(e.id)
	end)
	cards[e.id] = { card = card, stroke = st, name = name, mark = mark, group = e.group, scale = us }
end

local function filter(group)
	currentGroup = group
	local i = 0
	for _, e in entries do
		local c = cards[e.id]
		if c then
			local show = group == "All" or e.group == group or e.id == "None"
			c.card.Visible = show
			if show then
				i += 1
				c.scale.Scale = 0.85
				task.delay(i * 0.025, function()
					tween(c.scale, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
				end)
			end
		end
	end
	for g, b in tabButtons do
		tween(b, 0.25, { TextColor3 = g == group and GOLD or DIM })
		if g == group then
			local x = (b.AbsolutePosition.X - tabs.AbsolutePosition.X) / scale.Scale + 24
			tween(tabMarker, 0.35, { Position = UDim2.fromOffset(x + 8, 132), Size = UDim2.fromOffset(b.AbsoluteSize.X / scale.Scale - 16, 2) })
		end
	end
end

for i, g in GROUPS do
	local b = new("TextButton", { LayoutOrder = i, AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 36), BackgroundTransparency = 1, Font = BODY, Text = "  " .. g .. "  ", TextSize = 24, TextColor3 = DIM, AutoButtonColor = false }, tabs)
	b.MouseButton1Click:Connect(function()
		filter(g)
	end)
	b.MouseEnter:Connect(function()
		if g ~= currentGroup then
			tween(b, 0.2, { TextColor3 = BONE })
		end
	end)
	b.MouseLeave:Connect(function()
		if g ~= currentGroup then
			tween(b, 0.2, { TextColor3 = DIM })
		end
	end)
	tabButtons[g] = b
end

local function rebuild()
	for _, c in cards do
		c.card:Destroy()
	end
	table.clear(cards)
	buildEntries()
	for i, e in entries do
		makeCard(e, i)
	end
	refreshCards()
end

local grade, dof, saved
local function moodOn()
	saved = { Ambient = Lighting.Ambient, OutdoorAmbient = Lighting.OutdoorAmbient, Brightness = Lighting.Brightness, ExposureCompensation = Lighting.ExposureCompensation }
	grade = new("ColorCorrectionEffect", { Name = "BarberGrade", Contrast = 0, Saturation = 0, TintColor = Color3.new(1, 1, 1) }, Lighting)
	dof = new("DepthOfFieldEffect", { Name = "BarberDOF", FarIntensity = 0, FocusDistance = 6, InFocusRadius = 4, NearIntensity = 0 }, Lighting)
	tween(grade, 1.2, { Contrast = 0.14, Saturation = -0.18, TintColor = Color3.fromRGB(255, 236, 218), Brightness = -0.04 })
	tween(dof, 1.2, { FarIntensity = 0.55 })
	tween(Lighting, 1.2, { Ambient = Color3.fromRGB(34, 30, 28), OutdoorAmbient = Color3.fromRGB(44, 40, 38), Brightness = 1, ExposureCompensation = -0.15 })
end

local function moodOff()
	if saved then
		tween(Lighting, 0.8, saved)
	end
	for _, e in { grade, dof } do
		if e then
			local t = tween(e, 0.8, e:IsA("ColorCorrectionEffect") and { Contrast = 0, Saturation = 0, TintColor = Color3.new(1, 1, 1), Brightness = 0 } or { FarIntensity = 0 })
			t.Completed:Connect(function()
				e:Destroy()
			end)
		end
	end
end

local open = false
local yaw, pitch, dist = 0, 0.06, 6.5
local dragging = false
local camConn
local hidden = {}

local function setOthersHidden(on)
	for _, p in Players:GetPlayers() do
		if p ~= player and p.Character then
			for _, d in p.Character:GetDescendants() do
				if d:IsA("BasePart") or d:IsA("Decal") then
					if on then
						hidden[d] = true
						d.LocalTransparencyModifier = 1
					elseif hidden[d] then
						d.LocalTransparencyModifier = 0
					end
				end
			end
		end
	end
	if not on then
		table.clear(hidden)
	end
end

local function headPos()
	local ch = player.Character
	local h = ch and ch:FindFirstChild("Head")
	return h and h.Position or Vector3.zero, h
end

local smoothCF
local function cameraStep(dt)
	local hp, head = headPos()
	if not head then
		return
	end
	local facing = head.CFrame.LookVector * Vector3.new(1, 0, 1)
	if facing.Magnitude < 0.1 then
		facing = Vector3.new(0, 0, -1)
	end
	local base = CFrame.lookAt(hp, hp + facing.Unit)
	local orbit = base * CFrame.Angles(0, yaw, 0) * CFrame.Angles(-pitch, 0, 0)
	local pos = (orbit * CFrame.new(0, 0, -dist)).Position + Vector3.new(0, 0.35, 0)
	local target = CFrame.lookAt(pos, hp + Vector3.new(0, -0.15, 0)) * CFrame.new(1.35, 0, 0)
	smoothCF = smoothCF and smoothCF:Lerp(target, math.min(1, dt * 8)) or target
	camera.CFrame = smoothCF
end

local function openMenu(current)
	if open then
		return
	end
	open = true
	selected = current or "None"
	rebuild()
	gui.Enabled = true
	yaw, pitch, dist = 0, 0.06, 6.5
	smoothCF = nil
	camera.CameraType = Enum.CameraType.Scriptable
	camConn = RunService.RenderStepped:Connect(cameraStep)
	setOthersHidden(true)
	moodOn()
	tween(barTop, 0.6, { Position = UDim2.new(0, 0, 0, 0) })
	tween(barBot, 0.6, { Position = UDim2.new(0, 0, 1, 0) })
	tween(vig, 1, { ImageTransparency = 0.15 })
	task.delay(0.15, function()
		tween(panel, 0.7, { Position = UDim2.new(1, -60, 0.5, 0) })
	end)
	task.delay(0.3, function()
		tween(kicker, 0.6, { TextTransparency = 0 })
		tween(heading, 0.8, { TextTransparency = 0 })
		tween(underline, 0.9, { Size = UDim2.fromOffset(460, 1) })
		tween(infoGroup, 0.6, { TextTransparency = 0 })
		tween(hint, 0.6, { TextTransparency = 0.2 })
	end)
	task.delay(0.5, function()
		filter("All")
		for _, e in entries do
			if e.id == selected then
				setInfo(e)
			end
		end
	end)
end

local function closeMenu()
	if not open then
		return
	end
	open = false
	tween(panel, 0.5, { Position = UDim2.new(1, 600, 0.5, 0) }, Enum.EasingStyle.Quint, Enum.EasingDirection.In)
	for _, t in { kicker, heading, infoGroup, infoName, hint } do
		tween(t, 0.4, { TextTransparency = 1 })
	end
	tween(underline, 0.4, { Size = UDim2.fromOffset(0, 1) })
	tween(vig, 0.6, { ImageTransparency = 1 })
	tween(barTop, 0.6, { Position = UDim2.new(0, 0, 0, -70) })
	tween(barBot, 0.6, { Position = UDim2.new(0, 0, 1, 70) })
	moodOff()
	setOthersHidden(false)
	task.delay(0.6, function()
		if camConn then
			camConn:Disconnect()
			camConn = nil
		end
		camera.CameraType = Enum.CameraType.Custom
		gui.Enabled = false
		barber:FireServer("done")
	end)
end

confirmBtn.MouseButton1Click:Connect(closeMenu)
randomBtn.MouseButton1Click:Connect(function()
	local pool = {}
	for _, e in entries do
		if e.id ~= "None" and e.id ~= selected and (currentGroup == "All" or e.group == currentGroup) then
			table.insert(pool, e.id)
		end
	end
	if #pool > 0 then
		choose(pool[math.random(#pool)])
	end
end)
toss.MouseButton1Click:Connect(function()
	local ch = player.Character
	local hair = ch and ch:FindFirstChild("BarberHair")
	if hair then
		local dir = Vector3.new(math.random() - 0.5, 0.9, math.random() - 0.5).Unit * 40
		for _, p in hair:GetChildren() do
			if p:IsA("BasePart") then
				p:SetAttribute("HairKick", dir)
			end
		end
	end
end)

UserInputService.InputBegan:Connect(function(input, processed)
	if not open then
		return
	end
	if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
		if not processed then
			dragging = true
		end
	elseif input.KeyCode == Enum.KeyCode.Q or input.KeyCode == Enum.KeyCode.E then
		local list = {}
		for _, e in entries do
			if currentGroup == "All" or e.group == currentGroup or e.id == "None" then
				table.insert(list, e.id)
			end
		end
		local at = table.find(list, selected) or 1
		at += input.KeyCode == Enum.KeyCode.E and 1 or -1
		if at < 1 then
			at = #list
		elseif at > #list then
			at = 1
		end
		choose(list[at])
	end
end)
UserInputService.InputEnded:Connect(function(input)
	if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
		dragging = false
	end
end)
UserInputService.InputChanged:Connect(function(input, processed)
	if not open then
		return
	end
	if dragging and (input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch) then
		yaw -= input.Delta.X * 0.008
		pitch = math.clamp(pitch + input.Delta.Y * 0.004, -0.35, 0.6)
	elseif input.UserInputType == Enum.UserInputType.MouseWheel and not processed then
		dist = math.clamp(dist - input.Position.Z * 0.6, 3.6, 10)
	end
end)

barber.OnClientEvent:Connect(function(action, current)
	if action == "open" then
		openMenu(current)
	end
end)

library.ChildAdded:Connect(function()
	if open then
		task.defer(rebuild)
	end
end)
