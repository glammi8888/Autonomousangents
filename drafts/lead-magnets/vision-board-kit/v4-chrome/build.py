# Vision Board Kit v4 "chrome issue". All copy and layout live here. python3 build.py && node render.js
def im(n,x,y,w,r=0,c='sh',z=1): return f'<img class="{c}" src="a/{n}.png" style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({r}deg);z-index:{z}">'
def ph(n,x,y,w,h,r=0,pos='50% 50%',rad='0',z=1): return f'<div class="cv st" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;transform:rotate({r}deg);background-image:url(img/{n}.jpg);background-position:{pos};border-radius:{rad};z-index:{z}"></div>'
HP='M50 94C18 70 2 50 2 29 2 13 13 3 26 3c10 0 19 6 24 16C55 9 64 3 74 3c13 0 24 10 24 26 0 21-16 41-48 65Z'
SP='M50 3 63.5 34 97 37 72 60 79.500 94 50 76 20.500 94 28 60 3 37 36.500 34Z'
k=[0]
def shp(n,p,x,y,w,r=0,pos='xMidYMid',z=1):
    k[0]+=1;i=k[0];return f'<svg class=sh viewBox="0 0 100 97" style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({r}deg);z-index:{z};overflow:visible"><clipPath id=q{i}><path d="{p}"/></clipPath><path d="{p}" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><image href="img/{n}.jpg" width=100 height=97 preserveAspectRatio="{pos} slice" clip-path="url(#q{i})"/></svg>'
