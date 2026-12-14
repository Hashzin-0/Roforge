import bpy, math, json, struct, zlib, numpy as np
from pathlib import Path
from mathutils import Vector
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
src=ROOT/'06_Models/Blender/SHINOBI_NPC_SYSTEM.blend'
bpy.ops.wm.open_mainfile(filepath=str(src))
N=1024
def png(path,arr):
    arr=np.flipud(arr.astype(np.uint8));h,w=arr.shape[:2];channels=1 if arr.ndim==2 else arr.shape[2]
    def chunk(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
    data=b''.join(b'\x00'+row.tobytes() for row in arr)
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,0 if channels==1 else 2,0,0,0))+chunk(b'IDAT',zlib.compress(data,6))+chunk(b'IEND',b''))
def srgb(a):return 12.92*a if a<.0031308 else 1.055*a**(1/2.4)-.055
report=[]
for coll in list(bpy.context.scene.collection.children):
 if not coll.name.startswith('NPC-'):continue
 meshes=[o for o in coll.objects if o.type=='MESH'];rig=next(o for o in coll.objects if o.type=='ARMATURE')
 name=rig.name.removesuffix('_R15');resident='Resident' in name
 for o in meshes:
    n=o.name
    if '_EyeWhite' in n:
        for v in o.data.vertices:v.co.y*=.27;v.co.z*=.75
        o.location.y=-.481
    elif '_Iris' in n:
        for v in o.data.vertices:v.co.y*=.22;v.co.z*=.78
        o.location.y=-.494
    elif '_Pupil' in n:
        for v in o.data.vertices:v.co.y*=.23;v.co.z*=.78
        o.location.y=-.501
    elif '_Catchlight' in n:
        for v in o.data.vertices:v.co.y*=.3
        o.location.y=-.505
    elif 'MDL003_Spike' in n:
        for v in o.data.vertices:
            if v.co.z>4.9:
                k=(v.co.z-4.9)/.45;v.co.z-=max(0,k)*.10;v.co.y+=max(0,k)*.16
    if o.name.startswith('Head_Face'):
        for f in o.data.polygons:f.use_smooth=False
 # Create packed UV islands together, then transfer exactly to editable original pieces.
 vv=[];ff=[];start=[]
 for o in meshes:
    start.append(len(ff));base=len(vv)
    vv.extend([tuple(o.matrix_world@v.co) for v in o.data.vertices])
    ff.extend([tuple(base+i for i in p.vertices) for p in o.data.polygons])
 temp=bpy.data.meshes.new('UV_Packing_Temp');temp.from_pydata(vv,[],ff);temp.update()
 ob=bpy.data.objects.new('UV_Packing_Temp',temp);bpy.context.scene.collection.objects.link(ob)
 bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(70),island_margin=.006);bpy.ops.object.mode_set(mode='OBJECT')
 tuv=temp.uv_layers.active.data
 for o,first in zip(meshes,start):
    layer=o.data.uv_layers.active or o.data.uv_layers.new(name='AtlasUV')
    layer.name='AtlasUV'
    for p in o.data.polygons:
        q=temp.polygons[first+p.index]
        for a,b in zip(p.loop_indices,q.loop_indices):layer.data[a].uv=tuv[b].uv
 bpy.data.objects.remove(ob,do_unlink=True);bpy.data.meshes.remove(temp)
 # Rasterize material properties through actual packed UV triangles.
 rgba=np.zeros((N,N,3),np.uint8);rough=np.zeros((N,N),np.uint8);metal=np.zeros((N,N),np.uint8);normal=np.full((N,N,3),(128,128,255),np.uint8);covered=np.zeros((N,N),bool)
 overlaps=0
 for o in meshes:
    mesh=o.data;mesh.calc_loop_triangles();uv=mesh.uv_layers.active.data
    m=o.data.materials[0];bs=m.node_tree.nodes.get('Principled BSDF');base=np.array([srgb(c) for c in m.diffuse_color[:3]])*255
    rv=float(bs.inputs['Roughness'].default_value);mv=float(bs.inputs['Metallic'].default_value)
    cloth=any(k in m.name for k in ('Graphite','Olive','Navy','Wrap','Cloth'))
    for t in mesh.loop_triangles:
        a,b,c=np.array([tuple(uv[i].uv) for i in t.loops])*N-.5
        lo=np.maximum(np.floor(np.min([a,b,c],axis=0)).astype(int),0);hi=np.minimum(np.ceil(np.max([a,b,c],axis=0)).astype(int),N-1)
        if np.any(hi<lo):continue
        X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1))
        den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(den)<1e-8:continue
        w0=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/den
        w1=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/den
        w2=1-w0-w1;inside=(w0>1e-5)&(w1>1e-5)&(w2>1e-5)
        if not inside.any():continue
        x,y=X[inside],Y[inside];overlaps+=int(covered[y,x].sum());covered[y,x]=True
        norm=(o.matrix_world.to_3x3()@mesh.polygons[t.polygon_index].normal).normalized()
        light=norm.dot(Vector((-.23,-.37,.90)).normalized())
        shade=.85+.14*max(0,light)+.05*max(0,-norm.y)
        if 'Skin' in m.name or 'Eye' in m.name:shade=.92+.08*max(0,light)
        weave=(np.sin(x*2.7)*np.sin(y*2.7))*.014 if cloth else np.zeros(len(x))
        rgba[y,x]=np.clip(base[None,:]*(shade+weave[:,None]),0,255).astype(np.uint8)
        rough[y,x]=np.clip((rv+weave)*255,0,255).astype(np.uint8);metal[y,x]=round(mv*255)
        if cloth:
            nx=.035*np.cos(x*2.7)*np.sin(y*2.7);ny=.035*np.sin(x*2.7)*np.cos(y*2.7)
            normal[y,x,0]=np.clip((nx*.5+.5)*255,0,255).astype(np.uint8);normal[y,x,1]=np.clip((ny*.5+.5)*255,0,255).astype(np.uint8);normal[y,x,2]=255
 # Four-pixel padding around islands, using nearest rasterized texel, never overwrite valid pixels.
 initial=int(covered.sum())
 for _ in range(4):
    original=covered.copy()
    for axis,shift in ((0,1),(0,-1),(1,1),(1,-1)):
        mask=np.roll(original,shift,axis=axis)&~covered
        if axis==0:mask[0 if shift==1 else -1,:]=False
        else:mask[:,0 if shift==1 else -1]=False
        for arr in (rgba,rough,metal,normal):arr[mask]=np.roll(arr,shift,axis=axis)[mask]
        covered|=mask
 paths={'ALB':ROOT/'04_Textures/Albedo'/(name+'_ALB.png'),'NOR':ROOT/'04_Textures/Normal'/(name+'_NOR.png'),'RGH':ROOT/'04_Textures/Roughness'/(name+'_RGH.png'),'MTL':ROOT/'04_Textures/Metallic'/(name+'_MTL.png')}
 for key,arr in [('ALB',rgba),('NOR',normal),('RGH',rough),('MTL',metal)]:png(paths[key],arr)
 mat=bpy.data.materials.new(name+'_Atlas');mat.use_nodes=True;nt=mat.node_tree;bs=nt.nodes.get('Principled BSDF')
 for key in paths:
    im=bpy.data.images.load(str(paths[key]));im.colorspace_settings.name='sRGB' if key=='ALB' else 'Non-Color';im.pack()
    tex=nt.nodes.new('ShaderNodeTexImage');tex.image=im;tex.label=key
    if key=='NOR':
        nm=nt.nodes.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.32;nt.links.new(tex.outputs['Color'],nm.inputs['Color']);nt.links.new(nm.outputs['Normal'],bs.inputs['Normal'])
    else:nt.links.new(tex.outputs['Color'],bs.inputs[{'ALB':'Base Color','RGH':'Roughness','MTL':'Metallic'}[key]])
 # Preserve distinct material colors in solid viewport by keeping original material assignment there;
 # all actual mesh surfaces use the packed texture shader.
 for o in meshes:
    o.data.materials.clear();o.data.materials.append(mat)
    for p in o.data.polygons:p.material_index=0
 # Export at local origin, one asset per FBX; keep stage layout in Blender.
 offset=rig.location.x
 for o in meshes+[rig]:o.location.x-=offset
 bpy.ops.object.select_all(action='DESELECT')
 for o in meshes+[rig]:o.select_set(True)
 bpy.context.view_layer.objects.active=rig
 fbx=ROOT/'06_Models/FBX'/(name+'_Textured.fbx')
 bpy.ops.export_scene.fbx(filepath=str(fbx),use_selection=True,apply_scale_options='FBX_SCALE_UNITS',axis_forward='Z',axis_up='Y',add_leaf_bones=False,bake_anim=False,path_mode='COPY',embed_textures=True)
 for o in meshes+[rig]:o.location.x+=offset
 report.append(dict(name=name,uv_pixels=initial,overlap_pixels=overlaps,texture_size=N,paths={k:str(v) for k,v in paths.items()},fbx=str(fbx)))
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'06_Models/Blender/SHINOBI_NPC_SYSTEM_Textured.blend'))
(ROOT/'10_Quality_Assurance'/'UV_TEXTURE_CHECK.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print('TEXTURE_BUILD_OK',json.dumps(report))
