--!strict
-- Remotes: the one place that creates, guards and calls every RemoteEvent / RemoteFunction.
-- Server: Remotes.Server.OnEvent / OnInvoke register a remote with argument checks and a
--         per-player token-bucket rate limit. Remotes.Server.Fire / FireAll talk to clients.
-- Client: Remotes.Client.Fire / Invoke / On.
-- Typed:  Remotes.defineEvent / defineRequest / definePush give each remote a typed wrapper,
--         so a wrong argument is a type error in strict mode (see RemoteDefs in the note).
-- Remote instances live in ReplicatedStorage.Remotes and are created only by the server.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local FOLDER_NAME = "Remotes"
local CLIENT_WAIT_SECONDS = 15
local DEFAULT_RATE = 2 -- tokens added per second
local DEFAULT_BURST = 5 -- bucket size: max calls in a quick burst
local IS_SERVER = RunService:IsServer()

export type Validator = (value: any) -> boolean

export type Spec = {
	args: { Validator }, -- one validator per argument, in order; extra arguments are rejected
	rate: number?,
	burst: number?,
	unreliable: boolean?, -- true: UnreliableRemoteEvent (may drop or reorder; keep payloads under 1,000 bytes)
}

----------------------------------------------------------------------
-- Argument validators (use them in Spec.args)
----------------------------------------------------------------------

local function isFiniteNumber(value: any): boolean
	return type(value) == "number" and value == value and value ~= math.huge and value ~= -math.huge
end

local Check = {}

-- A valid UTF-8 string of at most maxLength bytes.
function Check.String(maxLength: number): Validator
	return function(value: any): boolean
		return type(value) == "string" and #value <= maxLength and utf8.len(value) ~= nil
	end
end

-- A finite number (no NaN, no inf) within [min, max].
function Check.Number(min: number, max: number): Validator
	return function(value: any): boolean
		return isFiniteNumber(value) and value >= min and value <= max
	end
end

-- A whole number within [min, max].
function Check.Integer(min: number, max: number): Validator
	return function(value: any): boolean
		return isFiniteNumber(value) and value >= min and value <= max and math.floor(value) == value
	end
end

function Check.Boolean(): Validator
	return function(value: any): boolean
		return type(value) == "boolean"
	end
end

-- One of a fixed list of strings (item keys, setting names...).
function Check.OneOf(allowed: { string }): Validator
	local set: { [string]: boolean } = {}
	for _, name in allowed do
		set[name] = true
	end
	return function(value: any): boolean
		return type(value) == "string" and set[value] == true
	end
end

-- nil, or whatever the inner validator accepts.
function Check.Optional(inner: Validator): Validator
	return function(value: any): boolean
		return value == nil or inner(value)
	end
end

-- A Vector3 with finite parts and Magnitude <= maxMagnitude (use 1.01 for a unit direction).
function Check.Vector3(maxMagnitude: number): Validator
	return function(value: any): boolean
		return typeof(value) == "Vector3"
			and isFiniteNumber(value.X)
			and isFiniteNumber(value.Y)
			and isFiniteNumber(value.Z)
			and value.Magnitude <= maxMagnitude
	end
end

-- A CFrame whose 12 components are all finite and whose position is within maxDistance of the origin.
function Check.CFrame(maxDistance: number): Validator
	return function(value: any): boolean
		if typeof(value) ~= "CFrame" then
			return false
		end
		for _, component in { value:GetComponents() } do
			if not isFiniteNumber(component) then
				return false
			end
		end
		return value.Position.Magnitude <= maxDistance
	end
end

-- An Instance of className that is inside root right now (not root itself).
-- Streamed-out or client-only instances arrive as nil and fail here, which is what you want.
function Check.InstanceOf(className: string, root: Instance): Validator
	return function(value: any): boolean
		return typeof(value) == "Instance" and value:IsA(className) and value:IsDescendantOf(root)
	end
end

