# v5 calm: one chrome piece per spread, serif titles, one photo that fills a page, nothing overlapping
P=[]
fit='data-fit'
P.append(f'''<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/jet.jpg);background-position:50% 0"></div><div style="inset:58% 0 0;background:linear-gradient(transparent,rgba(12,16,30,.82))"></div>
<img class=sh src=a/logo.png style="left:34px;top:36px;width:372px">
<div class=T {fit}=744 style="left:30px;bottom:92px;font-size:140px;color:#fff">Vision Board Kit</div>
<div style="left:40px;right:40px;bottom:38px;color:#fff;font-size:17px;font-weight:500;letter-spacing:-.015em;display:flex;justify-content:space-between"><span>Pictures, words and one small thing to do this week.</span><span>2027</span></div></div>''')
P.append(f'''<div class="pg gr"><div class=cv style="inset:0;background-image:url(img/hair.jpg);background-position:50% 12%"></div><div style="inset:0 0 58%;background:linear-gradient(rgba(5,5,8,.62),transparent)"></div>
<div class=T {fit}=744 style="left:28px;top:34px;font-size:290px;color:#fff">Glow up</div><div class=c style="left:40px;bottom:36px;color:#fff">I went pink.</div><div class=c style="right:40px;bottom:36px;color:#fff">6</div></div>''')
def f(n,x,y,w,h,pos,cap): return f'<div class=cv style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background-image:url(img/{n}.jpg);background-position:{pos}"></div><div class=c style="left:{x}px;top:{y+h+9}px">{cap}</div>'
P.append('<div class=pg style="background:#FCFAF6">'+f('red',40,40,356,474,'50% 40%','Red liner on a Monday.')+f('shoulder',420,40,356,474,'36% 0','Look at that posture.')+f('rollers',40,566,356,400,'60% 26%','Getting ready is the best part.')
+'<img class=sh src=a/heart.png style="left:478px;top:596px;width:240px;transform:rotate(8deg)"><p style="left:420px;top:880px;width:340px;font-family:SR;font-size:39px;line-height:1;letter-spacing:-.025em">For the girl who’s finally booking the appointment.</p>'
+'<div class=c style="left:40px;bottom:30px">Cut out the ones you like.</div><div class=c style="right:40px;bottom:30px">7</div></div>')
open('kit.html','w').write('<!doctype html><meta charset=utf-8><link rel=stylesheet href=base.css>'+"".join(P)+'<script>document.fonts.ready.then(()=>document.querySelectorAll("[data-fit]").forEach(e=>{e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*e.dataset.fit/e.scrollWidth+"px"}))</script>')
