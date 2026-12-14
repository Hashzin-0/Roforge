-- Stadium builder _G.AS (2026-11-29), pulled from the Ap State build session (v1 and the v2 rebuild).
-- Run the blocks in order with execute_luau (Edit) to rebuild _G.AS after a Studio restart.
-- Blocks also contain the Ap State build calls; skip those parts or change the frame/offset for a new stadium.
-- v3 adds (end of file): AS.decalText, AS.facadeText, AS.fieldText, AS.crest, latest AS.stand2.
-- v2 adds: AS.stand2 (rows from any height), AS.broadleaf / AS.pine (good trees), AS.sweep (coplanar sweep), forest mass and dome mountains.
-- Known: seat text from AS.stand comes out mirrored (lay it along -s); AS.model reuses same-named children.
-- See Dimensions/04 Know-how/Modeling notes/Team stadiums (2026-11-29).md

-- ===== block 1 =====
local AS={}
_G.AS=AS
AS.OX=8000 AS.Y0=4010 AS.C=Vector3.new(8000,0,0)
local Y=Vector3.yAxis
function AS.part(parent,name,cf,size,color,variant,mat)
  local p=Instance.new("Part") p.Anchored=true p.Name=name p.Size=size p.CFrame=cf p.Color=color
  p.Material=mat or Enum.Material.Plastic p.TopSurface=Enum.SurfaceType.Smooth p.BottomSurface=Enum.SurfaceType.Smooth
  local small=0 if size.X<0.6 then small+=1 end if size.Y<0.6 then small+=1 end if size.Z<0.6 then small+=1 end
  if variant and small<2 and p.Material==Enum.Material.Plastic then p.MaterialVariant=variant end
  p.Parent=parent return p
end
function AS.model(parent,name) local m=parent:FindFirstChild(name) if not m then m=Instance.new("Model") m.Name=name m.Parent=parent end return m end
-- side frames: O on wall line at field centre, n outward, t=Y x n
function AS.frame(name,O,n) return {name=name,O=O,n=n,t=Y:Cross(n)} end
function AS.at(F,s,d,y) return F.O+F.n*d+F.t*s+Vector3.new(0,AS.Y0+y,0) end
function AS.blk(parent,name,F,s0,s1,d0,d1,y0,y1,color,variant,mat)
  if s1-s0<0.02 or d1-d0<0.02 or y1-y0<0.02 then return end
  local pos=F.O+F.n*((d0+d1)/2)+F.t*((s0+s1)/2)
  local cf=CFrame.fromMatrix(Vector3.new(pos.X,AS.Y0+(y0+y1)/2,pos.Z),F.t,Y)
  return AS.part(parent,name,cf,Vector3.new(s1-s0,y1-y0,d1-d0),color,variant,mat)
