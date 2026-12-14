local npc=workspace.AnimationTestZone.TestNPC
assert(not npc:FindFirstChild("AnimeInkOutline"))
local root=npc.PrimaryPart
local function bestFace(part,worldDirection)
 local candidates={{Enum.NormalId.Front,-part.CFrame.ZVector},{Enum.NormalId.Back,part.CFrame.ZVector},{Enum.NormalId.Right,part.CFrame.XVector},{Enum.NormalId.Left,-part.CFrame.XVector}}
 local best,score=Enum.NormalId.Front,-math.huge
 for _,c in candidates do local d=c[2]:Dot(worldDirection);if d>score then best,score=c[1],d end end
 return best
end
local function layer(part,face,suffix)
 local g=Instance.new("SurfaceGui");g.Name="AnimeInk_"..suffix;g.Face=face;g.SizingMode=Enum.SurfaceGuiSizingMode.FixedSize;g.CanvasSize=Vector2.new(160,224);g.LightInfluence=1;g.AlwaysOnTop=false;g.ZOffset=.008;g.Parent=part
 local f=Instance.new("Frame");f.Name="Ink";f.BackgroundTransparency=1;f.Size=UDim2.fromScale(1,1);f.ClipsDescendants=true;f.Parent=g;return f
end
local function brush(parent,points,widths,color,trans)
 for i=1,#points-1 do
  local a,b=points[i],points[i+1];local d=b-a;local mid=(a+b)*.5
  local f=Instance.new("Frame");f.Name="InkStroke";f.AnchorPoint=Vector2.new(.5,.5);f.Position=UDim2.fromOffset(mid.X,mid.Y);f.Size=UDim2.fromOffset(d.Magnitude+1,widths[i] or widths[#widths]);f.Rotation=math.deg(math.atan2(d.Y,d.X));f.BackgroundColor3=color;f.BackgroundTransparency=trans;f.BorderSizePixel=0;f.Parent=parent
 end
end
local function poly(parent,points,color,trans)
 local minY,maxY=224,0
 for _,v in points do minY=math.min(minY,v.Y);maxY=math.max(maxY,v.Y) end
 for y=math.floor(minY),math.ceil(maxY)-1,3 do
  local xs={}
  for i=1,#points do local a,b=points[i],points[i%#points+1];local yy=y+1.5;if (a.Y<=yy and b.Y>yy) or (b.Y<=yy and a.Y>yy) then table.insert(xs,a.X+(b.X-a.X)*(yy-a.Y)/(b.Y-a.Y)) end end
  table.sort(xs)
  for i=1,#xs-1,2 do local f=Instance.new("Frame");f.Name="CelShadow";f.Position=UDim2.fromOffset(xs[i],y);f.Size=UDim2.fromOffset(xs[i+1]-xs[i],3.05);f.BackgroundColor3=color;f.BackgroundTransparency=trans;f.BorderSizePixel=0;f.Parent=parent end
 end
end
local V=Vector2.new
local count=0
for _,part in npc:GetChildren() do
 if part:IsA("MeshPart") and (part.Name:find("_Sleeve") or part.Name:find("_Pants") or part.Name:find("ChestPocket") or part.Name:find("LowerPocket") or part.Name:find("_ArmGuard")) then
  local face=bestFace(part,root.CFrame.LookVector)
  local f=layer(part,face,"Front")
  local cloth=part.Name:find("_Sleeve") or part.Name:find("_Pants")
  local base=part.Color
  local dark=base:Lerp(Color3.fromRGB(9,12,24),.56)
  local bright=base:Lerp(Color3.fromRGB(128,142,172),.42)
  if cloth then
   local flip=part.Name:find("Left")~=nil
   local function P(x,y) return V(flip and 160-x or x,y) end
   poly(f,{P(18,30),P(60,47),P(114,77),P(145,66),P(116,92),P(58,65),P(30,57)},dark,.05)
   poly(f,{P(128,112),P(80,141),P(38,150),P(18,182),P(58,164),P(101,163),P(145,130)},dark,.10)
   brush(f,{P(21,24),P(59,38),P(96,61)},{5,2.4},bright,.15)
   brush(f,{P(135,104),P(102,127),P(77,131)},{6,2},bright,.16)
   brush(f,{P(40,174),P(62,157),P(96,154)},{2.5,1.2},bright,.25)
   brush(f,{P(65,64),P(112,86),P(137,74)},{2.8,1.1},dark,0)
  else
   poly(f,{V(15,159),V(103,173),V(143,141),V(143,195),V(15,195)},dark,.14)
   brush(f,{V(16,28),V(18,116),V(22,144)},{3.5,2},dark,.12)
   brush(f,{V(25,27),V(111,27),V(137,34)},{4.2,2},bright,.2)
  end
  count+=1
 end
end
local outline=Instance.new("Highlight");outline.Name="AnimeInkOutline";outline.Adornee=npc;outline.FillTransparency=1;outline.OutlineTransparency=.34;outline.OutlineColor=Color3.fromRGB(20,18,26);outline.DepthMode=Enum.HighlightDepthMode.Occluded;outline.Parent=npc
npc:SetAttribute("AnimeInkPreview",true)
return "INK_OVERLAY_GARMENTS="..count