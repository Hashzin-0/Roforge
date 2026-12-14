local TweenService=game:GetService("TweenService")
local Pose={}
function Pose.new(npc)
 local self={npc=npc,root=npc.PrimaryPart,joints={},bases={},tweens={},epoch=0}
 self.rest=self.root.CFrame
 for _,j in npc:GetDescendants() do if j:IsA("Motor6D") then self.joints[j.Name]=j;self.bases[j.Name]=j.C0 end end
 return setmetatable(self,{__index=Pose})
end
local function a(x,y,z) return CFrame.Angles(math.rad(x),math.rad(y),math.rad(z)) end
function Pose:apply(values,seconds)
 for name,j in self.joints do
  if self.tweens[name] then self.tweens[name]:Cancel() end
  local t=TweenService:Create(j,TweenInfo.new(seconds,Enum.EasingStyle.Sine,Enum.EasingDirection.InOut),{C0=self.bases[name]*(values[name] or CFrame.identity)})
  self.tweens[name]=t;t:Play()
 end
end
function Pose:move(cf,seconds)
 if self.moveTween then self.moveTween:Cancel() end
 self.moveTween=TweenService:Create(self.root,TweenInfo.new(seconds,Enum.EasingStyle.Quad,Enum.EasingDirection.InOut),{CFrame=cf});self.moveTween:Play()
end
function Pose:lean(yaw)
 self.epoch+=1;self.npc:SetAttribute("TestAnimation","Lean")
 self:move(self.rest,.5)
 self:apply({RootJoint=CFrame.new(0,-.045,.14)*a(-5,0,-2),Neck=a(5,yaw or 0,2),["Left Shoulder"]=a(-16,0,14),["Right Shoulder"]=a(-22,0,-14),["Right Hip"]=a(-14,0,-2)},.5)
end
function Pose:look(yaw)
 local j=self.joints.Neck;if not j then return end
 if self.tweens.Neck then self.tweens.Neck:Cancel() end
 local t=TweenService:Create(j,TweenInfo.new(.3,Enum.EasingStyle.Sine),{C0=self.bases.Neck*a(5,yaw,2)})
 self.tweens.Neck=t;t:Play()
end
function Pose:stand()
 self.epoch+=1;self.npc:SetAttribute("TestAnimation","Stand")
 self:move(self.rest+self.rest.LookVector*1.15,.42);self:apply({},.42)
end
function Pose:talk(wave)
 self.epoch+=1;local token=self.epoch;self.npc:SetAttribute("TestAnimation",wave and "Wave" or "Talk")
 task.spawn(function()
  for i=1,5 do
   if token~=self.epoch then return end
   self:apply({Neck=a(i%2==0 and 4 or -2,5,0),["Right Shoulder"]=a(wave and -85 or (i%2==0 and -32 or -18),0,i%2==0 and -17 or -7),["Left Shoulder"]=a(-7,0,4)},.32)
   task.wait(.38)
  end
  if token==self.epoch then self:apply({},.4);self.npc:SetAttribute("TestAnimation","DialogueIdle") end
 end)
end
function Pose:idle() self.epoch+=1;self:apply({},.4);self.npc:SetAttribute("TestAnimation","Idle") end
return Pose