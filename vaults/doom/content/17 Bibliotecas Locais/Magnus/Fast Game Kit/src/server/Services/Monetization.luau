--!strict
-- Monetization: pass ownership cache + developer products with an idempotent ProcessReceipt.
-- Receipt rule: grant -> record PurchaseId in the save -> save succeeds -> PurchaseGranted.
-- Anything else returns NotProcessedYet, and Roblox delivers the receipt again on the player's
-- next purchase attempt or next join, where the PurchaseId check stops a double grant.
-- 2026: receipts also come from purchases made OUTSIDE the game (the Roblox Shop overlay, the
-- details page Store tab, homepage and search). Roblox delivers them when the buyer joins, so every
-- product you set to Listed must be grantable at any moment: no round, place or level context.

local DataStoreService = game:GetService("DataStoreService")
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local GameConfig = require(ReplicatedStorage.Shared.GameConfig)
local Remotes = require(ReplicatedStorage.Shared.Remotes)
local PlayerData = require(script.Parent.PlayerData)
local Currency = require(script.Parent.Currency)
local Analytics = require(script.Parent.Analytics)

local PASS_ATTRIBUTE_PREFIX = "Pass_" -- player:GetAttribute("Pass_VIP") is readable on the client
-- Wait for a joining player's data with no deadline: ProcessReceipt has no timeout, and a
-- NotProcessedYet here would only be retried on their next purchase or next join. The wait
-- still ends if they leave, and a failed load kicks them (PlayerData), which ends it too.
local RECEIPT_DATA_WAIT = math.huge

-- Refund ledger (optional, off by default). Set this once your refund-webhook backend writes
-- refunds into this data store: key "rf_<UserId>", value = list of { id, productId, ... }.
local REFUND_LEDGER_STORE: string? = nil -- for example "RefundLedger_v1"
-- Applied refund ids are stored in purchaseHistory with this prefix, so no schema change is needed.
local REFUND_MARK_PREFIX = "rf:"

local passKeyById: { [number]: string } = {}
local productById: { [number]: GameConfig.ProductInfo } = {}
for _, pass in GameConfig.GamePasses do
	if pass.Id ~= 0 then
		passKeyById[pass.Id] = pass.Key
	end
end
for _, product in GameConfig.Products do
	if product.Id ~= 0 then
		productById[product.Id] = product
	end
end

local ownedPasses: { [Player]: { [string]: boolean } } = {}

local Monetization = {}

----------------------------------------------------------------------
-- Passes
----------------------------------------------------------------------

local function setPassOwned(player: Player, passKey: string)
	local owned = ownedPasses[player]
	if not owned then
		owned = {}
		ownedPasses[player] = owned
	end
	owned[passKey] = true
	player:SetAttribute(PASS_ATTRIBUTE_PREFIX .. passKey, true)
end

local function checkPass(player: Player, passKey: string, passId: number)
	for attempt = 1, 3 do
		local ok, result = pcall(MarketplaceService.UserOwnsGamePassAsync, MarketplaceService, player.UserId, passId)
		if ok then
			if result == true and player.Parent == Players then
				setPassOwned(player, passKey)
			end
			return
		end
		warn(("[Monetization] pass check %s attempt %d failed: %s"):format(passKey, attempt, tostring(result)))
		task.wait(attempt * 2)
	end
end

-- Cached: safe to call every frame. False until the join-time check finishes.
function Monetization.OwnsPass(player: Player, passKey: string): boolean
	local owned = ownedPasses[player]
	return owned ~= nil and owned[passKey] == true
end

----------------------------------------------------------------------
-- Developer products
----------------------------------------------------------------------

-- Grant handlers must NOT yield: the PurchaseId check, the grant and the record must happen
-- in one go. Add special products here; by default a product grants its Coins.
-- A Listed product can be bought outside the game and granted the moment the buyer joins
-- (no character, no round, maybe the wrong place), so its handler must work in that state.
type GrantHandler = (player: Player, product: GameConfig.ProductInfo) -> ...any

