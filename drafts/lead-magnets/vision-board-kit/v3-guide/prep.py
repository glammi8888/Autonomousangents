import sys,glob,shutil,cv2,numpy as np
R=sys.argv[1]
m=dict(jet='iibl1y',gym='w4lp21',founder='951gco',bags='zugenp',champagne='i1c4sc',sofa='iq6kky',rollers='oepovw',hair='p78gfs',shoulder='iqm9n5',friends='rsl6ds',family='0xz00v',corridor='w84494',window='7zrizx')
fix=dict(jet=[(36,694,60,24)],founder=[(168,585,52,75)],rollers=[(440,366,30,36)]) # remove brand marks: x,y,w,h
for n,k in m.items():
    im=cv2.imread(glob.glob(f'{R}/*{k}.png')[0])
    for x,y,w,h in fix.get(n,[]):
        k2=np.zeros(im.shape[:2],np.uint8);k2[y:y+h,x:x+w]=255
        im=cv2.inpaint(im,k2,5,cv2.INPAINT_TELEA)
    cv2.imwrite(f'img/{n}.jpg',im,[1,93])
for a,b in dict(write='pack-e4',car='pack-e13',ring='pack-mj01',red='pack-d33',pink='pack-d47',coat='pack-n16',closet='pack-e22',walk='pack-walk').items(): shutil.copy(f'../img/{b}.jpg',f'img/{a}.jpg')
