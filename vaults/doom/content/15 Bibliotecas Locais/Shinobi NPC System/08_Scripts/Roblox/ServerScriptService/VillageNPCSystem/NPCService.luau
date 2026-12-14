--!strict
local ReplicatedStorage=game:GetService("ReplicatedStorage")
local Config=require(ReplicatedStorage.VillageNPCSystem.Shared.NPCConfig)
local Sessions=require(script.Parent.SessionService)
local Animations=require(script.Parent.AnimationService)
local NPCService={}
export type NPC={id:string,model:Model,anchor:BasePart,prompt:ProximityPrompt,bubble:BillboardGui,state:string,untilTime:number,connection:RBXScriptConnection}
local npcs:{[string]:NPC}={}
local function setState(npc:NPC,state:string)
 if npc.state==state then return end
 npc.state=state;npc.model:SetAttribute("NPCState",state)
 npc.bubble.Enabled=state==Config.States.Talking
 Animations.set(npc.model,state)
end
local function makeBubble(anchor:BasePart):BillboardGui
 local b=Instance.new("BillboardGui");b.Name="AmbientConversation";b.Size=UDim2.fromOffset(48,34);b.StudsOffsetWorldSpace=Vector3.new(0,3.2,0);b.MaxDistance=25;b.AlwaysOnTop=false;b.Enabled=false;b.Parent=anchor
 local t=Instance.new("TextLabel");t.Size=UDim2.fromScale(1,1);t.BackgroundColor3=Color3.fromRGB(244,231,209);t.TextColor3=Color3.fromRGB(32,20,22);t.Font=Enum.Font.GothamBold;t.Text="•••";t.TextSize=20;t.Parent=b
 local c=Instance.new("UICorner");c.CornerRadius=UDim.new(0,8);c.Parent=t
 return b
end
function NPCService.get(id:string):NPC? return npcs[id] end
function NPCService.register(id:string,model:Model,onTrigger:(Player,string)->())
 if npcs[id] then return end
 local anchor=model:FindFirstChild("HumanoidRootPart") or model.PrimaryPart
 if not anchor or not anchor:IsA("BasePart") then warn("[VillageNPC] Missing root: "..model.Name);return end
 local attachment=Instance.new("Attachment");attachment.Name="VillageDialogueAttachment";attachment.Position=Vector3.new(0,1.3,0);attachment.Parent=anchor
 local prompt=Instance.new("ProximityPrompt");prompt.Name="VillageDialoguePrompt";prompt.ActionText="Conversar";prompt.ObjectText="Habitante da Vila";prompt.KeyboardKeyCode=Enum.KeyCode.E;prompt.GamepadKeyCode=Enum.KeyCode.ButtonX;prompt.MaxActivationDistance=Config.OpenDistance;prompt.HoldDuration=0;prompt.RequiresLineOfSight=true;prompt.Style=Enum.ProximityPromptStyle.Custom;prompt.ClickablePrompt=true;prompt:SetAttribute("VillageNPCId",id);prompt.Parent=attachment
 local n={id=id,model=model,anchor=anchor,prompt=prompt,bubble=makeBubble(anchor),state="",untilTime=0,connection=prompt.Triggered:Connect(function(player) onTrigger(player,id) end)}
 npcs[id]=n;setState(n,Config.States.Idle)
end
function NPCService.greet(id:string)
 local n=npcs[id];if n and n.state~=Config.States.Dialogue and n.state~=Config.States.Greeting then n.untilTime=os.clock()+1.5;setState(n,Config.States.Greeting) end
end
function NPCService.tick()
 local now=os.clock();local speaker=math.floor(now/Config.TalkInterval)%2==0 and "NPC-001" or "NPC-002"
 local occupied=Sessions.count("NPC-001")+Sessions.count("NPC-002")>0
 for id,n in npcs do
    if not n.model:IsDescendantOf(workspace) then
        n.connection:Disconnect();Animations.remove(n.model);npcs[id]=nil
    elseif Sessions.count(id)>0 then
        if n.state~=Config.States.Greeting or now>=n.untilTime then setState(n,Config.States.Dialogue) end
    elseif n.state==Config.States.Dialogue or n.state==Config.States.Greeting then
        n.untilTime=now+1;setState(n,Config.States.Returning)
    elseif n.state==Config.States.Returning and now<n.untilTime then
        continue
    elseif occupied then setState(n,Config.States.Idle)
    else setState(n,id==speaker and Config.States.Talking or Config.States.Listening) end
 end
end
return NPCService
