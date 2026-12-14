-- AS library only (no build calls). Assembled 2026-11-30 from the Ap State session transcript.
-- Run once with execute_luau (Edit) after any Studio restart; it defines _G.AS. AS.F frames are Ap State's (OX=8000).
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

do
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
end

do
local AS=_G.AS local C3=Color3.fromRGB local OX=AS.OX
AS.F={
  W=AS.frame("West",Vector3.new(OX-150,0,0),Vector3.new(-1,0,0)),
  E=AS.frame("East",Vector3.new(OX+150,0,0),Vector3.new(1,0,0)),
  N=AS.frame("North",Vector3.new(OX,0,250),Vector3.new(0,0,1)),
  So=AS.frame("South",Vector3.new(OX,0,-250),Vector3.new(0,0,-1)),
}
AS.COL={black1=C3(34,34,38),black2=C3(44,44,50),gold=C3(255,200,30),tread1=C3(92,92,100),tread2=C3(100,100,108),step=C3(212,212,218),stone=C3(128,124,118),stoneD=C3(104,100,94),pad=C3(28,28,30),brick=C3(150,74,52)}
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
C.trunk=Color3.fromRGB(110,74,48)
C.tan=C3(156,118,90) C.tanD=C3(134,100,76)
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
local Y0=AS.Y0
local leaf={Color3.fromRGB(52,120,62),Color3.fromRGB(62,134,70),Color3.fromRGB(44,108,58),Color3.fromRGB(70,140,76)}
local rng=Random.new(7)
local function box(parent,name,x0,x1,z0,z1,y0,y1,col,var)
  return part(parent,name,CFrame.new((x0+x1)/2,Y0+(y0+y1)/2,(z0+z1)/2),Vector3.new(x1-x0,y1-y0,z1-z0),col,var)
end
AS.box=box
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
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
function AS.bigFieldText(parent,name,cx,cz,w,h,readNorth,text,font,col,stroke,strokePx,y)
  local p,g,t=AS.fieldText(parent,name,cx,cz,w,h,readNorth,text,font,col,stroke,strokePx,10,y)
  t.Size=UDim2.fromScale(1/3,1/3) t.AnchorPoint=Vector2.new(0.5,0.5) t.Position=UDim2.fromScale(0.5,0.5)
  local sc=Instance.new("UIScale") sc.Scale=3 sc.Parent=t
  return p
end
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
end

do
local AS=_G.AS local C=AS.COL local blk=AS.blk local part=AS.part local C3=Color3.fromRGB local Y=Vector3.yAxis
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
end
return 'AS library ready'