local customHandlers: { [string]: GrantHandler } = {
	-- Example: Coins500 = function(player, product) ... end,
}

-- Undo a refunded product. Must not yield, must only change in-memory data, and must mirror
-- what the matching grant gave. By default a product takes back its Coins.
type RevokeHandler = (player: Player, product: GameConfig.ProductInfo) -> ()

local customRevokers: { [string]: RevokeHandler } = {
	-- Example: VipBoost = function(player, product) ... end, -- undo customHandlers.VipBoost
}

local function defaultGrant(player: Player, product: GameConfig.ProductInfo)
	local ok = Currency.Add(player, product.Coins, Enum.AnalyticsEconomyTransactionType.IAP.Name, product.Key)
	if not ok then
		error("Currency.Add failed for " .. product.Key)
	end
end

local function defaultRevoke(player: Player, product: GameConfig.ProductInfo)
	-- Take back what is left, never below zero: coins already spent are logged for a human.
	local take = math.min(Currency.Get(player), product.Coins)
	if take > 0 then
		Currency.Spend(player, take, "Refund", product.Key)
	end
	if take < product.Coins then
		warn(("[Monetization] refund of %s for %d: %d coins already spent"):format(product.Key, player.UserId, product.Coins - take))
	end
end

-- Bought on the details page, homepage, search or the Roblox Shop overlay. Unknown or future
-- channels count as outside; AdReward means an ad paid for it inside the game.
local function boughtOutsideGame(channel: any): boolean
	return typeof(channel) == "EnumItem"
		and channel ~= Enum.ProductPurchaseChannel.InExperience
		and channel ~= Enum.ProductPurchaseChannel.AdReward
end

local function processReceipt(receiptInfo: { [string]: any }): Enum.ProductPurchaseDecision
	local userId = receiptInfo.PlayerId
	local productId = receiptInfo.ProductId
	local purchaseId = receiptInfo.PurchaseId
	if type(userId) ~= "number" or type(productId) ~= "number" or type(purchaseId) ~= "string" then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	local player = Players:GetPlayerByUserId(userId)
	if not player then
		return Enum.ProductPurchaseDecision.NotProcessedYet -- redelivered when they next join
	end

	-- Receipts arrive on join, often before data has loaded: wait for it.
	local session = PlayerData.AwaitLoaded(player, RECEIPT_DATA_WAIT)
	if not session then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	-- Already granted (for example the save succeeded but Roblox never recorded our answer):
	-- do not grant again, just make sure it is saved.
	if PlayerData.HasPurchase(session, purchaseId) then
		return if PlayerData.SaveNow(player)
			then Enum.ProductPurchaseDecision.PurchaseGranted
			else Enum.ProductPurchaseDecision.NotProcessedYet
	end

	local product = productById[productId]
	if not product then
		warn("[Monetization] no product configured for id " .. productId)
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	-- Grant by ProductId only. CurrencySpent can be lower than the price (Roblox-funded
	-- discounts, Plus pricing) and must never change what the player gets.
	local handler: GrantHandler = customHandlers[product.Key] or defaultGrant
	local granted, err = pcall(handler, player, product)
	if not granted then
		warn("[Monetization] grant failed for " .. product.Key .. ": " .. tostring(err))
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	PlayerData.RecordPurchase(session, purchaseId) -- same frame as the grant

	if session.temporary then
		warn("[Monetization] Studio temporary data: purchase granted but NOT saved")
	elseif not PlayerData.SaveNow(player) then
		-- Grant + PurchaseId stay in memory; the next delivery sees the id and only re-saves.
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	local outside = boughtOutsideGame(receiptInfo.ProductPurchaseChannel)
	if outside then
		Analytics.Custom(player, "ReceiptOutsideGame", 1, product.Key)
	end
	Remotes.Server.Fire(
		"Notify",
		player,
		(if outside then "Your purchase arrived! +%d %s" else "Thanks! +%d %s"):format(product.Coins, GameConfig.Currency.Name)
	)
	return Enum.ProductPurchaseDecision.PurchaseGranted
