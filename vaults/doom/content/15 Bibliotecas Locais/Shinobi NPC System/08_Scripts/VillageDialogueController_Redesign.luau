local Players=game:GetService("Players")
local RS=game:GetService("ReplicatedStorage")
local UIS=game:GetService("UserInputService")
local GuiService=game:GetService("GuiService")
local player=Players.LocalPlayer
local remotes=RS:WaitForChild("VillageNPCSystem"):WaitForChild("Remotes")
local UI=require(RS:WaitForChild("ShinjuDialogueTheme")).new(player:WaitForChild("PlayerGui"),"VillageDialogueGui")
local Controller={}
local current=nil
local pending=false
local previousSelection=nil
local function setQuestions(enabled)
 for i=1,3 do UI.buttons[i].Active=enabled;UI.buttons[i].Selectable=enabled;UI.buttons[i].TextTransparency=enabled and 0 or .35 end
end
local function hide()
 current=nil;pending=false;UI:hide()
 if previousSelection and previousSelection.Parent then GuiService.SelectedObject=previousSelection else GuiService.SelectedObject=nil end
 previousSelection=nil
end
local function close()
 if not current then return end
 remotes.CloseDialogue:FireServer(current.token);hide()
end
local function choose(i)
 local p=current;if not p then return end
 if i==4 then close();return end
 if pending or not p.questions[i] then return end
 pending=true;setQuestions(false);remotes.SelectQuestion:FireServer(p.token,p.questions[i].id)
 task.delay(2,function() if current==p and pending then pending=false;setQuestions(true) end end)
end
for i,b in UI.buttons do b.Activated:Connect(function() choose(i) end) end
remotes.OpenDialogue.OnClientEvent:Connect(function(p)
 if not current then previousSelection=GuiService.SelectedObject end
 current=p;pending=false;UI.name.Text=p.displayName;UI:show()
 for i=1,3 do UI.buttons[i].Text=tostring(i)..".  "..p.questions[i].title end
 setQuestions(true);UI:write(p.greeting)
 if UIS.GamepadEnabled then GuiService.SelectedObject=UI.buttons[1] end
end)
remotes.DialogueResponse.OnClientEvent:Connect(function(token,id,answer)
 if not current or current.token~=token then return end
 pending=false;UI:write(answer);setQuestions(true)
end)
remotes.CloseDialogue.OnClientEvent:Connect(function(token) if current and current.token==token then hide() end end)
UIS.InputBegan:Connect(function(input,processed)
 if not current or processed then return end
 if input.KeyCode==Enum.KeyCode.Escape or input.KeyCode==Enum.KeyCode.ButtonB then close();return end
 local i=({[Enum.KeyCode.One]=1,[Enum.KeyCode.Two]=2,[Enum.KeyCode.Three]=3,[Enum.KeyCode.Four]=4})[input.KeyCode];if i then choose(i) end
end)
player.CharacterRemoving:Connect(hide)
function Controller.isOpen() return current~=nil end
return Controller