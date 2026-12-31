# Vision Board Kit v5, calm. python3 build.py && node render.js && node pdf.js   (mag cover: node render.js mag, then ../v4-chrome/magazine-3d.py)
# Rules: at most one chrome piece per page, plain paper, serif titles, one photo that fills a page, nothing overlapping.
import math
P=[];PAPER='#FCFAF6';PINK='#FFD3E0'
def c(t,x,y,col='#0D0D0D',side='left',v='top'): return f'<div class=c style="{side}:{x}px;{v}:{y}px;color:{col}">{t}</div>'
def ft(t,n,col='#0D0D0D'): return c(t,40,30,col,'left','bottom')+c(str(n),40,30,col,'right','bottom')
def T(t,y,w=736,col='#0D0D0D',x=36,s=150): return f'<div class=T data-fit={w} style="left:{x}px;top:{y}px;font-size:{s}px;color:{col}">{t}</div>'
def T2(t,y,s,x=36): return f'<div class=T style="left:{x}px;top:{y}px;font-size:{s}px">{t}</div>'
def say(t,x,y,w,s=39): return f'<p style="left:{x}px;top:{y}px;width:{w}px;font-family:SR;font-size:{s}px;line-height:1.02;letter-spacing:-.025em">{t}</p>'
def im(n,x,y,w,r=0): return f'<img class=sh src=gpt/{n}.png style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({r}deg)">'
def f(n,x,y,w,h,pos,cap): return f'<div class=cv style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background-image:url(img/{n}.jpg);background-position:{pos}"></div>'+c(cap,x,y+h+9)
def pg(s,bg=PAPER): P.append(f'<div class=pg style="background:{bg}">{s}</div>')
def hero(n,pos,title,cap,num,bottom=False):
    g='inset:55% 0 0;background:linear-gradient(transparent,rgba(5,5,10,.72))' if bottom else 'inset:0 0 58%;background:linear-gradient(rgba(5,5,8,.62),transparent)'
    t=f'<div class=T data-fit=744 style="left:28px;{"bottom:104px" if bottom else "top:34px"};font-size:290px;color:#fff">{title}</div>'
    P.append(f'<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/{n}.jpg);background-position:{pos}"></div><div style="{g}"></div><div style="inset:86% 0 0;background:linear-gradient(transparent,rgba(5,5,10,.5))"></div>{t}{ft(cap,num,"#fff")}</div>')
def wall(ids,n):
    o=''
    for x,hs,col in ((0,(380,300,364),ids[:3]),(411,(300,400,344),ids[3:])):
        y=0
        for h,(im_,pos) in zip(hs,col): o+=f'<div class=cv style="left:{x}px;top:{y}px;width:405px;height:{h}px;background-image:url(img/{im_}.jpg);background-position:{pos}"></div>';y+=h+6
    pg(o)
