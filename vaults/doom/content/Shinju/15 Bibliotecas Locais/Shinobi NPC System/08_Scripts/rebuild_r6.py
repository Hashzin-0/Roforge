import bpy, math, json, bmesh
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from pathlib import Path
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
OUT=ROOT/'06_Models'/'R6_Rebuild';OUT.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=r'C:\Users\Joaqu\Downloads\R6IKFIX.blend',load_ui=False)
names=['Head','Torso','Left Arm','Right Arm','Left Leg','Right Leg']
base={n:bpy.data.objects[n].data.copy() for n in names}
for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
S=bpy.context.scene
S.unit_settings.system='NONE'
S.frame_set(1)
def lin(x):return x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4
def mat(name,h,rough=.8,metal=0):
 m=bpy.data.materials.new(name);m.diffuse_color=tuple(lin(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
 m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=m.diffuse_color;b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
 return m
M={k:mat(k,h,r,me) for k,h,r,me in [('Skin','E8B98D',.8,0),('Navy','26313E',.87,0),('NavyLight','394859',.83,0),('Graphite','50545B',.9,0),('GraphiteEdge','383D44',.9,0),('Olive','596749',.9,0),('OliveEdge','394A34',.9,0),('Steel','B9B8B4',.38,.55),('Black','25242B',.77,0),('Ink','17191F',.83,0),('BlackHighlight','35343D',.78,0),('Brown','49362A',.8,0),('BrownHighlight','6A4936',.8,0),('Wrap','D3C4AA',.92,0),('White','F7EEE0',.7,0),('Iris','553B2E',.8,0),('Mouth','865C4C',.85,0),('Red','A4161A',.86,0)]}
def build(name,resident,offset):
 coll=bpy.data.collections.new(name+'_R6');S.collection.children.link(coll);pieces=[]
 vest='Olive' if resident else 'Graphite';edge='OliveEdge' if resident else 'GraphiteEdge';hair='Brown' if resident else 'Black';highlight='BrownHighlight' if resident else 'BlackHighlight'
 def add(o,bone,label,m):
  o.name=bone.replace(' ','')+'_'+label
  for c in list(o.users_collection):c.objects.unlink(o)
  coll.objects.link(o);o.data.materials.clear();o.data.materials.append(M[m]);pieces.append((o,bone));return o
 def box(bone,label,p,d,m,b=.045,rot=0):
  bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=bpy.context.object;o.dimensions=d;o.rotation_euler.y=rot
  bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
  if b:
   mod=o.modifiers.new('SoftEdges','BEVEL');mod.width=b;mod.segments=1
   bpy.ops.object.modifier_apply(modifier=mod.name)
  return add(o,bone,label,m)
 def ell(bone,label,p,d,m,seg=16,rings=8):
  bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=rings,location=p);o=bpy.context.object;o.scale=[i/2 for i in d];bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
  for f in o.data.polygons:f.use_smooth=True
  return add(o,bone,label,m)
 def strand(label,points,widths,m,sides=7):
  vs=[];fs=[]
  for i,(p,w) in enumerate(zip(points,widths)):
   v=Vector(p);t=(Vector(points[min(i+1,len(points)-1)])-Vector(points[max(i-1,0)])).normalized()
   u=t.cross(Vector((0,1,0)))
   if u.length<.05:u=t.cross(Vector((1,0,0)))
   u.normalize();q=t.cross(u).normalized()
   for j in range(sides):
    a=2*math.pi*j/sides;vs.append(tuple(v+w*(u*math.cos(a)+q*math.sin(a)*.74)))
  fs.append(tuple(reversed(range(sides))))
  for i in range(len(points)-1):
   for j in range(sides):fs.append((i*sides+j,i*sides+(j+1)%sides,(i+1)*sides+(j+1)%sides,(i+1)*sides+j))
  fs.append(tuple(range((len(points)-1)*sides,len(points)*sides)))
  mesh=bpy.data.meshes.new(label);mesh.from_pydata(vs,[],fs);mesh.update()
  bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(mesh);bm.free()
  o=bpy.data.objects.new(label,mesh);coll.objects.link(o)
  for f in mesh.polygons:f.use_smooth=True
  return add(o,'Head',label,m)
 # Actual uploaded body geometry, converted from Y-up source to Blender Z-up.
 for n in names:
  mesh=base[n].copy();mesh.transform(Matrix.Rotation(math.pi/2,4,'X'))
  o=bpy.data.objects.new(n,mesh);coll.objects.link(o);add(o,n,'R6IKFIX_OriginalMesh','Skin' if n=='Head' or 'Arm' in n else 'Navy')
  o['source_mesh']='R6IKFIX.blend:'+n
  if n=='Head':
   headMesh=mesh
   for f in mesh.polygons:f.use_smooth=True
 # Fit clothes to the full 2 x 2 x 1 original torso.
 box('Torso','TacticalVest',(0,-.015,3.08),(2.035,1.10,1.64),vest,.075)
 box('Torso','Belt',(0,0,2.13),(2.04,1.06,.22),edge,.035)
 box('Torso','Buckle',(0,-.555,2.13),(.31,.09,.16),'Steel',.025)
 box('Torso','CenterZipper',(0,-.581,3.10),(.045,.037,1.43),edge,.009)
 for side in (-1,1):
  x=side*.51
  box('Torso','PocketBase'+str(side),(x,-.587,2.78),(.70,.17,.62),edge,.055)
  box('Torso','PocketFace'+str(side),(x,-.682,2.74),(.63,.08,.51),vest,.038)
  box('Torso','Flap'+str(side),(x,-.734,2.99),(.68,.075,.15),vest,.025)
  box('Torso','Seam'+str(side),(x,-.775,2.73),(.026,.02,.37),edge,.004)
  box('Torso','Collar'+str(side),(side*.40,-.535,3.71),(.68,.16,.29),edge,.04,side*.30)
  box('Torso','ShoulderStrap'+str(side),(side*.77,-.57,3.45),(.28,.11,.42),edge,.035,side*.09)
  for i in range(2):box('Torso','HemFold'+str(side)+str(i),(side*(.31+i*.25),-.581,2.31+i*.065),(.29,.025,.048),edge,.012,side*.16)
  arm='Left Arm' if side<0 else 'Right Arm';leg='Left Leg' if side<0 else 'Right Leg';ax=side*1.5;lx=side*.5
  box(arm,'Sleeve',(ax,0,3.47),(1.065,1.065,1.14),'Navy',.065)
  box(arm,'SleeveHem',(ax,0,2.94),(1.04,1.04,.13),'NavyLight',.026)
  if not resident:
   box(arm,'ForearmFabric',(ax,0,2.56),(1.065,1.065,.76),'Navy',.05)
  box(arm,'ForearmGuard',(ax,-.54,2.61),(.78,.15,.55),edge,.055)
  box(arm,'WristWrap',(ax,0,2.23),(1.04,1.04,.12),'Wrap' if not resident else 'NavyLight',.025)
  for z in ([.79,.96] if side<0 or not resident else [.78]):
   box(leg,'ShinWrap'+str(z),(lx,0,z),(1.027,1.027,.10),'Wrap' if side<0 or not resident else edge,.018)
  box(leg,'KneeFold',(lx,-.516,1.24),(.68,.045,.09),'NavyLight',.015,side*.12)
  box(leg,'SandalSole',(lx,-.035,.10),(1.06,1.12,.20),'Ink',.06)
  box(leg,'ToePanel',(lx,-.515,.26),(.80,.09,.23),'Skin',.04)
  box(leg,'SandalStrap',(lx,-.57,.43),(.91,.10,.18),'Black',.035)
  for j in range(3):box(leg,'ToeCrease'+str(j),(lx+(j-1)*.18,-.567,.23),(.017,.014,.10),'Mouth',.004)
 box('Torso','BackCrest',(0,.571,3.29),(.38,.045,.38),'Red',.025,math.pi/4)
 for side in (-1,1):box('Torso','BackPetal'+str(side),(side*.075,.605,3.29),(.07,.025,.20),edge,.013,side*.55)
 # Surface-projected face details: flat, curved decals modeled as separate tiny meshes.
 tree=BVHTree.FromPolygons([v.co.copy() for v in headMesh.vertices],[tuple(p.vertices) for p in headMesh.polygons])
 def face_patch(label,points,m,layer=.008):
  cx=sum(p[0] for p in points)/len(points);cz=sum(p[1] for p in points)/len(points)
  xy=[(cx,cz)]+points
  vs=[]
  for x,z in xy:
   loc,_,_,_=tree.ray_cast(Vector((x,-2,z)),Vector((0,1,0)),4)
   if loc is None:raise ValueError('face projection outside head: '+label)
   vs.append((x,loc.y-layer,z))
  fs=[(0,i+1,((i+1)%len(points))+1) for i in range(len(points))]
  mesh=bpy.data.meshes.new(label);mesh.from_pydata(vs,[],fs);mesh.update()
  o=bpy.data.objects.new(label,mesh);coll.objects.link(o);return add(o,'Head',label,m)
 def oval(cx,cz,rx,rz,n=18):return [(cx+rx*math.cos(2*math.pi*i/n),cz+rz*math.sin(2*math.pi*i/n)) for i in range(n)]
 ell('Head','HairCap',(0,.015,4.96),(1.28,1.24,.53),hair,20,10)
 box('Head','BandFront',(0,-.49,4.79),(1.08,.24,.21),'Ink',.07)
 box('Head','BandBack',(0,.49,4.79),(1.07,.24,.21),'Ink',.07)
 for side in (-1,1):box('Head','BandSide'+str(side),(side*.54,0,4.79),(.16,.91,.20),'Ink',.045)
 box('Head','Plate',(0,-.634,4.79),(.71,.055,.18),'Steel',.035)
 for side in (-1,1):
  ell('Head','Rivet'+str(side),(side*.28,-.668,4.79),(.047,.024,.047),edge,8,4)
  cx=side*.233;z=4.48
  points=[(cx-.143,z+.048),(cx-.095,z+.081),(cx+.065,z+.065),(cx+.143,z+.033),(cx+.103,z-.043),(cx-.065,z-.052),(cx-.125,z-.015)]
  face_patch('EyeOutline'+str(side),points,'Ink',.010)
  face_patch('EyeWhite'+str(side),[(cx+(x-cx)*.82,z+(zz-z)*.72) for x,zz in points],'White',.019)
  face_patch('Iris'+str(side),oval(cx-.014,z+.010,.049,.048,16),'Iris' if resident else 'Black',.029)
  face_patch('Pupil'+str(side),oval(cx-.014,z+.010,.026,.037,12),'Ink',.035)
  face_patch('Glint'+str(side),oval(cx-.027,z+.026,.011,.010,9),'White',.040)
  slope=side*(.018 if resident else -.033)
  face_patch('Brow'+str(side),[(cx-.142,z+.14-slope),(cx+.142,z+.14+slope),(cx+.126,z+.105+slope),(cx-.137,z+.106-slope)],hair,.016)
 box('Head','PlateCrest',(0,-.667,4.79),(.10,.017,.10),'Ink',.01,math.pi/4)
 face_patch('Mouth',[(-.095,4.278),(0,4.267),(.095,4.281 if resident else 4.269),(.092,4.253),(0,4.246),(-.093,4.256)],'Mouth',.014)
 # Side hair locks cover the edges of the forehead without changing the head shape.
 for side in (-1,1):
  strand('TempleLock'+str(side),[(side*.34,.02,5.08),(side*.49,-.19,4.98),(side*.54,-.27,4.80),(side*.55,-.26,4.68)],[.18,.16,.10,.009],hair)
 if resident:
  for i in range(7):
   x=(i-3)*.14;strand('SweptHair'+str(i),[(x,-.54,4.91),(x,-.39,5.04),(x*.8,.02,5.12),(x*.38,.32,5.18)],[.14,.16,.13,.025],hair)
  ell('Head','Bun',(0,.34,5.10),(.63,.62,.56),hair,18,8)
  for i in range(5):
   a=2*math.pi*i/5;strand('BunRidge'+str(i),[(.22*math.cos(a),.34+.20*math.sin(a),5.03),(.28*math.cos(a),.34+.25*math.sin(a),5.20),(.09*math.cos(a),.34+.10*math.sin(a),5.37)],[.11,.095,.006],hair)
 else:
  for i in range(9):
   a=2*math.pi*i/9;dx,dy=math.cos(a),math.sin(a)
   strand('CrownLock'+str(i),[(dx*.25,dy*.20,4.97),(dx*.38,dy*.32,5.10),(dx*.56,dy*.50+.10,5.28+.07*(i%3)),(dx*.70,dy*.62+.17,5.40+.06*(i%3))],[.20,.19,.115,.008],hair)
  for i in range(4):
   x=(i-1.5)*.24;strand('Fringe'+str(i),[(x*.55,-.03,5.10),(x,-.27,5.05),(x+.055,-.48,4.98),(x+.095,-.63,4.86+.025*(i%2))],[.18,.16,.10,.005],hair)
 # Clean R6 skeleton with standard body joint names, separate from the source IK animation controls.
 arm=bpy.data.armatures.new(name+'_R6');rig=bpy.data.objects.new(name+'_R6',arm);coll.objects.link(rig);rig.show_in_front=True
 bpy.ops.object.select_all(action='DESELECT');rig.select_set(True);bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode='EDIT')
 def bone(n,h,t,parent=None):
  b=arm.edit_bones.new(n);b.head=h;b.tail=t
  if parent:b.parent=arm.edit_bones[parent]
  return b
 bone('HumanoidRootPart',(0,0,3),(0,0,3.25));bone('Torso',(0,0,3),(0,0,4),'HumanoidRootPart');bone('Head',(0,0,4),(0,0,5),'Torso')
 for side,n in [(-1,'Left'),(1,'Right')]:
  bone(n+' Arm',(side*1,0,3.5),(side*1.5,0,2.1),'Torso');bone(n+' Leg',(side*.5,0,2),(side*.5,0,.1),'Torso')
 bpy.ops.object.mode_set(mode='OBJECT')
 for o,b in pieces:
  vg=o.vertex_groups.new(name=b);vg.add(list(range(len(o.data.vertices))),1,'REPLACE')
  mod=o.modifiers.new('R6_RigidSkin','ARMATURE');mod.object=rig
  if not o.data.uv_layers:
   bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(island_margin=.02);bpy.ops.object.mode_set(mode='OBJECT')
 # Keep a staged scene at two offsets after per-character export.
 bpy.ops.object.select_all(action='DESELECT')
 for o,_ in pieces:o.select_set(True)
 rig.select_set(True);bpy.context.view_layer.objects.active=rig
 for o,_ in pieces:o.data.calc_loop_triangles()
 count=sum(len(o.data.loop_triangles) for o,_ in pieces)
 f=OUT/(name+'_R6.fbx')
 bpy.ops.export_scene.fbx(filepath=str(f),use_selection=True,apply_scale_options='FBX_SCALE_UNITS',axis_forward='Z',axis_up='Y',add_leaf_bones=False,bake_anim=False,path_mode='COPY',embed_textures=True)
 for o,_ in pieces:o.location.x+=offset
 rig.location.x+=offset
 return {'name':name,'bodySource':'R6IKFIX.blend','originalBodyMeshes':6,'bones':len(arm.bones),'meshCount':len(pieces),'triangles':count,'file':str(f)}
manifest=[build('VillageInformant',False,-2.6),build('VillageResident',True,2.6)]
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'SHINOBI_NPC_R6.blend'))
(OUT/'R6_MANIFEST.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
print('R6_BUILD_OK',json.dumps(manifest))