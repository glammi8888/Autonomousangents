const {chromium}=require('playwright');const fs=require('fs');const k=fs.readFileSync(__dirname+'/st/k.png').toString('base64');
const S='stroke="#0D0D0D" stroke-width="5" fill="#fff"',D='stroke="#8a8a8a" stroke-width="3" stroke-dasharray="11 9"';
const sheet=(v)=>`<rect x="30" y="20" width="380" height="240" ${S}/><line x1="32" x2="408" y1="140" y2="140" ${D}/>`+(v?[125,220,315].map(x=>`<line x1="${x}" x2="${x}" y1="22" y2="258" ${D}/>`).join(''):'');
const n=(x,y,t,r,s=34)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${s}" font-weight="700" ${r?`transform="rotate(180 ${x} ${y})"`:''}>${t}</text>`;
const X=[77,172,267,362];
const G=[
[ 'Fold in half, unfold','Long edges together.',sheet(0)],
[ 'Fold into 8 panels','Top row goes upside down.',sheet(1)+[5,4,3,2].map((t,i)=>n(X[i],80,t,1)).join('')+['6','7','Back','Front'].map((t,i)=>n(X[i],200,t,0,i>1?29:34)).join('')],
[ 'Cut the middle','Only these two panels.',sheet(1)+`<line x1="125" x2="315" y1="140" y2="140" stroke="#FFD3E0" stroke-width="26"/><line x1="125" x2="315" y1="140" y2="140" stroke="#0D0D0D" stroke-width="7"/>`],
[ 'Fold lengthwise','The cut opens into a gap.',`<rect x="30" y="80" width="380" height="120" ${S}/><ellipse cx="220" cy="140" rx="92" ry="22" fill="#FFD3E0" stroke="#0D0D0D" stroke-width="5"/>`],
[ 'Push the ends in','It makes a plus shape.',`<rect x="100" y="100" width="82" height="82" ${S}/><rect x="258" y="100" width="82" height="82" ${S}/><rect x="182" y="102" width="76" height="78" fill="#FFD3E0"/><rect x="179" y="20" width="82" height="86" ${S}/><rect x="179" y="176" width="82" height="86" ${S}/><path d="M22 141h56m-16-14 16 14-16 14M418 141h-56m16-14-16 14 16 14" stroke="#0D0D0D" stroke-width="5" fill="none"/>`],
[ 'Fold into a booklet','Front on the outside. Done.',`<rect x="140" y="16" width="160" height="248" fill="#FFD3E0" stroke="#0D0D0D" stroke-width="5"/>`+n(220,140,'Front',0,36)]];
const h=`<style>@font-face{font-family:IT;src:url(data:font/ttf;base64,${fs.readFileSync(__dirname+'/st/InterTight.ttf').toString('base64')});font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1080px;background:#FCFAF6;color:#0D0D0D;font-family:IT;padding:56px}h1{font-size:92px;line-height:.92;letter-spacing:-.045em;font-weight:800}
.t{display:flex;justify-content:space-between;align-items:flex-start}.t img{height:86px}.s{font-size:38px;font-weight:500;margin:20px 0 34px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:20px}.c{background:#fff;border:3px solid #0D0D0D;padding:26px 24px 26px}.c b{display:block;font-size:40px;letter-spacing:-.03em;font-weight:750;white-space:nowrap}.c b i{font-style:normal;display:inline-block;width:46px}.c svg{display:block;width:100%;margin:14px 0 10px;font-family:IT}.c p{font-size:33px;line-height:1.15;font-weight:500;letter-spacing:-.01em}
.f{font-size:30px;font-weight:600;margin-top:30px}</style><div class=t><h1>Fold a zine from<br>one sheet of paper</h1><img src="data:image/png;base64,${k}"></div><p class=s>8 little pages, 1 cut and no staples.</p><div class=g>${G.map((g,i)=>`<div class=c><b><i>${i+1}</i>${g[0]}</b><svg viewBox="0 0 440 280">${g[2]}</svg><p>${g[1]}</p></div>`).join('')}</div><p class=f>issue11.app</p>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:800}});await p.setContent(h);await p.waitForTimeout(300);await p.screenshot({path:__dirname+'/pt/how-to-fold-a-zine.png',fullPage:true});await b.close()})()
