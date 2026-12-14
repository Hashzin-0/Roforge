local RunService=game:GetService("RunService")
local UIS=game:GetService("UserInputService")
local GuiService=game:GetService("GuiService")
local Camera={}
local BIND="ShinjuTestCinematicCamera"
function Camera.start(character,npc,options)
 local cam=workspace.CurrentCamera
 local root=character:FindFirstChild("HumanoidRootPart");local target=npc.PrimaryPart
 assert(cam and root and target,"Camera targets missing")
 local saved={camera=cam,kind=cam.CameraType,subject=cam.CameraSubject,frame=cam.CFrame,focus=cam.Focus,fov=cam.FieldOfView,mouse=UIS.MouseBehavior,icon=UIS.MouseIconEnabled}
 local delta=target.Position-root.Position;local forward=Vector3.new(delta.X,0,delta.Z).Unit
 local right=forward:Cross(Vector3.yAxis).Unit
 local pivot=root.Position
 local head=npc:FindFirstChild("Head")
 local focus=target.Position+Vector3.new(0,head and (head.Position.Y-target.Position.Y)*.52 or .8,0)-right*.2
 local base=pivot-forward*5.5+right*2.35+Vector3.new(0,1.5,0)
 local params=RaycastParams.new();params.FilterType=Enum.RaycastFilterType.Exclude;params.FilterDescendantsInstances={character,npc}
 local function safe(p)
  local hit=workspace:Raycast(focus,p-focus,params)
  if hit then return hit.Position+(focus-hit.Position).Unit*.28 end
  return p
 end
 local sm=Vector2.zero
 local reduced=false;pcall(function() reduced=GuiService.ReducedMotionEnabled end)
 cam.CameraType=Enum.CameraType.Scriptable;cam.FieldOfView=52;cam.CFrame=CFrame.lookAt(safe(base),focus);cam.Focus=CFrame.new(focus)
 UIS.MouseBehavior=Enum.MouseBehavior.Default;UIS.MouseIconEnabled=true
 RunService:BindToRenderStep(BIND,Enum.RenderPriority.Camera.Value+5,function(dt)
  if workspace.CurrentCamera~=cam or not root.Parent or not target.Parent then return end
  local m=UIS:GetMouseLocation();local v=cam.ViewportSize
  local x,y=0,0
  if UIS.MouseEnabled and not reduced and v.X>0 and v.Y>0 then
   x=math.clamp(2*m.X/v.X-1,-1,1);y=math.clamp(2*m.Y/v.Y-1,-1,1)
   if math.abs(x)<.05 then x=0 end;if math.abs(y)<.05 then y=0 end
   if options and options.Visible then local p,s=options.AbsolutePosition,options.AbsoluteSize;if m.X>=p.X and m.X<=p.X+s.X and m.Y>=p.Y and m.Y<=p.Y+s.Y then x*=.35;y*=.35 end end
  end
  sm=sm:Lerp(Vector2.new(x,y),1-math.exp(-8*dt))
  local pos=safe(base+right*sm.X*.30-Vector3.yAxis*sm.Y*.15)
  cam.CFrame=CFrame.lookAt(pos,focus)*CFrame.Angles(math.rad(-sm.Y*2),math.rad(-sm.X*3),0);cam.Focus=CFrame.new(focus)
 end)
 return saved
end
function Camera.stop(saved,character)
 RunService:UnbindFromRenderStep(BIND)
 if not saved then return end
 local cam=saved.camera
 if cam and cam.Parent then
  cam.CameraType=saved.kind;cam.FieldOfView=saved.fov;cam.CFrame=saved.frame;cam.Focus=saved.focus
  if saved.subject and saved.subject.Parent then cam.CameraSubject=saved.subject elseif character then cam.CameraSubject=character:FindFirstChildOfClass("Humanoid") end
 end
 UIS.MouseBehavior=saved.mouse;UIS.MouseIconEnabled=saved.icon
end
return Camera