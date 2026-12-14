local TweenService=game:GetService("TweenService")
local GuiService=game:GetService("GuiService")
local UI={}
local C={ink=Color3.fromHex("0D0D0F"),charcoal=Color3.fromHex("2C2C2E"),red=Color3.fromHex("8B1E23"),paper=Color3.fromHex("F3E5C6"),gold=Color3.fromHex("D4A656"),wood=Color3.fromHex("6B3F29"),muted=Color3.fromHex("B8ADA0")}
local function frame(parent,n,pos,size,color,alpha)
 local f=Instance.new("Frame");f.Name=n;f.Position=pos;f.Size=size;f.BackgroundColor3=color;f.BackgroundTransparency=alpha or 0;f.BorderSizePixel=0;f.Parent=parent;return f
end
local function label(parent,n,pos,size,txt,font,px,color)
 local l=Instance.new("TextLabel");l.Name=n;l.Position=pos;l.Size=size;l.BackgroundTransparency=1;l.Text=txt;l.Font=font;l.TextSize=px;l.TextColor3=color;l.TextWrapped=true;l.TextXAlignment=Enum.TextXAlignment.Left;l.Parent=parent;return l
end
local function round(p,r) local x=Instance.new("UICorner");x.CornerRadius=UDim.new(0,r);x.Parent=p end
local function stroke(p,color,w,alpha)
 local s=Instance.new("UIStroke");s.ApplyStrokeMode=Enum.ApplyStrokeMode.Border;s.Color=color;s.Thickness=w;s.Transparency=alpha or 0;s.Parent=p;return s
end
local function tween(o,t,props)
 local tw=TweenService:Create(o,TweenInfo.new(t,Enum.EasingStyle.Quad,Enum.EasingDirection.Out),props);tw:Play();return tw
end
local function corner(p,x,y)
 local f=frame(p,"GoldCorner",UDim2.new(x,0,y,0),UDim2.fromOffset(8,8),C.gold);f.AnchorPoint=Vector2.new(.5,.5);f.Rotation=45;round(f,1)
