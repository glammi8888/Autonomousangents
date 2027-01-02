# 100 Things to Manifest in 2027. python3 build.py && node render.js && node pdf.js
# Look (Megan, Jan 2: fonts must be our branding, "Take inspo from cover studio"): Inter Tight bold close-set titles ending in a period,
# small tracked caps labels split by " / ", magazine-cover front and back (big condensed caps, cover lines, barcode), ink / warm paper / studio pink.
# Section order follows US search demand (Mangools, Jan 2 2027): love/someone ~4,000 a month, money ~1,700, job 420, then the rest.
import json
D=json.load(open('items.json'));P=[];PAPER='#FCFAF6';PINK='#FFD3E0';INK='#0D0D0D'
def c(t,x,y,col=INK,side='left',v='top',w=''): return f'<div class=c style="{side}:{x}px;{v}:{y}px;color:{col};{w}">{t}</div>'
def lb(t,x,y,col=INK,side='left',v='top',w=''): return f'<div class=lb2 style="{side}:{x}px;{v}:{y}px;color:{col};{w}">{t}</div>'
def ft(n): return '<img src=logo-ink.png style="left:40px;bottom:24px;width:44px;mix-blend-mode:multiply">'+lb('100 Things to Manifest / 2027 / Make it your magazine at issue11.app',98,36,INK,'left','bottom')+lb(f'{n:02d}',40,36,INK,'right','bottom')
def pg(s,bg=PAPER): P.append(f'<div class=pg style="background:{bg}">{s}</div>')
BTN='background:#FFD3E0;color:#0D0D0D;border-radius:60px;padding:19px 30px 21px;font-size:21px;font-weight:700;letter-spacing:-.03em;white-space:nowrap'
# 1 cover, built like a Cover Studio cover
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/write.jpg);background-position:62% 30%"></div><div style="inset:0 0 66%;background:linear-gradient(rgba(6,6,10,.5),transparent)"></div><div style="inset:46% 0 0;background:linear-gradient(transparent,rgba(8,6,12,.9))"></div>'
+'<img class=sh src=a/logo.png style="left:34px;top:36px;width:210px">'
+lb('Vol. 01<br>2027',40,44,'#fff','right','top','text-align:right;line-height:1.35;font-size:14px')
+lb('The 2027<br>manifestation list',40,104,'#FFD3E0','right','top','text-align:right;line-height:1.35;font-size:14px')+lb('Tick it.<br>Circle it.<br>Start this week.',40,164,'#fff','right','top','text-align:right;line-height:1.35;font-size:14px')
+'<div class=A data-fit=744 style="left:36px;bottom:232px;font-size:200px;color:#fff;white-space:nowrap;line-height:.9">100 things</div>'
+'<div class=A data-fit=744 style="left:36px;bottom:92px;font-size:200px;color:#FFD3E0;white-space:nowrap;line-height:.9">to manifest</div>'
+lb('Love / Money / Work / Body / Home / Travel',40,46,'#fff','left','bottom','font-size:13px')
+'<div style="right:40px;bottom:36px;background:#fff;padding:6px 7px 5px"><div class=bc></div><div class=lb2 style="font-size:8px;margin-top:3px;text-align:center">Free / ISSUE11</div></div></div>')
# 2 how to
st=[("Tick everything you want.","Big or small. Nobody is checking."),("Circle one on each page.","The one that made you stop reading."),("Pick three.","One for this month, one for this year and the big one. They go on page 10."),("Write down how you start.","One small thing you can do this week. This is the part that works.")]
pg(lb('How to use it / 4 steps',40,44)+'<div class=H style="left:36px;top:70px;font-size:150px;white-space:normal;width:600px">Write it down.</div><img class=sh src=gpt/make-a-wish-shooting-star.png style="left:566px;top:300px;width:196px">'
+'<div style="left:40px;right:40px;top:560px">'+"".join(f'<div style="display:grid;grid-template-columns:70px 1fr 1fr;align-items:baseline;border-top:1.5px solid #0D0D0D;padding:20px 0 24px"><span class=A style="font-size:46px;line-height:.8">{i+1:02d}</span><span style="font-size:27px;font-weight:700;letter-spacing:-.04em;line-height:1">{a}</span><span class=c style="line-height:1.35;font-size:16px">{b}</span></div>' for i,(a,b) in enumerate(st))+'<div style="border-top:1.5px solid #0D0D0D"></div></div>'+ft(2))
# 3-9 lists, ordered by demand
S=[("Small Things to Manifest First","Small things.","Start here. These can show up this week.","walk","50% 40%"),
("Love and Friendship","Love.","Tick every one you want.<br>Circle the one you want most.","friends","50% 30%"),
("Money","Money.","Say the number out loud.<br>Then circle one.","champagne","50% 40%"),
("Career and Creativity","Work.","The job, the idea, the thing<br>you keep almost starting.","founder","70% 30%"),
("Body and Mind","Body and mind.","How you want to feel<br>when you wake up.","robe","46% 10%"),
("Home","Home.","The place, and how it feels<br>on a Sunday night.","sofa","50% 30%"),
("Travel and Adventure","Travel.","Somewhere far, somewhere close<br>and one you keep putting off.","maldives","50% 70%")]
n=1
for k,(key,title,line,ph,pos) in enumerate(S):
    it=D[key];h=min(60,int(736/len(it)));fs=24 if h>=56 else 22 if h>=46 else 19.5
    rows="".join(f'<div style="display:grid;grid-template-columns:34px 38px 1fr;align-items:center;border-top:1px solid #0D0D0D;height:{h}px"><i style="width:18px;height:18px;border:1.5px solid #0D0D0D;border-radius:50%"></i><span class=lb2 style="opacity:.55">{n+i:02d}</span><span style="font-size:{fs}px;font-weight:600;letter-spacing:-.035em;line-height:1">{t}</span></div>' for i,t in enumerate(it))
    pg(lb(f'{n:02d} to {n+len(it)-1} / {len(it)} things',40,44)
    +f'<div class=H data-max=520 style="left:36px;top:66px;font-size:118px">{title}</div>'
    +f'<div class=cv style="right:40px;top:40px;width:200px;height:158px;background-image:url(img/{ph}.jpg);background-position:{pos}"></div>'
    +c(line,40,188,INK,'left','top','line-height:1.3;font-size:15.5px')
    +f'<div style="left:40px;right:40px;top:244px;border-bottom:1px solid #0D0D0D">{rows}</div>'+ft(k+3));n+=len(it)
