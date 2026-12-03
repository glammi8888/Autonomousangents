import sys; import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_base import *

TS = 'text-shadow:0 1px 14px rgba(0,0,0,0.38)'

# L01 Paper masthead cover
page('Main.dc.html', 'L01 · Paper masthead cover', f'''
{logo(style="position:absolute; left:56px; top:44px; height:196px; width:auto")}
<div style="position:absolute; right:56px; top:52px; width:300px; text-align:right; display:flex; flex-direction:column; gap:10px">
  <p class="hd" style="font-size:24px; line-height:1.1; letter-spacing:-0.03em">No. 04</p>
  {lab("December 2026 · issue11.app")}
</div>
<div style="position:absolute; left:56px; right:56px; top:258px; border-top:1px solid #0D0D0D"></div>
{im("p8", "position:absolute; left:56px; top:274px; width:704px; height:600px", "Her cover photo: a woman with a black bob and a pink fluffy coat", "center top")}
<p class="hd" style="position:absolute; left:56px; top:896px; width:440px; font-size:56px; line-height:0.9">I'm in my building era.</p>
<div style="position:absolute; right:56px; top:900px; width:230px; text-align:right; display:flex; flex-direction:column; gap:10px">
  <p class="hd" style="font-size:22px; line-height:1.1; letter-spacing:-0.03em">Paris, finally booked</p>
  <p class="hd" style="font-size:22px; line-height:1.1; letter-spacing:-0.03em">My 2027 list: 11 things</p>
</div>
''', bg='#F6F3EE', furniture=False)

# L02 Full-bleed cover
page('L02.dc.html', 'L02 · Full-bleed photo cover', f'''
{im("p10", "position:absolute; inset:0; width:816px; height:1056px", "Her cover photo: a woman in a pink metallic suit in a vault", "center top")}
{logo(True, "position:absolute; left:297px; top:40px; height:170px; width:auto")}
<p class="lab" style="position:absolute; left:56px; top:52px; color:#fff; {TS}">No. 04</p>
<p class="lab" style="position:absolute; right:56px; top:52px; color:#fff; {TS}">December 2026</p>
<div style="position:absolute; left:56px; bottom:56px; width:380px; color:#fff; display:flex; flex-direction:column; gap:12px; {TS}">
  <p class="hd" style="font-size:56px; line-height:0.9">Money, on my terms.</p>
  <p class="hd" style="font-size:22px; line-height:1.1; letter-spacing:-0.03em">Saving for the flat · My first raise talk</p>
</div>
<p class="lab" style="position:absolute; right:56px; bottom:60px; color:#fff; {TS}">issue11.app</p>
''', furniture=False)

# L03 Framed colour cover (A)
page('L03.dc.html', 'L03 · Framed photo cover on colour', f'''
{logo(style="position:absolute; left:56px; top:44px; height:150px; width:auto")}
<div style="position:absolute; right:56px; top:52px; text-align:right; display:flex; flex-direction:column; gap:10px">
  <p class="hd" style="font-size:22px; line-height:1.1; letter-spacing:-0.03em">No. 04</p>
  {lab("December 2026")}
</div>
<div style="position:absolute; left:216px; top:232px; padding:10px; background:#fff">
  {im("p11", "width:480px; height:624px", "Her cover photo: a woman in pink sunglasses and pink gloves", "center top")}
</div>
<div style="position:absolute; left:56px; top:560px; width:136px; display:flex; flex-direction:column; gap:22px">
  <p style="margin:0; font-size:13px; font-weight:600; letter-spacing:-0.02em; line-height:1.3">11 things on my 2027 list</p>
  <p style="margin:0; font-size:13px; font-weight:600; letter-spacing:-0.02em; line-height:1.3">The Paris page</p>
  <p style="margin:0; font-size:13px; font-weight:600; letter-spacing:-0.02em; line-height:1.3">Letters to future me</p>
</div>
<p class="hd" style="position:absolute; left:216px; top:900px; width:520px; font-size:56px; line-height:0.9">My year, my rules.</p>
<p class="lab" style="position:absolute; right:26px; top:300px; writing-mode:vertical-rl">The 2027 issue · issue11.app</p>
''', bg='{{accent}}', accent=ACC['lilac'], furniture=False)

# L04 Overprint cover (M)
page('L04.dc.html', 'L04 · Overprint number cover', f'''
{im("p15", "position:absolute; inset:0; width:816px; height:1056px", "Her cover photo: stacks of cash floating in pink clouds")}
{logo(True, "position:absolute; left:297px; top:40px; height:170px; width:auto")}
<p class="hd" style="position:absolute; left:36px; bottom:40px; font-size:330px; line-height:0.8; color:#E84C7A; mix-blend-mode:multiply">2027</p>
<div style="position:absolute; left:56px; top:560px; width:236px; background:#EAF6FF; padding:18px; display:flex; flex-direction:column; gap:12px">
  {lab("No. 04 · December 2026")}
  <p style="margin:0; font-size:13px; font-weight:600; letter-spacing:-0.02em; line-height:1.3">The money chapter</p>
  <p style="margin:0; font-size:13px; font-weight:600; letter-spacing:-0.02em; line-height:1.3">Paris, finally booked</p>
  <p style="margin:0; font-size:13px; font-weight:600; letter-spacing:-0.02em; line-height:1.3">One action a week, my pace</p>
  {lab("issue11.app")}
</div>
''', furniture=False)