end
function UI.new(playerGui,guiName)
 local g=Instance.new("ScreenGui");g.Name=guiName or "CinematicTestDialogueGui";g.DisplayOrder=80;g.ScreenInsets=Enum.ScreenInsets.CoreUISafeInsets;g.ResetOnSpawn=false;g.Enabled=false;g.Parent=playerGui
 local content=frame(g,"Dialogue",UDim2.new(.5,0,1,-105),UDim2.new(.94,0,0,204),C.ink,1);content.AnchorPoint=Vector2.new(.5,1)
 local sc=Instance.new("UISizeConstraint");sc.MaxSize=Vector2.new(1260,204);sc.Parent=content
 local speaker=frame(content,"Speaker",UDim2.fromScale(0,.1),UDim2.fromScale(.58,.90),C.ink,.08);round(speaker,6);stroke(speaker,C.gold,2,.1)
 local inner=frame(speaker,"InnerFrame",UDim2.fromOffset(5,5),UDim2.new(1,-10,1,-10),C.wood,1);round(inner,4);stroke(inner,C.wood,1,.25)
 for _,x in {0,1} do for _,y in {0,1} do corner(speaker,x,y) end end
 local tag=frame(speaker,"NameTag",UDim2.fromOffset(14,-17),UDim2.new(.67,0,0,38),C.red);round(tag,4);stroke(tag,C.gold,1.7)
 local roll=frame(tag,"ScrollRoll",UDim2.fromOffset(-8,-3),UDim2.fromOffset(14,44),C.wood);round(roll,5);stroke(roll,C.gold,1)
 for _,y in {0,36} do local rim=frame(roll,"Rim",UDim2.fromOffset(-1,y),UDim2.fromOffset(16,7),C.gold);round(rim,2) end
 local glyph=label(tag,"Seal",UDim2.fromOffset(15,0),UDim2.fromOffset(25,38),"✦",Enum.Font.GothamBold,20,C.gold)
 local name=label(tag,"NPCName",UDim2.fromOffset(43,0),UDim2.new(1,-48,1,0),"Habitante da Vila",Enum.Font.GothamBold,18,C.paper)
 local subtitle=label(speaker,"Subtitle",UDim2.fromOffset(22,39),UDim2.new(1,-44,1,-70),"",Enum.Font.GothamMedium,19,C.paper);subtitle.TextYAlignment=Enum.TextYAlignment.Top
 local line=frame(speaker,"OrnamentalLine",UDim2.new(.06,0,1,-19),UDim2.new(.88,0,0,1),C.gold,.55)
 local ornament=label(speaker,"SealDivider",UDim2.new(.5,-14,1,-32),UDim2.fromOffset(28,26),"✦",Enum.Font.GothamBold,15,C.gold);ornament.TextXAlignment=Enum.TextXAlignment.Center;ornament.BackgroundColor3=C.ink;ornament.BackgroundTransparency=0
 local options=frame(content,"Options",UDim2.fromScale(.61,0),UDim2.fromScale(.39,1),C.ink,1)
 local list=Instance.new("UIListLayout");list.Padding=UDim.new(0,7);list.SortOrder=Enum.SortOrder.LayoutOrder;list.VerticalAlignment=Enum.VerticalAlignment.Bottom;list.Parent=options
 local buttons={}
 for i=1,4 do
  local b=Instance.new("TextButton");b.Name="Option"..i;b.LayoutOrder=i;b.Size=UDim2.new(1,0,0,44);b.BackgroundColor3=i==4 and Color3.fromHex("321C1E") or C.charcoal;b.BackgroundTransparency=.05;b.TextColor3=C.paper;b.Font=Enum.Font.GothamMedium;b.TextSize=16;b.TextWrapped=true;b.TextXAlignment=Enum.TextXAlignment.Left;b.AutoButtonColor=false;b.Selectable=true;b.Parent=options;round(b,5)
  local border=stroke(b,i==4 and C.gold or Color3.fromHex("817666"),1.4,.15)
  local pad=Instance.new("UIPadding");pad.PaddingLeft=UDim.new(0,15);pad.PaddingRight=UDim.new(0,9);pad.Parent=b
  local function hover(on) tween(b,.12,{BackgroundColor3=on and Color3.fromHex("584126") or i==4 and Color3.fromHex("321C1E") or C.charcoal});tween(border,.12,{Color=on and C.gold or Color3.fromHex("817666"),Transparency=on and 0 or .15}) end
  b.MouseEnter:Connect(function() hover(true) end);b.MouseLeave:Connect(function() hover(false) end);b.SelectionGained:Connect(function() hover(true) end);b.SelectionLost:Connect(function() hover(false) end)
  b.MouseButton1Down:Connect(function() tween(b,.08,{BackgroundColor3=C.red}) end)
  buttons[i]=b
 end
 for i,b in buttons do b.NextSelectionUp=buttons[i==1 and 4 or i-1];b.NextSelectionDown=buttons[i==4 and 1 or i+1] end
 local close=buttons[4];close.Text="4.  Ah, deixa pra lá."
 local transition=Instance.new("ScreenGui");transition.Name=(guiName or "CinematicTestDialogueGui").."Transition";transition.IgnoreGuiInset=true;transition.ResetOnSpawn=false;transition.DisplayOrder=100;transition.Parent=playerGui;transition.Enabled=false
 local black=frame(transition,"Black",UDim2.fromScale(0,0),UDim2.fromScale(1,1),Color3.new(0,0,0),1);black.Active=true
 local self={gui=g,content=content,options=options,buttons=buttons,close=close,name=name,subtitle=subtitle,transition=transition,black=black,revision=0}
 function self:fade(to,t)
  transition.Enabled=true;if self.fadeTween then self.fadeTween:Cancel() end
  self.fadeTween=tween(black,t,{BackgroundTransparency=to});return self.fadeTween
 end
 function self:show() g.Enabled=true;self:resize() end
 function self:hide() self.revision+=1;g.Enabled=false;transition.Enabled=false end
 function self:write(text)
  self.revision+=1;local rev=self.revision;subtitle.Text=text;subtitle.MaxVisibleGraphemes=0
  local reduced=false;pcall(function() reduced=GuiService.ReducedMotionEnabled end)
  if reduced then subtitle.MaxVisibleGraphemes=-1;return end
  task.spawn(function() for _ in utf8.graphemes(text) do if rev~=self.revision then return end;subtitle.MaxVisibleGraphemes+=1;task.wait(.015) end;if rev==self.revision then subtitle.MaxVisibleGraphemes=-1 end end)
 end
 function self:resize()
  local v=workspace.CurrentCamera and workspace.CurrentCamera.ViewportSize or Vector2.new(1920,1080)
  local compact=v.X<700
  local h=compact and 44 or math.clamp(math.floor(v.Y*.055),44,48)
  local height=4*h+21
  content.Size=UDim2.new(.94,0,0,height);sc.MaxSize=Vector2.new(1260,height)
  content.Position=UDim2.new(.5,0,1,-math.clamp(math.floor(v.Y*.13),52,130))
  for _,b in buttons do b.Size=UDim2.new(1,0,0,h);b.TextSize=compact and 13 or 17 end
  subtitle.TextSize=compact and 14 or 20;name.TextSize=compact and 13 or 18
  tag.Size=UDim2.new(compact and .94 or .67,0,0,38)
 end
 g:GetPropertyChangedSignal("AbsoluteSize"):Connect(function() if g.Enabled then self:resize() end end)
 return self
end
return UI