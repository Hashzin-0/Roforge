--!strict
-- R6 cosmetic conversation animation; no fabricated animation asset IDs.
local RunService=game:GetService("RunService")
local GuiService=game:GetService("GuiService")
local folder=workspace:WaitForChild("VillageNPCs",30)
if not folder then return end
type Entry={root:BasePart,joints:{[string]:Motor6D},pose:{[string]:CFrame},applied:boolean}
local entries:{[Model]:Entry}={}
local clips:{[string]:string}={AMBIENT_IDLE="ANI001",AMBIENT_TALKING="ANI002",AMBIENT_LISTENING="ANI003",PLAYER_GREETING="ANI007",PLAYER_DIALOGUE="ANI002",RETURNING_TO_IDLE="ANI008"}
local names={"Neck","Left Shoulder","Right Shoulder"}
local function clear(e:Entry)
 if not e.applied then return end
 for _,j in e.joints do if j.Parent then j.Transform=CFrame.identity end end
 table.clear(e.pose);e.applied=false
end
local function collect(m:Model):Entry?
 if m:GetAttribute("RigStyle")~="R6" then return nil end
 local root=m.PrimaryPart;local torso=m:FindFirstChild("Torso")
 if not root or not torso then return nil end
 local joints:{[string]:Motor6D}={}
 for _,name in names do
  local j=torso:FindFirstChild(name)
  if not j or not j:IsA("Motor6D") or not j.Part1 then return nil end
  joints[name]=j
 end
 return {root=root,joints=joints,pose={},applied=false}
end
local scan=1
local step=0
RunService.PreSimulation:Connect(function(dt)
 scan+=dt;step+=dt
 if scan>=1 then
  scan=0
  for m,e in entries do if m.Parent~=folder or not e.root.Parent then clear(e);entries[m]=nil end end
  for _,m in folder:GetChildren() do if m:IsA("Model") and not entries[m] then entries[m]=collect(m) end end
 end
 if step<1/24 then return end
 local elapsed=step;step=0
 local camera=workspace.CurrentCamera
 local reduced=false;pcall(function() reduced=GuiService.ReducedMotionEnabled end)
 local now=workspace:GetServerTimeNow()
 for m,e in entries do
  local state=m:GetAttribute("NPCState")
  local clip=type(state)=="string" and clips[state] or nil
  local id=clip and m:GetAttribute(clip)
  if not camera or (camera.CFrame.Position-e.root.Position).Magnitude>75 or not clip or (type(id)=="string" and id:match("^rbxassetid://%d+$")) then clear(e);continue end
  local resident=m.Name=="VillageResident"
  local t=now+(resident and 1.15 or 0)
  local talking=state=="AMBIENT_TALKING" or state=="PLAYER_DIALOGUE"
  local greeting=state=="PLAYER_GREETING"
  local listening=state=="AMBIENT_LISTENING"
  local motion=reduced and .35 or 1
  local wave=(math.sin(t*2.7)+1)*.5
  local gesture=talking and (.18+.28*wave) or greeting and .62 or 0
  local breathe=math.sin(t*1.35)
  local nod=(talking and .065 or listening and .04 or .014)*math.sin(t*2.3)
  local yaw=(talking and .09 or .035)*math.sin(t*1.2)
  local rightAngle=resident and gesture*.82 or gesture*.50
  local leftAngle=resident and gesture*.26 or gesture*.13
  local targets:{[string]:CFrame}={
   Neck=CFrame.Angles((nod+.012*breathe)*motion,yaw*motion,.014*math.sin(t*.9)*motion),
   ["Right Shoulder"]=CFrame.Angles(-rightAngle*motion,0,(-.035-gesture*.09)*motion),
   ["Left Shoulder"]=CFrame.Angles(-leftAngle*motion,0,(.035+gesture*.065)*motion),
  }
  local alpha=1-math.exp(-elapsed*8)
  for n,target in targets do e.pose[n]=(e.pose[n] or CFrame.identity):Lerp(target,alpha);local j=e.joints[n];if j and j.Parent then j.Transform=e.pose[n] end end
  e.applied=true
 end
end)
