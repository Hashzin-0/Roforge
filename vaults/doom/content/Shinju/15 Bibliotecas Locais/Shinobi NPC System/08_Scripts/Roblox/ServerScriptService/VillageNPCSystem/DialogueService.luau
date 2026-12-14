--!strict
local RS=game:GetService("ReplicatedStorage")
local Config=require(RS.VillageNPCSystem.Shared.NPCConfig)
local DB=require(script.Parent.DialogueDatabase)
local Sessions=require(script.Parent.SessionService)
local NPCs=require(script.Parent.NPCService)
local Validate=require(script.Parent.ValidationService)
local Service={}
local remotes=RS.VillageNPCSystem.Remotes
local openRemote=remotes.OpenDialogue :: RemoteEvent
local answerRemote=remotes.DialogueResponse :: RemoteEvent
local closeRemote=remotes.CloseDialogue :: RemoteEvent
function Service.close(player:Player,reason:string)
 local session=Sessions.remove(player)
 if session and player.Parent then closeRemote:FireClient(player,session.token,reason) end
end
function Service.open(player:Player,id:string)
 if not Validate.allow(player) then return end
 local n=NPCs.get(id);if not n or not n.prompt.Enabled or not Validate.near(player,n.model,n.anchor,Config.OpenDistance,true) then return end
 local old=Sessions.get(player);if old and old.npcId==id then return end
 Service.close(player,"switch")
 local s=Sessions.open(player,id);NPCs.greet(id)
 openRemote:FireClient(player,{token=s.token,npcId=id,name=n.model.Name,displayName="Habitante da Vila",greeting=DB.Greeting,questions=DB.Questions})
end
function Service.select(player:Player,token:unknown,id:unknown)
 if not Validate.allow(player) then return end
 local s=Sessions.matches(player,token)
 if not s or type(id)~="string" or #id>12 then return end
 local answer=DB.Answers[id];if not answer then return end
 local n=NPCs.get(s.npcId)
 if not n or not Validate.near(player,n.model,n.anchor,Config.CloseDistance,false) then Service.close(player,"distance");return end
 s.lastActivity=os.clock();answerRemote:FireClient(player,s.token,id,answer)
end
function Service.requestClose(player:Player,token:unknown)
 if Sessions.matches(player,token) then Service.close(player,"user") end
end
function Service.tick()
 for player,s in Sessions.snapshot() do
   local n=NPCs.get(s.npcId)
   if not n or not Validate.near(player,n.model,n.anchor,Config.CloseDistance,false) then Service.close(player,"distance")
   elseif os.clock()-s.lastActivity>Config.SessionTimeout then Service.close(player,"timeout") end
 end
 NPCs.tick()
end
return Service