# L05 Framed opener (A)
page('L05.dc.html', 'L05 · Framed photo opener', f'''
<div style="position:absolute; left:88px; top:88px; padding:10px; background:#fff">
  {im("p7", "width:450px; height:584px", "Her photo: a woman in a green leather coat throwing cash", "center top")}
</div>
<p class="hd" style="position:absolute; right:60px; top:88px; writing-mode:vertical-rl; font-size:150px; line-height:0.86">Money</p>
<p class="hd" style="position:absolute; left:88px; top:730px; width:600px; font-size:64px; line-height:0.9">My money chapter.</p>
<p class="hd" style="position:absolute; left:88px; top:812px; width:470px; font-size:22px; line-height:1.15; letter-spacing:-0.03em">Where it goes, what I'm saving for, and the one action I took this week.</p>
''', bg='{{accent}}', accent=ACC['peach'], section='Chapter 02', num='18')

# L06 Scattered letters opener (B)
L = 'position:absolute; margin:0; font-size:260px; font-weight:500; letter-spacing:-0.06em; line-height:0.8'
page('L06.dc.html', 'L06 · Scattered letters opener', f'''
<p style="{L}; left:96px; top:92px">g</p>
<p style="{L}; left:500px; top:110px">l</p>
<p style="{L}; left:250px; top:380px">o</p>
<p style="{L}; left:500px; top:470px">w</p>
{im("p9", "position:absolute; left:96px; top:700px; width:216px; height:280px", "Her photo: glitter around her eyes, holding two bills", "center top")}
<p class="hd" style="position:absolute; left:344px; top:830px; width:400px; font-size:22px; line-height:1.15; letter-spacing:-0.03em">My glow up, at my pace. Skin, sleep and one new habit a week.</p>
''', section='Chapter 03 · Glow', num='26')

# L07 Big word opener (D)
page('L07.dc.html', 'L07 · Big word at the bottom', f'''
<p class="hd" style="position:absolute; left:88px; top:96px; width:260px; font-size:22px; line-height:1.15; letter-spacing:-0.03em">Who I want around me, and how I want to be loved.</p>
{lab("Chapter 04", "position:absolute; left:88px; top:240px")}
{im("p1", "position:absolute; left:400px; top:96px; width:344px; height:450px", "Her photo: a hand wearing a big diamond ring")}
<p class="hd" style="position:absolute; left:76px; bottom:64px; font-size:300px; line-height:0.8">love</p>
''', section='Love', num='34')

# L08 Colour band + giant number (E)
page('L08.dc.html', 'L08 · Photo + colour band with giant number', f'''
{im("p13", "position:absolute; left:0; top:0; width:816px; height:600px", "Her photo: pink and gold bank notes")}
<div style="position:absolute; left:0; top:600px; width:816px; height:456px; background:{{{{accent}}}}"></div>
<p class="hd" style="position:absolute; left:80px; top:636px; font-size:280px; line-height:0.8">03</p>
<p class="hd" style="position:absolute; left:450px; top:648px; width:290px; font-size:56px; line-height:0.9">Money</p>
<p class="hd" style="position:absolute; left:450px; top:716px; width:290px; font-size:22px; line-height:1.15; letter-spacing:-0.03em">Saving for the flat, one transfer at a time.</p>
<p class="lab" style="position:absolute; right:26px; top:640px; writing-mode:vertical-rl">Chapter 03 · Money · Chapter 03</p>
''', section='Chapter 03', num='40', hc='#FFFFFF', fc='#0D0D0D', accent=ACC['mint'])

# L09 Full-bleed + caption box
page('L09.dc.html', 'L09 · Full-bleed photo + caption box', f'''
{im("p12", "position:absolute; inset:0; width:816px; height:1056px", "Her photo: lying on a bed of cash in a white jacket and pearls", "center top")}
<div style="position:absolute; left:88px; bottom:72px; width:260px; background:#EAF6FF; padding:18px; display:flex; flex-direction:column; gap:10px">
  <p class="hd" style="font-size:22px; line-height:1.15; letter-spacing:-0.03em">The day I stopped waiting for permission.</p>
  {lab("My photo · November")}
</div>
''', section='Interlude', num='22', hc='#FFFFFF')

# L10 Framed breather on paper
page('L10.dc.html', 'L10 · Framed photo breather', f'''
{im("p14", "position:absolute; left:128px; top:104px; width:560px; height:728px", "Her photo: a painted portrait in black sunglasses on pink")}
<p style="position:absolute; left:128px; top:860px; width:560px; margin:0; text-align:center; font-size:13px; font-weight:600; letter-spacing:-0.02em">Saturday, no plans.</p>
{lab("Photographed by me", "position:absolute; left:128px; top:886px; width:560px; text-align:center")}
''', bg='#F6F3EE', section='Interlude', num='29')

# L11 Full-bleed + vertical credits
page('L11.dc.html', 'L11 · Full-bleed photo + vertical credits', f'''
{im("p16", "position:absolute; inset:0; width:816px; height:1056px", "Her photo: mirrors and glitter at a party")}
<p class="lab" style="position:absolute; left:30px; top:120px; writing-mode:vertical-rl; transform:rotate(180deg); color:#fff; {TS}">Somewhere new · nothing to do tonight</p>
<p class="lab" style="position:absolute; right:30px; top:120px; writing-mode:vertical-rl; color:#fff; {TS}">Photographed by me · No. 04 · issue11.app</p>
''', section='Interlude', num='46', hc='#FFFFFF')
print('ok')
