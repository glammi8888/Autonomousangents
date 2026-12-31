const {chromium}=require('playwright');const fs=require('fs');
const lab=(x,y,w,h,dark,t='SAVE THIS')=>({x,y,w,h,bg:dark?'#0D0D0D':'#fff',c:dark?'#fff':'#0D0D0D',bd:dark==='o'?'3px solid #fff':'3px solid #0D0D0D',s:24,wt:700,ls:'2.6px',t,center:1});
const N=(x,y,w,h,t)=>({x,y,w,h,bg:'#000',c:'#fff',s:56,wt:400,ls:'1px',lh:'70px',t});
const T=(x,y,w,h,t,s,wt=600,ls='-1.3px',lh)=>({x,y,w,h,bg:'#fff',c:'#0D0D0D',s,wt,ls,lh,t});
const P=JSON.parse(fs.readFileSync(__dirname+'/pt.json'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,ps] of Object.entries(P)){const im=fs.readFileSync(`${__dirname}/z-${id}-0.jpg`).toString('base64');
const boxes=ps.map(q=>{const [k,...a]=q;const o={N,T,lab}[k](...a);return `<div style="position:absolute;box-sizing:border-box;left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;background:${o.bg};color:${o.c};border:${o.bd||0};font:${o.wt} ${o.s}px/${o.lh||o.h+'px'} IT;letter-spacing:${o.ls};white-space:pre;${o.center?`text-align:center;line-height:${o.h-6}px`:''}">${o.t}</div>`}).join('');
await p.setContent(`<style>@font-face{font-family:IT;src:url(data:font/ttf;base64,${fs.readFileSync(__dirname+'/st/InterTight.ttf').toString('base64')});font-weight:100 900}body{margin:0}</style><img src="data:image/png;base64,${im}" style="display:block;width:1000px">${boxes}`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:`${__dirname}/pt/${id}.png`});}
await b.close()})()