# 1 cover
P.append('''<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/jet.jpg);background-position:50% 0"></div><div style="inset:58% 0 0;background:linear-gradient(transparent,rgba(12,16,30,.82))"></div>
<img class=sh src=a/logo.png style="left:34px;top:36px;width:372px"><div class=T data-fit=744 style="left:30px;bottom:92px;font-size:140px;color:#fff">Vision Board Kit</div>'''+c('Pictures, words and one small thing to do this week.',40,38,'#fff','left','bottom')+c('2027',40,38,'#fff','right','bottom')+'</div>')
# 2 how to
st=[("Print the pages you want.","US Letter, 100%. Normal paper is fine."),("Pick a board.","Nine boxes on page 3, or one big heart on page 4."),("Cut out what feels like you.","Pictures, words, little treats. Skip the rest."),("Add your own photos.","You should be on your own board."),("Do page 19 before you put the scissors away.","It’s the page that gets you off the couch.")]
pg(T2('Grab<br>some<br>scissors',40,186)+im('hardware-star-safety-pin',560,150,196,0)
+'<div style="left:40px;right:40px;top:590px">'+"".join(f'<div style="display:grid;grid-template-columns:64px 1fr 1fr;align-items:baseline;border-top:1px solid #0D0D0D;padding:15px 0 17px"><span style="font-family:SR;font-size:38px;line-height:.9">{i+1}</span><b style="font-size:18px;font-weight:600;letter-spacing:-.025em;padding-right:24px;line-height:1.2">{a}</b><span style="font-size:16px;line-height:1.3;letter-spacing:-.01em">{b}</span></div>' for i,(a,b) in enumerate(st))+'</div>'+ft('Start here',2))
# 3 nine boxes
L=["Body","Money","Home","Love","My word","Work","Style","Travel","Rest"]
pg(T2('Nine boxes',36,132)+c('One picture for each part of your life. Your word for the year goes in the middle.',40,170)
+'<div style="left:36px;top:222px;width:744px;height:762px;display:grid;grid:repeat(3,1fr)/repeat(3,1fr);gap:0;border:1.3px solid #0D0D0D">'+"".join(f'<div style="background:{PINK if i==4 else "#fff"};padding:16px 17px;border:.65px solid #0D0D0D" class=cc>{l}</div>' for i,l in enumerate(L))+'</div>'+ft('',3))
# 4 heart
h='M'+' L'.join(f'{500+448*math.sin(t/200)**3:.1f} {420-28*(13*math.cos(t/200)-5*math.cos(2*t/200)-2*math.cos(3*t/200)-math.cos(4*t/200)):.1f}' for t in range(1257))+'Z'
pg(T2('One big picture',36,132)+c('The thing you want most goes in the heart.',40,170)
+f'<svg viewBox="0 0 1000 930" style="left:28px;top:222px;width:760px"><path d="{h}" fill="#fff" stroke="#0D0D0D" stroke-width="2"/></svg>'
+'<div class=c style="left:40px;right:40px;bottom:72px;display:flex;gap:18px;align-items:end">Three words for my year'+'<i style="flex:1;border-bottom:1.3px solid #0D0D0D;height:24px"></i>'*3+'</div>'+ft('',4))
# 5 treats
I=[1,176,215,163,177,109,216,172,90,225,183,31,107,180,220,209,158,227,217,50]
pg(T2('Little treats',36,132)+c('Pick one, stick it next to a goal, and get it when you’re done.',40,170)
+"".join(f'<div style="left:{36+i%4*186}px;top:{216+i//4*156}px;width:186px;height:156px;display:grid;place-items:center"><img src=a/i{n}.png style="max-width:138px;max-height:138px;filter:drop-shadow(0 1px 1px rgba(60,10,30,.25)) drop-shadow(3px 6px 7px rgba(60,10,30,.16))"></div>' for i,n in enumerate(I))+ft('Cut around the white edge.',5),PINK)
# Each theme: a full-page photo, a photo story in order (wish, step, step, there), then pictures to cut out
def story(title,line,L,R,n):
    s=T2(title,34,104)+f'<div class=c style="right:40px;top:74px;width:300px;text-align:right;line-height:1.3">{line}</div>';k=0
    for x,col in ((40,L),(416,R)):
        y=164
        for im_,h,pos,cap,num in col:
            s+=f'<div class=cv style="left:{x}px;top:{y}px;width:360px;height:{h}px;background-image:url(img/{im_}.jpg);background-position:{pos}"></div><div class=c style="left:{x}px;top:{y+h+7}px;width:360px"><span style="font-family:SR;font-size:21px;margin-right:9px">{num}</span>{cap}</div>';y+=h+42
    pg(s+c(str(n),40,24,'#0D0D0D','right','bottom'))
hero('hair','50% 12%','Glow up','I went pink.',6)
story('Getting ready','Saturday night, from the robe<br>to the front door.',[('robe',470,'46% 8%','Mask on. Phone off.',1),('denim',310,'50% 3%','One last look.',3)],[('rollers',310,'60% 22%','Strawberries count as dinner.',2),('coat',470,'52% 50%','Out the door.',4)],7)
hero('closetpink','50% 100%','Dream closet','Everything in here still has room to breathe.',8,True)
pg(f('closet',40,40,356,474,'50% 60%','I used to save pictures of this.')+f('coats',420,40,356,474,'48% 50%','One for every mood.')+f('closetfur',40,566,356,382,'50% 50%','Yes, the coat gets its own case.')+im('luckystar',484,606,228,-6)+say('For the girl with nothing to wear and nowhere to put it.',420,880,340)+ft('Cut out the ones you like.',9))
hero('newcar','42% 100%','New car','No co-signer.',10)
story('How I got here','It started with one number<br>in a notebook.',[('write',470,'50% 34%','I wrote the number down.',1),('founder',310,'70% 32%','We sold out.',3)],[('founder2',310,'44% 38%','I packed every box myself.',2),('car',470,'62% 50%','I picked the color.',4)],11)
hero('skyline','50% 60%','Dream home','Breakfast at my place.',12)
story('Moving in','One suitcase, great light<br>and nobody else’s dishes.',[('apartment',470,'4% 50%','The keys are mine.',1),('sofa',310,'50% 26%','The dog picked the sofa.',3)],[('window',310,'40% 22%','First morning.',2),('grapes',470,'34% 50%','Sunday, all day.',4)],13)
hero('maldives','50% 70%','The trip','We finally picked a date.',14)
story('How we got there','We talked about it for years.<br>This time we wrote it down.',[('friends2',470,'50% 60%','We wished for it in January.',1),('corridor',310,'50% 32%','We got in late.',3)],[('jetmini',310,'50% 12%','We booked it in March.',2),('palm',470,'50% 0','Out of office.',4)],15)
hero('momkid','50% 100%','My life','My favorite person.',16)
wall([('red','50% 40%'),('friends','50% 66%'),('ring','50% 52%'),('family','40% 50%'),('bighair','50% 30%'),('memories','40% 20%')],17)
# 15 words
W=[('2027',5,3,'SR',150,PINK),('soft life',7,3,'S',112,0),('Lock in',6,2,'I',62,0),('I have big plans.',6,2,'SR',58,0),('It all worked out',7,2,'SR',74,'#0D0D0D'),('Yes',5,2,'S',104,0),('I am my own dream girl',4,2,'I',30,0),('Same girl, bigger dreams',4,2,'SR',42,PINK),('My building era',4,2,'I',30,0),('Protect my peace',5,2,'S',50,0),('I’m the girl who always makes it work',7,2,'SR',42,0),('Glow up',4,1,'SR',44,0),('My nervous system is calm',5,1,'I',21,0),('New chapter',3,1,'S',33,0)]
def w(t,cs,rs,fam,s,bg):
    q=dict(SR='font-family:SR;letter-spacing:-.035em',S='font-family:S;font-style:italic;letter-spacing:-.03em',I='font-family:I;font-weight:700;letter-spacing:-.05em')[fam]
    k=bg=='#0D0D0D';return f'<div style="grid-column:span {cs};grid-row:span {rs};{q};font-size:{s}px;line-height:.98;background:{bg or "transparent"};color:{PAPER if k else "#0D0D0D"};outline:1px dashed #0D0D0D;display:grid;place-items:center;text-align:center;padding:0 18px 6px">{t}</div>'
