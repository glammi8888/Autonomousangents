import sys,glob,cv2,numpy as np
from PIL import Image
S,R='/tmp/claude-0/s/788765576236/scratchpad',sys.argv[1]
for n in 'star n2027 heart bolt cherry scissors smile glint bow dollar yes glowup money life grid hframe'.split():
    i=Image.open(f'{S}/b3/out/{n}.png');i.save(f'a/{n}.png')
q=Image.open(f'{S}/logo0.png');q=q.crop(q.getbbox());q.resize((q.width*2,q.height*2),Image.LANCZOS).save('a/logo.png')
for n,k,b in (('latex','cnowyl',(60,370,700,1200)),('holo','nv3wwv',(0,0,928,1200)),('liquid','g3iwrh',None)):
    i=Image.open(glob.glob(f'{R}/*{k}.png')[0]).convert('RGB');i=i.crop(b) if b else i;i.resize((1632,int(1632*i.height/i.width)),Image.LANCZOS).save(f'a/{n}.jpg',quality=90)
for n,box in dict(jet=None,wish=None,shoulder=None,walk=None,car=None,ring=None,rollers=(0,0,896,1080),pink=None).items():
    i=Image.open(f'{S}/b3/cut/{n}.png');i=i.crop(box) if box else i;a=np.array(i);m=(a[...,3]>150).astype('uint8')
    if n=='ring': m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((17,17),np.uint8))
    if n=='wish': m[1000:,330:470]=0
    if n=='rollers': m[600:,:350]=0
    c,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(st[1:,4])).astype('uint8')
    if n=='rollers': m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
    p=26;m=np.pad(m,p);rgb=np.pad(a[...,:3],((p,p),(p,p),(0,0)),mode='edge');A=cv2.GaussianBlur(m*255.,(0,0),1.1)/255
    if n!='jet':
        k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(27,27));D=cv2.GaussianBlur(cv2.dilate(m,k)*255.,(0,0),3)/255;D=np.clip((D-.35)/.3,0,1)
        out=np.dstack([rgb*A[...,None]+255*(1-A[...,None]),D*255])
    else: out=np.dstack([rgb,A*255])
    o=Image.fromarray(out.astype('uint8'));o.crop(o.getbbox()).save(f'a/c-{n}.png')
