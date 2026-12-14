-- ServerScriptService: relays movement effects to the other players after checking them.
-- Movement itself is client-owned physics; this script only guards the effect remote.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remote = ReplicatedStorage:WaitForChild("MovementSystem"):WaitForChild("FX")

local ALLOWED = { Dust = true, Ring = true, Burst = true, Debris = true, Afterimage = true, Trails = true, Sound = true }
local MAX_PER_SECOND = 40
local MAX_RANGE = 60
local MAX_ARGS = 6
local budgets = {}

local function validArg(value)
	local t = typeof(value)
	if t == "number" then
		return value == value and math.abs(value) < 1000
	elseif t == "string" then
		return #value <= 32
	end
	return t == "boolean" or t == "Vector3" or t == "CFrame" or t == "Color3" or t == "nil"
end

remote.OnServerEvent:Connect(function(player, name, first, ...)
	if typeof(name) ~= "string" or not ALLOWED[name] then
		return
	end
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart")
	if not root then
		return
	end

	local now = os.clock()
	local budget = budgets[player]
	if not budget or now - budget.start >= 1 then
		budget = { start = now, count = 0 }
		budgets[player] = budget
	end
	budget.count += 1
	if budget.count > MAX_PER_SECOND then
		return
	end

	-- The first argument anchors the effect: a point near the sender, or the sender's own character.
	local kind = typeof(first)
	if kind == "Vector3" then
		if (first - root.Position).Magnitude > MAX_RANGE then
			return
		end
	elseif kind == "CFrame" then
		if (first.Position - root.Position).Magnitude > MAX_RANGE then
			return
		end
	elseif first ~= character then
		return
	end
	local rest = table.pack(...)
	if rest.n > MAX_ARGS then
		return
	end
	for i = 1, rest.n do
		if not validArg(rest[i]) then
			return
		end
	end

	for _, other in ipairs(Players:GetPlayers()) do
		if other ~= player then
			remote:FireClient(other, name, first, table.unpack(rest, 1, rest.n))
		end
	end
end)

Players.PlayerRemoving:Connect(function(player)
	budgets[player] = nil
end)
