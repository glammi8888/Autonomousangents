# 100 Things to Manifest in 2027: SAMPLE (2 pages). python3 build.py && node render.js
# Same look as the Vision Board Kit v5: plain paper, serif titles, one chrome piece per page at most.
import json
D=json.load(open('items.json'));P=[];PAPER='#FCFAF6';PINK='#FFD3E0'
def c(t,x,y,col='#0D0D0D',side='left',v='top'): return f'<div class=c style="{side}:{x}px;{v}:{y}px;color:{col}">{t}</div>'
# 1 cover
P.append('<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/COVER.jpg);background-position:COVERPOS"></div><div style="inset:0 0 62%;background:linear-gradient(rgba(6,6,10,.5),transparent)"></div><div style="inset:50% 0 0;background:linear-gradient(transparent,rgba(8,6,12,.86))"></div>'
+'<img class=sh src=a/logo.png style="left:34px;top:36px;width:210px">'
+'<div class=T style="left:30px;bottom:236px;font-size:330px;color:#fff;line-height:.74">100</div>'
+'<div class=T data-fit=744 style="left:32px;bottom:96px;font-size:120px;color:#fff">things to manifest</div>'
+c('The 2027 list. Tick what you want, then pick three.',40,44,'#fff','left','bottom')+c('Free from ISSUE11',40,44,'#fff','right','bottom')+'</div>')
# 2 sample list page: Money
items=D['Money'];n0=13
rows="".join(f'<div style="display:grid;grid-template-columns:34px 30px 1fr;align-items:center;border-top:1px solid #0D0D0D;height:50px"><i style="width:19px;height:19px;border:1.3px solid #0D0D0D;border-radius:50%"></i><span class=c style="opacity:.55">{n0+i}</span><span style="font-family:SR;font-size:25px;letter-spacing:-.025em;line-height:1">{t}</span></div>' for i,t in enumerate(items))
P.append(f'<div class=pg style="background:{PAPER}"><div class=T style="left:36px;top:36px;font-size:170px">Money</div>'
+'<div class=c style="right:40px;top:64px;width:250px;text-align:right;line-height:1.3">Tick every one you want.<br>Circle the one you want most.</div>'
+'<img class=sh src=gpt/luckystar.png style="right:44px;top:132px;width:88px">'
+f'<div style="left:40px;right:40px;top:236px;border-bottom:1px solid #0D0D0D">{rows}</div>'
+c('100 Things to Manifest in 2027',40,30,'#0D0D0D','left','bottom')+c('4',40,30,'#0D0D0D','right','bottom')+'</div>')
FIT='<script>document.fonts.ready.then(()=>document.querySelectorAll("[data-fit]").forEach(e=>{e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*e.dataset.fit/e.scrollWidth+"px"}))</script>'
import sys
cov,pos=(sys.argv[1:]+['wish','50% 0'])[:2]
open('kit.html','w').write(('<!doctype html><meta charset=utf-8><link rel=stylesheet href=base.css>'+"".join(P)+FIT).replace('COVERPOS',pos).replace('COVER',cov))