def cap(t,x,y,r=0,c=''): return f'<div class="cap {c}" style="left:{x}px;top:{y}px;transform:rotate({r}deg);z-index:6">{t}</div>'
def ft(t,n,c='#0D0D0D'): return f'<div class=lb style="left:36px;bottom:20px;color:{c};z-index:9">{t}</div><div class=lb style="right:36px;bottom:20px;color:{c};z-index:9">{n:02}</div>'
P=[]
# 1
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/jet.jpg);background-position:50% 0"></div><div style="inset:45% 0 0;background:linear-gradient(transparent,rgba(12,16,30,.55) 60%,rgba(12,16,30,.92))"></div>'
+im('logo',26,30,392)+im('glint',664,20,120,8)+im('n2027',28,530,752,-3)+im('star',662,392,128,12,z=3)+im('glint',6,800,84,-10,z=3)
+'<div class=A data-fit=744 style="left:36px;bottom:60px;font-size:113px;color:#FFCADC;white-space:nowrap;letter-spacing:-.012em;z-index:4;line-height:.9">Vision board kit</div><div style="left:40px;top:396px;color:#fff;font-size:21px;font-weight:600;line-height:1.22;letter-spacing:-.025em">Cut it up, stick it on<br>your wall, and pick one<br>thing to do this week.</div>'+ft('Free / Yours to print','' or 1,'#fff').replace('>01<','>issue11.app<')+'</div>')
# 2
st=[("Print the pages you want.","US Letter, 100%. Normal paper is fine."),("Pick a board.","Nine boxes on page 3 or a giant heart on page 4."),("Cut out what feels like you.","Pictures, words, stickers, even the chrome."),("Add your own photos.","You should be on your own board."),("Do page 11 before you put the scissors away.","It’s the page that gets you off the couch.")]
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(a/latex.jpg)"></div><div class=A style="left:32px;top:26px;font-size:228px;line-height:.94">Grab<br>some</div>'+im('scissors',404,-60,430,14)
+'<div class=A data-fit=752 style="left:32px;top:452px;font-size:190px;line-height:.98;white-space:nowrap;z-index:3">Scissors</div>'
+'<div style="left:28px;right:28px;bottom:50px;background:#FCFAF6;padding:14px 28px 10px;z-index:5;filter:drop-shadow(8px 14px 14px rgba(60,0,25,.35));display:grid;grid-template-columns:1fr 1fr;gap:0 34px">'+"".join(f'<div style="display:flex;gap:14px;border-bottom:{0 if i>3 else 1.3}px solid #0D0D0D;padding:13px 0 13px"><span class=A style="font-size:44px;width:26px;line-height:1">{i+1}</span><div><b style="font-size:18.500px;letter-spacing:-.035em;line-height:1.1;display:block">{a}</b><p style="font-size:14px;line-height:1.3;margin-top:4px">{b}</p></div></div>' for i,(a,b) in enumerate(st))+'</div>'
+im('i53',560,900,104,-10,z=6)+im('i168',664,892,112,8,z=6)+im('glint',20,400,84,0,z=6)+ft('Start here',2)+'</div>')
# 3
L=["Body","Money","Home","Love","My word","Work","Style","Travel","Rest"]
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(a/holo.jpg)"></div><div class=A style="left:36px;top:26px;font-size:134px">Nine boxes</div><p class=cap style="left:36px;top:166px;">One picture for each part of your life. Your word goes in the middle.</p>'
+'<div style="left:36px;top:226px;width:744px;height:762px;padding:12px;display:grid;grid:repeat(3,1fr)/repeat(3,1fr);gap:9px">'+"".join(f'<div style="background:{"#FFD3E0" if i==4 else "#fff"};padding:16px"><span class=lb>{l}</span></div>' for i,l in enumerate(L))+'</div>'+im('grid',36,226,744)+im('cherry',640,40,142,8)+im('star',2,930,104,-12,z=3)+im('heart',470,634,64,12,z=3)+ft('',3,'#fff')+'</div>')
# 4
P.append('<div class="pg gr" style="background:#FFD3E0"><div class=cv style="inset:0;background-image:url(a/latex.jpg);transform:scaleX(-1)"></div><div class=A data-fit=744 style="left:36px;top:26px;font-size:130px;white-space:nowrap">One big picture</div><p class=cap style="left:36px;top:166px;">The thing you want most goes in the heart. Everything else goes around it.</p>'
+'<svg viewBox="0 0 1000 930" style="left:28px;top:218px;width:760px"><path d="HEARTPATH" fill="#fff"/></svg>'.replace('HEARTPATH','M'+' L'.join(f'{500+28*16*__import__("math").sin(t/50)**3:.0f} {420-28*(13*__import__("math").cos(t/50)-5*__import__("math").cos(2*t/50)-2*__import__("math").cos(3*t/50)-__import__("math").cos(4*t/50)):.0f}' for t in range(0,315))+'Z')
+'<img class=sh src=a/hframe.png style="left:37.500px;top:232px;width:738px">'
+'<div style="left:36px;top:752px;width:190px;height:190px;background:#fff;transform:rotate(-6deg);filter:drop-shadow(5px 9px 9px rgba(60,0,25,.3))"></div><div style="left:590px;top:752px;width:190px;height:190px;background:#fff;transform:rotate(5deg);filter:drop-shadow(5px 9px 9px rgba(60,0,25,.3))"></div>'
+im('bow',10,706,120,-14,z=3)+im('star',690,700,104,12,z=3)+im('glint',356,190,96,0,z=3)
+'<div class=lb style="left:0;right:0;top:470px;text-align:center;color:#b9a3aa">The one I want most</div><div style="left:36px;right:36px;bottom:46px;display:flex;gap:16px;align-items:end"><span class=lb>Three words for my year</span>'+'<i style="flex:1;border-bottom:1.6px solid #0D0D0D;height:26px"></i>'*3+'</div>'+ft('',4)+'</div>')
# 5
P.append('<div class="pg gr" style="background:radial-gradient(circle at 50% 30%,#31486f,#1C2C45 65%)">'+im('money',30,20,756,-2)
+ph('sofa',34,338,318,392,-4,'50% 30%')+ph('founder',420,356,356,268,3,'50% 20%')+shp('champagne',HP,352,590,226,-8,'xMaxYMid',2)+ph('bags',566,628,220,220,4,'40% 15%','50%')
+im('c-car',22,752,470,-3,z=3)+im('i225',520,846,150,-4,z=4)+im('i331',664,818,130,8,z=4)+im('i333',328,520,118,-10,z=5)+im('glint',330,330,92,0,z=4)+im('star',4,690,92,-10,z=5)
+cap('Nowhere to be until noon.',70,712,-4)+cap('We sold out again.',560,600,3,'k')+cap('Yes, it’s mine.',200,990,-2)+cap('To the raise.',404,772,-5,'k')+cap('I bought it myself.',520,1000,3)+ft('',5,'#fff')+'</div>')
# 6
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(a/latex.jpg)"></div>'+im('glowup',28,30,760,-2)
+shp('hair',HP,18,286,384,-6,'xMidYMid')+im('c-rollers',500,262,262,3,z=2)+ph('red',30,690,206,268,-4,'50% 40%')+im('c-shoulder',262,596,176,3,z=3)+ph('coat',462,744,322,240,3,'50% 50%','0',4)
+im('bow',330,278,128,8,z=5)+im('cherry',4,560,112,-10,z=5)+im('heart',706,926,96,14,z=5)+im('i50',400,620,106,-6,z=5)
+cap('I went pink.',116,640,-6)+cap('Getting ready is the best part.',520,682,3,'k')+cap('Red liner on a Monday.',40,970,-3,'k')+cap('Look at that posture.',250,1000,-3)+cap('Cold night, great coat.',520,984,3)+ft('',6)+'</div>')
# 7
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(a/holo.jpg);transform:rotate(180deg) scale(1.04)"></div>'+im('life',60,26,696,-2)
+ph('family',30,320,336,338,-4,'38% 50%')+ph('friends',404,336,384,252,3,'50% 66%')+ph('closet',554,566,226,290,-3,'50% 50%','120px 120px 0 0')+ph('window',330,596,216,216,0,'40% 30%','50%',2)
+ph('corridor',34,700,196,284,4,'50% 45%')+im('c-walk',224,702,206,0,z=3)+im('smile',462,816,104,-10,z=4)+im('bolt',338,298,80,6,z=5)+im('star',706,840,96,14,z=5)+im('glint',4,640,84,0,z=5)
+cap('My favorite person.',100,646,-4)+cap('We asked for this.',480,572,3,'k')+cap('No alarm.',404,800,-4,'k')+cap('A room for my clothes.',588,930,-3)+cap('Two nights away.',44,984,4,'k')+cap('First day at the new job.',250,996,-2)+ft('',7)+'</div>')
# 8 + 9 sticker sheets (Megan's own graphics, brand names left out)
exec(open('sheets.py').read())
def sheet(ids,cols,y0,ch,sz):
    o='';J=[-7,5,-3,8,-5,4,6,-8,3,-4,7,-6]
    for i,n in enumerate(ids):
        w=744/cols;o+=f'<div style="left:{36+i%cols*w:.0f}px;top:{y0+i//cols*ch}px;width:{w:.0f}px;height:{ch}px;display:grid;place-items:center"><img src=a/i{n}.png style="max-width:{sz}px;max-height:{sz}px;transform:rotate({J[i%12]}deg);filter:drop-shadow(0 1px 1px rgba(30,0,15,.35)) drop-shadow(3px 5px 5px rgba(40,0,20,.25))"></div>'
    return o