-- A table with only the listed string keys; each key's validator must accept its value.
-- Wrap a field in Check.Optional to make it optional. Unknown keys reject the call.
function Check.Table(shape: { [string]: Validator }): Validator
	return function(value: any): boolean
		if type(value) ~= "table" then
			return false
		end
		for key in value do
			if type(key) ~= "string" or shape[key] == nil then
				return false
			end
		end
		for key, validator in shape do
			if not validator(value[key]) then
				return false
			end
		end
		return true
	end
end

-- An array 1..n (n <= maxLength, no holes, no other keys) where every item passes inner.
function Check.Array(inner: Validator, maxLength: number): Validator
	return function(value: any): boolean
		if type(value) ~= "table" then
			return false
		end
		local count = 0
		for key in value do
			count += 1
			if count > maxLength or type(key) ~= "number" then
				return false
			end
		end
		-- count numeric keys and each of 1..count present means the keys are exactly 1..count
		for index = 1, count do
			local item = value[index]
			if item == nil or not inner(item) then
				return false
			end
		end
		return true
	end
end

----------------------------------------------------------------------
-- Folder and instance lookup
----------------------------------------------------------------------

local cachedFolder: Folder? = nil

local function getFolder(): Folder
	if cachedFolder then
		return cachedFolder
	end
	local folder: Folder
	if IS_SERVER then
		local existing = ReplicatedStorage:FindFirstChild(FOLDER_NAME)
		if existing and existing:IsA("Folder") then
			folder = existing
		else
			folder = Instance.new("Folder")
			folder.Name = FOLDER_NAME
			folder.Parent = ReplicatedStorage
		end
	else
		local found = ReplicatedStorage:WaitForChild(FOLDER_NAME, CLIENT_WAIT_SECONDS)
		if not (found and found:IsA("Folder")) then
			error("[Remotes] ReplicatedStorage." .. FOLDER_NAME .. " not found: is the server Bootstrap running?")
		end
		folder = found
	end
	cachedFolder = folder
	return folder
end

local function serverEvent(name: string): RemoteEvent
	local folder = getFolder()
	local existing = folder:FindFirstChild(name)
	if existing then
		if existing:IsA("RemoteEvent") then
			return existing
		end
		error("[Remotes] " .. name .. " already exists as a " .. existing.ClassName)
	end
	local remote = Instance.new("RemoteEvent")
	remote.Name = name
	remote.Parent = folder
	return remote
end

local function serverUnreliable(name: string): UnreliableRemoteEvent
	local folder = getFolder()
	local existing = folder:FindFirstChild(name)
	if existing then
		if existing:IsA("UnreliableRemoteEvent") then
			return existing
		end
		error("[Remotes] " .. name .. " already exists as a " .. existing.ClassName)
	end
	local remote = Instance.new("UnreliableRemoteEvent")
	remote.Name = name
	remote.Parent = folder
	return remote
end

local function serverFunction(name: string): RemoteFunction
	local folder = getFolder()
	local existing = folder:FindFirstChild(name)
	if existing then
		if existing:IsA("RemoteFunction") then
			return existing
		end
		error("[Remotes] " .. name .. " already exists as a " .. existing.ClassName)
	end
	local remote = Instance.new("RemoteFunction")
	remote.Name = name
	remote.Parent = folder
	return remote
end

local function clientRemote(name: string): Instance
	local remote = getFolder():WaitForChild(name, CLIENT_WAIT_SECONDS)
	if not remote then
		error("[Remotes] " .. name .. " not found: register it on the server first")
	end
	return remote
end

----------------------------------------------------------------------
-- Rate limiting (server)
----------------------------------------------------------------------

type Bucket = { tokens: number, updated: number }
local buckets: { [Player]: { [string]: Bucket } } = {}

local function allow(player: Player, name: string, rate: number, burst: number): boolean
	local perPlayer = buckets[player]
	if not perPlayer then
		perPlayer = {}
		buckets[player] = perPlayer
	end
	local now = os.clock()
	local bucket = perPlayer[name]
	if not bucket then
		bucket = { tokens = burst, updated = now }
		perPlayer[name] = bucket
	end
	bucket.tokens = math.min(burst, bucket.tokens + (now - bucket.updated) * rate)
	bucket.updated = now
	if bucket.tokens < 1 then
		return false
	end
	bucket.tokens -= 1
	return true
