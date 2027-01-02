# 100 Things to Manifest in 2027. python3 build.py && node render.js && node pdf.js
# Look: Vision Board Kit v5 (plain paper, serif titles, one chrome piece per page at most, Megan's photos only).
# Section order follows US search demand (Mangools, Jan 2 2027): love/someone ~4,000 a month, money ~1,700, job 420, then the rest.
import json
D=json.load(open('items.json'));P=[];PAPER='#FCFAF6';PINK='#FFD3E0'
def c(t,x,y,col='#0D0D0D',side='left',v='top',w=''): return f'<div class=c style="{side}:{x}px;{v}:{y}px;color:{col};{w}">{t}</div>'
def ft(n): return '<img src=logo-ink.png style="left:40px;bottom:24px;width:44px;mix-blend-mode:multiply">'+c('100 Things to Manifest in 2027 · Make it your magazine at <b>issue11.app</b>',98,30,'#0D0D0D','left','bottom')+c(str(n),40,30,'#0D0D0D','right','bottom')
def pg(s,bg=PAPER): P.append(f'<div class=pg style="background:{bg}">{s}</div>')
# 1 cover
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/write.jpg);background-position:62% 30%"></div><div style="inset:0 0 62%;background:linear-gradient(rgba(6,6,10,.5),transparent)"></div><div style="inset:50% 0 0;background:linear-gradient(transparent,rgba(8,6,12,.86))"></div>'
+'<img class=sh src=a/logo.png style="left:34px;top:36px;width:210px">'
+'<div class=T style="left:30px;bottom:236px;font-size:330px;color:#fff;line-height:.74">100</div>'
+'<div class=T data-fit=744 style="left:32px;bottom:96px;font-size:120px;color:#fff">things to manifest</div>'
+c('Your 2027 manifestation list. Tick what you want, then pick three.',40,44,'#fff','left','bottom')+c('Free from ISSUE11',40,44,'#fff','right','bottom')+'</div>')
# 2 how to
st=[("Tick everything you want.","Big or small. Nobody is checking."),("Circle one on each page.","The one that made you stop reading."),("Pick three.","One for this month, one for this year and the big one. Page 10."),("Write down how you start.","One small thing you can do this week. That’s the part that works.")]
pg('<div class=T style="left:36px;top:40px;font-size:186px;line-height:.82;white-space:normal;width:560px">Write<br>it<br>down</div><img class=sh src=gpt/make-a-wish-shooting-star.png style="left:548px;top:120px;width:212px">'
+'<div style="left:40px;right:40px;top:590px">'+"".join(f'<div style="display:grid;grid-template-columns:64px 1fr 1fr;align-items:baseline;border-top:1px solid #0D0D0D;padding:19px 0 21px"><span style="font-family:SR;font-size:44px;line-height:.8">{i+1}</span><span style="font-family:SR;font-size:29px;letter-spacing:-.03em;line-height:1">{a}</span><span class=c style="line-height:1.3">{b}</span></div>' for i,(a,b) in enumerate(st))+'<div style="border-top:1px solid #0D0D0D"></div></div>'+ft(2))
# 3-9 lists, ordered by demand
S=[("Small Things to Manifest First","Small things","Start here. These can show up this week.","walk","50% 40%",None),
("Love and Friendship","Love","Tick every one you want.<br>Circle the one you want most.","friends","50% 30%",None),
("Money","Money","Say the number out loud.<br>Then circle one.","champagne","50% 40%",None),
("Career and Creativity","Work","The job, the idea, the thing<br>you keep almost starting.","founder","70% 30%",None),
("Body and Mind","Body and mind","How you want to feel<br>when you wake up.","robe","46% 10%",None),
("Home","Home","The place, and how it feels<br>on a Sunday night.","sofa","50% 30%",None),
("Travel and Adventure","Travel","Somewhere far, somewhere close<br>and one you keep putting off.","maldives","50% 70%",None)]
n=1
for k,(key,title,line,ph,pos,_) in enumerate(S):
    it=D[key];h=min(60,int(736/len(it)));fs=27 if h>=56 else 25 if h>=46 else 22
    rows="".join(f'<div style="display:grid;grid-template-columns:34px 34px 1fr;align-items:center;border-top:1px solid #0D0D0D;height:{h}px"><i style="width:18px;height:18px;border:1.3px solid #0D0D0D;border-radius:50%"></i><span class=c style="opacity:.55">{n+i}</span><span style="font-family:SR;font-size:{fs}px;letter-spacing:-.025em;line-height:1">{t}</span></div>' for i,t in enumerate(it));n+=len(it)
    pg(f'<div class=T data-max=500 style="left:36px;top:40px;font-size:140px;top:34px">{title}</div>'
    +f'<div class=cv style="right:40px;top:40px;width:200px;height:158px;background-image:url(img/{ph}.jpg);background-position:{pos}"></div>'
    +c(line,40,186,'#0D0D0D','left','top','line-height:1.3')
    +f'<div style="left:40px;right:40px;top:244px;border-bottom:1px solid #0D0D0D">{rows}</div>'+ft(k+3))
