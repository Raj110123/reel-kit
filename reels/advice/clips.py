# python3 clips.py <uploads folder>   builds clips/<reel>/bg, one frame per video frame
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: sorted(glob.glob(f'{U}/*{k}*'))[0]
TM = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=.6'
# first 0.2 s of the typing clip shows my name on the laptop: cover the screen with the same clip's screen at 0.5 s
HIDE = "split[a][b];[b]trim=0.5:0.54,setpts=0,crop=364:320:0:352[p];[a][p]overlay=0:352:enable='lt(t,0.2)':eof_action=repeat,"
shutil.rmtree('clips', ignore_errors=True); ps = []
SRC = { # name: file, filter, start, seconds. desk skips my face (0-1, 16-21 s) my name on the laptop (5.2-9.45, 13-14.2 s) and the chat list (after 24.6 s)
  'desk': ('IMG_8906','scale=1080:1920:flags=lanczos',1,14.8), 'type': ('IMG_8906',HIDE+'scale=1080:1920:flags=lanczos',21,3.2), 'note': ('IMG_8870',TM+',scale=1080:1920',0,3.8)}
for n,(k,vf,a,d) in SRC.items():
    os.makedirs(f'clips/raw/{n}'); ps.append(sp.Popen(['ffmpeg','-v','error','-y','-ss',str(a),'-i',f(k),'-t',str(d),'-vf','fps=60,'+vf,'-q:v','2',f'clips/raw/{n}/%04d.jpg']))
assert not any([p.wait() for p in ps])
T1, T2, T3 = (.05,.47), (1.3,1.5), (2.6,3.03)  # typing bursts, slowed down
ty = lambda n, *b: [('type',*x, n//len(b) + (i < n % len(b))) for i, x in enumerate(b)]
D = lambda a, k: [('desk', a-1, a-1+k/30, k)]
N = lambda a, b, k: [('note', a, b, k)]
R = { # background shots, in frames
  'no-phone': ty(75,T3,T2,T1) + D(2.2,75) + D(9.5,60) + N(2.6,3.5,60) + ty(60,T1,T3),
  'bad-day': ty(60,T1,T3) + D(9.5,75) + N(1.25,2.3,75) + D(10.8,60) + ty(75,T3,T2,T1),
  'next-step': ty(60,T3,T1) + D(10.2,75) + N(1.25,2.1,60) + N(2.6,3.5,60) + ty(75,T1,T2,T3)}
for r, segs in R.items():
    os.makedirs(f'clips/{r}/bg'); n = 0
    for s, a, b, k in segs:
        for i in range(k): n += 1; os.link(f'clips/raw/{s}/{int((a+(b-a)*i/k)*60)+1:04d}.jpg', f'clips/{r}/bg/{n:04d}.jpg')
    print(r, n)
# stickers: official video thumbnails (credited on screen), and one tip card without the faces
for v, o in [('eq9kxO_O6SY','phone'), ('4Vz6L8B73i4','brain')]:
    sp.run(['curl','-sf','-o',f'clips/raw/{o}.jpg',f'https://i.ytimg.com/vi/{v}/maxresdefault.jpg'], check=True)
    sp.run(['ffmpeg','-v','error','-y','-i',f'clips/raw/{o}.jpg','-vf','scale=921:518',f'clips/{o}.png'], check=True)
sp.run(['ffmpeg','-v','error','-y','-i',f('3481ab7f'),'-vf','scale=941:-2,crop=880:280:28:726,scale=921:-2','clips/card.png'], check=True)