P.append('<div class="pg gr" style="background:#FFD3E0"><div class=A data-fit=600 style="left:36px;top:24px;font-size:130px;white-space:nowrap">Little treats</div><p class=cap style="left:36px;top:158px">Pick one. Stick it next to a goal. Go get it when you’re done.</p>'+im('star',664,26,128,12)+sheet(A,6,204,136,126)+ft('Cut around the white edge',8)+'</div>')
P.append('<div class="pg gr" style="background:#FCFAF6"><div class=A data-fit=600 style="left:36px;top:24px;font-size:130px;white-space:nowrap">Sticker drop</div><p class="cap k" style="left:36px;top:158px">For your board, your planner, your laptop, your fridge.</p>'+im('heart',664,30,126,12)+sheet(B,6,200,117,112)+ft('Cut around the white edge',9)+'</div>')
# 8
def b(t,c,r,bg,fg,f,s,ex=''): return f'<div style="grid-column:span {c};grid-row:span {r};background:{bg};color:{fg};display:grid;place-items:center;text-align:center;overflow:hidden;font:{f};font-size:{s}px;{ex}"><span>{t}</span></div>'
An='400 10px/1 A;text-transform:uppercase';In='800 10px/1.02 I;letter-spacing:-.05em';Se='italic 400 10px/1 S;letter-spacing:-.02em'
K,PK,W,N,H='#0D0D0D','#FFCADC','#FCFAF6','#1C2C45','#FF5C93'
def pic(n,c,r,bg,w): return f'<div class=cv style="grid-column:span {c};grid-row:span {r};background:{bg};background-size:cover;display:grid;place-items:center;overflow:hidden"><img class=sh src=a/{n}.png style="width:{w}px"></div>'
P.append('<div class="pg gr" style="background:#fff"><div style="inset:16px 16px 44px;display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:repeat(14,1fr);gap:7px">'
+pic('n2027',7,4,'url(a/latex.jpg)',396)+b('soft<br>life',5,4,K,PK,Se,122,'line-height:.8;')
+b('Lock in',5,3,PK,K,An,104,'white-space:nowrap;')+b('I have big plans.',4,3,W,K,In,50)+b('My building era',3,3,N,PK,An,50)
+b('It all worked out',4,3,K,'#fff',An,58)+pic('yes',4,3,'url(a/holo.jpg)',196)+b('I am my own dream girl',4,3,PK,K,In,40)
+b('I wake up to money',3,2,W,K,Se,43)+b('Protect my peace',5,2,H,'#fff',An,52)+b('Same girl, bigger dreams',4,2,N,'#fff',In,31)
+b('Main character energy',4,1,K,PK,In,22)+b('Passport',2,1,PK,K,Se,32)+b('My nervous system is calm',4,1,W,K,In,19,'border:1.500px solid #0D0D0D;')+b('Rest',2,1,H,'#fff',An,38)
+b('Love',2,1,K,'#fff',Se,42)+b('I’m the girl who always makes it work',6,1,PK,K,In,20)+b('New chapter',4,1,N,PK,An,38)
+'</div>'+ft('Cut out the ones you’d actually say out loud',10)+'</div>')
# 9
D="Mon Tue Wed Thu Fri Sat Sun".split()
P.append('<div class="pg gr" style="background:#FCFAF6"><div class=cv style="left:0;right:0;top:0;height:640px;background-image:url(img/wish.jpg);background-position:0 0;background-size:816px auto"></div>'
+'<div style="left:36px;top:34px;color:#fff;font-size:38px;font-weight:700;letter-spacing:-.045em;line-height:.98">What does<br>it look<br>like on</div><div class=A data-fit=756 style="left:30px;top:424px;font-size:216px;color:#FFCADC;white-space:nowrap;line-height:.9;filter:drop-shadow(0 8px 18px rgba(20,10,30,.45))">Tuesday?</div>'
+im('glint',690,24,96,0)
+ph('monday',36,610,206,206,-3,'50% 75%')+ph('gym',424,610,206,206,3,'45% 6%')
+'<div style="left:258px;top:656px;width:158px"><div class=lb>6am</div><div class=A style="font-size:38px;margin:7px 0 6px;line-height:1">Pack the bag</div><p style="font-size:13.500px;line-height:1.3">Socks, headphones, and a matcha so there’s a reason to leave the house.</p></div>'
+'<div style="left:648px;top:656px;width:140px"><div class=lb>7am</div><div class=A style="font-size:38px;margin:7px 0 6px;line-height:1">Go to<br>the gym</div><p style="font-size:13.500px;line-height:1.3">She only stayed 30 minutes. It still counts.</p></div>'
+'<div class=cv style="left:0;right:0;bottom:0;height:222px;background-image:url(a/latex.jpg);background-position:50% 80%"></div><div style="left:0;right:0;bottom:0;height:222px;background:rgba(255,211,224,.5)"></div><div style="left:36px;top:856px;width:150px;height:150px;background:#fff;padding:11px;transform:rotate(-3deg);filter:drop-shadow(4px 7px 7px rgba(60,0,25,.3))"><span class=lb style="font-size:9.500px">Your picture</span></div>'
+'<div class=A style="left:212px;top:852px;font-size:62px">Your turn</div><div style="left:212px;top:922px;width:262px"><span class=lb>One small thing I can do</span><i style="display:block;border-bottom:1.6px solid #0D0D0D;height:28px"></i><i style="display:block;border-bottom:1.6px solid #0D0D0D;height:32px"></i></div>'
+'<div style="left:500px;right:28px;top:862px;text-align:center"><span class=lb>Circle your day</span><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px 0;margin-top:9px">'+"".join(f'<div style="display:grid;place-items:center"><img class=sh src=a/star.png style="width:45px"><b class=lb style="margin-top:5px;font-size:10.500px">{d}</b></div>' for d in D)+'</div></div>'+ft('Print one for every picture',11)+'</div>')
# 10
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(a/latex.jpg);transform:scaleX(-1)"></div>'+'<img class=sh src=a/mag.png style="left:150px;top:22px;height:640px">'
+im('star',2,170,158,-14,z=2)+im('heart',624,470,166,12,z=2)+im('cherry',648,40,132,10,z=2)+im('bolt',62,440,108,-8,z=2)+im('glint',70,60,84,0)+im('glint',700,300,90,0)
+'<div class=A style="left:36px;top:690px;font-size:103px;line-height:1.02;white-space:nowrap">Want to see yours<br>as a magazine?</div>'
+'<p style="left:40px;top:928px;width:370px;font-size:18px;font-weight:600;line-height:1.28;letter-spacing:-.025em">ISSUE11 is an iPhone app. You add your vision board, do one small thing at a time, and it turns into a magazine about your life.</p>'
+'<div style="right:36px;top:926px;text-align:right"><p style="font-size:18px;font-weight:600;letter-spacing:-.025em;margin-bottom:11px">Coming soon to the App Store.</p><a class=cta style="display:inline-block;background:#0D0D0D;color:#fff;border-radius:50px;padding:16px 24px;font-size:17px;font-weight:700;letter-spacing:-.03em">Get on the guest list at issue11.app</a></div></div>')
open('kit.html','w').write('<!doctype html><meta charset=utf-8><link rel=stylesheet href=base.css>'+"".join(P)+'<script>document.fonts.ready.then(()=>document.querySelectorAll("[data-fit]").forEach(e=>{const s=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=s*e.dataset.fit/e.scrollWidth+"px"}))</script>')
open('magcover.html','w').write('<!doctype html><meta charset=utf-8><link rel=stylesheet href=base.css><div class="pg gr" style="height:1040px"><div class=cv style="inset:0;background-image:linear-gradient(transparent 50%,rgba(0,0,0,.7)),url(img/gym.jpg);background-position:50% 0"></div><img src=a/logo-light.png style="right:34px;top:30px;width:236px"><div class=lb style="left:40px;top:44px;color:#fff;font-size:17px">The Tuesday issue</div><div class=A style="left:36px;bottom:96px;font-size:232px;color:#FFCADC;line-height:.88">Strong<br>again</div><div style="left:40px;bottom:40px;color:#fff;font-size:28px;font-weight:700;letter-spacing:-.03em">Six weeks of 30-minute mornings</div></div>')
