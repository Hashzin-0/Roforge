import bpy, math, json, os, bmesh
from mathutils import Vector
from pathlib import Path
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
for d in ['01_Documentation','02_Reference_Sheets','03_Assets/UI','03_Assets/Icons','03_Assets/Portraits','04_Textures/Albedo','04_Textures/Normal','04_Textures/Roughness','05_Materials','06_Models/Blender','06_Models/FBX','07_Animations','08_Scripts','09_Exports','10_Quality_Assurance']:
    (ROOT/d).mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
S.unit_settings.system='NONE'
def linear(v): return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
def mat(n,h,rough=.8,metal=0):
    m=bpy.data.materials.new(n); m.diffuse_color=tuple(linear(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
    m.use_nodes=True; bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=m.diffuse_color;bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
    return m
P={k:mat(k,h,r,me) for k,h,r,me in [
('MAT-001_Graphite','45484B',.88,0),('MAT-002_Olive','596443',.89,0),('MAT-003_Navy','202936',.84,0),('MAT-004_Steel','A5A8AD',.38,.75),('MAT-005_InkHair','211E24',.72,0),('MAT-006_Chestnut','473024',.75,0),('MAT-007_Skin','E5AD7C',.76,0),('MAT-008_Sole','17191C',.96,0),('MAT-009_Wrap','D8C6AB',.92,0),('Edge_Graphite','303438',.9,0),('Edge_Olive','3F4A33',.9,0),('Cloth_Highlight','35414F',.83,0),('Ink','171519',.85,0),('Eye_Ivory','F4E7D1',.62,0),('Iris_Brown','63402D',.62,0),('Emblem_Crimson','A4161A',.8,0),('Hair_Rim','342D35',.7,0),('Chestnut_Rim','694735',.72,0),('Skin_Shadow','C18965',.8,0)]}
def move(o,c):
    for q in list(o.users_collection):q.objects.unlink(o)
    c.objects.link(o)
def build(id,name,offset,resident):
    c=bpy.data.collections.new(id+'_'+name);S.collection.children.link(c)
    parts=[]
    def add(o,n,bone,m):
        o.name=bone+'_'+n;o.data.materials.append(P[m]);move(o,c);parts.append((o,bone));return o
    def box(n,bone,p,d,m,b=.045,rot=0):
        bpy.ops.mesh.primitive_cube_add(size=1,location=(p[0]+offset,p[1],p[2]));o=bpy.context.object;o.dimensions=d;o.rotation_euler.y=rot
        bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        if b:
            mod=o.modifiers.new('Soft garment edges','BEVEL');mod.width=b;mod.segments=1
            bpy.ops.object.modifier_apply(modifier=mod.name)
        return add(o,n,bone,m)
    def ell(n,bone,p,d,m,seg=12,rings=6):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=rings,location=(p[0]+offset,p[1],p[2]));o=bpy.context.object;o.scale=[i/2 for i in d]
        bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        for f in o.data.polygons:f.use_smooth=True
        return add(o,n,bone,m)
    def strand(n,points,widths,m):
        verts=[];faces=[];sides=5
        for i,(p,w) in enumerate(zip(points,widths)):
            v=Vector(p); a=Vector(points[max(0,i-1)]);b=Vector(points[min(len(points)-1,i+1)])
            t=(b-a).normalized();u=t.cross(Vector((0,1,0)))
            if u.length<.05:u=t.cross(Vector((1,0,0)))
            u.normalize();q=t.cross(u).normalized()
            for j in range(sides):
                th=2*math.pi*j/sides;z=v+(u*math.cos(th)+q*math.sin(th)*.74)*w;verts.append((z.x+offset,z.y,z.z))
        faces.append(tuple(reversed(range(sides))))
        for i in range(len(points)-1):
            for j in range(sides):faces.append((i*sides+j,i*sides+(j+1)%sides,(i+1)*sides+(j+1)%sides,(i+1)*sides+j))
        faces.append(tuple(range((len(points)-1)*sides,len(points)*sides)))
        mesh=bpy.data.meshes.new(n);mesh.from_pydata(verts,[],faces);mesh.update()
        bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(mesh);bm.free()
        o=bpy.data.objects.new(n,mesh);c.objects.link(o);return add(o,n,'Head',m)
    navy='MAT-003_Navy';skin='MAT-007_Skin';vest='MAT-002_Olive' if resident else 'MAT-001_Graphite';edge='Edge_Olive' if resident else 'Edge_Graphite';hair='MAT-006_Chestnut' if resident else 'MAT-005_InkHair'
    box('Trousers','LowerTorso',(0,0,2.38),(1.3,.76,.53),navy)
    box('Shirt','UpperTorso',(0,0,3.14),(1.38,.78,1.05),navy)
    box('MDL006_Vest' if resident else 'MDL005_Vest','UpperTorso',(0,-.015,3.15),(1.48,.9,.98),vest,.07)
    box('Belt','LowerTorso',(0,0,2.65),(1.41,.84,.18),edge,.028)
    box('Buckle','LowerTorso',(0,-.456,2.65),(.25,.07,.15),'MAT-004_Steel',.018)
    box('Zipper','UpperTorso',(0,-.477,3.12),(.055,.042,.85),edge,.008)
    for s,l in [(-1,'Right'),(1,'Left')]:
        box('Collar_'+l,'UpperTorso',(s*.25,-.47,3.55),(.39,.075,.22),edge,.025,s*.30)
        box('MDL010_Pocket_'+l,'UpperTorso',(s*.39,-.49,2.99),(.47,.13,.43),edge,.045)
        box('PocketFront_'+l,'UpperTorso',(s*.39,-.566,2.96),(.40,.06,.34),vest,.025)
        box('PocketFlap_'+l,'UpperTorso',(s*.39,-.60,3.135),(.43,.055,.105),vest,.018)
        box('PocketSeam_'+l,'UpperTorso',(s*.39,-.607,2.96),(.025,.025,.25),edge,.003)
        box('ShoulderPanel_'+l,'UpperTorso',(s*.55,-.41,3.50),(.23,.16,.29),edge,.025,s*.12)
        for j in range(2):box('HemFold_'+l+str(j),'UpperTorso',(s*(.22+.16*j),-.478,2.74+.05*j),(.23,.025,.045),edge,.009,s*.18)
        x=s*.98
        box('Sleeve',l+'UpperArm',(x,0,3.28),(.49,.65,.76),navy,.055)
        box('Cuff',l+'UpperArm',(x,0,2.96),(.50,.66,.13),'Cloth_Highlight',.025)
        box('Forearm',l+'LowerArm',(x,0,2.56),(.43,.53,.60),navy if not resident else skin,.04)
        box('ForearmGuard',l+'LowerArm',(x,-.275,2.56),(.39,.11,.44),edge,.035)
        box('WristWrap',l+'LowerArm',(x,0,2.32),(.46,.56,.11),'MAT-009_Wrap' if not resident else navy,.02)
        box('Hand',l+'Hand',(x,-.01,2.13),(.44,.49,.30),skin,.07)
        x=s*.36
        box('Pants',l+'UpperLeg',(x,0,1.85),(.65,.72,.90),navy,.055)
        box('Pants',l+'LowerLeg',(x,0,.92),(.61,.65,.81),navy,.045)
        for j in range(2):
            box('ShinWrap'+str(j),l+'LowerLeg',(x,0,1.17-j*.13),(.63,.67,.085),'MAT-009_Wrap' if s==-1 or not resident else edge,.018)
        box('KneeCrease',l+'UpperLeg',(x,-.368,1.53),(.43,.05,.06),'Cloth_Highlight',.015,s*.12)
        box('MDL009_Sole',l+'Foot',(x,-.14,.16),(.68,.90,.22),'MAT-008_Sole',.065)
        box('Toes',l+'Foot',(x,-.39,.31),(.49,.30,.15),skin,.045)
        box('SandalUpper',l+'Foot',(x,-.08,.38),(.62,.54,.27),'MAT-008_Sole',.065)
        box('SandalStrap',l+'Foot',(x,-.29,.40),(.59,.12,.17),edge,.02)
    # Original Hanabira crest: crimson diamond and inset petal marks, no copied franchise insignia.
    box('CrestBack','UpperTorso',(0,.473,3.31),(.33,.04,.33),'Emblem_Crimson',.02,math.pi/4)
    for s in (-1,1):box('CrestPetal'+str(s),'UpperTorso',(s*.075,.501,3.31),(.07,.025,.18),edge,.01,s*.55)
    box('Neck','Head',(0,0,3.76),(.48,.49,.26),skin,.045)
    box('Face','Head',(0,-.005,4.23),(1.16,.94,.98),skin,.15)
    for s in (-1,1):
        ell('Ear'+str(s),'Head',(s*.57,0,4.20),(.19,.27,.32),'Skin_Shadow',10,5)
        ell('EyeWhite'+str(s),'Head',(s*.245,-.475,4.27),(.29,.067,.16),'Eye_Ivory',12,5)
        ell('Iris'+str(s),'Head',(s*.235,-.515,4.27),(.12,.044,.135),'Iris_Brown' if resident else 'Ink',10,5)
        ell('Pupil'+str(s),'Head',(s*.235,-.539,4.27),(.058,.024,.094),'Ink',8,4)
        ell('Catchlight'+str(s),'Head',(s*.235-.018,-.552,4.30),(.026,.015,.029),'Eye_Ivory',8,4)
        box('Brow'+str(s),'Head',(s*.245,-.508,4.40),(.30,.044,.058),hair,.015,s*(-.10 if resident else -.23))
    box('Mouth','Head',(0,-.487,4.02),(.22,.024,.035),'Skin_Shadow',.012)
    box('MDL007_Headband','Head',(0,0,4.55),(1.21,.99,.22),'Ink',.07)
    box('MDL008_Plate','Head',(0,-.524,4.55),(.66,.09,.19),'MAT-004_Steel',.04)
    for s in (-1,1):box('PlateRivet'+str(s),'Head',(s*.26,-.577,4.55),(.045,.018,.045),edge,.008)
    box('PlateCrest','Head',(0,-.575,4.55),(.105,.018,.105),'Ink',.006,math.pi/4)
    ell('HairCap','Head',(0,.06,4.70),(1.25,1.02,.58),hair,16,8)
    if resident:
        ell('MDL004_Bun','Head',(0,.27,5.02),(.59,.65,.58),hair,14,7)
        for i in range(7):
            a=2*math.pi*i/7;strand('BunLock'+str(i),[(.15*math.cos(a),.25+.14*math.sin(a),4.90),(.28*math.cos(a),.25+.25*math.sin(a),5.08),(.10*math.cos(a),.25+.10*math.sin(a),5.29)],[.12,.10,.01],hair)
        for i in range(5):
            x=(i-2)*.21;strand('SweptLock'+str(i),[(x,-.32,4.65),(x*.95,-.22,4.92),(x*.5,.18,5.04)],[.16,.15,.035],hair)
    else:
        for i in range(11):
            a=2*math.pi*i/11;dx,dy=math.cos(a),math.sin(a)
            strand('MDL003_Spike'+str(i),[(dx*.25,dy*.20,4.70),(dx*.48,dy*.37,4.93),(dx*(.72+.05*(i%3)),dy*.60,5.17+.12*(i%3))],[.23,.17,.008],hair)
        for i in range(4):
            x=(i-1.5)*.24;strand('Fringe'+str(i),[(x,.0,4.91),(x+.06,-.32,4.86),(x+.13,-.51,4.64+.035*(i%2))],[.18,.13,.008],hair)
    # Rigged rigid components: R15-named bones, one weight per vertex.
    arm=bpy.data.armatures.new(name+'_R15');rig=bpy.data.objects.new(name+'_R15',arm);c.objects.link(rig);rig.location.x=offset;rig.show_in_front=True
    bpy.context.view_layer.objects.active=rig;rig.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
    def bone(n,h,t,parent=None):
        b=arm.edit_bones.new(n);b.head=h;b.tail=t
        if parent:b.parent=arm.edit_bones[parent]
        return b
    bone('Root',(0,0,2.52),(0,0,2.78));bone('LowerTorso',(0,0,2.3),(0,0,2.7),'Root');bone('UpperTorso',(0,0,2.7),(0,0,3.65),'LowerTorso');bone('Head',(0,0,3.70),(0,0,4.72),'UpperTorso')
    for s,l in [(-1,'Right'),(1,'Left')]:
        x=s*.98;bone(l+'UpperArm',(x,0,3.65),(x,0,2.91),'UpperTorso');bone(l+'LowerArm',(x,0,2.91),(x,0,2.30),l+'UpperArm');bone(l+'Hand',(x,0,2.30),(x,0,2.0),l+'LowerArm')
        x=s*.36;bone(l+'UpperLeg',(x,0,2.3),(x,0,1.38),'LowerTorso');bone(l+'LowerLeg',(x,0,1.38),(x,0,.53),l+'UpperLeg');bone(l+'Foot',(x,0,.53),(x,-.36,.18),l+'LowerLeg')
    bpy.ops.object.mode_set(mode='OBJECT')
    total=0
    for o,b in parts:
        o.data.calc_loop_triangles();total+=len(o.data.loop_triangles)
        # Native geometry UVs: create unwrap for custom strand meshes.
        if not o.data.uv_layers:
            bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(island_margin=.025);bpy.ops.object.mode_set(mode='OBJECT')
        vg=o.vertex_groups.new(name=b);vg.add(list(range(len(o.data.vertices))),1,'REPLACE')
        mod=o.modifiers.new('R15 rigid skin','ARMATURE');mod.object=rig
        # Preserve world transforms, don't parent geometry into translated rig coordinates.
    # Eight separate Blender animation actions with authored key poses, not Roblox asset IDs.
    bpy.context.view_layer.objects.active=rig
    clips=[('ANI-001_Idle',5,0),('ANI-002_Talk',4,1),('ANI-003_Listen',4,2),('ANI-004_CrossArms',1.2,3),('ANI-005_HandGesture',2,4),('ANI-006_HeadMotion',1.5,2),('ANI-007_Greeting',1.5,5),('ANI-008_Return',1,0)]
    rig.animation_data_create()
    for label,duration,kind in clips:
        action=bpy.data.actions.new(name+'_'+label);rig.animation_data.action=action;action.use_fake_user=True
        end=round(duration*30)+1
        for t,amp in [(1,0),(round(end*.28),1),(round(end*.62),.65),(end,0)]:
            for pb in rig.pose.bones:pb.rotation_mode='XYZ';pb.rotation_euler=(0,0,0)
            rig.pose.bones['Head'].rotation_euler=(.075*amp,0,(.12 if kind in (1,2) else .045)*amp)
            rig.pose.bones['UpperTorso'].rotation_euler=(.025*amp,0,.035*amp)
            if kind in (1,4,5):rig.pose.bones['RightUpperArm'].rotation_euler=(.2*amp,0,-.24*amp);rig.pose.bones['RightLowerArm'].rotation_euler=(.95*amp,0,0)
            if kind==3:
                for l,s in [('Left',1),('Right',-1)]:rig.pose.bones[l+'UpperArm'].rotation_euler=(.35*amp,0,s*.3*amp);rig.pose.bones[l+'LowerArm'].rotation_euler=(1.15*amp,0,s*.5*amp)
            for pb in rig.pose.bones:
                if pb.name in ('Head','UpperTorso','RightUpperArm','RightLowerArm','LeftUpperArm','LeftLowerArm'):pb.keyframe_insert(data_path='rotation_euler',frame=t,group=pb.name)
        rig.animation_data.action=None
    for pb in rig.pose.bones:pb.rotation_euler=(0,0,0)
    bpy.ops.object.select_all(action='DESELECT')
    for o,_ in parts:o.select_set(True)
    rig.select_set(True);bpy.context.view_layer.objects.active=rig
    out=ROOT/'06_Models'/'FBX'/(name+'.fbx')
    bpy.ops.export_scene.fbx(filepath=str(out),use_selection=True,apply_scale_options='FBX_SCALE_UNITS',axis_forward='Z',axis_up='Y',add_leaf_bones=False,bake_anim=False,path_mode='COPY',embed_textures=True)
    return dict(id=id,name=name,mesh_count=len(parts),triangles=total,bones=len(arm.bones),clips=[x[0] for x in clips],fbx=str(out))
manifest=[build('NPC-001','VillageInformant',-1.9,False),build('NPC-002','VillageResident',1.9,True)]
S.render.fps=30
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'06_Models'/'Blender'/'SHINOBI_NPC_SYSTEM.blend'))
(ROOT/'01_Documentation'/'ASSET_MANIFEST.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
print('SHINOBI_BUILD_OK',json.dumps(manifest))