end

local function argsValid(spec: Spec, count: number, args: { any }): boolean
	if count > #spec.args then
		return false -- extra arguments are a sign of a hand-crafted call
	end
	for index, validator in spec.args do
		if not validator(args[index]) then
			return false
		end
	end
	return true
end

local function reject(player: Player, name: string, why: string)
	if RunService:IsStudio() then
		warn(("[Remotes] rejected %s from %s: %s"):format(name, player.Name, why))
	end
end

if IS_SERVER then
	getFolder()
	Players.PlayerRemoving:Connect(function(player: Player)
		buckets[player] = nil
	end)
end

----------------------------------------------------------------------
-- Server API
----------------------------------------------------------------------

local Server = {}
local boundFunctions: { [string]: boolean } = {}

-- Client -> server event. The handler only runs for calls that pass the rate limit and checks.
-- spec.unreliable = true makes it an UnreliableRemoteEvent.
function Server.OnEvent(name: string, spec: Spec, handler: (Player, ...any) -> ()): RBXScriptConnection
	assert(IS_SERVER, "Remotes.Server is server-only")
	local rate = spec.rate or DEFAULT_RATE
	local burst = spec.burst or DEFAULT_BURST
	local function guarded(player: Player, ...: any)
		if not allow(player, name, rate, burst) then
			reject(player, name, "rate limit")
			return
		end
		if not argsValid(spec, select("#", ...), { ... }) then
			reject(player, name, "bad arguments")
			return
		end
		handler(player, ...)
	end
	if spec.unreliable then
		return serverUnreliable(name).OnServerEvent:Connect(guarded)
	end
	return serverEvent(name).OnServerEvent:Connect(guarded)
end

-- Client -> server request with a reply. Errors in the handler are caught and return nil.
function Server.OnInvoke(name: string, spec: Spec, handler: (Player, ...any) -> ...any)
	assert(IS_SERVER, "Remotes.Server is server-only")
	assert(not boundFunctions[name], "[Remotes] " .. name .. " already has a handler")
	boundFunctions[name] = true
	local remote = serverFunction(name)
	local rate = spec.rate or DEFAULT_RATE
	local burst = spec.burst or DEFAULT_BURST
	remote.OnServerInvoke = function(player: Player, ...: any): ...any
		if not allow(player, name, rate, burst) then
			reject(player, name, "rate limit")
			return nil
		end
		if not argsValid(spec, select("#", ...), { ... }) then
			reject(player, name, "bad arguments")
			return nil
		end
		local results = table.pack(pcall(handler, player, ...))
		if not results[1] then
			warn(("[Remotes] %s handler error: %s"):format(name, tostring(results[2])))
			return nil
		end
		return table.unpack(results, 2, results.n)
	end
end

-- Create a server -> client event up front so clients can connect before the first Fire.
function Server.Declare(name: string, unreliable: boolean?)
	assert(IS_SERVER, "Remotes.Server is server-only")
	if unreliable then
		serverUnreliable(name)
	else
		serverEvent(name)
	end
end

-- Fire / FireAll use whichever kind of event is declared under this name (a RemoteEvent if none yet).
function Server.Fire(name: string, player: Player, ...: any)
	assert(IS_SERVER, "Remotes.Server is server-only")
	local existing = getFolder():FindFirstChild(name)
	if existing and existing:IsA("UnreliableRemoteEvent") then
		existing:FireClient(player, ...)
	else
		serverEvent(name):FireClient(player, ...)
	end
end

function Server.FireAll(name: string, ...: any)
	assert(IS_SERVER, "Remotes.Server is server-only")
	local existing = getFolder():FindFirstChild(name)
	if existing and existing:IsA("UnreliableRemoteEvent") then
		existing:FireAllClients(...)
	else
		serverEvent(name):FireAllClients(...)
	end
end

----------------------------------------------------------------------
-- Client API
----------------------------------------------------------------------

local Client = {}

function Client.Fire(name: string, ...: any)
	assert(not IS_SERVER, "Remotes.Client is client-only")
	local remote = clientRemote(name)
	if remote:IsA("RemoteEvent") then
		remote:FireServer(...)
	elseif remote:IsA("UnreliableRemoteEvent") then
		remote:FireServer(...)
	else
		error("[Remotes] " .. name .. " is not a RemoteEvent")
	end
