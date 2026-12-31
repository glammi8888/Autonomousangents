import sys,math,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
from skimage.measure import marching_cubes
import bpy
S=440 # raster long side
def canvas(w,h):
    im=Image.new('L',(w,h),0);return im,ImageDraw.Draw(im)
def roundit(im,r): 
    a=nd.gaussian_filter(np.array(im)/255.,r);return a>.5
def text(t,font='anton',size=420,r=9,track=6):
    f=ImageFont.truetype(font+'.ttf',size)
    if font=='inter': f.set_variation_by_axes([900])
    w=sum(f.getlength(c)+track for c in t);im,d=canvas(int(w)+80,int(size*1.35));x=40
    for c in t: d.text((x,10),c,font=f,fill=255);x+=f.getlength(c)+track
    return im,r
def star(n=5,ri=.5,r=20):
    im,d=canvas(500,500);p=[]
    for i in range(2*n):
        q=230*(1 if i%2==0 else ri);a=-math.pi/2+i*math.pi/n;p.append((250+q*math.cos(a),255+q*math.sin(a)))
    d.polygon(p,fill=255);return im,r
def hp(s,cx,cy):
    return [(cx+s*16*math.sin(t)**3,cy-s*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in np.linspace(0,2*math.pi,300)]
def heart():
    im,d=canvas(500,470);d.polygon(hp(13.5,250,215),fill=255);return im,14
def hframe():
    im,d=canvas(1000,930);pts=hp(28,500,420);d.line(pts+pts[:3],fill=255,width=44,joint='curve');return im,6
def grid():
    im,d=canvas(976,1000)
    for i in range(4):
        x=22+i*(932/3);y=22+i*(956/3);d.line([(x,22),(x,978)],fill=255,width=20);d.line([(22,y),(954,y)],fill=255,width=20)
    for x,y in [(22,22),(954,22),(22,978),(954,978)]: d.ellipse([x-10,y-10,x+10,y+10],fill=255)
    return im,3
def bolt():
    im,d=canvas(420,560);d.polygon([(250,25),(70,310),(195,310),(140,535),(355,220),(222,220),(320,25)],fill=255);return im,10
def bow():
    im,d=canvas(640,520)
    for s in (-1,1):
        X=lambda v:320+s*v
        d.polygon([(X(20),190),(X(120),70),(X(250),40),(X(285),110),(X(280),240),(X(235),300),(X(120),265),(X(20),225)],fill=255)
        d.polygon([(X(15),230),(X(70),225),(X(190),440),(X(130),430),(X(105),490)],fill=255)
        d.ellipse([min(X(110),X(205)),130,max(X(110),X(205)),215],fill=0)
    d.rounded_rectangle([272,155,368,262],30,fill=255);return im,8
def cherry():
    im,d=canvas(520,560);d.ellipse([30,310,240,520],fill=255);d.ellipse([275,335,480,540],fill=255)
    d.arc([130,20,560,640],180,262,fill=255,width=26);d.arc([215,20,400,700],270,360,fill=255,width=26)
    d.polygon([(315,30),(420,5),(505,60),(420,115),(330,80)],fill=255);return im,6
def scissors():
    im=Image.new('L',(620,900),0)
    for s in (1,-1):
        l=Image.new('L',(620,900),0);d=ImageDraw.Draw(l)
        d.polygon([(285,520),(278,60),(300,30),(350,440),(345,540)],fill=255)
        d.polygon([(285,500),(345,500),(352,640),(300,640)],fill=255)
        d.ellipse([255,600,425,860],fill=255);d.ellipse([293,642,387,818],fill=0)
        l=l.rotate(17*s,center=(312,480),resample=Image.BICUBIC) if s==1 else l.transpose(Image.FLIP_LEFT_RIGHT).rotate(-17,center=(308,480),resample=Image.BICUBIC)
        im=Image.fromarray(np.maximum(np.array(im),np.array(l)))
    return im,5
def dollar(): return text('$','inter',430,8)
def smile():
    im,d=canvas(500,500);d.ellipse([20,20,480,480],fill=255);d.ellipse([160,150,205,235],fill=0);d.ellipse([295,150,340,235],fill=0);d.arc([125,130,375,385],20,160,fill=0,width=30);return im,6
def glint():
    im,d=canvas(500,500);y,x=np.mgrid[0:500,0:500]/250.-1;m=(np.abs(x)**.52+np.abs(y)**.52)<.95;return Image.fromarray((m*255).astype('uint8')),4
def solve(m):
    idx=-np.ones(m.shape,int);ys,xs=np.nonzero(m);n=len(ys);idx[ys,xs]=np.arange(n);R=[np.arange(n)];C=[np.arange(n)];V=[np.full(n,4.)]
    for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
        j=idx[ys+dy,xs+dx];k=j>=0;R.append(np.arange(n)[k]);C.append(j[k]);V.append(np.full(k.sum(),-1.))
    u=spsolve(coo_matrix((np.concatenate(V),(np.concatenate(R),np.concatenate(C))),shape=(n,n)).tocsc(),np.ones(n));o=np.zeros(m.shape);o[ys,xs]=u;return o
def mesh(im,r,fat):
    k=S*(1.5 if max(im.size)>800 else 1)/max(im.size);im=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS)
    m=np.pad(roundit(im,r*k),6);u=solve(m);h=np.sqrt(u)*fat
    d=nd.distance_transform_edt(~m);f2=nd.gaussian_filter(np.where(m,h*h,-d*2.2*fat*fat*3),1.1)
    Z=int(np.sqrt(f2.max()))+4;z=np.arange(-Z,Z+1)
    vol=(f2[:,:,None]-(z[None,None,:]**2)).astype('float32')
    v,f,_,_=marching_cubes(vol,0);H,W=m.shape;s=2/max(H,W)
    V=np.c_[(v[:,1]-W/2)*s,-(v[:,0]-H/2)*s,(v[:,2]-Z)*s];return V,f[:,::-1],W*s,H*s
