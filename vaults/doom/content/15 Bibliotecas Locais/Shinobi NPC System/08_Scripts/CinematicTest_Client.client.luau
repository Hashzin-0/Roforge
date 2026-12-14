local RunService=game:GetService("RunService")
if not RunService:IsStudio() then return end
local Players=game:GetService("Players")
local RS=game:GetService("ReplicatedStorage")
local UIS=game:GetService("UserInputService")
local CAS=game:GetService("ContextActionService")
local GuiService=game:GetService("GuiService")
local player=Players.LocalPlayer
local remote=RS:WaitForChild("CinematicTestDialogue"):WaitForChild("Session")
local Camera=require(script.Parent.CameraController)
local UI=require(script.Parent.DialogueUIController).new(player:WaitForChild("PlayerGui"))
local session=nil
local phase="IDLE"
local saved=nil
local priorSelection=nil
local function mark(s) phase=s;UI.gui:SetAttribute("State",s) end
local function restore()
 Camera.stop(saved,player.Character);saved=nil
 CAS:UnbindAction("ShinjuTestDialogueLock")
 GuiService.SelectedObject=priorSelection and priorSelection.Parent and priorSelection or nil
 priorSelection=nil
end
local function clean(token,immediate)
 if not session or session.token~=token or phase=="EXITING" then return end
 mark("EXITING");local s=session
 if not immediate then UI:fade(0,.20).Completed:Wait() end
 if session~=s then return end
 restore();UI.gui.Enabled=false
 if not immediate then UI:fade(1,.25).Completed:Wait() end
 if session==s then session=nil;UI:hide();mark("IDLE") end
end
local function requestClose()
 if session and phase~="EXITING" then remote:FireServer("Close",session.token) end
end
local function options(enabled)
 for _,b in UI.buttons do b.Active=enabled;b.Selectable=enabled;b.TextTransparency=enabled and 0 or .35 end
end
for i,b in UI.buttons do
 b.Activated:Connect(function()
  if not session or phase~="DIALOGUE_ACTIVE" or not b.Active then return end
  local q=session.questions[i];if not q then return end
  options(false);remote:FireServer("Question",session.token,q.id)
  local s=session;task.delay(1.2,function() if session==s and phase=="DIALOGUE_ACTIVE" then options(true) end end)
 end)
end
UI.close.Activated:Connect(requestClose)
UIS.InputBegan:Connect(function(input,processed)
 if not session or processed then return end
 if input.KeyCode==Enum.KeyCode.Escape or input.KeyCode==Enum.KeyCode.ButtonB then requestClose()
 elseif phase=="DIALOGUE_ACTIVE" then
  local i=({[Enum.KeyCode.One]=1,[Enum.KeyCode.Two]=2,[Enum.KeyCode.Three]=3})[input.KeyCode]
  if i and UI.buttons[i].Active then options(false);remote:FireServer("Question",session.token,session.questions[i].id);local s=session;task.delay(1.2,function() if session==s then options(true) end end) end
 end
end)
remote.OnClientEvent:Connect(function(action,token,data)
 if action=="Begin" then
  if session then remote:FireServer("Close",token);return end
  session={token=token,questions=data.questions,character=player.Character};local s=session
  priorSelection=GuiService.SelectedObject
  CAS:BindActionAtPriority("ShinjuTestDialogueLock",function() return Enum.ContextActionResult.Sink end,false,Enum.ContextActionPriority.High.Value+10,Enum.PlayerActions.CharacterForward,Enum.PlayerActions.CharacterBackward,Enum.PlayerActions.CharacterLeft,Enum.PlayerActions.CharacterRight,Enum.PlayerActions.CharacterJump)
  mark("FADING_TO_BLACK");UI:resize();UI:fade(0,.25).Completed:Wait()
  if session==s and phase=="FADING_TO_BLACK" then mark("SCENE_SETUP");remote:FireServer("Ready",token) end
  task.delay(6,function() if session==s and phase~="DIALOGUE_ACTIVE" and phase~="EXITING" then remote:FireServer("Close",token);clean(token,true) end end)
 elseif not session or session.token~=token then return
 elseif action=="Reveal" and phase=="SCENE_SETUP" then
  local zone=workspace:FindFirstChild("AnimationTestZone");local npc=zone and zone:FindFirstChild("TestNPC")
  local ok,result=pcall(Camera.start,player.Character,npc,UI.options)
  if not ok then warn("[CinematicTest] Camera setup failed: "..tostring(result));remote:FireServer("Close",token);clean(token,true);return end
  saved=result;UI.name.Text="Habitante da Vila"
  for i,q in session.questions do UI.buttons[i].Text=tostring(i)..".  "..q.title end
  UI:show();UI:write("Hm... O que você quer saber sobre esta vila?");options(true);mark("REVEALING");UI:fade(1,.35).Completed:Wait()
  if session and session.token==token and phase=="REVEALING" then UI.transition.Enabled=false;mark("DIALOGUE_ACTIVE");if UIS.GamepadEnabled then GuiService.SelectedObject=UI.buttons[1] end end
 elseif action=="Answer" and phase=="DIALOGUE_ACTIVE" then UI:write(data);options(true)
 elseif action=="Close" then clean(token,false) end
end)
player.CharacterRemoving:Connect(function() if session then local token=session.token;remote:FireServer("Close",token);clean(token,true) end end)
RunService.Heartbeat:Connect(function() if session and phase=="DIALOGUE_ACTIVE" and (not player.Character or not workspace:FindFirstChild("AnimationTestZone")) then requestClose();clean(session.token,true) end end)