pg(T2('Words',36,132)+c('Cut out the ones you’d actually say out loud.',40,170)+'<div style="left:40px;right:40px;top:216px;height:772px;display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:repeat(12,1fr);gap:1px">'+"".join(w(*x) for x in W)+'</div>'+ft('',18))
# 13 this week
P.append(f'<div class=pg style="background:{PAPER}"><div class=cv style="left:0;right:0;top:0;height:560px;background-image:url(img/wish.jpg);background-position:0 0;background-size:816px auto"></div><div style="left:40px;top:38px;color:#fff;font-family:SR;font-size:47px;line-height:.98;letter-spacing:-.03em">What can<br>you do</div><div class=T data-fit=744 style="left:30px;top:300px;font-size:216px;color:#fff;text-shadow:0 4px 26px rgba(20,25,50,.4)">this week?</div>'
+'<div class=cv style="left:40px;top:590px;width:176px;height:176px;background-image:url(img/monday.jpg);background-position:50% 75%"></div><div class=cv style="left:420px;top:590px;width:176px;height:176px;background-image:url(img/gym.jpg);background-position:45% 6%"></div>'
+'<div class=c style="left:234px;top:590px;width:168px;line-height:1.32">6am<b class=h>Pack the bag</b>Socks, headphones, and a matcha so there’s a reason to leave the house.</div><div class=c style="left:614px;top:590px;width:164px;line-height:1.32">7am<b class=h>Go to the gym</b>I only stayed 30 minutes. It still counts.</div>'
+f'<div style="left:0;right:0;bottom:0;height:258px;background:{PINK}"></div><div style="left:40px;top:830px;width:176px;height:176px;background:{PAPER};padding:14px" class=c>Your picture</div><div class=T style="left:232px;top:830px;font-size:64px;line-height:.9">Your turn</div>'
+'<div class=c style="left:236px;top:904px;width:540px">One small thing I can do<i style="display:block;border-bottom:1.3px solid #0D0D0D;height:26px"></i></div><div style="left:236px;top:972px;width:540px;display:flex;justify-content:space-between">'+"".join(f'<span class=c style="border:1.3px solid #0D0D0D;border-radius:30px;width:70px;text-align:center;padding:6px 0 7px">{d}</span>' for d in "Mon Tue Wed Thu Fri Sat Sun".split())+'</div>'+ft('Print one for every picture.',19).replace('bottom:30px','bottom:18px')+'</div>')
# 20 back: Megan's photo of a woman reading the magazine she is on the cover of
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/reader.jpg);background-position:50% 0"></div><div style="inset:58% 0 0;background:linear-gradient(transparent,rgba(8,4,8,.78) 45%,rgba(8,4,8,.95))"></div><img class=sh src=a/logo-light.png style="left:34px;top:34px;width:150px">'
+'<div class=T data-fit=560 style="left:33px;bottom:146px;font-size:100px;line-height:.86;color:#fff">That’s you<br>on the cover</div>'
+'<p class=c style="left:40px;bottom:42px;width:390px;font-size:18px;line-height:1.35;color:#fff">Turn this board into your own magazine. ISSUE11 is coming soon to the App Store, and the guest list hears first.</p><div style="right:40px;bottom:42px;background:#FFD3E0;color:#0D0D0D;border-radius:60px;padding:21px 30px 23px;font-size:21px;font-weight:700;letter-spacing:-.03em">Save my spot at issue11.app</div></div>')
FIT='<script>document.fonts.ready.then(()=>document.querySelectorAll("[data-fit]").forEach(e=>{e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*e.dataset.fit/e.scrollWidth+"px"}))</script>'
H='<!doctype html><meta charset=utf-8><link rel=stylesheet href=base.css>'
open('kit.html','w').write(H+"".join(P)+FIT)
