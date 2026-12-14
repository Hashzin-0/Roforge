import bpy,json,math
from mathutils import Vector
names=['Head','Torso','Left Arm','Right Arm','Left Leg','Right Leg']
out={}
for n in names:
 o=bpy.data.objects[n];m=o.data;vs=[v.co for v in m.vertices]
 out[n]={'local_bounds':[[min(v[i] for v in vs),max(v[i] for v in vs)] for i in range(3)],'matrix':list(map(list,o.matrix_world)),'constraints':[{'name':c.name,'type':c.type,'target':getattr(c,'target',None).name if getattr(c,'target',None) else None,'subtarget':getattr(c,'subtarget',None)} for c in o.constraints],'uv':[u.name for u in m.uv_layers],'poly_count':len(m.polygons),'sample': [list(v) for v in vs[:6]]}
out['materials']=[{'name':m.name,'nodes':[(n.name,n.type,n.image.name if n.type=='TEX_IMAGE' and n.image else None) for n in m.node_tree.nodes] if m.use_nodes else []} for m in bpy.data.materials]
out['images']=[{'name':i.name,'size':list(i.size),'packed':bool(i.packed_file)} for i in bpy.data.images]
print(json.dumps(out))
