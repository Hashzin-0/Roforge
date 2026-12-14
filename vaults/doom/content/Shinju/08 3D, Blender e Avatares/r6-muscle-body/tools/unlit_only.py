import bpy
n=0
for o in bpy.data.objects:
    if o.type!='MESH' or not o.name.startswith(("Body_","Cloth_")): continue
    for m in o.data.materials:
        if not m or not m.use_nodes: continue
        nt=m.node_tree; col=[x for x in nt.nodes if x.type=='TEX_IMAGE' and x.image and "Normal" not in x.image.name]
        if not col: continue
        out=nt.nodes["Material Output"]; em=nt.nodes.get("Unlit") or nt.nodes.new("ShaderNodeEmission"); em.name="Unlit"
        nt.links.new(col[0].outputs[0],em.inputs["Color"]); nt.links.new(em.outputs[0],out.inputs["Surface"]); n+=1
bpy.context.scene.view_settings.view_transform='Standard'
for o in bpy.data.objects:
    if o.name.startswith("Cloth_"): o.data.materials and None
print("UNLIT",n); bpy.ops.wm.save_mainfile()
