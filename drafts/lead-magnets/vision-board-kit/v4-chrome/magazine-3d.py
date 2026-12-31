import sys;sys.argv=['x'];exec(open('mk.py').read().split("J=dict(")[0])
sc=scene();T='/home/user/Autonomousangents/drafts/lead-magnets/vision-board-kit/v4-chrome/a/'
W,H,T_=1.6,2.04,.075;nx=40
def sheet(z,name):
    v=[];f=[]
    for j in(0,1):
        for i in range(nx+1):
            u=i/nx;v.append((u*W-W/2,(j-.5)*H,z*(1-.0)+.05*math.sin(u*math.pi)*(1 if z>0 else 0)+(.10*max(0,u-.72)**1.5*3 if z>0 else 0)))
    for i in range(nx): f.append((i,i+1,i+nx+2,i+nx+1))
    m=bpy.data.meshes.new(name);m.from_pydata(v,[],f);uv=m.uv_layers.new()
    for l in m.loops:
        i=l.vertex_index;uv.data[l.index].uv=((i%(nx+1))/nx,i//(nx+1))
    m.shade_smooth();o=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(o);return o
def simple(c,r):
    m=bpy.data.materials.new('p');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=r;return m,b
par=bpy.data.objects.new('par',None);bpy.context.collection.objects.link(par)
cm,b=simple((1,1,1,1),.5);t=cm.node_tree.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(T+'magcover.png');cm.node_tree.links.new(t.outputs[0],b.inputs['Base Color']);cm.node_tree.links.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.35;b.inputs['Coat Weight'].default_value=.55;b.inputs['Coat Roughness'].default_value=.06
pm,_=simple((.86,.84,.82,1),.7)
c=sheet(T_,'cover');c.data.materials.append(cm);c.parent=par
for k in range(12):
    s=sheet(T_*(1-(k+1)/12.5),'s%d'%k);s.scale=(1-.004*(k%3),1-.004,1);s.data.materials.append(pm);s.parent=par
par.rotation_euler=[math.radians(90-9),math.radians(-9),math.radians(-24)]
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);bpy.context.collection.objects.link(co);sc.camera=co;co.location=(0,-6,0);co.rotation_euler=(math.pi/2,0,0);cam.lens=72;cam.sensor_width=36
sc.render.resolution_x=1500;sc.render.resolution_y=1500;sc.cycles.samples=32
sc.render.filepath=T+'mag.png';bpy.ops.render.render(write_still=True);q=Image.open(T+'mag.png');q.crop(q.getbbox()).save(T+'mag.png');print(q.getbbox())
