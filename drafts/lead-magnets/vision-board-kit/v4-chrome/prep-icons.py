import cv2,numpy as np,glob;from PIL import Image
exec(open('sheets.py').read())
for n in sorted(set(A+B+EX)):
    i=Image.open(glob.glob(f'/tmp/claude-0/s/788765576236/scratchpad/ic/issue11-icons/{n:03}-*.png')[0]).convert('RGBA');i=i.crop(i.getchannel('A').point(lambda v:255*(v>20)).getbbox());k=400/max(i.size);i=i.resize((int(i.width*k),int(i.height*k)),Image.LANCZOS)
    p=16;a=np.pad(np.array(i),((p,p),(p,p),(0,0))).astype(float);al=a[...,3:]/255;D=cv2.GaussianBlur(cv2.dilate((a[...,3]>70).astype('uint8'),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(21,21)))*255.,(0,0),2)/255;D=np.clip((D-.3)/.4,0,1)
    Image.fromarray(np.dstack([a[...,:3]*al+255*(1-al),np.maximum(D,al[...,0])*255]).astype('uint8')).save(f'a/i{n}.png')
q=Image.open('/tmp/claude-0/s/788765576236/scratchpad/logo40.png');q=q.crop(q.getbbox());q.resize((q.width*2,q.height*2),Image.LANCZOS).save('a/logo-light.png')
