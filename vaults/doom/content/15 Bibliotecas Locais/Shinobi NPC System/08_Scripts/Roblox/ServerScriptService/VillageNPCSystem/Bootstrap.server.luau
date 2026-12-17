--!strict
local Players=game:GetService("Players")
local RS=game:GetService("ReplicatedStorage")
local system=RS:WaitForChild("VillageNPCSystem")
local remotes=system:WaitForChild("Remotes")
local Config=require(system.Shared.NPCConfig)
local NPCs=require(script.Parent.NPCService)
local Service=require(script.Parent.DialogueService)
local Validator=require(script.Parent.ValidationService)
local folder=workspace:WaitForChild("VillageNPCs",30)
if not folder then warn("[VillageNPC] Models not installed");return end
local function register(model:Instance)
 if not model:IsA("Model") then return end
 for id,cfg in Config.NPCs do if model.Name==cfg.ModelName then NPCs.register(id,model,Service.open) end end
end
for _,model in folder:GetChildren() do register(model) end
folder.ChildAdded:Connect(register)
local selectRemote=remotes.SelectQuestion :: RemoteEvent
local closeRemote=remotes.CloseDialogue :: RemoteEvent
selectRemote.OnServerEvent:Connect(Service.select)
closeRemote.OnServerEvent:Connect(Service.requestClose)
local connections:{[Player]:RBXScriptConnection}={}
local function add(p:Player)
 connections[p]=p.CharacterAdded:Connect(function() Service.close(p,"respawn") end)
end
for _,p in Players:GetPlayers() do add(p) end
Players.PlayerAdded:Connect(add)
Players.PlayerRemoving:Connect(function(p)
 Service.close(p,"leave");Validator.clear(p)
 if connections[p] then connections[p]:Disconnect();connections[p]=nil end
end)
while task.wait(Config.TickInterval) do Service.tick() end