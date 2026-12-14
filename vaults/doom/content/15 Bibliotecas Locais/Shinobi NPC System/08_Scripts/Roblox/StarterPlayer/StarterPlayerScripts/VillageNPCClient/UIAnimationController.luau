--!strict
local TweenService=game:GetService("TweenService")
local GuiService=game:GetService("GuiService")
local Anim={}
local running:{[GuiObject]:Tween}={}
local revisions:{[TextLabel]:number}={}
local function reduced():boolean
 local ok,value=pcall(function() return GuiService.ReducedMotionEnabled end)
 return ok and value==true
end
function Anim.tween(obj:GuiObject,seconds:number,props:{[string]:any})
 local old=running[obj];if old then old:Cancel() end
 if reduced() then for k,v in props do (obj :: any)[k]=v end;return end
 local t=TweenService:Create(obj,TweenInfo.new(seconds,Enum.EasingStyle.Quad,Enum.EasingDirection.Out),props)
 running[obj]=t;t.Completed:Once(function() if running[obj]==t then running[obj]=nil end end);t:Play()
end
function Anim.skip(label:TextLabel)
 revisions[label]=(revisions[label] or 0)+1;label.MaxVisibleGraphemes=-1
end
function Anim.typewrite(label:TextLabel,message:string)
 local rev=(revisions[label] or 0)+1;revisions[label]=rev
 label.Text=message
 if reduced() then label.MaxVisibleGraphemes=-1;return end
 label.MaxVisibleGraphemes=0
 task.spawn(function()
   local n=0
   for _ in utf8.graphemes(message) do
     if revisions[label]~=rev or not label.Parent then return end
     n+=1;label.MaxVisibleGraphemes=n;task.wait(.018)
   end
   if revisions[label]==rev then label.MaxVisibleGraphemes=-1 end
 end)
end
return Anim
