import json,re
S='/tmp/claude-0/-home-user-Autonomousangents/593c9bd9-058f-55ac-acae-bb8512ba184d/scratchpad/'
d=json.load(open(S+'dump.json'))
fk=[k for k in d[0] if 'faq' in k.lower()][0]
V=["you take one small step at a time toward the life you want, and a magazine about your own life is the reward.",
"you take small steps toward the life on your vision board, and your own magazine is the reward.",
"you pick the life you want, take the next small step and get your own magazine as you go.",
"you bring your vision board to life in small steps, and your own magazine is the reward.",
"you take small steps toward the life you can already picture, and the photos and notes you keep along the way become your own magazine.",
"you start living the picture, one small step at a time, with your own magazine as the reward."]
Q=["helps you take small steps toward the life you want, and your own magazine is the reward.",
"is for bringing your vision board to life, one small step at a time, with your own magazine as the reward.",
"is for people who look at their vision board and want to live there. You take small steps, and your own magazine is the reward."]
P1=re.compile(r"you bring your saves and a few honest lines[^.<]*?,? and they become a personal magazine[^.<]*\.")
P2=re.compile(r"[yY]ou bring your Pinterest saves, your camera roll and a few honest lines[^.<]*?,? and it turns them into a personal magazine[^.<]*\.")
P3=re.compile(r"is an iPhone app that (?:turns your (?:Pinterest )?saves(?! and a few honest answers)[^.<]*|does that with your saves[^.<]*)\.")
M=[ # (slug, regex, replacement)
("vision-board-for-manifestation",r"it turns your vision board or Pinterest saves into a personal magazine about the life you want, with one small action a week and a place to keep proof when something shifts\.","it's for people who look at their vision board and want to live there. You take one small step at a time, keep proof when something shifts and end up with your own magazine."),
("vision-board-for-manifestation",r"or use an app like (<a[^>]*>)?ISSUE11(</a>)? to turn your saves into a personal magazine with a weekly step\.",r"or use an app like \1ISSUE11\2 (ours) if you want help taking the next small step."),
("manifestation-journal-prompts",r"turns your saves and a few honest lines into a personal magazine instead of a plain diary\.","gives you a magazine about your own life as the reward for the small steps you take."),
("how-to-make-a-vision-board",r"You bring your board or Pinterest saves, and it turns them into a personal magazine with one small action a week and a place to keep proof\.","You take one small step at a time toward the life on your board, keep proof along the way and get your own magazine as the reward."),
("how-to-make-a-vision-board",r"goes a step further and turns your saves into a personal magazine with one small action a week\.","goes a step further and helps you live what's on it, one small step at a time, with your own magazine as the reward."),
("how-to-manifest",r"next to your saves and one small step at your own pace\.","next to your vision board and one small step at your own pace."),
("how-to-manifest",r"turns your saves and words into a personal magazine with one small action a week\.","helps you take one small step at a time toward the life you want, and your own magazine is the reward."),
("pinterest-vision-board",r"You upload your board or your Pinterest saves as images, and they become your own magazine: your images, your words, one small action a week and room to keep proof of what changed\.","It's for people whose Pinterest board is really a vision board. You take small steps toward that life, keep proof of what changed and get your own magazine as the reward."),
("pinterest-vision-board",r"is an iPhone app that turns your Pinterest saves into a personal magazine with one small step a week\.","is an iPhone app for people whose Pinterest board is really a vision board and who want to take steps toward that life."),
("pinterest-vision-board",r"You can upload your board or your Pinterest saves as images, and (<a[^>]*>)?ISSUE11(</a>)? turns them into a personal magazine with one small action a week\.",r"You can add images from your board, and \1ISSUE11\2 helps you take one small step at a time toward the life in them. Your own magazine is the reward."),
("best-manifestation-apps",r"It turns your images, your Pinterest saves and your words into a personal magazine about the life you want, then asks for one small action each week and gives you space to keep proof of what changed\.","It's for people who look at their vision board and want to live there. You take one small step at a time, keep proof of what changed and get a magazine about your own life as the reward."),
("best-manifestation-apps",r"turns your images, Pinterest saves and words into a personal magazine about the life you want, then asks for one small action a week\.","helps you take one small step at a time toward the life on your vision board, and your own magazine is the reward."),
("best-manifestation-apps",r"it turns your saved images, Pinterest pins and a few honest lines about the life you want into a personal magazine, then gives you one small action a week\.","it helps you live what's on the board, one small step at a time, with your own magazine as the reward."),
("best-manifestation-apps",r"is built for women who want their saves turned into a personal magazine with one small action a week\.","is built for women who want to take small steps toward the life on their board."),
("best-manifestation-apps",r"keeps your saves, musical meditations for practicing visualization and a weekly small step in one iPhone app, and turns your progress into a personal magazine\.","keeps your vision board, musical meditations for practicing visualization and your next small step in one iPhone app, and your progress becomes your own magazine."),
("best-manifestation-apps",r"takes your Pinterest saves and a few honest lines about the life you want and turns them into a personal magazine\.","is for people whose Pinterest board is really a vision board. It helps you take steps toward that life, and your own magazine is the reward."),
("best-manifestation-apps",r"turns your saves into a personal magazine and then suggests one small step at your own pace, so the picture comes with a next action\.","suggests one small step at your own pace, so the picture comes with something to do next."),
("best-manifestation-apps",r"If you want your saves to lead somewhere, (<a[^>]*>)?ISSUE11(</a>)? \(ours\) turns them into a personal magazine with one small, optional action a week\.",r"If you want to live what's on your board, \1ISSUE11\2 (ours) helps you take one small step at a time."),
("scripting-manifestation",r"It turns your Pinterest saves and your scripts into a personal magazine about the life you want, then asks for one small action each week and keeps the proof\.","You take one small step at a time toward the life in your script, keep the proof and get your own magazine as the reward."),
("personal-rebrand",r"your saves and your new one-sentence brand become a personal magazine about the life you['’]re stepping into, with one small action each week and space to keep proof\.","you take one small step at a time into your next chapter, keep the proof and get a magazine about your own life as the reward."),
("becoming-her",r"your saves become a personal magazine about her life, and every week it asks for one small action to get you closer, with space to keep the proof\.","you take one small step at a time toward the life you can already picture, keep the proof and get your own magazine as the reward."),
("magazines-for-vision-board",r"turns your saved images, Pinterest saves and a few honest lines about the life you want into a personal magazine with one small action a week\.","helps you take small steps toward the life on your board, with your own magazine as the reward."),
("how-to-make-a-magazine-cover",r"turns your saves into a personal magazine, cover included\.","gives you a magazine about your own life, cover included, as the reward for the small steps you take."),
("magazine-layout-ideas",r"is an iPhone app that turns your Pinterest saves and a few honest answers into a personal magazine laid out with these rules\.","is an iPhone app that lays out the photos and notes from your own life with these rules."),
("pinterest-mood-board",r"an iPhone app that turns your Pinterest saves into a personal magazine\.","an iPhone app for people who want to live the life on their board."),
("best-affirmation-apps",r"is an iPhone app that turns your saves and the life you want into a personal magazine, then gives you one small step at your own pace\.","is an iPhone app that helps you take small steps toward the life you want, with your own magazine as the reward."),
("digital-vision-board",r"is an iPhone app that takes your saves, Pinterest images and camera roll and builds them into a personal magazine about the life you want, then gives you one small step at your own pace\.","is an iPhone app for people who look at their vision board and want to live there. You take small steps at your own pace, and your own magazine is the reward."),
("digital-vision-board",r"is built to turn your saves into a personal magazine with one small step at a time\.","is built for the part after the board: small steps toward that life, with your own magazine as the reward."),
("winter-arc-workout",r"it turns what you['’]ve saved into a personal magazine with one to three small actions a week, so the saves actually turn into workouts\.","it helps you take one to three small steps a week, so the pictures turn into workouts, and your own magazine is the reward."),
("how-to-set-goals",r"starts with your saves\.","starts with a picture of the life you want."),
("best-habit-tracker-apps",r"rewards your weekly actions with your own personal magazine, filled with your saves and your wins\.","rewards your weekly steps toward the life you want with your own magazine."),
("best-journaling-apps",r"turns your saves and notes into a personal magazine with weekly actions\.","helps you take small steps toward the life you write about, with your own magazine as the reward."),
("goal-setting-apps",r"for goals that start as pictures and turn into weekly actions and a personal magazine\.","for goals you can picture and want help taking steps toward."),
("digital-scrapbook-app",r"turns your photos and a few honest lines about the life you want into a personal magazine\.","helps you take small steps toward the life you want, and the photos you keep along the way become your own magazine."),
("how-to-fold-a-zine",r"you bring your Pinterest saves, photos and a few honest lines, and its AI turns them into your own personal magazine, and your small weekly actions earn rewards for it\.","you take small steps toward the life you want, and AI lays out your photos and notes as your own magazine."),
]
i=0;out={};log=[];used=set()
for x in d:
    s=x['slug']
    if s=='creating-a-dream-board': continue
    b,q=x['body'],x[fk] or ''
    c1=V[0] if s=='how-to-manifest-someone' else V[i%6]; c3=Q[i%3]
    def ap(t,js):
        e=(lambda r:r)
        t=P1.sub(lambda m:c1,t)
        t=P2.sub(lambda m:(c1[0].upper()+c1[1:]) if m.group(0)[0]=='Y' else c1,t)
        for k,(sl,r,to) in enumerate(M):
            if sl==s:
                t2=re.sub(r,to,t)
                if t2!=t: used.add(k)
                t=t2
        return P3.sub(lambda m:c3,t)
    nb,nq=ap(b,0),ap(q,1)
    if nb!=b or nq!=q:
        if nq: json.loads(nq)
        out[s]={'ob':b,'oq':q,'b':nb,'q':nq}; i+=1
        a=set(re.split(r'(?<=[.!?])\s+|</p>',re.sub(r'<(?!/p)[^>]+>','',nb)))-set(re.split(r'(?<=[.!?])\s+|</p>',re.sub(r'<(?!/p)[^>]+>','',b)))
        for z in a: log.append(s+' | '+z)
json.dump(out,open(S+'sweep.json','w'))
print(len(out),'pages; unused manual rules:',[ (M[k][0],M[k][1][:50]) for k in range(len(M)) if k not in used])
open(S+'sweep.log','w').write('\n'.join(log))
for s,o in out.items():
    for f in ('b','q'):
        for m in re.findall(r"[^.>]*(?:your (?:Pinterest )?saves|honest lines)[^.<]*\.",o[f]): 
            if 'ISSUE11' in m or 'turns' in m: print('LEFT',s,f,m[:200])
