import bpy,json
from mathutils import Vector
out=[]
for o in bpy.data.objects:
 t={'name':o.name,'type':o.type,'parent':o.parent.name if o.parent else None,'parent_type':o.parent_type,'parent_bone':o.parent_bone,'visible':not o.hide_get(),'loc':list(o.location),'dim':list(o.dimensions),'world':list(o.matrix_world.translation),'rotation':list(o.rotation_euler),'scale':list(o.scale)}
 if o.type=='MESH':
  t['verts']=len(o.data.vertices);t['materials']=[m.name if m else None for m in o.data.materials];t['groups']=[g.name for g in o.vertex_groups];t['mods']=[(m.name,m.type) for m in o.modifiers];t['bounds']=[[round(min((o.matrix_world@Vector(v))[i] for v in o.bound_box),3),round(max((o.matrix_world@Vector(v))[i] for v in o.bound_box),3)] for i in range(3)]
 if o.type=='ARMATURE':
  t['bones']=[{'name':b.name,'parent':b.parent.name if b.parent else None,'head':list(b.head_local),'tail':list(b.tail_local),'deform':b.use_deform} for b in o.data.bones]
 out.append(t)
print(json.dumps({'objects':out,'collections':[c.name for c in bpy.data.collections],'actions':[a.name for a in bpy.data.actions]},ensure_ascii=True))