# 10 my three + the ask
B=[("This month.","One weekend with zero plans.","Telling the group chat no."),("This year.","Three months of expenses in savings.","$20 on Friday."),("The big one.","My own place with big windows.","Saving five listings.")]
blk="".join(f'<div style="border-top:1.5px solid #0D0D0D;padding:16px 0 0;height:172px;position:relative"><div class=H style="font-size:44px">{a}</div><div class=c style="position:absolute;right:0;top:20px;width:320px;text-align:right;line-height:1.3;opacity:.6;font-size:13.5px">Like: {b}<br>I start with: {s}</div><div class=lb2 style="margin-top:22px">I want<i style="display:block;border-bottom:1.3px solid #0D0D0D;height:22px"></i></div><div class=lb2 style="margin-top:14px">I start with<i style="display:block;border-bottom:1.3px solid #0D0D0D;height:22px"></i></div></div>' for a,b,s in B)
pg(lb('Pick three / Write them down',40,44)+'<div class=H style="left:36px;top:66px;font-size:118px">My three.</div><img class=sh src=gpt/luckystar.png style="right:52px;top:56px;width:104px">'+c('Three is plenty. Write each one the way you’d say it to a friend.',40,188,INK,'left','top','font-size:15.5px')
+f'<div style="left:40px;right:40px;top:232px">{blk}</div>'
+f'<div style="left:40px;right:40px;top:762px;height:232px;background:{INK};border-radius:16px"></div>'
+lb('What happens next',68,786,'#FFD3E0')
+'<div class=H style="left:66px;top:808px;font-size:43px;color:#fff;white-space:normal;width:690px;line-height:.98">Don’t let this list end up in a drawer.</div>'
+'<div class=c style="left:68px;top:866px;width:330px;color:#fff;font-size:14.5px;line-height:1.35">ISSUE11 turns each of your three into small actions for this week. Do them, and you earn rewards for a magazine that’s all about you.</div>'
+f'<div style="right:64px;top:878px;{BTN}">Get early access at issue11.app</div>'
+lb('Free to join / The guest list gets the app first',68,962,'#fff','left','top','opacity:.7')+ft(10).replace('bottom:24px','bottom:20px').replace('bottom:36px','bottom:30px'))
# 11 back cover: the USP in Megan's own words, the dream outcome, then the one call-to-action
# USP (design/POSITIONING.md, Megan Nov 21): "A vision board that makes you actually do things." + "Pinterest meets a habit tracker, with your own magazine as the reward."
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/reader.jpg);background-position:50% 0"></div><div style="inset:26% 0 0;background:linear-gradient(transparent,rgba(8,4,8,.84) 34%,rgba(8,4,8,.97))"></div><img class=sh src=a/logo-light.png style="left:34px;top:34px;width:150px">'
+lb('Most wish lists are forgotten by February / Not this one',40,428,'#FFD3E0','left','top','font-size:15px')
+'<div class=A data-fit=744 style="left:36px;top:452px;font-size:200px;color:#fff;white-space:nowrap;line-height:.9">Make your dreams</div>'
+'<div class=A data-like=1 style="left:36px;top:556px;font-size:200px;color:#FFD3E0;white-space:nowrap;line-height:.9">a reality.</div>'
+'<p style="left:40px;top:700px;width:736px;font-size:23px;font-weight:600;letter-spacing:-.035em;line-height:1.18;color:#fff">ISSUE11 is the vision board that makes you actually do things. Every small action you take earns a piece of your own magazine, so next December you’re reading your own year, with you on the cover.</p>'
+'<div style="left:40px;right:40px;top:822px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;color:#fff">'+"".join(f'<div style="border-top:1.5px solid rgba(255,255,255,.6);padding-top:9px"><div class=lb2 style="color:#FFD3E0">{a}</div><div style="font-size:16.5px;font-weight:600;letter-spacing:-.03em;line-height:1.15;margin-top:5px">{b}</div></div>' for a,b in (("01 / Wish it","Put your three in the app."),("02 / Do it","One small action this week."),("03 / Get the reward","Your magazine fills up.")))+'</div>'
+lb('Free to join / The guest list gets the app first',40,52,'#fff','left','bottom','opacity:.75')
+f'<div style="right:40px;bottom:34px;{BTN};font-size:23px;padding:21px 32px 23px">Get early access at issue11.app</div></div>')
FIT='<script>document.fonts.ready.then(()=>{document.querySelectorAll("[data-fit]").forEach(e=>{e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*e.dataset.fit/e.scrollWidth+"px"});document.querySelectorAll("[data-like]").forEach(e=>{e.style.fontSize=getComputedStyle(e.previousElementSibling).fontSize});document.querySelectorAll("[data-max]").forEach(e=>{if(e.scrollWidth>e.dataset.max)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*e.dataset.max/e.scrollWidth+"px"})})</script>'
open('kit.html','w').write('<!doctype html><meta charset=utf-8><link rel=stylesheet href=base.css>'+"".join(P)+FIT)
print(n-1,'items',len(P),'pages')
