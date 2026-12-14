--!strict
local Players=game:GetService("Players")
local RS=game:GetService("ReplicatedStorage")
local GuiService=game:GetService("GuiService")
local UIS=game:GetService("UserInputService")
local Anim=require(script.Parent.UIAnimationController)
local player=Players.LocalPlayer
local remotes=RS:WaitForChild("VillageNPCSystem"):WaitForChild("Remotes")
local openRemote=remotes:WaitForChild("OpenDialogue") :: RemoteEvent
local selectRemote=remotes:WaitForChild("SelectQuestion") :: RemoteEvent
local responseRemote=remotes:WaitForChild("DialogueResponse") :: RemoteEvent
local closeRemote=remotes:WaitForChild("CloseDialogue") :: RemoteEvent
local color={base=Color3.fromHex("100B0C"),panel=Color3.fromHex("201416"),red=Color3.fromHex("A4161A"),hot=Color3.fromHex("E63936"),gold=Color3.fromHex("D9B77D"),text=Color3.fromHex("F4E7D1"),muted=Color3.fromHex("B9AAA0")}
type Question={id:string,title:string}
type Payload={token:string,npcId:string,name:string,displayName:string,greeting:string,questions:{Question}}
local Controller={}
local current:Payload?=nil
local pending=false
local previousSelection:GuiObject?=nil
local gui=Instance.new("ScreenGui");gui.Name="VillageDialogueGui";gui.ResetOnSpawn=false;gui.DisplayOrder=20;gui.Enabled=false;gui.ScreenInsets=Enum.ScreenInsets.CoreUISafeInsets;gui.Parent=player:WaitForChild("PlayerGui")
local panel=Instance.new("Frame");panel.Name="MainContainer";panel.AnchorPoint=Vector2.new(.5,1);panel.Position=UDim2.new(.5,0,1,-24);panel.Size=UDim2.new(.88,0,0,330);panel.BackgroundColor3=color.base;panel.BorderSizePixel=0;panel.Parent=gui
local size=Instance.new("UISizeConstraint");size.MaxSize=Vector2.new(720,330);size.Parent=panel
local function decorate(o:GuiObject,border:Color3,radius:number)
 local c=Instance.new("UICorner");c.CornerRadius=UDim.new(0,radius);c.Parent=o
 local s=Instance.new("UIStroke");s.Color=border;s.Thickness=1.2;s.Transparency=.08;s.ApplyStrokeMode=Enum.ApplyStrokeMode.Border;s.Parent=o
end
decorate(panel,color.red,7)
local header=Instance.new("Frame");header.Name="DialoguePanel";header.Position=UDim2.fromOffset(14,14);header.Size=UDim2.new(1,-28,0,112);header.BackgroundColor3=color.panel;header.BorderSizePixel=0;header.Parent=panel;decorate(header,color.red,4)
local portrait=Instance.new("ViewportFrame");portrait.Name="Portrait";portrait.Size=UDim2.fromOffset(100,100);portrait.Position=UDim2.fromOffset(6,6);portrait.BackgroundColor3=Color3.fromHex("251718");portrait.Ambient=Color3.fromRGB(180,170,160);portrait.LightColor=Color3.fromRGB(255,235,213);portrait.LightDirection=Vector3.new(-.6,-.8,-1);portrait.Parent=header;decorate(portrait,color.gold,3)
local npcName=Instance.new("TextLabel");npcName.Name="NPCName";npcName.Text="Habitante da Vila";npcName.TextColor3=color.text;npcName.BackgroundColor3=color.red;npcName.Size=UDim2.fromOffset(188,24);npcName.Position=UDim2.fromOffset(6,90);npcName.Font=Enum.Font.GothamBold;npcName.TextSize=14;npcName.ZIndex=4;npcName.Parent=header
local response=Instance.new("TextLabel");response.Name="DialogueText";response.Position=UDim2.fromOffset(122,8);response.Size=UDim2.new(1,-142,1,-18);response.BackgroundTransparency=1;response.TextColor3=color.text;response.Font=Enum.Font.Gotham;response.TextSize=19;response.TextWrapped=true;response.TextXAlignment=Enum.TextXAlignment.Left;response.TextYAlignment=Enum.TextYAlignment.Top;response.Parent=header
local skip=Instance.new("TextButton");skip.Name="SkipText";skip.Text="";skip.BackgroundTransparency=1;skip.Position=response.Position;skip.Size=response.Size;skip.ZIndex=3;skip.Parent=header;skip.Activated:Connect(function() Anim.skip(response) end)
local questionsFrame=Instance.new("Frame");questionsFrame.Name="QuestionsContainer";questionsFrame.BackgroundTransparency=1;questionsFrame.Position=UDim2.fromOffset(14,138);questionsFrame.Size=UDim2.new(1,-28,0,144);questionsFrame.Parent=panel
local list=Instance.new("UIListLayout");list.Padding=UDim.new(0,5);list.SortOrder=Enum.SortOrder.LayoutOrder;list.Parent=questionsFrame
local function button(name:string,text:string,parent:Instance):TextButton
 local b=Instance.new("TextButton");b.Name=name;b.Text=text;b.Font=Enum.Font.GothamMedium;b.TextColor3=color.text;b.TextSize=17;b.BackgroundColor3=color.panel;b.AutoButtonColor=false;b.Selectable=true;b.BorderSizePixel=0;b.Parent=parent;decorate(b,color.red,5)
 b.MouseEnter:Connect(function() if b.Active then Anim.tween(b,.12,{BackgroundColor3=Color3.fromHex("481719")}) end end)
 b.MouseLeave:Connect(function() Anim.tween(b,.12,{BackgroundColor3=color.panel}) end)
 b.SelectionGained:Connect(function() Anim.tween(b,.12,{BackgroundColor3=Color3.fromHex("481719")}) end)
 b.SelectionLost:Connect(function() Anim.tween(b,.12,{BackgroundColor3=color.panel}) end)
 return b
