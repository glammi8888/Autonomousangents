import json, os
ROOT = '/home/user/Autonomousangents/design/magazine/app-layouts'
PROJ = ROOT + '/project'
os.makedirs(PROJ, exist_ok=True)

B = {
 'p0':'44505530ed6a87d65d9833783679ae41','p1':'945d3c161f492df0c477983fb5afeac6','p2':'31892f03c2087ef9618686d4d05f5b69',
 'p3':'f81c5b9ba4514c6dccbb29476822febe','p4':'c60fb0635da7e3f61339fa311f95a904','p5':'bf03e961663d4a4ca28b83ffad3959dc',
 'p6':'6feb4b374f04e3b671374df7bb15bbfc','p7':'257b9f7c6b72c95e35be132a3fa2250e','p8':'89143c510cb787e6e760961f061f011d',
 'p9':'6f8d50c976e950539f5746b2fbd13634','p10':'ad82454dff792cc1265e3a7d1018f022','p11':'ee77c422345a83960075127345ad5a76',
 'p12':'a6c868d3ffbd6311886ad32617134b81','p13':'5972f4f8c645df719599967ee93f69c5','p14':'8adad4ac1990fbb05f405e402654e70a',
 'p15':'893d854fc5315190963a294411275feb','p16':'7b457acb38c22efa2ec6a30966c32f37',
 'logo':'e1841aaf72f788a853f33668574c6ed0','logow':'da4638b29445c471e3dc144d548c281d',
 'blow':'2d166210c7304a47cc36089a50485e0d','candles':'0f2a60b0d28bc159f27b7f3246ae4243','friends':'d707173fc28d2268534635d75236d508',
 'dance':'b0a67be38676d0adf80f9fd47dc3999b','oprint':'b0852dcc5b567147b994b7aaf4441674','oknit':'86f0003b24f76e0f614a08b2d24a666b',
 'grad':'db6869731b43d8b68886cecf8f68df2e','profile':'87c8cdcf7051e4a8905a9f65d179fea8','swirl':'d4df4502d83927092cd9684a4e2bb2cd',
 'bface':'c7a73ccf3044eb205d09e39f112e514c',
}
ACC = {'lilac':'#D9B3FF','ice':'#EAF6FF','peach':'#FF9A7A','mint':'#7DE3C7','rose':'#E84C7A'}
OPTS = ['#D9B3FF','#FF9A7A','#7DE3C7','#EAF6FF']

def im(k, style, alt, pos='center'):
    return f'<img class="ph" src="/_blob/{B[k]}" alt="{alt}" style="display:block; object-fit:cover; object-position:{pos}; {style}">'

def logo(white=False, style=''):
    k = 'logow' if white else 'logo'
    return f'<img src="/_blob/{B[k]}" alt="ISSUE11" style="display:block; {style}">'

def lab(t, style=''):
    return f'<p class="lab" style="{style}">{t}</p>'

def page(fname, title, body, bg='#FFFFFF', section='', issue='No. 04 · The 2027 issue', num='',
         hc='#0D0D0D', fc=None, accent=None, opts=None, furniture=True, grain=0.16):
    fc = fc or hc
    furn = ''
    if furniture:
        furn = (f'<div style="position:absolute; left:88px; right:72px; top:28px; display:flex; justify-content:space-between; color:{hc}">'
                f'{lab(section)}{lab(issue)}</div>'
                f'<div style="position:absolute; left:88px; right:72px; bottom:24px; display:flex; justify-content:space-between; align-items:baseline; color:{fc}">'
                f'{lab("issue11.app")}<p style="margin:0; font-size:11px; font-weight:500">{num}</p></div>')
    fid = 'g' + fname.split('.')[0].replace('-', '')
    props = {}
    vals = ["grain: this.props.grain ?? %s" % grain]
    if accent:
        props['accent'] = {'editor': 'color', 'default': accent, 'options': opts or OPTS}
        vals.append("accent: this.props.accent ?? '%s'" % accent)
    props['grain'] = {'editor': 'range', 'default': grain, 'min': 0, 'max': 0.4, 'step': 0.02}
    props['$preview'] = {'width': 816, 'height': 1056}
    pj = json.dumps(props, ensure_ascii=False).replace("'", '&#39;')
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&amp;display=swap" rel="stylesheet">
<style>
body{{margin:0}}
.lab{{margin:0; font-size:9.5px; font-weight:500; letter-spacing:0.18em; text-transform:uppercase; line-height:1.2}}
.ph{{filter:contrast(1.04) saturate(0.9)}}
.bd{{margin:0 0 9px; font-size:12px; line-height:1.48; text-align:justify; hyphens:auto}}
.hd{{margin:0; font-weight:500; letter-spacing:-0.06em}}
</style>
</helmet>
<div style="width:816px; height:1056px; position:relative; overflow:hidden; background:{bg}; font-family:'Inter Tight', sans-serif; color:#0D0D0D">
{body}
{furn}
<div style="position:absolute; left:0; top:0; width:56px; height:1056px; pointer-events:none; background:linear-gradient(90deg, rgba(0,0,0,0.16), rgba(0,0,0,0.05) 45%, rgba(0,0,0,0))"></div>
<svg style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none; mix-blend-mode:multiply; opacity:{{{{grain}}}}" aria-hidden="true"><filter id="{fid}"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"></feTurbulence><feColorMatrix type="saturate" values="0"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#{fid})"></rect></svg>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{pj}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{ {", ".join(vals)} }};
  }}
}}
</script>
</body>
</html>
'''
    with open(f'{PROJ}/{fname}', 'w') as f:
        f.write(html)
    return len(html)