end

-- Returns (true, ...results) or (false, errorMessage). Never throws.
function Client.Invoke(name: string, ...: any): (boolean, ...any)
	assert(not IS_SERVER, "Remotes.Client is client-only")
	local args = table.pack(...)
	return pcall(function(): ...any
		local remote = clientRemote(name)
		if not remote:IsA("RemoteFunction") then
			error("[Remotes] " .. name .. " is not a RemoteFunction")
		end
		return remote:InvokeServer(table.unpack(args, 1, args.n))
	end)
end

function Client.On(name: string, handler: (...any) -> ()): RBXScriptConnection
	assert(not IS_SERVER, "Remotes.Client is client-only")
	local remote = clientRemote(name)
	if remote:IsA("UnreliableRemoteEvent") then
		return remote.OnClientEvent:Connect(handler)
	end
	if not remote:IsA("RemoteEvent") then
		error("[Remotes] " .. name .. " is not a RemoteEvent")
	end
	return remote.OnClientEvent:Connect(handler)
end

----------------------------------------------------------------------
-- Typed definitions: one entry per remote, shared by server and client
----------------------------------------------------------------------

-- Client -> server event: fire on the client, listen on the server.
export type TypedEvent<T...> = {
	name: string,
	fire: (T...) -> (),
	listen: (handler: (Player, T...) -> ()) -> RBXScriptConnection,
}

-- Client -> server request: invoke returns (true, results...) or (false, errorMessage).
export type TypedRequest<A..., R...> = {
	name: string,
	invoke: (A...) -> (boolean, R...),
	handle: (handler: (Player, A...) -> R...) -> (),
}

-- Server -> client event: fireClient / fireAll on the server, on on the client.
export type TypedPush<T...> = {
	name: string,
	fireClient: (Player, T...) -> (),
	fireAll: (T...) -> (),
	on: (handler: (T...) -> ()) -> RBXScriptConnection,
}

-- The signature function is never called: it only tells the type checker the argument types.
-- The validators in spec are what enforce those types at runtime, so keep the two in step.
local function defineEvent<T...>(name: string, spec: Spec, _signature: (T...) -> ()): TypedEvent<T...>
	if IS_SERVER then
		Server.Declare(name, spec.unreliable)
	end
	return {
		name = name,
		fire = function(...: T...)
			Client.Fire(name, ...)
		end,
		listen = function(handler: (Player, T...) -> ()): RBXScriptConnection
			-- Cast: spec's validators guarantee the arguments match T...; the checker cannot see that.
			return Server.OnEvent(name, spec, handler :: any)
		end,
	}
end

local function defineRequest<A..., R...>(name: string, spec: Spec, _signature: (A...) -> R...): TypedRequest<A..., R...>
	return {
		name = name,
		invoke = function(...: A...): (boolean, R...)
			-- Cast: Client.Invoke returns (boolean, ...any); on success the values are the handler's R....
			return (Client.Invoke :: any)(name, ...)
		end,
		handle = function(handler: (Player, A...) -> R...)
			-- Cast: same reason as listen above.
			Server.OnInvoke(name, spec, handler :: any)
		end,
	}
end

local function definePush<T...>(name: string, _signature: (T...) -> (), unreliable: boolean?): TypedPush<T...>
	if IS_SERVER then
		Server.Declare(name, unreliable) -- exists before any client connects
	end
	return {
		name = name,
		fireClient = function(player: Player, ...: T...)
			Server.Fire(name, player, ...)
		end,
		fireAll = function(...: T...)
			Server.FireAll(name, ...)
		end,
		on = function(handler: (T...) -> ()): RBXScriptConnection
			-- Cast: the server only fires this push through fireClient / fireAll, which take T....
			return Client.On(name, handler :: any)
		end,
	}
end

return {
	Check = Check,
	Server = Server,
	Client = Client,
	defineEvent = defineEvent,
	defineRequest = defineRequest,
	definePush = definePush,
}