end
-- 5x7 font
AS.FONT={
 A={".###.","#...#","#...#","#####","#...#","#...#","#...#"},
 E={"#####","#....","#....","####.","#....","#....","#####"},
 M={"#...#","##.##","#.#.#","#.#.#","#...#","#...#","#...#"},
 N={"#...#","##..#","##..#","#.#.#","#..##","#..##","#...#"},
 O={".###.","#...#","#...#","#...#","#...#","#...#",".###."},
 P={"####.","#...#","#...#","####.","#....","#....","#...."},
 R={"####.","#...#","#...#","####.","#.#..","#..#.","#...#"},
 S={".####","#....","#....",".###.","....#","....#","####."},
 T={"#####","..#..","..#..","..#..","..#..","..#..","..#.."},
 U={"#...#","#...#","#...#","#...#","#...#","#...#",".###."},
 B={"####.","#...#","#...#","####.","#...#","#...#","####."},
 G={".####","#....","#....","#.###","#...#","#...#",".###."},
 K={"#...#","#..#.","#.#..","##...","#.#..","#..#.","#...#"},
 L={"#....","#....","#....","#....","#....","#....","#####"},
 I={"#####","..#..","..#..","..#..","..#..","..#..","#####"},
 C={".####","#....","#....","#....","#....","#....",".####"},
 D={"####.","#...#","#...#","#...#","#...#","#...#","####."},
 H={"#...#","#...#","#...#","#####","#...#","#...#","#...#"},
 W={"#...#","#...#","#...#","#.#.#","#.#.#","##.##","#...#"},
 Y={"#...#","#...#",".#.#.","..#..","..#..","..#..","..#.."},
 ["1"]={"..#..",".##..","..#..","..#..","..#..","..#..",".###."},
 [" "]={".....",".....",".....",".....",".....",".....","....."},
}
-- returns rects {x0,x1,y0,y1} in pixel units, y up from bottom; width in px
function AS.textRects(str,gap)
  gap=gap or 1
  local cells={} local W=0
  for ci=1,#str do local g=AS.FONT[str:sub(ci,ci)] or AS.FONT[" "]
    for r=1,7 do local row=g[r] for c=1,5 do if row:sub(c,c)=="#" then cells[(W+c-1)..","..(7-r)]=true end end end
    W+=5+(ci<#str and gap or 0)
  end
  local used={} local rects={}
  local function f(x,y) return cells[x..","..y] and not used[x..","..y] end
  for y=0,6 do for x=0,W-1 do if f(x,y) then
    local x1=x while f(x1+1,y) do x1+=1 end
    local y1=y
    while true do local ok=true for xx=x,x1 do if not f(xx,y1+1) then ok=false break end end if not ok then break end y1+=1 end
    for xx=x,x1 do for yy=y,y1 do used[xx..","..yy]=true end end
    rects[#rects+1]={x,x1+1,y,y1+1}
  end end end
  return rects,W
end
-- sign text on a plane: cf = centre of text, X right, Y up, -Z out of the face; px size, depth (extends into +Z)
function AS.signText(parent,str,cf,px,depth,color,gap)
  local rects,W=AS.textRects(str,gap)
  local n=0
  for _,r in ipairs(rects) do
    local cx=((r[1]+r[2])/2-W/2)*px local cy=((r[3]+r[4])/2-3.5)*px
    AS.part(parent,"SignStroke",cf*CFrame.new(cx,cy,depth/2),Vector3.new((r[2]-r[1])*px,(r[4]-r[3])*px,depth),color,nil)
    n+=1
  end
  return n,W*px
end
return "AS ready"

-- ===== block 2 =====
local AS=_G.AS
local C3=Color3.fromRGB
-- split [a,b] by removing gaps (list of {g0,g1}); returns kept spans
local function spans(a,b,gaps)
  local res={{a,b}}
  for _,g in ipairs(gaps) do local nr={}
    for _,r in ipairs(res) do
      if g[2]<=r[1] or g[1]>=r[2] then nr[#nr+1]=r else
        if g[1]>r[1] then nr[#nr+1]={r[1],g[1]} end
        if g[2]<r[2] then nr[#nr+1]={g[2],r[2]} end
      end
    end res=nr end
  return res
end
AS.spans=spans
-- opts: rows, s0, s1, aisles, bench={c1,c2}, tread={c1,c2}, step, gold(row)->list of {g0,g1} gold intervals, endWall colour, cap colour
function AS.stand(parent,F,o)
  local m=AS.model(parent,"Stand_"..F.name)
  local aisleGaps={} for _,a in ipairs(o.aisles) do aisleGaps[#aisleGaps+1]={a-2,a+2} end
  local cnt=0
  for i=0,o.rows-1 do
    local d=3+4*i local top=6+1.5*i
    local tc=(i%2==0) and o.tread[1] or o.tread[2]
    local tr=AS.blk(m,"Tread"..i,F,o.s0,o.s1,d,d+4.3,top-3,top+(i%2==0 and 0.004 or 0),tc,"Studs_2") cnt+=1
    local bc=(i%2==0) and o.bench[1] or o.bench[2]
    local gold=o.gold and o.gold(i) or {}
    for _,sp in ipairs(spans(o.s0+0.6,o.s1-0.6,aisleGaps)) do
      -- split bench run into normal/gold pieces
      local cuts={sp[1],sp[2]}
      for _,g in ipairs(gold) do if g[1]>sp[1] and g[1]<sp[2] then cuts[#cuts+1]=g[1] end if g[2]>sp[1] and g[2]<sp[2] then cuts[#cuts+1]=g[2] end end
      table.sort(cuts)
      for k=1,#cuts-1 do local a,b=cuts[k],cuts[k+1]
        if b-a>0.05 then
          local mid=(a+b)/2 local isG=false for _,g in ipairs(gold) do if mid>g[1] and mid<g[2] then isG=true end end
          AS.blk(m,isG and "BenchGold"..i or "Bench"..i,F,a,b,d+2.1,d+4.1,top-0.05,top+1.0,isG and o.goldColor or bc,"Studs_2") cnt+=1
        end
      end
    end
    for _,a in ipairs(o.aisles) do
      AS.blk(m,"AisleStep"..i,F,a-2,a+2,d+2,d+4.2,top-0.5,top+0.75,o.step,"Studs") cnt+=1
    end
  end
  -- handrails down each aisle centre
  local last=o.rows-1
  for _,a in ipairs(o.aisles) do
    local p0=AS.at(F,a,6,6+1.5*1+0.75+3) local p1=AS.at(F,a,3+4*last+3,6+1.5*last+0.75+3)
    local L=(p1-p0).Magnitude
    local r=AS.part(m,"HandRail",CFrame.lookAt((p0+p1)/2,p1),Vector3.new(0.45,0.45,L),o.rail,nil) cnt+=1
    for i=1,last,7 do local pb=AS.at(F,a,3+4*i+3,6+1.5*i+0.75)
      local h=3+(0) AS.part(m,"RailPost",CFrame.new(pb+Vector3.new(0,h/2,0)),Vector3.new(0.44,h,0.44),o.rail,nil) cnt+=1 end
  end
  -- stepped end walls at both ends
  for _,e in ipairs({{o.s0-1.4,o.s0},{o.s1,o.s1+1.4}}) do
    for i=0,o.rows-1,2 do local d=3+4*i local top=6+1.5*math.min(i+1,o.rows-1)
      AS.blk(m,"EndWall",F,e[1],e[2],d-0.3,d+8.3,-0.7,top+1.6,o.endWall,"Universal") cnt+=1
      AS.blk(m,"EndWallCap",F,e[1]-0.15,e[2]+0.15,d-0.45,d+8.45,top+1.6,top+2.1,o.cap,nil) cnt+=1
    end
  end
  -- back rail wall
  local dB=3+4*o.rows+0.3 local topB=6+1.5*(o.rows-1)
  AS.blk(m,"BackWall",F,o.s0-1.4,o.s1+1.4,dB,dB+1.6,-0.7,topB+4,o.endWall,"Universal") cnt+=1
  AS.blk(m,"BackWallCap",F,o.s0-1.55,o.s1+1.55,dB-0.15,dB+1.75,topB+4,topB+4.6,o.cap,"Weld") cnt+=1
  return m,cnt
end
-- field wall in front of a stand
function AS.fieldWall(parent,F,s0,s1,c)
  local m=AS.model(parent,"FieldWall_"..F.name)
  AS.blk(m,"Wall",F,s0,s1,-0.75,2.55,-0.7,9.6,c.wall,"Universal")
  AS.blk(m,"Pad",F,s0+0.4,s1-0.4,-1.05,-0.6,0.6,4.6,c.pad,"Studs")
  AS.blk(m,"Stripe",F,s0+0.4,s1-0.4,-0.92,-0.62,5.4,6.0,c.stripe,nil)
  AS.blk(m,"Cap",F,s0-0.2,s1+0.2,-0.95,2.85,9.6,10.4,c.cap,"Weld")
  return m
end
return "stand builder ready"

-- ===== block 3 =====
local AS=_G.AS
local C=AS.COL
C.glass=Color3.fromRGB(30,34,44) C.brickD=Color3.fromRGB(122,60,44) C.conc=Color3.fromRGB(176,172,164)
-- viewer facing a stand: right = -t, so text runs along -s
function AS.sign2(parent,name,F,sC,yB,dFront,str,px,depth,color)
  local rects,W=AS.textRects(str,1)
  local half=W*px/2
  for _,q in rects do
    local s0=sC+half-q[2]*px local s1=sC+half-q[1]*px
    AS.blk(parent,name,F,s0,s1,dFront-0.45,dFront+depth,yB+q[3]*px,yB+q[4]*px,color,nil)
  end
  return W*px
end
local CHS=game:GetService("ChangeHistoryService")
local rec=CHS:TryBeginRecording("ApState_WestTower")
local root=workspace.StadiumMap_ApState.StudStadium
local T=AS.model(root,"WestTower")
local F=AS.F.W
local S=112
local blk=AS.blk
-- podium behind stand (mostly hidden)
blk(T,"Podium",F,-S,S,140.0,186,-0.7,59.0,C.brickD,"Universal_4")
-- LEVEL 1 club (y 59-75), face d 140.6
blk(T,"L1Spandrel",F,-S,S,140.6,186,59.0,61.6,C.brick,"Studs")
blk(T,"L1Glass",F,-S+0.3,S-0.3,141.6,186,61.6,72.6,C.glass,nil)
blk(T,"L1Head",F,-S,S,140.6,186,72.6,74.0,C.brick,"Studs")
blk(T,"L1Trim",F,-S-0.3,S+0.3,140.2,186.2,74.0,75.0,C.gold,"Weld")
-- LEVEL 2 suites cantilever over back rows, face d 133
blk(T,"L2Soffit",F,-S,S,133.0,186,75.0,76.6,C.black1,"Universal")
blk(T,"L2Spandrel",F,-S,S,133.0,186,76.6,78.4,C.brick,"Studs")
blk(T,"L2Glass",F,-S+0.3,S-0.3,134.0,186,78.4,89.4,C.glass,nil)
blk(T,"L2Head",F,-S,S,133.0,186,89.4,91.0,C.brick,"Studs")
blk(T,"L2Trim",F,-S-0.3,S+0.3,132.6,186.2,91.0,92.0,C.gold,"Weld")
-- LEVEL 3 press, face d 136
blk(T,"L3Spandrel",F,-S,S,136.0,186,92.0,93.6,C.brick,"Studs")
blk(T,"L3Glass",F,-S+0.3,S-0.3,137.0,186,93.6,104.0,C.glass,nil)
blk(T,"L3Head",F,-S,S,136.0,186,104.0,105.4,C.brick,"Studs")
-- roof fascia with sign, face d 133.6
blk(T,"Fascia",F,-S-1,S+1,133.6,186.4,105.4,118.4,C.black1,"Universal")
blk(T,"FasciaTrimLo",F,-S-1.3,S+1.3,133.2,186.6,105.0,106.0,C.gold,"Weld")
blk(T,"FasciaTrimHi",F,-S-1.3,S+1.3,133.2,186.6,118.4,119.4,C.gold,"Weld")
blk(T,"RoofCap",F,-S-0.8,S+0.8,134.0,186.2,119.4,120.6,C.stoneD,"Studs")
local w=AS.sign2(T,"SignStroke",F,0,107.6,133.6,"AP STATE",1.25,2.5,C.gold)
-- brick piers every 16 studs on all three glass levels (cover glass cuts)
local n=0
for s=-S,S+0.01,16 do
  local s0,s1=s-1.2,s+1.2
  if s<=-S+0.01 then s0,s1=-S-1.0,-S+2.4 elseif s>=S-0.01 then s0,s1=S-2.4,S+1.0 end
  blk(T,"Pier",F,s0,s1,140.2,141.8,59.0,74.0,C.brick,"Studs")
  blk(T,"Pier",F,s0,s1,132.6,134.2,76.6,91.0,C.brick,"Studs")
  blk(T,"Pier",F,s0,s1,135.6,137.2,92.0,105.4,C.brick,"Studs")
  n+=1
end
-- gold mullions between piers (every 4 studs)
for s=-S+4,S-4,4 do
  if math.abs(((s+S)%16))>0.01 then
    blk(T,"Mullion",F,s-0.2,s+0.2,141.3,141.7,61.6,72.6,C.gold,nil)
    blk(T,"Mullion",F,s-0.2,s+0.2,133.7,134.1,78.4,89.4,C.gold,nil)
    blk(T,"Mullion",F,s-0.2,s+0.2,136.7,137.1,93.6,104.0,C.gold,nil)
  end
end
-- side walls (stepped brick ends)
for _,sg in {-1,1} do
  local a,b = sg>0 and S+1.0 or -S-4.0, sg>0 and S+4.0 or -S-1.0
  blk(T,"SideWall",F,a,b,139.6,186.8,-0.7,104.0,C.brickD,"Universal_4")
  blk(T,"SideWallTop",F,a-0.3,b+0.3,139.3,187.0,104.0,105.0,C.stoneD,"Studs")
  blk(T,"SideWallBand",F,a-0.2,b+0.2,139.4,186.9,74.2,75.2,C.gold,"Weld")
end
if rec then CHS:FinishRecording(rec,Enum.FinishRecordingOperation.Commit) end
local c=0 for _,p in T:GetDescendants() do if p:IsA("BasePart") then c+=1 end end
return "tower parts "..c.." signW "..w.." piers "..n

-- ===== block 4 =====
local AS=_G.AS local C=AS.COL local blk=AS.blk
-- generic stacked suite/press building facing the field
-- o: S (half span), dBack, yBase (bottom of first level, just under the stand cap top), podium{d0,y1},
--    levels = {{h=,face=,glass=bool}}, fascia={h=,face=,text=,px=,depth=}, pier=16, brick, glass, trim
function AS.building(parent,name,F,o)
  local M=AS.model(parent,name)
  local S,dB=o.S,o.dBack
  local brick,glass,trim=o.brick or C.brick,o.glass or C.glass,o.trim or C.gold
  if o.podium then blk(M,"Podium",F,-S,S,o.podium.d0,dB,-0.7,o.podium.y1,C.brickD,"Universal_4") end
  local y=o.yBase
  for i,L in o.levels do
    local f=L.face
    if i>1 and L.face<o.levels[i-1].face then blk(M,"Soffit",F,-S,S,f,dB,y,y+1.4,C.black1,"Universal") y+=1.4 end
    blk(M,"Spandrel",F,-S,S,f,dB,y,y+1.8,brick,"Studs")
    local g0,g1=y+1.8,y+L.h-1.6
    if L.glass~=false then
      blk(M,"Glass",F,-S+0.3,S-0.3,f+1.0,dB,g0,g1,glass,nil)
      for s=-S+4,S-4,4 do if math.abs((s+S)%(o.pier or 16))>0.01 then blk(M,"Mullion",F,s-0.2,s+0.2,f+0.7,f+1.1,g0,g1,trim,nil) end end
      for s=-S,S+0.01,(o.pier or 16) do
        local s0,s1=s-1.2,s+1.2
        if s<=-S+0.01 then s0,s1=-S-1.0,-S+2.4 elseif s>=S-0.01 then s0,s1=S-2.4,S+1.0 end
        blk(M,"Pier",F,s0,s1,f-0.4,f+1.2,y,y+L.h,brick,"Studs")
      end
    else
      blk(M,"Wall",F,-S,S,f,dB,g0,g1,brick,"Studs")
    end
    blk(M,"Head",F,-S,S,f,dB,g1,y+L.h,brick,"Studs")
    if L.rail then -- balcony rail in front of a cantilevered level
      blk(M,"BalconyDeck",F,-S,S,f-L.rail,f+0.2,y-0.6,y+0.4,C.stoneD,"Studs")
      blk(M,"BalconyRail",F,-S,S,f-L.rail,f-L.rail+0.5,y+0.4,y+3.6,C.black1,nil)
      blk(M,"BalconyRailTop",F,-S-0.1,S+0.1,f-L.rail-0.15,f-L.rail+0.65,y+3.6,y+4.1,trim,nil)
    end
    y+=L.h
    blk(M,"Trim",F,-S-0.3,S+0.3,f-0.4,dB+0.2,y,y+1.0,trim,"Weld") y+=1.0
  end
  local fa=o.fascia
  if fa then
    blk(M,"Fascia",F,-S-1,S+1,fa.face,dB+0.4,y,y+fa.h,C.black1,"Universal")
    blk(M,"FasciaTrimHi",F,-S-1.3,S+1.3,fa.face-0.4,dB+0.6,y+fa.h,y+fa.h+1,trim,"Weld")
    blk(M,"RoofCap",F,-S-0.8,S+0.8,fa.face+0.4,dB+0.2,y+fa.h+1,y+fa.h+2.2,C.stoneD,"Studs")
    if fa.text then AS.sign2(M,"SignStroke",F,0,y+(fa.h-7*fa.px)/2,fa.face,fa.text,fa.px,fa.depth or 8,trim) end
    y+=fa.h+2.2
  end
  for _,sg in {-1,1} do
    local a,b = sg>0 and S+1.0 or -S-4.0, sg>0 and S+4.0 or -S-1.0
    blk(M,"SideWall",F,a,b,o.sideD0 or (o.levels[1].face-0.6),dB+0.8,-0.7,y-3,C.brickD,"Universal_4")
    blk(M,"SideWallTop",F,a-0.3,b+0.3,(o.sideD0 or (o.levels[1].face-0.6))-0.3,dB+1.0,y-3,y-2,C.stoneD,"Studs")
  end
  return M,y
end
local CHS=game:GetService("ChangeHistoryService")
local rec=CHS:TryBeginRecording("ApState_NorthBuilding")
local root=workspace.StadiumMap_ApState.StudStadium
local M,top=AS.building(root,"NorthBuilding",AS.F.N,{
  S=104,dBack=98,yBase=29.0,podium={d0=60.0,y1=28.4},
  levels={{h=14,face=60.6},{h=14,face=60.6},{h=15,face=54,rail=0}},
  fascia={h=11,face=53.6,text="MOUNTANEERS",px=1.25,depth=8},
})
if rec then CHS:FinishRecording(rec,Enum.FinishRecordingOperation.Commit) end
local c=0 for _,p in M:GetDescendants() do if p:IsA("BasePart") then c+=1 end end
return "north parts "..c.." top "..top

-- ===== block 5 =====
local AS=_G.AS local C=AS.COL local part=AS.part
local CHS=game:GetService("ChangeHistoryService")
local rec=CHS:TryBeginRecording("ApState_Corners")
local root=workspace.StadiumMap_ApState.StudStadium
local K=AS.model(root,"Corners")
local Y0=AS.Y0
C.trunk=Color3.fromRGB(110,74,48)
local leaf={Color3.fromRGB(52,120,62),Color3.fromRGB(62,134,70),Color3.fromRGB(44,108,58),Color3.fromRGB(70,140,76)}
local function box(parent,name,x0,x1,z0,z1,y0,y1,col,var)
  return part(parent,name,CFrame.new((x0+x1)/2,Y0+(y0+y1)/2,(z0+z1)/2),Vector3.new(x1-x0,y1-y0,z1-z0),col,var)
end
AS.box=box
-- stud pine: square trunk + 4 shrinking square tiers
local rng=Random.new(7)
function AS.tree(parent,x,z,y,h)
  local M=AS.model(parent,"Tree")
  local col=leaf[rng:NextInteger(1,#leaf)]
  local tw=1.6
  box(M,"Trunk",x-tw/2,x+tw/2,z-tw/2,z+tw/2,y-0.5,y+h*0.35,C.trunk,"Weld")
  local w=h*0.62 local yy=y+h*0.22
  for i=1,4 do
    local th=h*0.2
    box(M,"Leaves",x-w/2,x+w/2,z-w/2,z+w/2,yy,yy+th+0.003*i,col,"Studs")
    yy+=th*0.8 w*=0.7
  end
  box(M,"Tip",x-w/2,x+w/2,z-w/2,z+w/2,yy,yy+h*0.1,col,"Studs")
  return M
end
local nb=0
-- north corners: berms rising away from the field (+z)
for _,side in {{7700,7869.4},{8130.6,8300}} do
  for k=0,5 do
    box(K,"CornerBerm",side[1]-0.01*k,side[2]+0.01*k,218+12*k,345,-0.7-0.01*k,3+4.2*k,(k%2==0) and C.grass1 or C.grass2,"Universal")
    nb+=1
  end
end
-- south corners: low berms between stand ends and the rock wall
for _,side in {{7700,7846.6},{8153.4,8300}} do
  for k=0,2 do
    box(K,"CornerBerm",side[1]-0.01*k,side[2]+0.01*k,-250.5,-219-10.5*k,-0.7-0.01*k,2.6+1.8*k,(k%2==0) and C.grass1 or C.grass2,"Universal")
    nb+=1
  end
end
-- trees
local nt=0
local function plant(x,z,y,h) AS.tree(K,x,z,y,h) nt+=1 end
for _,sx in {-1,1} do
  for i=0,4 do
    local x=8000+sx*(150+i*28+rng:NextNumber(-4,4))
    plant(x, 290+rng:NextNumber(-20,40), 3+4.2*5, rng:NextNumber(26,38))
    plant(x+sx*10, 250+rng:NextNumber(-8,8), 3+4.2*3, rng:NextNumber(20,30))
  end
  -- south hill tops beside the board
  for i=0,5 do
    local x=8000+sx*(118+i*30+rng:NextNumber(-5,5))
    plant(x,-250-rng:NextNumber(60,88),7.8+3.6*8,rng:NextNumber(24,40))
  end
end
if rec then CHS:FinishRecording(rec,Enum.FinishRecordingOperation.Commit) end
return "berms "..nb.." trees "..nt

-- ===== block 6 =====
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part
local CHS=game:GetService("ChangeHistoryService")
local rec=CHS:TryBeginRecording("ApState_PressBox")
local root=workspace.StadiumMap_ApState.StudStadium
local bin=game.ServerStorage.ApState_moved
local old=Instance.new("Folder") old.Name="ApState_v1_replaced" old.Parent=bin
for _,n in {"WestTower","NorthBuilding","Stand_North","FieldWall_North","Corners","Mountains"} do local m=root:FindFirstChild(n) if m then m.Parent=old end end
-- general stand: rows from any start depth/height
function AS.stand2(parent,name,F,o)
  local m=Instance.new("Model") m.Name=name m.Parent=parent
  local dp=o.depth or 4
  local gaps={} for _,a in o.aisles do table.insert(gaps,{a-2,a+2}) end
  for i=0,o.rows-1 do
    local d=o.d0+dp*i local top=o.y0+o.rise*i
    blk(m,"Tread"..i,F,o.s0,o.s1,d,d+dp+0.3,top-3,top+(i%2==0 and 0.004 or 0),(i%2==0) and o.tread[1] or o.tread[2],"Studs_2")
    for _,sp in AS.spans(o.s0+0.6,o.s1-0.6,gaps) do
      blk(m,"Bench"..i,F,sp[1],sp[2],d+dp-1.9,d+dp+0.1,top-0.05,top+1.0,(i%2==0) and o.bench[1] or o.bench[2],"Studs_2")
      if o.backs then blk(m,"SeatBack"..i,F,sp[1],sp[2],d+dp-0.2,d+dp+0.25,top+1.0,top+2.2,(i%2==0) and o.bench[1] or o.bench[2],nil) end
    end
    for _,a in o.aisles do blk(m,"AisleStep"..i,F,a-2,a+2,d+dp-2,d+dp+0.2,top-0.5,top+0.75,o.step,"Studs") end
  end
  if o.under then blk(m,"UnderFill",F,o.s0,o.s1,o.d0,o.d0+dp*o.rows+0.3,o.under,o.y0-2.9,o.tread[2],"Universal") end
  local last=o.rows-1
  for _,a in o.aisles do
    local p0=AS.at(F,a,o.d0+dp-1,o.y0+0.75+3) local p1=AS.at(F,a,o.d0+dp*last+dp-1,o.y0+o.rise*last+0.75+3)
    part(m,"HandRail",CFrame.lookAt((p0+p1)/2,p1),Vector3.new(0.45,0.45,(p1-p0).Magnitude),o.rail,nil)
  end
  if o.ends~=false then
    for _,e in {{o.s0-1.4,o.s0},{o.s1,o.s1+1.4}} do
      for i=0,o.rows-1,2 do local d=o.d0+dp*i local top=o.y0+o.rise*math.min(i+1,last)
        blk(m,"EndWall",F,e[1],e[2],d-0.3,d+2*dp+0.3,(o.under or -0.7),top+1.6,o.endWall,"Universal")
        blk(m,"EndWallCap",F,e[1]-0.15,e[2]+0.15,d-0.45,d+2*dp+0.45,top+1.6,top+2.1,o.cap,nil)
      end
    end
  end
  if o.back~=false then
    local dB=o.d0+dp*o.rows+0.3 local tB=o.y0+o.rise*last
    blk(m,"BackWall",F,o.s0-1.4,o.s1+1.4,dB,dB+1.6,(o.under or -0.7),tB+4,o.endWall,"Universal")
    blk(m,"BackWallCap",F,o.s0-1.55,o.s1+1.55,dB-0.15,dB+1.75,tB+4,tB+4.6,o.cap,"Weld")
  end
  return m
end
------------------------------------------------------------------ PRESS BOX (west)
local F=AS.F.W
local P=Instance.new("Model") P.Name="PressBox" P.Parent=root
local S=150 local DB=192
local function glassLevel(name,y0,y1,face,glass,mull,step)
  blk(P,name.."BandLow",F,-S,S,face-0.4,DB,y0,y0+1.5,C.white,"Weld")
  blk(P,name.."Glass",F,-S,S,face+0.4,DB,y0+1.5,y1-1.5,glass,nil)
  for s=-S+step,S-step+0.01,step do blk(P,name.."Mullion",F,s-0.5,s+0.5,face+0.1,face+0.7,y0+1.5,y1-1.5,mull,"Weld") end
  blk(P,name.."BandHigh",F,-S,S,face-0.4,DB,y1-1.5,y1,C.white,"Weld")
end
-- 1 brick base with LED ribbon and small windows
blk(P,"BrickBase",F,-S,S,140.2,DB,-0.7,70,C.brickR,"Universal")
blk(P,"RibbonFrame",F,-S,S,139.3,140.4,60.8,66.0,C.black1,"Universal")
for s=-S+2,S-8,10 do blk(P,"RibbonLED",F,s,s+8,139.0,139.5,62.6,64.2,(math.floor((s+S)/10)%3==0) and C.white or C.gold,nil) end
for s=-S+4,S-4,8 do
  blk(P,"BaseWindow",F,s-1.6,s+1.6,139.9,140.6,66.8,69.2,C.glassD,nil)
  blk(P,"BaseSill",F,s-2.0,s+2.0,139.6,140.6,66.4,66.8,C.white,nil)
end
blk(P,"BaseCap",F,-S-0.2,S+0.2,138.9,DB+0.2,70,70.8,C.white,"Weld")
-- 2 loge row: deck, two seat rows, glass rail, suite glass, columns
blk(P,"LogeDeck",F,-S,S,131.5,DB,69.4,71.4,C.white,"Studs")
blk(P,"LogeTreadA",F,-S,S,133.2,141.0,71.4,72.4,C.whiteD,"Studs_2")
blk(P,"LogeTreadB",F,-S,S,137.0,141.0,72.4,73.9,C.whiteD,"Studs_2")
for s=-S+1,S-4,4 do
  blk(P,"LogeSeat",F,s,s+3,134.6,136.4,72.4,73.4,C.seatD,"Studs_2")
  blk(P,"LogeSeatBack",F,s,s+3,136.3,136.8,73.4,75.0,C.seatD,nil)
  blk(P,"LogeSeat",F,s,s+3,138.6,140.4,73.9,74.9,C.seatD2,"Studs_2")
  blk(P,"LogeSeatBack",F,s,s+3,140.3,140.8,74.9,76.5,C.seatD2,nil)
end
local rail=blk(P,"LogeGlassRail",F,-S,S,131.7,132.1,71.4,74.6,C.glassL,nil) rail.Transparency=0.35
blk(P,"LogeRailTop",F,-S,S,131.5,132.3,74.6,75.1,C.white,nil)
blk(P,"SuiteGlass",F,-S,S,141.3,DB,73.9,84.6,C.glassD,nil)
for s=-S+8,S-7.99,8 do blk(P,"SuiteMullion",F,s-0.4,s+0.4,141.0,141.6,73.9,84.6,C.white,nil) end
for s=-S+16,S-15.99,16 do blk(P,"LogeColumn",F,s-0.7,s+0.7,132.4,133.8,71.4,84.6,C.white,"Weld") end
-- 3 fascia with name
blk(P,"Fascia",F,-S,S,131.0,DB,84.6,93.0,C.white,"Universal")
blk(P,"FasciaStripe",F,-S-0.1,S+0.1,130.7,131.3,84.6,85.4,C.gold,nil)
AS.sign2(P,"FasciaText",F,0,85.9,131.0,"AP STATE STADIUM",0.95,6,C.black1)
-- 4..7 glass, black/gold band, glass, white top
glassLevel("L2",93,107,134,C.glassL,C.white,5.5)
blk(P,"BlackBand",F,-S,S,133.2,DB,107,110.6,C.black1,"Weld")
blk(P,"GoldBand",F,-S-0.1,S+0.1,132.9,133.6,108.2,109.4,C.gold,nil)
glassLevel("L3",110.6,124,135,C.glassL,C.white,5.5)
blk(P,"L4Wall",F,-S,S,136,DB,124,140,C.white,"Universal")
blk(P,"L4Windows",F,-S+2,S-2,135.6,136.4,126,132,C.glassD,nil)
for s=-S+6,S-5.99,4 do blk(P,"L4Mullion",F,s-0.35,s+0.35,135.3,135.8,126,132,C.white,nil) end
blk(P,"L4Sill",F,-S+1.6,S-1.6,135.2,136.3,125.6,126.1,C.gold,nil)
AS.sign2(P,"TopText",F,0,132.9,136,"MOUNTANEERS",0.85,5,C.black1)
-- 8 roof
blk(P,"Roof",F,-S-0.5,S+0.5,135.6,DB+0.5,140,142.2,C.whiteD,"Studs_2")
blk(P,"RoofFascia",F,-S-0.8,S+0.8,135.2,136.0,140.0,142.6,C.gold,"Weld")
-- 9 brick stair towers at both ends
for _,sg in {-1,1} do
  local a,b = sg>0 and S or -S-16, sg>0 and S+16 or -S
  blk(P,"StairTower",F,a,b,138.6,DB+1,-0.7,146,C.brickR,"Universal")
  local mid=(a+b)/2
  blk(P,"TowerSlotFrame",F,mid-2.6,mid+2.6,138.2,138.9,74,138.6,C.white,"Weld")
  blk(P,"TowerSlot",F,mid-1.8,mid+1.8,137.9,138.4,74.8,137.8,C.glassL,nil)
  for y=80,132,8 do blk(P,"TowerSlotBar",F,mid-1.8,mid+1.8,137.6,138.0,y,y+0.6,C.white,nil) end
  blk(P,"TowerCap",F,a-0.3,b+0.3,138.3,DB+1.3,146,147.2,C.gold,"Weld")
  blk(P,"TowerBand",F,a-0.2,b+0.2,138.4,DB+1.2,70,70.8,C.white,"Weld")
end
-- 10 roof light rigs (two)
local lamp=Color3.fromRGB(255,246,220)
for _,s in {-86,86} do
  blk(P,"RigMast",F,s-1.5,s+1.5,168,171,142,176,C.whiteD,"Weld")
  local pos=AS.at(F,s,169.5,182)
  local look=CFrame.lookAt(pos,pos-F.n)*CFrame.Angles(math.rad(-20),0,0)
  part(P,"RigPanel",look,Vector3.new(28,13,2),C.black1,"Universal")
  part(P,"RigTrim",look*CFrame.new(0,7,0),Vector3.new(28.6,1,2.6),C.gold,"Weld")
  for r=0,2 do for c=0,4 do part(P,"Lamp",look*CFrame.new(-10.8+c*5.4,-4+r*4,-1.2),Vector3.new(4,3,0.8),lamp,nil,Enum.Material.Neon) end end
end
if rec then CHS:FinishRecording(rec,Enum.FinishRecordingOperation.Commit) end
local c=0 for _,p in P:GetDescendants() do if p:IsA("BasePart") then c+=1 end end
return "pressbox parts "..c

-- ===== block 7 =====
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part
local CHS=game:GetService("ChangeHistoryService")
local rec=CHS:TryBeginRecording("ApState_PressBox")
local root=workspace.StadiumMap_ApState.StudStadium
local bin=game.ServerStorage.ApState_moved
local old=Instance.new("Folder") old.Name="ApState_v1_replaced" old.Parent=bin
for _,n in {"WestTower","NorthBuilding","Stand_North","FieldWall_North","Corners","Mountains"} do local m=root:FindFirstChild(n) if m then m.Parent=old end end
-- general stand: rows from any start depth/height
function AS.stand2(parent,name,F,o)
  local m=Instance.new("Model") m.Name=name m.Parent=parent
  local dp=o.depth or 4
  local gaps={} for _,a in o.aisles do table.insert(gaps,{a-2,a+2}) end
  for i=0,o.rows-1 do
    local d=o.d0+dp*i local top=o.y0+o.rise*i
    blk(m,"Tread"..i,F,o.s0,o.s1,d,d+dp+0.3,top-3,top+(i%2==0 and 0.004 or 0),(i%2==0) and o.tread[1] or o.tread[2],"Studs_2")
    for _,sp in AS.spans(o.s0+0.6,o.s1-0.6,gaps) do
      blk(m,"Bench"..i,F,sp[1],sp[2],d+dp-1.9,d+dp+0.1,top-0.05,top+1.0,(i%2==0) and o.bench[1] or o.bench[2],"Studs_2")
      if o.backs then blk(m,"SeatBack"..i,F,sp[1],sp[2],d+dp-0.2,d+dp+0.25,top+1.0,top+2.2,(i%2==0) and o.bench[1] or o.bench[2],nil) end
    end
    for _,a in o.aisles do blk(m,"AisleStep"..i,F,a-2,a+2,d+dp-2,d+dp+0.2,top-0.5,top+0.75,o.step,"Studs") end
  end
  if o.under then blk(m,"UnderFill",F,o.s0,o.s1,o.d0,o.d0+dp*o.rows+0.3,o.under,o.y0-2.9,o.tread[2],"Universal") end
  local last=o.rows-1
  for _,a in o.aisles do
    local p0=AS.at(F,a,o.d0+dp-1,o.y0+0.75+3) local p1=AS.at(F,a,o.d0+dp*last+dp-1,o.y0+o.rise*last+0.75+3)
    part(m,"HandRail",CFrame.lookAt((p0+p1)/2,p1),Vector3.new(0.45,0.45,(p1-p0).Magnitude),o.rail,nil)
  end
  if o.ends~=false then
    for _,e in {{o.s0-1.4,o.s0},{o.s1,o.s1+1.4}} do
      for i=0,o.rows-1,2 do local d=o.d0+dp*i local top=o.y0+o.rise*math.min(i+1,last)
        blk(m,"EndWall",F,e[1],e[2],d-0.3,d+2*dp+0.3,(o.under or -0.7),top+1.6,o.endWall,"Universal")
        blk(m,"EndWallCap",F,e[1]-0.15,e[2]+0.15,d-0.45,d+2*dp+0.45,top+1.6,top+2.1,o.cap,nil)
      end
    end
  end
  if o.back~=false then
    local dB=o.d0+dp*o.rows+0.3 local tB=o.y0+o.rise*last
    blk(m,"BackWall",F,o.s0-1.4,o.s1+1.4,dB,dB+1.6,(o.under or -0.7),tB+4,o.endWall,"Universal")
    blk(m,"BackWallCap",F,o.s0-1.55,o.s1+1.55,dB-0.15,dB+1.75,tB+4,tB+4.6,o.cap,"Weld")
  end
  return m
end
------------------------------------------------------------------ PRESS BOX (west)
local F=AS.F.W
local P=Instance.new("Model") P.Name="PressBox" P.Parent=root
local S=150 local DB=192
local function glassLevel(name,y0,y1,face,glass,mull,step)
  blk(P,name.."BandLow",F,-S,S,face-0.4,DB,y0,y0+1.5,C.white,"Weld")
  blk(P,name.."Glass",F,-S,S,face+0.4,DB,y0+1.5,y1-1.5,glass,nil)
  for s=-S+step,S-step+0.01,step do blk(P,name.."Mullion",F,s-0.5,s+0.5,face+0.1,face+0.7,y0+1.5,y1-1.5,mull,"Weld") end
  blk(P,name.."BandHigh",F,-S,S,face-0.4,DB,y1-1.5,y1,C.white,"Weld")
end
-- 1 brick base with LED ribbon and small windows
blk(P,"BrickBase",F,-S,S,140.2,DB,-0.7,70,C.brickR,"Universal")
blk(P,"RibbonFrame",F,-S,S,139.3,140.4,60.8,66.0,C.black1,"Universal")
for s=-S+2,S-8,10 do blk(P,"RibbonLED",F,s,s+8,139.0,139.5,62.6,64.2,(math.floor((s+S)/10)%3==0) and C.white or C.gold,nil) end
for s=-S+4,S-4,8 do
  blk(P,"BaseWindow",F,s-1.6,s+1.6,139.9,140.6,66.8,69.2,C.glassD,nil)
  blk(P,"BaseSill",F,s-2.0,s+2.0,139.6,140.6,66.4,66.8,C.white,nil)
end
blk(P,"BaseCap",F,-S-0.2,S+0.2,138.9,DB+0.2,70,70.8,C.white,"Weld")
-- 2 loge row: deck, two seat rows, glass rail, suite glass, columns
blk(P,"LogeDeck",F,-S,S,131.5,DB,69.4,71.4,C.white,"Studs")
blk(P,"LogeTreadA",F,-S,S,133.2,141.0,71.4,72.4,C.whiteD,"Studs_2")
blk(P,"LogeTreadB",F,-S,S,137.0,141.0,72.4,73.9,C.whiteD,"Studs_2")
for s=-S+1,S-4,4 do
  blk(P,"LogeSeat",F,s,s+3,134.6,136.4,72.4,73.4,C.seatD,"Studs_2")
  blk(P,"LogeSeatBack",F,s,s+3,136.3,136.8,73.4,75.0,C.seatD,nil)
  blk(P,"LogeSeat",F,s,s+3,138.6,140.4,73.9,74.9,C.seatD2,"Studs_2")
  blk(P,"LogeSeatBack",F,s,s+3,140.3,140.8,74.9,76.5,C.seatD2,nil)
end
local rail=blk(P,"LogeGlassRail",F,-S,S,131.7,132.1,71.4,74.6,C.glassL,nil) rail.Transparency=0.35
blk(P,"LogeRailTop",F,-S,S,131.5,132.3,74.6,75.1,C.white,nil)
blk(P,"SuiteGlass",F,-S,S,141.3,DB,73.9,84.6,C.glassD,nil)
for s=-S+8,S-7.99,8 do blk(P,"SuiteMullion",F,s-0.4,s+0.4,141.0,141.6,73.9,84.6,C.white,nil) end
for s=-S+16,S-15.99,16 do blk(P,"LogeColumn",F,s-0.7,s+0.7,132.4,133.8,71.4,84.6,C.white,"Weld") end
-- 3 fascia with name
blk(P,"Fascia",F,-S,S,131.0,DB,84.6,93.0,C.white,"Universal")
blk(P,"FasciaStripe",F,-S-0.1,S+0.1,130.7,131.3,84.6,85.4,C.gold,nil)
AS.sign2(P,"FasciaText",F,0,85.9,131.0,"AP STATE STADIUM",0.95,6,C.black1)
-- 4..7 glass, black/gold band, glass, white top
glassLevel("L2",93,107,134,C.glassL,C.white,5.5)
blk(P,"BlackBand",F,-S,S,133.2,DB,107,110.6,C.black1,"Weld")
blk(P,"GoldBand",F,-S-0.1,S+0.1,132.9,133.6,108.2,109.4,C.gold,nil)
glassLevel("L3",110.6,124,135,C.glassL,C.white,5.5)
blk(P,"L4Wall",F,-S,S,136,DB,124,140,C.white,"Universal")
blk(P,"L4Windows",F,-S+2,S-2,135.6,136.4,126,132,C.glassD,nil)
for s=-S+6,S-5.99,4 do blk(P,"L4Mullion",F,s-0.35,s+0.35,135.3,135.8,126,132,C.white,nil) end
blk(P,"L4Sill",F,-S+1.6,S-1.6,135.2,136.3,125.6,126.1,C.gold,nil)
AS.sign2(P,"TopText",F,0,132.9,136,"MOUNTANEERS",0.85,5,C.black1)
-- 8 roof
blk(P,"Roof",F,-S-0.5,S+0.5,135.6,DB+0.5,140,142.2,C.whiteD,"Studs_2")
blk(P,"RoofFascia",F,-S-0.8,S+0.8,135.2,136.0,140.0,142.6,C.gold,"Weld")
-- 9 brick stair towers at both ends
for _,sg in {-1,1} do
  local a,b = sg>0 and S or -S-16, sg>0 and S+16 or -S
  blk(P,"StairTower",F,a,b,138.6,DB+1,-0.7,146,C.brickR,"Universal")
  local mid=(a+b)/2
  blk(P,"TowerSlotFrame",F,mid-2.6,mid+2.6,138.2,138.9,74,138.6,C.white,"Weld")
  blk(P,"TowerSlot",F,mid-1.8,mid+1.8,137.9,138.4,74.8,137.8,C.glassL,nil)
  for y=80,132,8 do blk(P,"TowerSlotBar",F,mid-1.8,mid+1.8,137.6,138.0,y,y+0.6,C.white,nil) end
  blk(P,"TowerCap",F,a-0.3,b+0.3,138.3,DB+1.3,146,147.2,C.gold,"Weld")
  blk(P,"TowerBand",F,a-0.2,b+0.2,138.4,DB+1.2,70,70.8,C.white,"Weld")
end
-- 10 roof light rigs (two)
local lamp=Color3.fromRGB(255,246,220)
for _,s in {-86,86} do
  blk(P,"RigMast",F,s-1.5,s+1.5,168,171,142,176,C.whiteD,"Weld")
  local pos=AS.at(F,s,169.5,182)
  local look=CFrame.lookAt(pos,pos-F.n)*CFrame.Angles(math.rad(-20),0,0)
  part(P,"RigPanel",look,Vector3.new(28,13,2),C.black1,"Universal")
  part(P,"RigTrim",look*CFrame.new(0,7,0),Vector3.new(28.6,1,2.6),C.gold,"Weld")
  for r=0,2 do for c=0,4 do part(P,"Lamp",look*CFrame.new(-10.8+c*5.4,-4+r*4,-1.2),Vector3.new(4,3,0.8),lamp,nil,Enum.Material.Neon) end end
end
if rec then CHS:FinishRecording(rec,Enum.FinishRecordingOperation.Commit) end
local c=0 for _,p in P:GetDescendants() do if p:IsA("BasePart") then c+=1 end end
return "pressbox parts "..c

-- ===== block 8 =====
local AS=_G.AS local part=AS.part local C3=Color3.fromRGB
local function mul(c,k) return Color3.new(math.clamp(c.R*k,0,1),math.clamp(c.G*k,0,1),math.clamp(c.B*k,0,1)) end
AS.LEAF={C3(64,140,64),C3(76,152,70),C3(56,126,60),C3(88,160,74),C3(70,134,56)}
AS.PINE={C3(36,92,58),C3(44,104,64),C3(32,82,52),C3(50,112,68)}
local BARK=C3(108,76,52) local BARKD=C3(88,60,42)
-- broadleaf: base at (x,y,z) world, height h, rng
function AS.broadleaf(parent,x,y,z,h,rng)
  local M=Instance.new("Model") M.Name="Tree" M.Parent=parent
  local base=CFrame.new(x,y,z)*CFrame.Angles(0,math.rad(15*rng:NextInteger(0,5)),0)
  local function b(name,ox,oy,oz,sx,sy,sz,col,var) return part(M,name,base*CFrame.new(ox,oy+sy/2,oz),Vector3.new(sx,sy,sz),col,var) end
  local tw=math.max(1.8,h*0.07)
  b("Trunk",0,-0.6,0,tw,h*0.45+0.6,tw,BARK,"Weld")
  for _,o in {{1,0},{-1,0},{0,1},{0,-1}} do b("Root",o[1]*tw*0.62,-0.6,o[2]*tw*0.62,o[1]~=0 and tw*0.5 or tw*0.8,1.6+0.6,o[2]~=0 and tw*0.5 or tw*0.8,BARKD,"Weld") end
  b("Branch",tw*0.9,h*0.33,0,tw*1.4,tw*0.55,tw*0.55,BARK,"Weld")
  b("Branch",0,h*0.38,-tw*0.9,tw*0.55,tw*0.55,tw*1.4,BARK,"Weld")
  local leaf=AS.LEAF[rng:NextInteger(1,#AS.LEAF)] local dark=mul(leaf,0.8)
  local cy=h*0.42
  b("CanopyUnder",0,cy,0,h*0.62,h*0.1,h*0.62,dark,"Studs")
  b("Canopy",0,cy+h*0.08,0,h*0.56,h*0.36,h*0.56,leaf,"Studs")
  for _,o in {{1,0},{-1,0},{0,1},{0,-1}} do
    local s=h*rng:NextNumber(0.34,0.42)
    b("Lobe",o[1]*h*0.27,cy+h*rng:NextNumber(0.04,0.12),o[2]*h*0.27,s,h*rng:NextNumber(0.24,0.3),s,(rng:NextNumber()<0.5) and leaf or dark,"Studs")
  end
  for _,o in {{1,1},{-1,1},{1,-1},{-1,-1}} do
    if rng:NextNumber()<0.75 then local s=h*rng:NextNumber(0.24,0.3)
      b("Lobe",o[1]*h*0.22,cy+h*rng:NextNumber(0.14,0.24),o[2]*h*0.22,s,h*0.22,s,leaf,"Studs") end
  end
  local ts=h*rng:NextNumber(0.3,0.38)
  b("Crown",rng:NextNumber(-0.05,0.05)*h,cy+h*0.42,rng:NextNumber(-0.05,0.05)*h,ts,h*0.18,ts,mul(leaf,1.08),"Studs")
  b("CrownTop",0,cy+h*0.56,0,ts*0.55,h*0.08,ts*0.55,mul(leaf,1.08),"Studs")
  return M
end
function AS.pine(parent,x,y,z,h,rng)
  local M=Instance.new("Model") M.Name="Pine" M.Parent=parent
  local base=CFrame.new(x,y,z)*CFrame.Angles(0,math.rad(15*rng:NextInteger(0,5)),0)
  local function b(name,cf,sx,sy,sz,col,var) return part(M,name,cf,Vector3.new(sx,sy,sz),col,var) end
  local tw=math.max(1.6,h*0.05)
  b("Trunk",base*CFrame.new(0,(h*0.3-0.6)/2,0),tw,h*0.3+0.6,tw,BARK,"Weld")
  local col=AS.PINE[rng:NextInteger(1,#AS.PINE)]
  local tiers=6
  for i=0,tiers-1 do
    local f=1-i/tiers
    local w=h*(0.12+0.46*f) local th=h*0.13
    local y=h*0.18+i*h*0.12
    local rot=(i%2==0) and 0 or 45
    local c=(i%2==0) and col or mul(col,0.88)
    local cf=base*CFrame.Angles(0,math.rad(rot),0)*CFrame.new(0,y+th/2,0)
    b("Needles",cf,w,th+0.003*i,w*0.42,c,"Studs")
    b("Needles",cf,w*0.42,th+0.003*i+0.002,w,c,"Studs")
    b("NeedleCore",cf*CFrame.new(0,0.001,0),w*0.66,th*0.9,w*0.66,c,"Studs")
  end
  b("Tip",base*CFrame.new(0,h*0.18+tiers*h*0.12+h*0.04,0),h*0.07,h*0.1,h*0.07,col,"Studs")
  return M
end
-- test row near the field
local T=workspace.StadiumMap_ApState.StudStadium:FindFirstChild("TreeTest") or Instance.new("Model",workspace.StadiumMap_ApState.StudStadium) T.Name="TreeTest"
T:ClearAllChildren()
local rng=Random.new(11)
AS.broadleaf(T,8000-40,4009.9,-150,30,rng) AS.broadleaf(T,8000,4009.9,-150,36,rng) AS.pine(T,8000+40,4009.9,-150,40,rng) AS.pine(T,8000+75,4009.9,-150,32,rng)
return "ok"

-- ===== block 9 =====
local AS=_G.AS local part=AS.part local C3=Color3.fromRGB
local function mul(c,k) return Color3.new(math.clamp(c.R*k,0,1),math.clamp(c.G*k,0,1),math.clamp(c.B*k,0,1)) end
AS.LEAF={C3(64,140,64),C3(76,152,70),C3(56,126,60),C3(88,160,74),C3(70,134,56)}
AS.PINE={C3(36,92,58),C3(44,104,64),C3(32,82,52),C3(50,112,68)}
local BARK=C3(108,76,52) local BARKD=C3(88,60,42)
-- broadleaf: base at (x,y,z) world, height h, rng
function AS.broadleaf(parent,x,y,z,h,rng)
  local M=Instance.new("Model") M.Name="Tree" M.Parent=parent
  local base=CFrame.new(x,y,z)*CFrame.Angles(0,math.rad(15*rng:NextInteger(0,5)),0)
  local function b(name,ox,oy,oz,sx,sy,sz,col,var) return part(M,name,base*CFrame.new(ox,oy+sy/2,oz),Vector3.new(sx,sy,sz),col,var) end
  local tw=math.max(1.8,h*0.07)
  b("Trunk",0,-0.6,0,tw,h*0.45+0.6,tw,BARK,"Weld")
  for _,o in {{1,0},{-1,0},{0,1},{0,-1}} do b("Root",o[1]*tw*0.62,-0.6,o[2]*tw*0.62,o[1]~=0 and tw*0.5 or tw*0.8,1.6+0.6,o[2]~=0 and tw*0.5 or tw*0.8,BARKD,"Weld") end
  b("Branch",tw*0.9,h*0.33,0,tw*1.4,tw*0.55,tw*0.55,BARK,"Weld")
  b("Branch",0,h*0.38,-tw*0.9,tw*0.55,tw*0.55,tw*1.4,BARK,"Weld")
  local leaf=AS.LEAF[rng:NextInteger(1,#AS.LEAF)] local dark=mul(leaf,0.8)
  local cy=h*0.42
  b("CanopyUnder",0,cy,0,h*0.62,h*0.1,h*0.62,dark,"Studs")
  b("Canopy",0,cy+h*0.08,0,h*0.56,h*0.36,h*0.56,leaf,"Studs")
  for _,o in {{1,0},{-1,0},{0,1},{0,-1}} do
    local s=h*rng:NextNumber(0.34,0.42)
    b("Lobe",o[1]*h*0.27,cy+h*rng:NextNumber(0.04,0.12),o[2]*h*0.27,s,h*rng:NextNumber(0.24,0.3),s,(rng:NextNumber()<0.5) and leaf or dark,"Studs")
  end
  for _,o in {{1,1},{-1,1},{1,-1},{-1,-1}} do
    if rng:NextNumber()<0.75 then local s=h*rng:NextNumber(0.24,0.3)
      b("Lobe",o[1]*h*0.22,cy+h*rng:NextNumber(0.14,0.24),o[2]*h*0.22,s,h*0.22,s,leaf,"Studs") end
  end
  local ts=h*rng:NextNumber(0.3,0.38)
  b("Crown",rng:NextNumber(-0.05,0.05)*h,cy+h*0.42,rng:NextNumber(-0.05,0.05)*h,ts,h*0.18,ts,mul(leaf,1.08),"Studs")
  b("CrownTop",0,cy+h*0.56,0,ts*0.55,h*0.08,ts*0.55,mul(leaf,1.08),"Studs")
  return M
end
function AS.pine(parent,x,y,z,h,rng)
  local M=Instance.new("Model") M.Name="Pine" M.Parent=parent
  local base=CFrame.new(x,y,z)*CFrame.Angles(0,math.rad(15*rng:NextInteger(0,5)),0)
  local function b(name,cf,sx,sy,sz,col,var) return part(M,name,cf,Vector3.new(sx,sy,sz),col,var) end
  local tw=math.max(1.6,h*0.05)
  b("Trunk",base*CFrame.new(0,(h*0.3-0.6)/2,0),tw,h*0.3+0.6,tw,BARK,"Weld")
  local col=AS.PINE[rng:NextInteger(1,#AS.PINE)]
  local tiers=6
  for i=0,tiers-1 do
    local f=1-i/tiers
    local w=h*(0.12+0.46*f) local th=h*0.13
    local y=h*0.18+i*h*0.12
    local rot=(i%2==0) and 0 or 45
    local c=(i%2==0) and col or mul(col,0.88)
    local cf=base*CFrame.Angles(0,math.rad(rot),0)*CFrame.new(0,y+th/2,0)
    b("Needles",cf,w,th+0.003*i,w*0.42,c,"Studs")
    b("Needles",cf,w*0.42,th+0.003*i+0.002,w,c,"Studs")
    b("NeedleCore",cf*CFrame.new(0,0.001,0),w*0.66,th*0.9,w*0.66,c,"Studs")
  end
  b("Tip",base*CFrame.new(0,h*0.18+tiers*h*0.12+h*0.04,0),h*0.07,h*0.1,h*0.07,col,"Studs")
  return M
end
-- test row near the field
local T=workspace.StadiumMap_ApState.StudStadium:FindFirstChild("TreeTest") or Instance.new("Model",workspace.StadiumMap_ApState.StudStadium) T.Name="TreeTest"
T:ClearAllChildren()
local rng=Random.new(11)
AS.broadleaf(T,8000-40,4009.9,-150,30,rng) AS.broadleaf(T,8000,4009.9,-150,36,rng) AS.pine(T,8000+40,4009.9,-150,40,rng) AS.pine(T,8000+75,4009.9,-150,32,rng)
return "ok"

-- ===== block 10 =====
local AS=_G.AS
local function aligned(cf)
  local function ax(v) return math.max(math.abs(v.X),math.abs(v.Y),math.abs(v.Z))>0.9999 end
  return ax(cf.RightVector) and ax(cf.UpVector)
end
local function aabb(p)
  local cf=p.CFrame local s=p.Size
  local ex=Vector3.new(
    math.abs(cf.RightVector.X)*s.X+math.abs(cf.UpVector.X)*s.Y+math.abs(cf.LookVector.X)*s.Z,
    math.abs(cf.RightVector.Y)*s.X+math.abs(cf.UpVector.Y)*s.Y+math.abs(cf.LookVector.Y)*s.Z,
    math.abs(cf.RightVector.Z)*s.X+math.abs(cf.UpVector.Z)*s.Y+math.abs(cf.LookVector.Z)*s.Z)/2
  return cf.Position-ex,cf.Position+ex
end
AS.aabb=aabb
local function grow(p,a,g)
  local cf=p.CFrame local s=p.Size
  local w=({Vector3.xAxis,Vector3.yAxis,Vector3.zAxis})[a]
  if math.abs(cf.RightVector:Dot(w))>0.9 then s+=Vector3.new(g,0,0)
  elseif math.abs(cf.UpVector:Dot(w))>0.9 then s+=Vector3.new(0,g,0)
  else s+=Vector3.new(0,0,g) end
  p.Size=s p.CFrame=cf
end
-- sweep(mine, others) -> history of fixes per pass
function AS.sweep(mine,others,maxPass)
  local CELL=40 local hist={} local counter={}
  for pass=1,maxPass or 16 do
    local items={}
    for _,p in mine do if aligned(p.CFrame) then local lo,hi=aabb(p) table.insert(items,{p=p,lo=lo,hi=hi,mine=true}) end end
    for _,p in others do if aligned(p.CFrame) then local lo,hi=aabb(p) table.insert(items,{p=p,lo=lo,hi=hi,mine=false}) end end
    local grid={}
    for i,it in items do
      for gx=math.floor(it.lo.X/CELL),math.floor(it.hi.X/CELL) do for gz=math.floor(it.lo.Z/CELL),math.floor(it.hi.Z/CELL) do
        local k=gx..","..gz grid[k]=grid[k] or {} table.insert(grid[k],i) end end
    end
    local seen={} local fixes={} local E=0.0006 local cnt=0
    for _,list in grid do
      for a=1,#list do for b=a+1,#list do
        local i,j=list[a],list[b]
        local key=i<j and (i*1000000+j) or (j*1000000+i)
        if not seen[key] then seen[key]=true
          local A,B=items[i],items[j]
          if A.mine or B.mine then
            local ov={math.min(A.hi.X,B.hi.X)-math.max(A.lo.X,B.lo.X),math.min(A.hi.Y,B.hi.Y)-math.max(A.lo.Y,B.lo.Y),math.min(A.hi.Z,B.hi.Z)-math.max(A.lo.Z,B.lo.Z)}
            if ov[1]>-0.001 and ov[2]>-0.001 and ov[3]>-0.001 then
              local alo={A.lo.X,A.lo.Y,A.lo.Z} local ahi={A.hi.X,A.hi.Y,A.hi.Z}
              local blo={B.lo.X,B.lo.Y,B.lo.Z} local bhi={B.hi.X,B.hi.Y,B.hi.Z}
              for ax=1,3 do
                local o1,o2=ov[(ax%3)+1],ov[((ax+1)%3)+1]
                if o1>0.05 and o2>0.05 and ov[ax]>0.001 and (math.abs(alo[ax]-blo[ax])<E or math.abs(ahi[ax]-bhi[ax])<E) then
                  local tgt
                  if A.mine and B.mine then
                    local ca,cb=counter[A.p] or 0,counter[B.p] or 0
                    if ca~=cb then tgt=(ca<cb) and A.p or B.p else tgt=(A.p.Size.Magnitude<B.p.Size.Magnitude) and A.p or B.p end
                  elseif A.mine then tgt=A.p else tgt=B.p end
                  fixes[tgt]=fixes[tgt] or {} fixes[tgt][ax]=true
                end
              end
            end
          end
        end
      end end
      cnt+=1 if cnt%400==0 then task.wait() end
    end
    local n=0
    for p,axes in fixes do for ax in axes do grow(p,ax,0.006+0.002*((counter[p] or 0)%3)) counter[p]=(counter[p] or 0)+1 n+=1 end end
    table.insert(hist,n) task.wait()
    if n==0 then break end
  end
  return hist
end
local map=workspace.StadiumMap_ApState
local mine,others={},{}
for _,p in map.StudStadium:GetDescendants() do if p:IsA("BasePart") and p.Transparency<1 then table.insert(mine,p) end end
for _,m in {map.Field["Field Color"],map.Field.FieldStripes,map:FindFirstChild("Field Lines")} do
  if m then for _,p in m:GetDescendants() do if p:IsA("BasePart") and p.Transparency<1 then table.insert(others,p) end end end
end
local h=AS.sweep(mine,others,20)
return "parts "..#mine.." passes: "..table.concat(h,",")

-- ===== block 11 =====
local AS=_G.AS
local function aligned(cf)
  local function ax(v) return math.max(math.abs(v.X),math.abs(v.Y),math.abs(v.Z))>0.9999 end
  return ax(cf.RightVector) and ax(cf.UpVector)
end
local function aabb(p)
  local cf=p.CFrame local s=p.Size
  local ex=Vector3.new(
    math.abs(cf.RightVector.X)*s.X+math.abs(cf.UpVector.X)*s.Y+math.abs(cf.LookVector.X)*s.Z,
    math.abs(cf.RightVector.Y)*s.X+math.abs(cf.UpVector.Y)*s.Y+math.abs(cf.LookVector.Y)*s.Z,
    math.abs(cf.RightVector.Z)*s.X+math.abs(cf.UpVector.Z)*s.Y+math.abs(cf.LookVector.Z)*s.Z)/2
  return cf.Position-ex,cf.Position+ex
end
AS.aabb=aabb
local function grow(p,a,g)
  local cf=p.CFrame local s=p.Size
  local w=({Vector3.xAxis,Vector3.yAxis,Vector3.zAxis})[a]
  if math.abs(cf.RightVector:Dot(w))>0.9 then s+=Vector3.new(g,0,0)
  elseif math.abs(cf.UpVector:Dot(w))>0.9 then s+=Vector3.new(0,g,0)
  else s+=Vector3.new(0,0,g) end
  p.Size=s p.CFrame=cf
end
-- sweep(mine, others) -> history of fixes per pass
function AS.sweep(mine,others,maxPass)
  local CELL=40 local hist={} local counter={}
  for pass=1,maxPass or 16 do
    local items={}
    for _,p in mine do if aligned(p.CFrame) then local lo,hi=aabb(p) table.insert(items,{p=p,lo=lo,hi=hi,mine=true}) end end
    for _,p in others do if aligned(p.CFrame) then local lo,hi=aabb(p) table.insert(items,{p=p,lo=lo,hi=hi,mine=false}) end end
    local grid={}
    for i,it in items do
      for gx=math.floor(it.lo.X/CELL),math.floor(it.hi.X/CELL) do for gz=math.floor(it.lo.Z/CELL),math.floor(it.hi.Z/CELL) do
        local k=gx..","..gz grid[k]=grid[k] or {} table.insert(grid[k],i) end end
    end
    local seen={} local fixes={} local E=0.0006 local cnt=0
    for _,list in grid do
      for a=1,#list do for b=a+1,#list do
        local i,j=list[a],list[b]
        local key=i<j and (i*1000000+j) or (j*1000000+i)
        if not seen[key] then seen[key]=true
          local A,B=items[i],items[j]
          if A.mine or B.mine then
            local ov={math.min(A.hi.X,B.hi.X)-math.max(A.lo.X,B.lo.X),math.min(A.hi.Y,B.hi.Y)-math.max(A.lo.Y,B.lo.Y),math.min(A.hi.Z,B.hi.Z)-math.max(A.lo.Z,B.lo.Z)}
            if ov[1]>-0.001 and ov[2]>-0.001 and ov[3]>-0.001 then
              local alo={A.lo.X,A.lo.Y,A.lo.Z} local ahi={A.hi.X,A.hi.Y,A.hi.Z}
              local blo={B.lo.X,B.lo.Y,B.lo.Z} local bhi={B.hi.X,B.hi.Y,B.hi.Z}
              for ax=1,3 do
                local o1,o2=ov[(ax%3)+1],ov[((ax+1)%3)+1]
                if o1>0.05 and o2>0.05 and ov[ax]>0.001 and (math.abs(alo[ax]-blo[ax])<E or math.abs(ahi[ax]-bhi[ax])<E) then
                  local tgt
                  if A.mine and B.mine then
                    local ca,cb=counter[A.p] or 0,counter[B.p] or 0
                    if ca~=cb then tgt=(ca<cb) and A.p or B.p else tgt=(A.p.Size.Magnitude<B.p.Size.Magnitude) and A.p or B.p end
                  elseif A.mine then tgt=A.p else tgt=B.p end
                  fixes[tgt]=fixes[tgt] or {} fixes[tgt][ax]=true
                end
              end
            end
          end
        end
      end end
      cnt+=1 if cnt%400==0 then task.wait() end
    end
    local n=0
    for p,axes in fixes do for ax in axes do grow(p,ax,0.006+0.002*((counter[p] or 0)%3)) counter[p]=(counter[p] or 0)+1 n+=1 end end
    table.insert(hist,n) task.wait()
    if n==0 then break end
  end
  return hist
end
local map=workspace.StadiumMap_ApState
local mine,others={},{}
for _,p in map.StudStadium:GetDescendants() do if p:IsA("BasePart") and p.Transparency<1 then table.insert(mine,p) end end
for _,m in {map.Field["Field Color"],map.Field.FieldStripes,map:FindFirstChild("Field Lines")} do
  if m then for _,p in m:GetDescendants() do if p:IsA("BasePart") and p.Transparency<1 then table.insert(others,p) end end end
end
local h=AS.sweep(mine,others,20)
return "parts "..#mine.." passes: "..table.concat(h,",")


-- ===== v3 additions (2026-11-29): decal text, facade signs, crest, latest stand2 =====
-- AS.at(F,s,d,y) adds Y0 (4010 at Ap State) to y, so facadeText y is relative to Y0, not absolute.
-- decalText/facadeText: set MaxDistance = 3000 on the SurfaceGui afterwards if the function does not.
-- ===== v3 block 1 =====
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part
local CHS=game:GetService("ChangeHistoryService")
local rec=CHS:TryBeginRecording("ApState_PressBox")
local root=workspace.StadiumMap_ApState.StudStadium
local bin=game.ServerStorage.ApState_moved
local old=Instance.new("Folder") old.Name="ApState_v1_replaced" old.Parent=bin
for _,n in {"WestTower","NorthBuilding","Stand_North","FieldWall_North","Corners","Mountains"} do local m=root:FindFirstChild(n) if m then m.Parent=old end end
-- general stand: rows from any start depth/height
function AS.stand2(parent,name,F,o)
  local m=Instance.new("Model") m.Name=name m.Parent=parent
  local dp=o.depth or 4
  local gaps={} for _,a in o.aisles do table.insert(gaps,{a-2,a+2}) end
  for i=0,o.rows-1 do
    local d=o.d0+dp*i local top=o.y0+o.rise*i
    blk(m,"Tread"..i,F,o.s0,o.s1,d,d+dp+0.3,top-3,top+(i%2==0 and 0.004 or 0),(i%2==0) and o.tread[1] or o.tread[2],"Studs_2")
    for _,sp in AS.spans(o.s0+0.6,o.s1-0.6,gaps) do
      blk(m,"Bench"..i,F,sp[1],sp[2],d+dp-1.9,d+dp+0.1,top-0.05,top+1.0,(i%2==0) and o.bench[1] or o.bench[2],"Studs_2")
      if o.backs then blk(m,"SeatBack"..i,F,sp[1],sp[2],d+dp-0.2,d+dp+0.25,top+1.0,top+2.2,(i%2==0) and o.bench[1] or o.bench[2],nil) end
    end
    for _,a in o.aisles do blk(m,"AisleStep"..i,F,a-2,a+2,d+dp-2,d+dp+0.2,top-0.5,top+0.75,o.step,"Studs") end
  end
  if o.under then blk(m,"UnderFill",F,o.s0,o.s1,o.d0,o.d0+dp*o.rows+0.3,o.under,o.y0-2.9,o.tread[2],"Universal") end
  local last=o.rows-1
  for _,a in o.aisles do
    local p0=AS.at(F,a,o.d0+dp-1,o.y0+0.75+3) local p1=AS.at(F,a,o.d0+dp*last+dp-1,o.y0+o.rise*last+0.75+3)
    part(m,"HandRail",CFrame.lookAt((p0+p1)/2,p1),Vector3.new(0.45,0.45,(p1-p0).Magnitude),o.rail,nil)
  end
  if o.ends~=false then
    for _,e in {{o.s0-1.4,o.s0},{o.s1,o.s1+1.4}} do
      for i=0,o.rows-1,2 do local d=o.d0+dp*i local top=o.y0+o.rise*math.min(i+1,last)
        blk(m,"EndWall",F,e[1],e[2],d-0.3,d+2*dp+0.3,(o.under or -0.7),top+1.6,o.endWall,"Universal")
        blk(m,"EndWallCap",F,e[1]-0.15,e[2]+0.15,d-0.45,d+2*dp+0.45,top+1.6,top+2.1,o.cap,nil)
      end
    end
  end
  if o.back~=false then
    local dB=o.d0+dp*o.rows+0.3 local tB=o.y0+o.rise*last
    blk(m,"BackWall",F,o.s0-1.4,o.s1+1.4,dB,dB+1.6,(o.under or -0.7),tB+4,o.endWall,"Universal")
    blk(m,"BackWallCap",F,o.s0-1.55,o.s1+1.55,dB-0.15,dB+1.75,tB+4,tB+4.6,o.cap,"Weld")
  end
  return m
end
------------------------------------------------------------------ PRESS BOX (west)
local F=AS.F.W
local P=Instance.new("Model") P.Name="PressBox" P.Parent=root
local S=150 local DB=192
local function glassLevel(name,y0,y1,face,glass,mull,step)
  blk(P,name.."BandLow",F,-S,S,face-0.4,DB,y0,y0+1.5,C.white,"Weld")
  blk(P,name.."Glass",F,-S,S,face+0.4,DB,y0+1.5,y1-1.5,glass,nil)
  for s=-S+step,S-step+0.01,step do blk(P,name.."Mullion",F,s-0.5,s+0.5,face+0.1,face+0.7,y0+1.5,y1-1.5,mull,"Weld") end
  blk(P,name.."BandHigh",F,-S,S,face-0.4,DB,y1-1.5,y1,C.white,"Weld")
end
-- 1 brick base with LED ribbon and small windows
blk(P,"BrickBase",F,-S,S,140.2,DB,-0.7,70,C.brickR,"Universal")
blk(P,"RibbonFrame",F,-S,S,139.3,140.4,60.8,66.0,C.black1,"Universal")
for s=-S+2,S-8,10 do blk(P,"RibbonLED",F,s,s+8,139.0,139.5,62.6,64.2,(math.floor((s+S)/10)%3==0) and C.white or C.gold,nil) end
for s=-S+4,S-4,8 do
  blk(P,"BaseWindow",F,s-1.6,s+1.6,139.9,140.6,66.8,69.2,C.glassD,nil)
  blk(P,"BaseSill",F,s-2.0,s+2.0,139.6,140.6,66.4,66.8,C.white,nil)
end
blk(P,"BaseCap",F,-S-0.2,S+0.2,138.9,DB+0.2,70,70.8,C.white,"Weld")
-- 2 loge row: deck, two seat rows, glass rail, suite glass, columns
blk(P,"LogeDeck",F,-S,S,131.5,DB,69.4,71.4,C.white,"Studs")
blk(P,"LogeTreadA",F,-S,S,133.2,141.0,71.4,72.4,C.whiteD,"Studs_2")
blk(P,"LogeTreadB",F,-S,S,137.0,141.0,72.4,73.9,C.whiteD,"Studs_2")
for s=-S+1,S-4,4 do
  blk(P,"LogeSeat",F,s,s+3,134.6,136.4,72.4,73.4,C.seatD,"Studs_2")
  blk(P,"LogeSeatBack",F,s,s+3,136.3,136.8,73.4,75.0,C.seatD,nil)
  blk(P,"LogeSeat",F,s,s+3,138.6,140.4,73.9,74.9,C.seatD2,"Studs_2")
  blk(P,"LogeSeatBack",F,s,s+3,140.3,140.8,74.9,76.5,C.seatD2,nil)
end
local rail=blk(P,"LogeGlassRail",F,-S,S,131.7,132.1,71.4,74.6,C.glassL,nil) rail.Transparency=0.35
blk(P,"LogeRailTop",F,-S,S,131.5,132.3,74.6,75.1,C.white,nil)
blk(P,"SuiteGlass",F,-S,S,141.3,DB,73.9,84.6,C.glassD,nil)
for s=-S+8,S-7.99,8 do blk(P,"SuiteMullion",F,s-0.4,s+0.4,141.0,141.6,73.9,84.6,C.white,nil) end
for s=-S+16,S-15.99,16 do blk(P,"LogeColumn",F,s-0.7,s+0.7,132.4,133.8,71.4,84.6,C.white,"Weld") end
-- 3 fascia with name
blk(P,"Fascia",F,-S,S,131.0,DB,84.6,93.0,C.white,"Universal")
blk(P,"FasciaStripe",F,-S-0.1,S+0.1,130.7,131.3,84.6,85.4,C.gold,nil)
AS.sign2(P,"FasciaText",F,0,85.9,131.0,"AP STATE STADIUM",0.95,6,C.black1)
-- 4..7 glass, black/gold band, glass, white top
glassLevel("L2",93,107,134,C.glassL,C.white,5.5)
blk(P,"BlackBand",F,-S,S,133.2,DB,107,110.6,C.black1,"Weld")
blk(P,"GoldBand",F,-S-0.1,S+0.1,132.9,133.6,108.2,109.4,C.gold,nil)
glassLevel("L3",110.6,124,135,C.glassL,C.white,5.5)
blk(P,"L4Wall",F,-S,S,136,DB,124,140,C.white,"Universal")
blk(P,"L4Windows",F,-S+2,S-2,135.6,136.4,126,132,C.glassD,nil)
for s=-S+6,S-5.99,4 do blk(P,"L4Mullion",F,s-0.35,s+0.35,135.3,135.8,126,132,C.white,nil) end
blk(P,"L4Sill",F,-S+1.6,S-1.6,135.2,136.3,125.6,126.1,C.gold,nil)
AS.sign2(P,"TopText",F,0,132.9,136,"MOUNTANEERS",0.85,5,C.black1)
-- 8 roof
blk(P,"Roof",F,-S-0.5,S+0.5,135.6,DB+0.5,140,142.2,C.whiteD,"Studs_2")
blk(P,"RoofFascia",F,-S-0.8,S+0.8,135.2,136.0,140.0,142.6,C.gold,"Weld")
-- 9 brick stair towers at both ends
for _,sg in {-1,1} do
  local a,b = sg>0 and S or -S-16, sg>0 and S+16 or -S
  blk(P,"StairTower",F,a,b,138.6,DB+1,-0.7,146,C.brickR,"Universal")
  local mid=(a+b)/2
  blk(P,"TowerSlotFrame",F,mid-2.6,mid+2.6,138.2,138.9,74,138.6,C.white,"Weld")
  blk(P,"TowerSlot",F,mid-1.8,mid+1.8,137.9,138.4,74.8,137.8,C.glassL,nil)
  for y=80,132,8 do blk(P,"TowerSlotBar",F,mid-1.8,mid+1.8,137.6,138.0,y,y+0.6,C.white,nil) end
  blk(P,"TowerCap",F,a-0.3,b+0.3,138.3,DB+1.3,146,147.2,C.gold,"Weld")
  blk(P,"TowerBand",F,a-0.2,b+0.2,138.4,DB+1.2,70,70.8,C.white,"Weld")
end
-- 10 roof light rigs (two)
local lamp=Color3.fromRGB(255,246,220)
for _,s in {-86,86} do
  blk(P,"RigMast",F,s-1.5,s+1.5,168,171,142,176,C.whiteD,"Weld")
  local pos=AS.at(F,s,169.5,182)
  local look=CFrame.lookAt(pos,pos-F.n)*CFrame.Angles(math.rad(-20),0,0)
  part(P,"RigPanel",look,Vector3.new(28,13,2),C.black1,"Universal")
  part(P,"RigTrim",look*CFrame.new(0,7,0),Vector3.new(28.6,1,2.6),C.gold,"Weld")
  for r=0,2 do for c=0,4 do part(P,"Lamp",look*CFrame.new(-10.8+c*5.4,-4+r*4,-1.2),Vector3.new(4,3,0.8),lamp,nil,Enum.Material.Neon) end end
end
if rec then CHS:FinishRecording(rec,Enum.FinishRecordingOperation.Commit) end
local c=0 for _,p in P:GetDescendants() do if p:IsA("BasePart") then c+=1 end end
return "pressbox parts "..c

-- ===== v3 block 2 =====
local AS=_G.AS local C=AS.COL
function AS.fieldText(parent,name,cx,cz,w,h,readNorth,text,font,col,stroke,strokePx,pps,y)
  local p=Instance.new("Part") p.Name=name p.Anchored=true p.CanCollide=false p.CanQuery=false p.CastShadow=false
  p.Transparency=1 p.Size=Vector3.new(h,0.05,w)
  p.CFrame=CFrame.new(cx,y or 4009.905,cz)*CFrame.Angles(0,readNorth and math.pi/2 or -math.pi/2,0)
  p.Parent=parent
  local g=Instance.new("SurfaceGui") g.Face=Enum.NormalId.Top g.SizingMode=Enum.SurfaceGuiSizingMode.PixelsPerStud g.PixelsPerStud=pps or 10
  g.LightInfluence=1 g.Parent=p
  local t=Instance.new("TextLabel") t.Name="Text" t.BackgroundTransparency=1 t.Size=UDim2.fromScale(1,1) t.Text=text
  t.FontFace=font t.TextScaled=true t.TextColor3=col t.Parent=g
  if stroke then local s=Instance.new("UIStroke") s.Color=stroke s.Thickness=strokePx or 6 s.LineJoinMode=Enum.LineJoinMode.Miter s.Parent=t end
  return p,g,t
end
local T=workspace.StadiumMap_ApState.StudStadium.FontTest
T:ClearAllChildren()
local fonts={
 Font.new("rbxasset://fonts/families/GothamSSm.json",Enum.FontWeight.Heavy,Enum.FontStyle.Italic),
 Font.new("rbxasset://fonts/families/RobotoCondensed.json",Enum.FontWeight.Bold,Enum.FontStyle.Italic),
 Font.new("rbxasset://fonts/families/Sarpanch.json",Enum.FontWeight.Heavy,Enum.FontStyle.Normal),
 Font.new("rbxasset://fonts/families/Oswald.json",Enum.FontWeight.Bold,Enum.FontStyle.Normal),
}
for i,f in fonts do AS.fieldText(T,"Test"..i,8000,150-(i-1)*34,200,26,true,"MOUNTANEERS "..i,f,C.gold,Color3.new(1,1,1),5,10) end
return "ok"

-- ===== v3 block 3 =====
local AS=_G.AS local C=AS.COL local C3=Color3.fromRGB
local root=workspace.StadiumMap_ApState.StudStadium
local FD=root.FieldDressing
-- angle: 0 = reads from south looking north? use explicit: "N" up=+z, "S" up=-z, "W" up=+x, "E" up=-x
local ANG={N=math.pi/2,S=-math.pi/2,W=math.pi,E=0}
-- capPx: wanted text size in studs (em). fixed TextSize 100 + UIScale so it can go past the 100 px cap
function AS.decalText(parent,name,cx,cz,w,h,dir,text,font,col,stroke,strokePx,emStuds,y)
  local pps=10
  local p=Instance.new("Part") p.Name=name p.Anchored=true p.CanCollide=false p.CanQuery=false p.CastShadow=false
  p.Transparency=1 p.Size=Vector3.new(h,0.05,w)
  p.CFrame=CFrame.new(cx,y or 4009.905,cz)*CFrame.Angles(0,ANG[dir],0) p.Parent=parent
  local g=Instance.new("SurfaceGui") g.Face=Enum.NormalId.Top g.SizingMode=Enum.SurfaceGuiSizingMode.PixelsPerStud g.PixelsPerStud=pps g.LightInfluence=1 g.Parent=p
  local k=math.max(1,emStuds*pps/100)
  local t=Instance.new("TextLabel") t.Name="Text" t.BackgroundTransparency=1 t.AnchorPoint=Vector2.new(0.5,0.5) t.Position=UDim2.fromScale(0.5,0.5)
  t.Size=UDim2.fromScale(1/k,1/k) t.TextScaled=false t.TextSize=math.min(100,emStuds*pps) t.Text=text t.FontFace=font t.TextColor3=col t.Parent=g
  if k>1 then local sc=Instance.new("UIScale") sc.Scale=k sc.Parent=t end
  if stroke then local s=Instance.new("UIStroke") s.Color=stroke s.Thickness=strokePx s.LineJoinMode=Enum.LineJoinMode.Miter s.Parent=t end
  return p,t
end
local old=game.ServerStorage.ApState_moved.FieldDressing_pixel_v1
for _,p in FD:GetChildren() do if p.Name=="EndzoneWord" then p.Parent=old end end
local cw=FD.MidfieldCrest:FindFirstChild("CrestWord") if cw then cw.Parent=old end
local font=Font.new("rbxasset://fonts/families/RobotoCondensed.json",Enum.FontWeight.Heavy,Enum.FontStyle.Italic)
local res={}
for _,e in workspace.StadiumMap_ApState.Field["Field Color"].Endzones:GetChildren() do
  if e:IsA("BasePart") then
    local north=e.Position.Z>0
    local _,t=AS.decalText(FD,"EndzoneWord",e.Position.X,e.Position.Z,232,34,north and "N" or "S",north and "MOUNTANEERS" or "AP STATE",font,C.gold,Color3.new(1,1,1),1.6,36)
    table.insert(res,t.TextBounds.X)
  end
end
local _,t2=AS.decalText(FD.MidfieldCrest,"CrestWord",8000-14.4,0,26,6,"W","AP STATE",font,C3(250,250,250),nil,nil,5.2,4009.99)
return "bounds "..table.concat(res,",").." crest "..t2.TextBounds.X

-- ===== v3 block 4 =====
local AS=_G.AS local C=AS.COL local C3=Color3.fromRGB
local root=workspace.StadiumMap_ApState.StudStadium
local CHS=game:GetService("ChangeHistoryService")
local rec=CHS:TryBeginRecording("ApState_FacadeText")
local bin=Instance.new("Folder") bin.Name="FacadePixelText_v1" bin.Parent=game.ServerStorage.ApState_moved
local FONT=Font.new("rbxasset://fonts/families/RobotoCondensed.json",Enum.FontWeight.Heavy,Enum.FontStyle.Italic)
local FONTN=Font.new("rbxasset://fonts/families/RobotoCondensed.json",Enum.FontWeight.Bold,Enum.FontStyle.Normal)
AS.FONT_I=FONT AS.FONT_N=FONTN
-- text on a facade facing the field: centre (s, y) on frame F at depth dFace
function AS.facadeText(parent,name,F,s,y,dFace,w,h,text,font,col,stroke,strokePx,emStuds,bg)
  local pos=AS.at(F,s,dFace-0.08,y)
  local p=Instance.new("Part") p.Name=name p.Anchored=true p.CanCollide=false p.CanQuery=false p.CastShadow=false
  p.Transparency=1 p.Size=Vector3.new(w,h,0.05) p.CFrame=CFrame.lookAt(pos,pos-F.n) p.Parent=parent
  local g=Instance.new("SurfaceGui") g.Face=Enum.NormalId.Front g.SizingMode=Enum.SurfaceGuiSizingMode.PixelsPerStud g.PixelsPerStud=10 g.LightInfluence=1 g.Parent=p
  if bg then local f=Instance.new("Frame") f.Size=UDim2.fromScale(1,1) f.BackgroundColor3=bg f.BorderSizePixel=0 f.Parent=g end
  local k=math.max(1,emStuds*10/100)
  local t=Instance.new("TextLabel") t.Name="Text" t.BackgroundTransparency=1 t.AnchorPoint=Vector2.new(0.5,0.5) t.Position=UDim2.fromScale(0.5,0.5)
  t.Size=UDim2.fromScale(1/k,1/k) t.TextSize=math.min(100,emStuds*10) t.Text=text t.FontFace=font t.TextColor3=col t.ZIndex=2 t.Parent=g
  if k>1 then local sc=Instance.new("UIScale") sc.Scale=k sc.Parent=t end
  if stroke then local s=Instance.new("UIStroke") s.Color=stroke s.Thickness=strokePx s.Parent=t end
  return p,t
end
-- press box signs
local PB=root.PressBox
for _,p in PB:GetChildren() do if p.Name=="FasciaText" or p.Name=="TopText" then p.Parent=bin end end
local W=AS.F.W
AS.facadeText(PB,"FasciaSign",W,0,89.1,131.0,240,7.4,"AP STATE STADIUM",FONTN,C3(26,30,40),nil,nil,8.2)
AS.facadeText(PB,"TopSign",W,0,136.2,136,200,6.8,"MOUNTANEERS ATHLETICS COMPLEX",FONTN,C3(26,30,40),nil,nil,7.4)
-- north top band
local NB=root.NorthEndZone
for _,p in NB:GetChildren() do if p.Name=="NameText" then p.Parent=bin end end
AS.facadeText(NB,"NameSign",AS.F.N,-19,73.3,97.6,180,8.6,"MOUNTANEERS",FONT,C.gold,C3(40,30,20),1,9.5)
-- LED ribbons: text panels instead of random blocks
for _,m in {root.PressBox,root.EastUpper} do for _,p in m:GetChildren() do if p.Name=="RibbonLED" then p.Parent=bin end end end
local function ribbon(parent,F,s0,s1,y,d,h,txt)
  local seg=58
  local s=s0
  while s+seg<=s1+0.01 do
    AS.facadeText(parent,"RibbonText",F,s+seg/2,y,d,seg-0.6,h,txt,FONT,C.gold,nil,nil,h*0.95,C3(14,14,18))
    s+=seg
  end
end
ribbon(PB,W,-145,145,63.4,139.3,4.0,"MOUNTANEERS")
ribbon(root.EastUpper,AS.F.E,-203,203,48.6,107.0,4.4,"AP STATE")
ribbon(NB,AS.F.N,-145,107,23.2,47.0,4.4,"MOUNTANEERS")
-- video board content
local scr
for _,c in workspace.StadiumMap_ApState.Stadium:GetChildren() do if c.Name=="JumbotronScreen" then scr=c end end
local cv=scr.JumbotronUI.Canvas
local big=cv:FindFirstChild("BigWord") or Instance.new("TextLabel")
big.Name="BigWord" big.BackgroundTransparency=1 big.Size=UDim2.fromScale(0.9,0.42) big.Position=UDim2.fromScale(0.05,0.2)
big.Text="MOUNTANEERS" big.TextScaled=true big.FontFace=FONT big.TextColor3=C.gold big.ZIndex=5 big.Parent=cv
local st=big:FindFirstChildOfClass("UIStroke") or Instance.new("UIStroke",big) st.Color=Color3.new(1,1,1) st.Thickness=3
local sc=cv:FindFirstChild("Score") or Instance.new("TextLabel")
sc.Name="Score" sc.BackgroundTransparency=1 sc.Size=UDim2.fromScale(0.8,0.22) sc.Position=UDim2.fromScale(0.1,0.66)
sc.Text="HOME  0     QTR 1     15:00     0  AWAY" sc.TextScaled=true sc.FontFace=FONTN sc.TextColor3=Color3.new(1,1,1) sc.ZIndex=5 sc.Parent=cv
if rec then CHS:FinishRecording(rec,Enum.FinishRecordingOperation.Commit) end
return "ok"

-- ===== v3 block 5 =====
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB
local root=workspace.StadiumMap_ApState.StudStadium
local CHS=game:GetService("ChangeHistoryService")
local rec=CHS:TryBeginRecording("ApState_Details1")
-- tan tone
local TAN,TAND=C3(156,118,90),C3(134,100,76)
for _,p in root.NorthEndZone:GetDescendants() do
  if p:IsA("BasePart") then
    if p.Color==C.tan then p.Color=TAN elseif p.Color==C.tanD then p.Color=TAND end
  end
end
C.tan=TAN C.tanD=TAND
-- generic crest: cf.LookVector = outward normal, UpVector = emblem up, R = outline radius
function AS.crest(parent,cf,R)
  local M=Instance.new("Model") M.Name="Crest" M.Parent=parent
  local k=R/23.5
  local n,u,r=cf.LookVector,cf.UpVector,cf.RightVector
  local function smooth(p) for _,f in {"TopSurface","BottomSurface","FrontSurface","BackSurface","LeftSurface","RightSurface"} do p[f]=Enum.SurfaceType.Smooth end p.Material=Enum.Material.Plastic p.Anchored=true p.CanCollide=false p.CastShadow=false end
  local function disc(name,d,off,col)
    local p=Instance.new("Part") p.Name=name p.Shape=Enum.PartType.Cylinder smooth(p)
    p.Size=Vector3.new(0.4,d*k,d*k) p.Color=col
    p.CFrame=CFrame.fromMatrix(cf.Position+n*(off-0.2),n,u) p.Parent=M
  end
  disc("CrestOutline",47,0.01,C3(250,250,250)) disc("CrestRing",44.6,0.02,C.gold) disc("CrestField",39.4,0.03,C3(24,24,28))
  local function tri(name,c,u0,b,h,off,col)
    for side=-1,1,2 do
      local w=Instance.new("WedgePart") w.Name=name smooth(w) w.Size=Vector3.new(0.3,h*k,b*k/2) w.Color=col
      local pos=cf.Position+n*(off-0.15)+u*((u0+h/2)*k)+r*((c+side*b/4)*k)
      w.CFrame=CFrame.fromMatrix(pos,side<0 and -n or n,u) w.Parent=M
    end
  end
  local u0=-6
  tri("PeakSide",-9.5,u0,17,11,0.04,C3(214,170,24)) tri("PeakSide",9.5,u0,17,11,0.04,C3(214,170,24))
  tri("PeakMain",0,u0,22,16,0.05,C.gold)
  tri("Snow",0,u0+11,22*5/16,5,0.06,C3(250,250,250))
  tri("Snow",-9.5,u0+7.4,17*3.6/11,3.6,0.055,C3(250,250,250)) tri("Snow",9.5,u0+7.4,17*3.6/11,3.6,0.055,C3(250,250,250))
  local bar=Instance.new("Part") bar.Name="CrestBar" smooth(bar) bar.Size=Vector3.new(30*k,2.6*k,0.3) bar.Color=C.gold
  bar.CFrame=CFrame.fromMatrix(cf.Position+n*(0.05-0.15)+u*((u0-2.4)*k),r,u) bar.Parent=M
  return M
end
-- crest on the white tower (replaces the black panel)
local NB=root.NorthEndZone
local bin=game.ServerStorage.ApState_moved
local tp=NB:FindFirstChild("TowerPanel") if tp then tp.Parent=bin end
local F=AS.F.N
local pos=AS.at(F,125,1.2,63)
AS.crest(NB,CFrame.lookAt(pos,pos-F.n,Vector3.yAxis),10.5)
AS.facadeText(NB,"TowerWord",F,125,48.5,1.2,22,4,"AP STATE",AS.FONT_I,C3(24,24,28),nil,nil,4.2)
-- aisle-end seat standards on every bench
local STD=C3(112,114,122)
local nPl=0
local stands={root.Stand_West,root.Stand_East,root.EastUpper,NB.LowerTier,NB.UpperTier}
for _,m in stands do
  local D=Instance.new("Model") D.Name="SeatStandards" D.Parent=m
  for _,b in m:GetDescendants() do
    if b:IsA("BasePart") and b.Name:match("^Bench%d") then
      for side=-1,1,2 do
        part(D,"SeatStandard",b.CFrame*CFrame.new(side*(b.Size.X/2-0.2),0.32,0.05),Vector3.new(0.5,b.Size.Y+0.75,b.Size.Z+0.4),STD,nil)
        nPl+=1
      end
      if nPl%400==0 then task.wait() end
    end
  end
end
-- front railings on field walls + top railings on back walls
local RAIL=C3(236,238,244)
local function railRun(parent,F,s0,s1,d,y0,h,step)
  local R=Instance.new("Model") R.Name="Railing" R.Parent=parent
  for s=s0,s1+0.01,step do blk(R,"RailPost",F,s-0.2,s+0.2,d-0.2,d+0.2,y0,y0+h,RAIL,nil) end
  blk(R,"RailTop",F,s0-0.25,s1+0.25,d-0.25,d+0.25,y0+h,y0+h+0.5,RAIL,nil)
  blk(R,"RailMid",F,s0,s1,d-0.15,d+0.15,y0+h*0.5,y0+h*0.5+0.3,RAIL,nil)
  return R
end
for _,fw in {root:FindFirstChild("FieldWall_West"),root:FindFirstChild("FieldWall_East"),NB:FindFirstChild("FieldWall_North")} do
  if fw then
    local Fr=AS.F[fw.Name:match("West") and "W" or fw.Name:match("East") and "E" or "N"]
    local cap=fw:FindFirstChild("Cap")
    local half=cap.Size.X/2
    local sc=(cap.Position-Fr.O):Dot(Fr.t)
    railRun(fw,Fr,sc-half+1,sc+half-1,2.1,10.4,3.4,6)
  end
end
for _,m in {root.Stand_West,root.Stand_East,root.EastUpper.UpperDeck,NB.UpperTier} do
  local bw=m:FindFirstChild("BackWallCap")
  if bw then
    local Fr=(m==root.Stand_West) and AS.F.W or (m==root.Stand_East or m==root.EastUpper.UpperDeck) and AS.F.E or AS.F.N
    local sc=(bw.Position-Fr.O):Dot(Fr.t) local dc=(bw.Position-Fr.O):Dot(Fr.n)
    local yTop=bw.Position.Y+bw.Size.Y/2-AS.Y0
    if m~=root.Stand_West then railRun(m,Fr,sc-bw.Size.X/2+1,sc+bw.Size.X/2-1,dc,yTop,3.4,6) end
  end
end
if rec then CHS:FinishRecording(rec,Enum.FinishRecordingOperation.Commit) end
return "standards "..nPl