end

----------------------------------------------------------------------
-- Refunds
----------------------------------------------------------------------

-- Undo one refunded developer product purchase. Idempotent per refundId (the id is recorded
-- in purchaseHistory as "rf:<id>"). Returns true when the refund is applied, now or before.
-- Passes need no call: Roblox revokes a refunded pass itself.
function Monetization.Revoke(player: Player, productId: number, refundId: string): boolean
	local session = PlayerData.Get(player)
	if not session then
		return false
	end
	local mark = REFUND_MARK_PREFIX .. refundId
	if PlayerData.HasPurchase(session, mark) then
		return true
	end
	local product = productById[productId]
	if product then
		local revoke: RevokeHandler = customRevokers[product.Key] or defaultRevoke
		local ok, err = pcall(revoke, player, product)
		if not ok then
			warn("[Monetization] revoke failed for " .. product.Key .. ": " .. tostring(err))
			return false
		end
	end
	PlayerData.RecordPurchase(session, mark) -- same frame as the revoke
	return true
end

-- Reads rf_<UserId> from the refund ledger, revokes each new entry, saves, then removes only
-- the entries it applied (the backend may have appended more in the meantime).
local function applyRefundLedger(player: Player, storeName: string)
	local store = DataStoreService:GetDataStore(storeName)
	local key = "rf_" .. player.UserId
	local ok, entries = pcall(store.GetAsync, store, key)
	if not ok or type(entries) ~= "table" then
		return
	end
	local applied: { [string]: boolean } = {}
	for _, entry in entries do
		if type(entry) == "table" and type(entry.id) == "string" and player.Parent == Players then
			local productId = tonumber(entry.productId)
			if productId and Monetization.Revoke(player, productId, entry.id) then
				applied[entry.id] = true
			end
		end
	end
	if next(applied) == nil or not PlayerData.SaveNow(player) then
		return -- nothing new, or not saved yet: the "rf:" marks stop a double revoke next time
	end
	local cleared, err = pcall(store.UpdateAsync, store, key, function(old: any)
		if type(old) ~= "table" then
			return nil
		end
		local keep = {}
		for _, e in old do
			if not (type(e) == "table" and applied[e.id]) then
				table.insert(keep, e)
			end
		end
		return keep
	end)
	if not cleared then
		warn("[Monetization] could not clear refund ledger for " .. player.UserId .. ": " .. tostring(err))
	end
end

----------------------------------------------------------------------
-- Start
----------------------------------------------------------------------

function Monetization.Start()
	Remotes.Server.Declare("Notify")

	local function onPlayerAdded(player: Player)
		for passId, passKey in passKeyById do
			task.spawn(checkPass, player, passKey, passId) -- concurrent calls are batched by the engine
		end
	end
	Players.PlayerAdded:Connect(onPlayerAdded)
	for _, player in Players:GetPlayers() do
		onPlayerAdded(player)
	end
	Players.PlayerRemoving:Connect(function(player: Player)
		ownedPasses[player] = nil
	end)

	-- Server-side, wasPurchased reflects the final outcome (MarketplaceService docs).
	MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player: Player, gamePassId: number, wasPurchased: boolean)
		if not wasPurchased then
			return
		end
		local passKey = passKeyById[gamePassId]
		if passKey then
			setPassOwned(player, passKey)
			Analytics.Custom(player, "PassBought", 1, passKey)
			Remotes.Server.Fire("Notify", player, "Pass unlocked: " .. passKey)
		end
	end)

	local ledgerName = REFUND_LEDGER_STORE
	if ledgerName then
		PlayerData.OnLoaded(function(player: Player)
			applyRefundLedger(player, ledgerName) -- one GetAsync per join
		end)
	end

	-- Set exactly once, in one server Script context, for ALL developer products.
	MarketplaceService.ProcessReceipt = processReceipt
end

return Monetization