end
local options:{TextButton}={}
for i=1,3 do
 local b=button("Question"..i,"",questionsFrame);b.Size=UDim2.new(1,0,0,44);b.TextXAlignment=Enum.TextXAlignment.Left;b.LayoutOrder=i
 local pad=Instance.new("UIPadding");pad.PaddingLeft=UDim.new(0,16);pad.PaddingRight=UDim.new(0,10);pad.Parent=b
 table.insert(options,b)
 b.Activated:Connect(function()
   local payload=current
   if not payload or pending or not b.Active then return end
   local q=payload.questions[i];if not q then return end
   pending=true
   for _,opt in options do opt.Active=false;opt.TextColor3=color.muted end
   selectRemote:FireServer(payload.token,q.id)
   task.delay(2,function()
     if current==payload and pending then pending=false;for _,opt in options do opt.Active=true;opt.TextColor3=color.text end end
   end)
 end)
end
local back=button("Return","‹  Voltar",panel);back.Position=UDim2.new(0,14,1,-44);back.Size=UDim2.fromOffset(124,36);back.Visible=false
local close=button("Close","Encerrar  ×",panel);close.AnchorPoint=Vector2.new(1,0);close.Position=UDim2.new(1,-14,1,-44);close.Size=UDim2.fromOffset(140,36)
local function setPortrait(name:string)
 portrait:ClearAllChildren();decorate(portrait,color.gold,3)
 local folder=workspace:FindFirstChild("VillageNPCs");local model=folder and folder:FindFirstChild(name)
 if not model or not model:IsA("Model") then return end
 local head=model:FindFirstChild("Head",true)
 local wm=Instance.new("WorldModel");wm.Parent=portrait
 local copy=model:Clone()
 if not copy then return end
 for _,d in copy:GetDescendants() do
   if d:IsA("BaseScript") or d:IsA("ModuleScript") or d:IsA("ProximityPrompt") or d:IsA("BillboardGui") then d:Destroy()
   elseif d:IsA("BasePart") then d.Anchored=true;d.CanCollide=false end
 end
 copy.Parent=wm
 local cf,sz=copy:GetBoundingBox();local focus=cf.Position+Vector3.new(0,sz.Y*.31,0)
 if head and head:IsA("BasePart") then focus=head.Position end
 local forward=model:GetPivot().LookVector
 local camera=Instance.new("Camera");camera.CFrame=CFrame.lookAt(focus+forward*3.1+Vector3.new(0,.15,0),focus);camera.FieldOfView=35;camera.Parent=portrait;portrait.CurrentCamera=camera
end
local function focus(obj:GuiObject)
 if UIS.GamepadEnabled then GuiService.SelectedObject=obj end
end
local function showQuestions()
 local p=current;if not p then return end
 pending=false;back.Visible=false;questionsFrame.Visible=true
 for i,b in options do local q=p.questions[i];b.Visible=q~=nil;b.Active=q~=nil;b.TextColor3=color.text;b.Text=q and ("•  "..q.title) or "" end
 options[1].NextSelectionUp=close;options[1].NextSelectionDown=options[2];options[2].NextSelectionUp=options[1];options[2].NextSelectionDown=options[3];options[3].NextSelectionUp=options[2];options[3].NextSelectionDown=close;close.NextSelectionUp=options[3];close.NextSelectionDown=options[1]
 Anim.typewrite(response,p.greeting);focus(options[1])
end
local function hide()
 current=nil;pending=false;Anim.skip(response);gui.Enabled=false;portrait:ClearAllChildren()
 if previousSelection and previousSelection:IsDescendantOf(game) then GuiService.SelectedObject=previousSelection else GuiService.SelectedObject=nil end
 previousSelection=nil
end
local function open(p:Payload)
 if not current then previousSelection=GuiService.SelectedObject end
 current=p;gui.Enabled=true;npcName.Text=p.displayName;setPortrait(p.name)
 panel.Position=UDim2.new(.5,0,1,16);Anim.tween(panel,.25,{Position=UDim2.new(.5,0,1,-16)});showQuestions()
end
local function closeRequest()
 local p=current;if not p then return end
 closeRemote:FireServer(p.token);hide()
end
close.Activated:Connect(closeRequest)
back.Activated:Connect(showQuestions)
openRemote.OnClientEvent:Connect(open)
responseRemote.OnClientEvent:Connect(function(token:string,_id:string,text:string)
 if not current or current.token~=token then return end
 pending=false;questionsFrame.Visible=false;back.Visible=true;back.NextSelectionRight=close;close.NextSelectionLeft=back;Anim.typewrite(response,text);focus(back)
end)
closeRemote.OnClientEvent:Connect(function(token:string,_reason:string)
 if current and current.token==token then hide() end
end)
UIS.InputBegan:Connect(function(input,processed)
 if current and not processed and (input.KeyCode==Enum.KeyCode.Escape or input.KeyCode==Enum.KeyCode.ButtonB) then closeRequest() end
end)
player.CharacterAdded:Connect(hide)
function Controller.isOpen():boolean return current~=nil end
return Controller