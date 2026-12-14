local RunService=game:GetService("RunService")
if not RunService:IsStudio() then
 for _,n in {"AnimationTestZone","AnimationTestPortal"} do local o=workspace:FindFirstChild(n);if o then o:Destroy() end end
 return
end
local Players=game:GetService("Players")
local RS=game:GetService("ReplicatedStorage")
local Http=game:GetService("HttpService")
local zone=workspace:WaitForChild("AnimationTestZone")
local portal=workspace:WaitForChild("AnimationTestPortal")
local npc=zone:WaitForChild("TestNPC")
local root=npc.PrimaryPart
local pose=require(script.PoseController).new(npc)
local db=require(game.ServerScriptService.VillageNPCSystem.DialogueDatabase)
local remote=RS.CinematicTestDialogue.Session
local prompt=root:FindFirstChildOfClass("ProximityPrompt")
local session=nil
local last={}
local function live(p)
 local c=p.Character;local h=c and c:FindFirstChildOfClass("Humanoid");local hr=c and c:FindFirstChild("HumanoidRootPart")
 if c and h and h.Health>0 and hr and hr:IsA("BasePart") then return c,h,hr end
end
local function near(p,part,distance)
 local c,h,hr=live(p);return hr~=nil and (hr.Position-part.Position).Magnitude<=distance
end
local function allowed(p)
 local now=os.clock();if now-(last[p] or -10)<.22 then return false end;last[p]=now;return true
end
local function setBusy(b)
 prompt.Enabled=not b
 for _,n in {"IdleButton","LeanButton","TalkButton","WaveButton","ReturnButton"} do zone[n]:FindFirstChildOfClass("ProximityPrompt").Enabled=not b end
end
local function finish(reason)
 local s=session;if not s then return end;session=nil
 if s.locked and s.root.Parent then s.root.Anchored=s.wasAnchored end
 setBusy(false);pose:lean(0)
 if s.player.Parent then remote:FireClient(s.player,"Close",s.token,reason) end
end
local function teleport(p,target)
 local c,h,hr=live(p);if not c then return end
 if workspace.StreamingEnabled then pcall(function() p:RequestStreamAroundAsync(target.Position,3) end) end
 if p.Character~=c or h.Health<=0 then return end
 c:PivotTo(target.CFrame);hr.AssemblyLinearVelocity=Vector3.zero;hr.AssemblyAngularVelocity=Vector3.zero
end
local function bind(part,callback)
 local pr=part:FindFirstChildOfClass("ProximityPrompt")
 pr.Triggered:Connect(function(p) if pr.Enabled and near(p,part,pr.MaxActivationDistance+1) and allowed(p) then callback(p) end end)
end
bind(portal.EnterButton,function(p) if not session or session.player~=p then teleport(p,zone.Arrival) end end)
bind(zone.ReturnButton,function(p) if not session then teleport(p,portal.ReturnPoint) end end)
for _,mode in {"Idle","Lean","Talk","Wave"} do bind(zone[mode.."Button"],function()
 if session then return end
 if mode=="Idle" then pose:idle() elseif mode=="Lean" then pose:lean(0) else pose:talk(mode=="Wave") end
end) end
prompt.ActionText="Conversar";prompt.ObjectText="Habitante da Vila";prompt.RequiresLineOfSight=true
bind(root,function(p)
 if session or not near(p,root,6.5) then return end
 local c,h,hr=live(p);if not c then return end
 local token=Http:GenerateGUID(false)
 session={player=p,character=c,root=hr,humanoid=h,token=token,stage="Fade",deadline=os.clock()+4,locked=false,wasAnchored=hr.Anchored}
 setBusy(true);remote:FireClient(p,"Begin",token,{name="Habitante da Vila",greeting=db.Greeting,questions=db.Questions})
end)
remote.OnServerEvent:Connect(function(p,action,token,arg)
 local s=session;if not s or s.player~=p or type(token)~="string" or s.token~=token or type(action)~="string" then return end
 if action=="Close" then finish("user");return end
 if not allowed(p) then return end
 if action=="Ready" and s.stage=="Fade" then
  local c,h,hr=live(p);if c~=s.character or not near(p,root,7) then finish("invalid");return end
  local target=zone.DialoguePlayerPoint.CFrame
  for _,other in Players:GetPlayers() do if other~=p and other.Character and (other.Character:GetPivot().Position-target.Position).Magnitude<3 then finish("occupied");return end end
  local params=OverlapParams.new();params.FilterType=Enum.RaycastFilterType.Exclude;params.FilterDescendantsInstances={c,npc}
  for _,part in workspace:GetPartBoundsInBox(target,Vector3.new(2.4,4.2,2.4),params) do if part.CanCollide then finish("blocked");return end end
  s.wasAnchored=hr.Anchored;hr.Anchored=true;s.locked=true
  c:PivotTo(target);hr.AssemblyLinearVelocity=Vector3.zero
  s.stage="Setup";s.deadline=os.clock()+5;pose:stand()
  task.delay(.5,function()
   if session~=s then return end
   s.stage="Active";s.deadline=os.clock()+90
   remote:FireClient(p,"Reveal",token);pose:talk(false)
  end)
 elseif action=="Question" and s.stage=="Active" and type(arg)=="string" and #arg<=12 and db.Answers[arg] then
  s.deadline=os.clock()+90;pose:talk(false);remote:FireClient(p,"Answer",token,db.Answers[arg])
 end
end)
Players.PlayerRemoving:Connect(function(p) last[p]=nil;if session and session.player==p then finish("leave") end end)
pose:lean(0)
local oldYaw=0
while task.wait(.2) do
 if session then
  local c,h,hr=live(session.player)
  if c~=session.character or not hr or not npc.Parent or os.clock()>session.deadline or (hr.Position-root.Position).Magnitude>10 then finish("invalid") end
 elseif npc:GetAttribute("TestAnimation")=="Lean" then
  local closest,dist=nil,8
  for _,p in Players:GetPlayers() do local c,h,hr=live(p);if hr then local d=(hr.Position-root.Position).Magnitude;if d<dist then closest=hr;dist=d end end end
  local yaw=0;if closest then local v=root.CFrame:PointToObjectSpace(closest.Position);yaw=math.clamp(math.deg(math.atan2(-v.X,-v.Z)),-30,30) end
  if math.abs(yaw-oldYaw)>2 then oldYaw=yaw;pose:look(yaw) end
 end
end