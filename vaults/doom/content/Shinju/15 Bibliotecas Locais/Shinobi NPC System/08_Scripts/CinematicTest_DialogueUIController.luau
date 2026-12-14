local TweenService=game:GetService("TweenService")
local UI={}
local colors={ink=Color3.fromHex("101113"),button=Color3.fromHex("1C1D20"),text=Color3.fromHex("F1EEE7"),gold=Color3.fromHex("CDB58B"),red=Color3.fromHex("A42632"),bar=Color3.fromHex("090909")}
local function frame(parent,name,pos,size,color,trans)
 local f=Instance.new("Frame");f.Name=name;f.Position=pos;f.Size=size;f.BackgroundColor3=color;f.BackgroundTransparency=trans or 0;f.BorderSizePixel=0;f.Parent=parent;return f
end
local function label(parent,name,pos,size,text,font,px,color)
 local l=Instance.new("TextLabel");l.Name=name;l.Position=pos;l.Size=size;l.BackgroundTransparency=1;l.Text=text;l.Font=font;l.TextSize=px;l.TextColor3=color;l.TextWrapped=true;l.TextXAlignment=Enum.TextXAlignment.Left;l.TextYAlignment=Enum.TextYAlignment.Center;l.Parent=parent;return l
end
local function round(p,r) local c=Instance.new("UICorner");c.CornerRadius=UDim.new(0,r);c.Parent=p end
local function tween(o,t,props)
 local tw=TweenService:Create(o,TweenInfo.new(t,Enum.EasingStyle.Quad,Enum.EasingDirection.Out),props);tw:Play();return tw
end
function UI.new(playerGui)
 local g=Instance.new("ScreenGui");g.Name="CinematicTestDialogueGui";g.DisplayOrder=80;g.IgnoreGuiInset=true;g.ResetOnSpawn=false;g.Enabled=false;g.Parent=playerGui
 local top=frame(g,"TopBar",UDim2.fromScale(0,-.10),UDim2.fromScale(1,.10),colors.bar)
 local bottom=frame(g,"BottomBar",UDim2.fromScale(0,1),UDim2.fromScale(1,.12),colors.bar)
 local content=frame(g,"Dialogue",UDim2.fromScale(.04,.61),UDim2.fromScale(.92,.27),colors.ink,1)
 local sc=Instance.new("UISizeConstraint");sc.MaxSize=Vector2.new(1800,260);sc.Parent=content
 local speaker=frame(content,"Speaker",UDim2.fromScale(0,.22),UDim2.fromScale(.55,.78),colors.ink,1)
 local tag=frame(speaker,"NameTag",UDim2.fromScale(0,0),UDim2.new(.65,0,0,32),colors.red,.04);round(tag,4)
 local name=label(tag,"NPCName",UDim2.fromOffset(13,0),UDim2.new(1,-22,1,0),"Habitante da Vila",Enum.Font.GothamBold,18,colors.text)
 local subtitle=label(speaker,"Subtitle",UDim2.new(0,0,0,43),UDim2.new(1,-12,1,-43),"",Enum.Font.GothamMedium,21,colors.text);subtitle.TextYAlignment=Enum.TextYAlignment.Top
 local stroke=Instance.new("UIStroke");stroke.Color=colors.bar;stroke.Thickness=1.5;stroke.Transparency=.3;stroke.Parent=subtitle
 local options=frame(content,"Options",UDim2.fromScale(.60,0),UDim2.fromScale(.40,1),colors.ink,1)
 local list=Instance.new("UIListLayout");list.Padding=UDim.new(0,7);list.SortOrder=Enum.SortOrder.LayoutOrder;list.VerticalAlignment=Enum.VerticalAlignment.Bottom;list.Parent=options
 local buttons={}
 for i=1,3 do
  local b=Instance.new("TextButton");b.Name="Option"..i;b.LayoutOrder=i;b.Size=UDim2.new(1,0,0,46);b.BackgroundColor3=colors.button;b.BackgroundTransparency=.12;b.TextColor3=colors.text;b.Font=Enum.Font.GothamMedium;b.TextSize=17;b.TextWrapped=true;b.TextXAlignment=Enum.TextXAlignment.Left;b.AutoButtonColor=false;b.Selectable=true;b.Parent=options;round(b,5)
  local pad=Instance.new("UIPadding");pad.PaddingLeft=UDim.new(0,13);pad.PaddingRight=UDim.new(0,8);pad.Parent=b
  local edge=frame(b,"Accent",UDim2.new(0,-13,0,0),UDim2.new(0,3,1,0),colors.red,1)
  local function hover(on) tween(b,.12,{BackgroundColor3=on and Color3.fromHex("393034") or colors.button});tween(edge,.12,{BackgroundTransparency=on and 0 or 1}) end
  b.MouseEnter:Connect(function() hover(true) end);b.MouseLeave:Connect(function() hover(false) end);b.SelectionGained:Connect(function() hover(true) end);b.SelectionLost:Connect(function() hover(false) end)
  buttons[i]=b
 end
 local close=Instance.new("TextButton");close.Name="CloseButton";close.AnchorPoint=Vector2.new(1,0);close.Position=UDim2.fromScale(.96,.105);close.Size=UDim2.fromOffset(132,40);close.BackgroundColor3=colors.ink;close.BackgroundTransparency=.18;close.TextColor3=colors.gold;close.Text="Encerrar  ×";close.Font=Enum.Font.GothamMedium;close.TextSize=15;close.Selectable=true;close.Parent=g;round(close,5)
 local transition=Instance.new("ScreenGui");transition.Name="CinematicTestTransitionGui";transition.IgnoreGuiInset=true;transition.ResetOnSpawn=false;transition.DisplayOrder=100;transition.Parent=playerGui;transition.Enabled=false
 local black=frame(transition,"Black",UDim2.fromScale(0,0),UDim2.fromScale(1,1),Color3.new(0,0,0),1);black.Active=true
 local self={gui=g,top=top,bottom=bottom,content=content,options=options,buttons=buttons,close=close,name=name,subtitle=subtitle,transition=transition,black=black,revision=0}
 function self:fade(to,t)
  transition.Enabled=true;if self.fadeTween then self.fadeTween:Cancel() end
  self.fadeTween=tween(black,t,{BackgroundTransparency=to});return self.fadeTween
 end
 function self:show()
  g.Enabled=true;top.Position=UDim2.fromScale(0,-.10);bottom.Position=UDim2.fromScale(0,1);tween(top,.3,{Position=UDim2.fromScale(0,0)});tween(bottom,.3,{Position=UDim2.fromScale(0,.88)})
 end
 function self:hide()
  self.revision+=1;g.Enabled=false;transition.Enabled=false
 end
 function self:write(text)
  self.revision+=1;local rev=self.revision;subtitle.Text=text;subtitle.MaxVisibleGraphemes=0
  task.spawn(function() for _ in utf8.graphemes(text) do if rev~=self.revision then return end;subtitle.MaxVisibleGraphemes+=1;task.wait(.018) end;if rev==self.revision then subtitle.MaxVisibleGraphemes=-1 end end)
 end
 function self:resize()
  local v=workspace.CurrentCamera and workspace.CurrentCamera.ViewportSize or Vector2.new(1920,1080)
  local scale=math.clamp(v.Y/850,.68,1)
  for _,b in buttons do b.Size=UDim2.new(1,0,0,math.max(44,math.floor(46*scale)));b.TextSize=math.max(13,math.floor(17*scale)) end
  subtitle.TextSize=math.max(15,math.floor(21*scale));name.TextSize=math.max(14,math.floor(18*scale))
 end
 return self
end
return UI