# 10 my three
B=[("This month","One weekend with zero plans.","Telling the group chat no."),("This year","Three months of expenses in savings.","$20 on Friday."),("The big one","My own place with big windows.","Saving five listings.")]
blk="".join(f'<div style="border-top:1px solid #0D0D0D;padding:18px 0 0;height:204px;position:relative"><div style="font-family:SR;font-size:58px;letter-spacing:-.04em;line-height:.9">{a}</div><div class=c style="position:absolute;right:0;top:26px;width:300px;text-align:right;line-height:1.3;opacity:.6">Like: {b}<br>I start with: {s}</div><div class=c style="margin-top:26px">I want<i style="display:block;border-bottom:1.3px solid #0D0D0D;height:26px"></i></div><div class=c style="margin-top:16px">I start with<i style="display:block;border-bottom:1.3px solid #0D0D0D;height:26px"></i></div></div>' for a,b,s in B)
pg('<div class=T style="left:36px;top:40px;font-size:150px">My three</div><img class=sh src=gpt/luckystar.png style="right:52px;top:52px;width:104px">'+c('Three is plenty. Write each one the way you’d say it to a friend.',40,192)
+f'<div style="left:40px;right:40px;top:244px;border-bottom:1px solid #0D0D0D">{blk}</div>'+'<div style="left:40px;right:40px;top:876px;height:104px;background:'+PINK+';border-radius:14px"></div><div style="left:64px;top:894px;width:420px;font-family:SR;font-size:29px;letter-spacing:-.03em;line-height:1">In the <span style="font-family:I;font-weight:700;font-size:.8em;letter-spacing:-.02em">ISSUE11</span> app, your three become a magazine with you on the cover.</div><div style="right:64px;top:902px;background:#0D0D0D;color:#fff;border-radius:60px;padding:15px 24px 17px;font-size:18px;font-weight:700;letter-spacing:-.03em">Save my spot at issue11.app</div>'+ft(10))
# 11 back
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/reader.jpg);background-position:50% 0"></div><div style="inset:58% 0 0;background:linear-gradient(transparent,rgba(8,4,8,.78) 45%,rgba(8,4,8,.95))"></div><img class=sh src=a/logo-light.png style="left:34px;top:34px;width:150px">'
+'<div class=T data-fit=600 style="left:33px;bottom:146px;font-size:100px;line-height:.86;color:#fff">Now put it<br>on the cover</div>'
+'<p class=c style="left:40px;bottom:42px;width:390px;font-size:18px;line-height:1.35;color:#fff">Turn your three into your own magazine. ISSUE11 is coming soon to the App Store, and the guest list hears first.</p><div style="right:40px;bottom:42px;background:#FFD3E0;color:#0D0D0D;border-radius:60px;padding:21px 30px 23px;font-size:21px;font-weight:700;letter-spacing:-.03em">Save my spot at issue11.app</div></div>')
FIT='<script>document.fonts.ready.then(()=>{document.querySelectorAll("[data-fit]").forEach(e=>{e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*e.dataset.fit/e.scrollWidth+"px"});document.querySelectorAll("[data-max]").forEach(e=>{if(e.scrollWidth>e.dataset.max)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*e.dataset.max/e.scrollWidth+"px"})})</script>'
open('kit.html','w').write('<!doctype html><meta charset=utf-8><link rel=stylesheet href=base.css>'+"".join(P)+FIT)
print(n-1,'items',len(P),'pages')
