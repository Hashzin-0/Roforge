local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local CollectionService = game:GetService("CollectionService")

local system = ReplicatedStorage:WaitForChild("HairSystem")
local library = system:WaitForChild("HairLibrary")
local setHair = system:WaitForChild("SetHair")
local barber = system:WaitForChild("Barber")

local shop = workspace:WaitForChild("BarberShop")
local chair = shop:WaitForChild("Furniture"):WaitForChild("BarberChair")
local seat = chair:WaitForChild("Seat")
local prompt = chair:WaitForChild("Cushion"):WaitForChild("BarberPrompt")
local EXIT = seat.CFrame * CFrame.new(0, 1, 9) * CFrame.Angles(0, math.pi, 0)
local SIT_OFFSET = CFrame.new(0, 1.05, 0.1)

local lastSet = {}
local inChair = {}
local seen = {}

local function stripHairAccessories(character)
	for _, acc in character:GetChildren() do
		if acc:IsA("Accessory") then
			local handle = acc:FindFirstChild("Handle")
			local onTop = handle and (handle:FindFirstChild("HairAttachment") or handle:FindFirstChild("HatAttachment"))
			if acc.AccessoryType == Enum.AccessoryType.Hair or acc.AccessoryType == Enum.AccessoryType.Hat and onTop then
				acc:Destroy()
			end
		end
	end
end

local function applyHair(character, id)
	if not character then
		return
	end
	local head = character:FindFirstChild("Head")
	if not head then
		return
	end
	local old = character:FindFirstChild("BarberHair")
	if old then
		old:Destroy()
	end
	stripHairAccessories(character)
	local template = id and library:FindFirstChild(id)
	if not template then
		return
	end
	local hair = template:Clone()
	hair.Name = "BarberHair"
	for _, p in hair:GetDescendants() do
		if p:IsA("BasePart") then
			p.Anchored = false
			p.CanCollide = false
			p.CanQuery = false
			p.CanTouch = false
			p.Massless = true
			p.CastShadow = true
			local w = Instance.new("Weld")
			w.Name = "HairWeld"
			w.Part0 = head
			w.Part1 = p
			w.C0 = p:GetAttribute("HeadOffset") or CFrame.identity
			w.Parent = p
			if p:GetAttribute("Skinned") then
				CollectionService:AddTag(p, "DynamicHair")
			end
		end
	end
	hair.Parent = character
end

local function seatInChair(player)
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart")
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if not root or not humanoid then
		return
	end
	local old = root:FindFirstChild("BarberSeatWeld")
	if old then
		old:Destroy()
	end
	root.CFrame = seat.CFrame * SIT_OFFSET
	local w = Instance.new("WeldConstraint")
	w.Name = "BarberSeatWeld"
	w.Part0 = seat
	w.Part1 = root
	w.Parent = root
	humanoid.Sit = true
	inChair[player] = true
	barber:FireClient(player, "open", player:GetAttribute("Hair"))
end

local function leaveChair(player)
	inChair[player] = nil
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart")
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if not root or not humanoid then
		return
	end
	local w = root:FindFirstChild("BarberSeatWeld")
	if w then
		w:Destroy()
	end
	humanoid.Sit = false
	root.CFrame = EXIT
	humanoid:ChangeState(Enum.HumanoidStateType.GettingUp)
end

setHair.OnServerEvent:Connect(function(player, id)
	if typeof(id) ~= "string" or #id > 16 then
		return
	end
	if id ~= "None" and not library:FindFirstChild(id) then
		return
	end
	if not inChair[player] then
		return
	end
	local now = os.clock()
	if lastSet[player] and now - lastSet[player] < 0.12 then
		return
	end
	lastSet[player] = now
	player:SetAttribute("Hair", id)
	applyHair(player.Character, id)
end)

barber.OnServerEvent:Connect(function(player, action)
	if action == "done" and inChair[player] then
		leaveChair(player)
	end
end)

prompt.Triggered:Connect(function(player)
	if not inChair[player] then
		seatInChair(player)
	end
end)

local function onCharacter(player, character)
	inChair[player] = nil
	character:WaitForChild("Head")
	character:WaitForChild("HumanoidRootPart")
	if not player:HasAppearanceLoaded() then
		player.CharacterAppearanceLoaded:Wait()
	end
	if character.Parent == nil then
		return
	end
	applyHair(character, player:GetAttribute("Hair"))
	if not seen[player] then
		seen[player] = true
		task.wait(0.4)
		seatInChair(player)
	end
end

Players.PlayerAdded:Connect(function(player)
	player.CharacterAdded:Connect(function(character)
		onCharacter(player, character)
	end)
end)

Players.PlayerRemoving:Connect(function(player)
	lastSet[player] = nil
	inChair[player] = nil
	seen[player] = nil
end)