def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=True;sc.cycles.device='CPU';sc.render.film_transparent=True
    sc.view_settings.view_transform='Standard';w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;nt=w.node_tree
    # painted studio: dark room, bright softboxes, pink floor bounce, thin navy band
    H,Wd=512,1024;y,x=np.mgrid[0:H,0:Wd];el=(y/H-.5)*math.pi;az=x/Wd*2*math.pi
    a=np.zeros((H,Wd,4),'float32');a[...,3]=1;t=np.clip((el+1.57)/3.14,0,1)[...,None]
    a[...,:3]=np.array([.95,.30,.48])*(1-t)**5*1.6+np.array([.012,.013,.022])
    def box(ca,ce,wa,we,c,p=6):
        g=np.exp(-(np.abs((np.mod(az-ca+math.pi,2*math.pi)-math.pi)/wa)**p)-(np.abs((el-ce)/we)**p));a[...,:3]+=g[...,None]*np.array(c)
    for i in range(5): box(i*2*math.pi/5+.35,.72,.36,.30,(2.6,2.5,2.55))
    for i in range(5): box(i*2*math.pi/5+.95,-.05,.12,.40,(1.9,1.75,1.85))
    for i in range(5): box(i*2*math.pi/5,-.85,.4,.16,(2.2,.85,1.25))
    box(0,1.45,9,.22,(3,2.9,3));a[...,:3]=nd.gaussian_filter(a[...,:3],(3,3,0))
    im=bpy.data.images.new('e',Wd,H,float_buffer=True);im.pixels.foreach_set(a.ravel());im.update()
    e=nt.nodes.new('ShaderNodeTexEnvironment');e.image=im;nt.links.new(e.outputs[0],nt.nodes['Background'].inputs[0]);nt.nodes['Background'].inputs[1].default_value=1.0
    return sc
def mat(kind):
    m=bpy.data.materials.new(kind);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Metallic'].default_value=1 if kind!='pink' else .0;b.inputs['Roughness'].default_value=.035 if kind!='pink' else .12
    b.inputs['Base Color'].default_value={'chrome':(.93,.93,.95,1),'pchrome':(1,.55,.70,1),'pink':(.95,.23,.45,1)}[kind]
    if kind=='pink': b.inputs['Coat Weight'].default_value=1
    return m
def render(name,im,r,fat=1.0,kind='chrome',rot=(0,0,0),px=1400):
    sc=scene();V,f,W,H=mesh(im,r,fat);me=bpy.data.meshes.new('m');me.from_pydata(V.tolist(),[],f.tolist());me.update();me.shade_smooth()
    o=bpy.data.objects.new('o',me);bpy.context.collection.objects.link(o)
    md=o.modifiers.new('s','SMOOTH');md.factor=.5;md.iterations=6
    me.materials.append(mat(kind));o.rotation_euler=[math.radians(90+rot[0]),math.radians(rot[1]),math.radians(rot[2])]
    c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(co);sc.camera=co;c.lens=85;D=6.2;co.location=(0,-D,0);co.rotation_euler=(math.pi/2,0,0)
    c.sensor_width=36;fov=D*36/85;m_=1.14;ww,hh=W*m_,H*m_;c.sensor_fit='HORIZONTAL';c.lens=85*fov/ww
    sc.render.resolution_x=px if W>=H else int(px*W/H);sc.render.resolution_y=int(sc.render.resolution_x*hh/ww)
    sc.render.filepath=f'/tmp/claude-0/s/788765576236/scratchpad/b3/out/{name}.png';sc.render.image_settings.color_mode='RGBA';bpy.ops.render.render(write_still=True)
    q=Image.open(sc.render.filepath);q.crop(q.getbbox()).save(sc.render.filepath);print('OK',name,q.size,flush=True)
J=dict(star=lambda:render('star',*star(),1.0,rot=(8,0,-14)),
 n2027=lambda:render('n2027',*text('2027','anton',430,10,16),1.25,rot=(-6,0,0),px=2200),
 heart=lambda:render('heart',*heart(),1.0,'pchrome',(0,0,14)),
 scissors=lambda:render('scissors',*scissors(),1.5,rot=(0,0,0),px=1800),
 grid=lambda:render('grid',*grid(),1.6,px=2300),
 hframe=lambda:render('hframe',*hframe(),1.5,px=2200),
 bolt=lambda:render('bolt',*bolt(),1.1,rot=(0,0,16)),bow=lambda:render('bow',*bow(),1.2,'pchrome',(0,0,-8)),
 cherry=lambda:render('cherry',*cherry(),1.2,rot=(0,0,10)),dollar=lambda:render('dollar',*dollar(),1.2,rot=(0,0,-16)),
 smile=lambda:render('smile',*smile(),.8,rot=(0,0,12)),glint=lambda:render('glint',*glint(),1.6),
 yes=lambda:render('yes',*text('YES','anton',430,10,16),1.25,'pchrome',(-5,0,0),1700),
 money=lambda:render('money',*text('MONEY','anton',400,9,14),1.25,rot=(-5,0,0),px=2200),
 glowup=lambda:render('glowup',*text('GLOW UP','anton',400,9,14),1.25,'pchrome',(-5,0,0),2200),
 life=lambda:render('life',*text('MY LIFE','anton',400,9,14),1.25,rot=(-5,0,0),px=2200))
if __name__=='__main__':
    for n in (sys.argv[1:] or J): J[n]()
