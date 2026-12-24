# python3 clips.py <uploads folder>   builds clips/<reel>/bg and clips/<reel>/video (one frame per video frame) and the stickers
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: sorted(glob.glob(f'{U}/*{k}*'))[0]
TM = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=.6'
# first 0.2 s of the typing clip shows my name on the laptop: cover the screen with the same clip's screen at 0.5 s
HIDE = "split[a][b];[b]trim=0.5:0.54,setpts=0,crop=364:320:0:352[p];[a][p]overlay=0:352:enable='lt(t,0.2)':eof_action=repeat,"
shutil.rmtree('clips', ignore_errors=True); os.makedirs('clips/raw'); ps = []; run = lambda *a: ps.append(sp.Popen(['ffmpeg','-v','error','-y',*a]))
SRC = { # name: file, filter, start, seconds. desk skips my face (0-1, 16-21 s) my name on the laptop (5.2-9.45, 13-14.2 s) and the chat list (after 24.6 s); store stops before checkout
  'desk': ('IMG_8906','scale=1080:1920:flags=lanczos',1,14.8), 'type': ('IMG_8906',HIDE+'scale=1080:1920:flags=lanczos',21,3.2),
  'note': ('IMG_8870',TM+',scale=1080:1920',0,3.8), 'store': ('50_1.mp4','crop=588:1045:0:75,scale=1080:1920:flags=lanczos',0,12)}
for n,(k,vf,a,d) in SRC.items():
    os.makedirs(f'clips/raw/{n}'); run('-ss',str(a),'-i',f(k),'-t',str(d),'-vf','fps=60,'+vf,'-q:v','2',f'clips/raw/{n}/%04d.jpg')
st = lambda k, t, vf, o: run(*(['-ss',str(t)] if t else []),'-i',f(k),'-frames:v','1','-vf',vf,f'clips/{o}.png')
st('19-45-49',2.5,'crop=1320:2346:0:210,scale=1080:1920','git')
st('50_1.mp4',22,'scale=921:-2,crop=921:430:0:660','pay')   # Razorpay box only: phone and address are above it
st('72bb33a1',0,'crop=1320:760:0:358','mail')                # stops above the form link
st('e81f2a77',0,'crop=600:262:52:3','leet')
for o, fr, c in [('strong',168,'640:395:64:770'), ('weak',220,'757:450:219:620')]:
    run('-i',f('IMG_8909'),'-vf',f"fps=30,select='eq(n,{fr})',{TM},crop={c}",'-frames:v','1',f'clips/{o}.png')
# tracking page: map blurred (it shows my area), stops above the tracking ID
run('-ss','13.5','-i',f('50_1.mov'),'-frames:v','1','-filter_complex','scale=921:-2,split[a][b];[b]crop=694:546:110:563,boxblur=22:3[m];[a][m]overlay=110:563,crop=921:1000:0:326','clips/track.png')
run('-f','lavfi','-i','color=black:s=1080x1920','-frames:v','1','clips/raw/black.jpg')
assert not any([p.wait() for p in ps])
T1, T2, T3 = (.05,.47), (1.3,1.5), (2.6,3.03)  # typing bursts, slowed down
ty = lambda n, *b: [('type',*x, n//len(b) + (i < n % len(b))) for i, x in enumerate(b)]
D = lambda a, k: [('desk', a-1, a-1+k/30, k)]
R = { # background shots, in frames
  'projects': ty(45,T1,T3) + D(3,60) + [('note',1.25,2.1,60)] + D(9.5,60) + ty(45,T3,T1),
  'oa-part-2': D(3,60) + [('note',1.25,2.4,75)] + ty(75,T1,T2,T3),
  'todo-app': ty(60,T1,T3) + D(9.5,75) + D(10.3,75),
  'easy-topics': D(9.5,60) + D(10.3,75) + [('note',1.25,2.4,75)],
  '254-solved': D(10.2,75) + [('black',0,0,75)],
  'open-laptop': ty(60,T3,T1) + D(10.2,60) + [('note',1.25,2.2,60)]}
def fill(out, segs):
    os.makedirs(out); n = 0
    for s, a, b, k in segs:
        for i in range(k):
            n += 1; os.link('clips/raw/black.jpg' if s == 'black' else f'clips/raw/{s}/{int((a+(b-a)*i/k)*60)+1:04d}.jpg', f'{out}/{n:04d}.jpg')
    return n
for r, s in R.items(): print(r, fill(f'clips/{r}/bg', s))
fill('clips/projects/video', [('store',1.2,1.21,45), ('store',1.2,3.2,60), ('store',3.2,3.21,165)])
