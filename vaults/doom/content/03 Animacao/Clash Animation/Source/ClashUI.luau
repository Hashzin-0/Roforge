local TweenService = game:GetService("TweenService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ContentProvider = game:GetService("ContentProvider")
local Debris = game:GetService("Debris")

local IMAGES = {
	Count_3 = "rbxassetid://116611087453047",
	Count_2 = "rbxassetid://101018009517842",
	Count_1 = "rbxassetid://129535828014454",
	Go = "rbxassetid://93585746043733",
	Clash = "rbxassetid://104096291282639",
	Winner = "rbxassetid://117960119034003",
	Loser = "rbxassetid://106347798413172",
}
local HOLD = { Count_3 = 0.35, Count_2 = 0.35, Count_1 = 0.35, Go = 0.45, Clash = 0.6, Winner = 1.6, Loser = 1.6 }
local STUDS = { Count_3 = 7, Count_2 = 7, Count_1 = 7, Go = 9, Clash = 10, Winner = 9, Loser = 9 }

task.spawn(function()
	local list = {}
	for _, id in pairs(IMAGES) do
		local img = Instance.new("ImageLabel"); img.Image = id; table.insert(list, img)
	end
	ContentProvider:PreloadAsync(list)
end)

local function sized(w, k) return UDim2.fromScale(w * k, w * k * 270 / 480) end

local function show(state, position)
	local id = IMAGES[state]
	if not id or typeof(position) ~= "Vector3" then return end
	local anchor = Instance.new("Part")
	anchor.Anchored, anchor.CanCollide, anchor.CanQuery, anchor.CanTouch = true, false, false, false
	anchor.Transparency, anchor.Size = 1, Vector3.one * 0.1
	anchor.Position = position
	local bb = Instance.new("BillboardGui")
	bb.AlwaysOnTop, bb.LightInfluence = true, 0
	bb.Size = sized(STUDS[state], 0.2)
	bb.Adornee = anchor
	local img = Instance.new("ImageLabel")
	img.BackgroundTransparency, img.Size, img.Image = 1, UDim2.fromScale(1, 1), id
	img.ScaleType, img.ResampleMode = Enum.ScaleType.Fit, Enum.ResamplerMode.Pixelated
	img.Rotation = math.random(-8, 8)
	img.Parent = bb
	bb.Parent = anchor
	anchor.Parent = workspace
	local w = STUDS[state]
	TweenService:Create(bb, TweenInfo.new(0.14, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Size = sized(w, 1.25) }):Play()
	TweenService:Create(img, TweenInfo.new(0.22, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Rotation = 0 }):Play()
	task.delay(0.14, function()
		TweenService:Create(bb, TweenInfo.new(0.12, Enum.EasingStyle.Quad, Enum.EasingDirection.InOut), { Size = sized(w, 1) }):Play()
	end)
	task.delay(0.26 + HOLD[state], function()
		TweenService:Create(bb, TweenInfo.new(0.2, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { Size = sized(w, 0.7), StudsOffsetWorldSpace = Vector3.new(0, 1, 0) }):Play()
		TweenService:Create(img, TweenInfo.new(0.2, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { ImageTransparency = 1 }):Play()
	end)
	Debris:AddItem(anchor, 0.6 + HOLD[state])
end

ReplicatedStorage:WaitForChild("ClashUIEvent").OnClientEvent:Connect(show)
