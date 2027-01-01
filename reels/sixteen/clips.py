# python3 clips.py <uploads folder>   builds clips/<reel>/bg, one frame per video frame
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: sorted(glob.glob(f'{U}/*{k}*'))[0]
TM = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=.6'
UP = 'scale=1080:1920:flags=lanczos'
# first 0.2 s of the typing clip shows my name on the laptop: cover the screen with the same clip's screen at 0.5 s
HIDE = "split[a][b];[b]trim=0.5:0.54,setpts=0,crop=364:320:0:352[p];[a][p]overlay=0:352:enable='lt(t,0.2)':eof_action=repeat,"
shutil.rmtree('clips', ignore_errors=True)
SRC = { # name: file, filter, start, seconds. desk skips my face (0-1, 16-21 s) my name on the laptop (5.2-9.45, 13-14.2 s) and the chat list (after 24.6 s); cow skips strangers' faces (0.7-2.4 s)
  'desk': ('IMG_8906',UP,1,14.8), 'lap': ('IMG_8906','crop=531:944:0:250,'+UP,1,14.8),
  'type': ('IMG_8906',HIDE+UP,21,3.2), 'keys': ('IMG_8906',HIDE+'crop=531:944:189:336,'+UP,21,3.2),
  'note': ('IMG_8870',TM+',scale=1080:1920',0,3.8), 'page': ('IMG_8870',TM+',crop=iw*.68:ih*.68:iw*.16:ih*.3,'+UP,0,3.8),
  'cow': ('IMG_8871',TM+',scale=1080:1920',2.4,1.35)}
def ex(x):
    n,(k,vf,a,d) = x; os.makedirs(f'clips/raw/{n}'); sp.run(['ffmpeg','-v','error','-y','-ss',str(a),'-i',f(k),'-t',str(d),'-vf','fps=60,'+vf,'-q:v','2',f'clips/raw/{n}/%04d.jpg'], check=True)
from concurrent.futures import ThreadPoolExecutor
list(ThreadPoolExecutor(3).map(ex, SRC.items()))
T1, T2, T3 = (.05,.47), (1.3,1.5), (2.6,3.03)  # typing bursts, slowed down
def ty(s, w, src='type'):
    n = round(s*30); b = [[T1,T3],[T3,T1],[T3,T2,T1],[T1,T2,T3]][w]; return [(src,*x, n//len(b) + (i < n % len(b))) for i, x in enumerate(b)]
K = lambda s, w: ty(s, w, 'keys')
D = lambda a, s, src='desk': [(src, a-1, a-1+s, round(s*30))]
L = lambda a, s: D(a, s, 'lap')
N = lambda w, s, src='note': [(src, *[(1.25,2.2),(2.6,3.5),(1.2,1.85),(1.9,2.4)][w], round(s*30))]
P = lambda w, s: N(w, s, 'page')
C = lambda s: [('cow', .1, 1.25, round(s*30))]
R = { # background shots; seconds match scene.js
  '01-dsa-or-ai': K(2,0) + D(1.1,2.5) + L(9.5,2.5) + C(2) + ty(2.5,1),
  '02-five-second': ty(2,2) + D(2.2,2.5) + P(0,2.5) + K(2,1) + L(10.1,2.5),
  '03-think-on-paper': P(0,2) + D(9.5,2.5) + N(1,3.5) + P(2,2) + ty(2,0),
  '04-ten-minutes': C(2) + P(1,2.5) + K(2.5,3) + N(0,2.5) + D(1.6,2),
  '05-speak-better': ty(2,1) + D(10.2,2.5) + C(4) + L(9.6,2) + K(2,0),
  '06-phone-away': C(2) + L(9.5,2.5) + N(1,2.5) + D(1.1,3) + ty(2,2),
  '07-night-question': P(1,2) + D(2.2,2.5) + N(0,2.5) + L(9.9,3) + K(2,1),
  '08-never-ready': D(9.5,2) + K(2,0) + L(9.6,2.5) + ty(2.5,1) + P(0,2),
  '09-two-notebooks': N(0,2.5) + K(2,2) + P(2,2.5) + L(9.5,2.5) + ty(2.5,0),
  '10-walk-and-think': ty(2,3) + D(1.6,2.5) + C(2.5) + P(0,2) + K(2,1),
  '11-study-partner': C(2) + D(10.2,2.5) + ty(2,1) + P(1,2) + L(9.45,3.5),
  '12-focus-target': K(2,1) + D(1.1,2) + N(0,2) + P(1,2) + L(9.45,3.5),
  '13-thirty-days': L(9.5,2) + D(2.2,2.5) + P(0,2.5) + C(2.5) + ty(2,3),
  '14-habit-stack': ty(2,0) + L(10.1,2) + P(0,2.5) + K(2,3) + D(9.5,3),
  '15-after-rejection': D(1.6,2) + [('lap',8.5,10.6,120), ('note',1.25,2.4,150)],
  '16-notebook-not-reels': K(2,2) + D(10.2,2.5) + P(2,2) + N(1,2.5) + ty(2,3)}
for r, segs in R.items():
    os.makedirs(f'clips/{r}/bg'); n = 0
    for s, a, b, k in segs:
        if s in ('desk','lap'): assert b+1 <= 5.15 or (a+1 >= 9.449 and b+1 <= 12.95), (r, a+1, b+1)
        for i in range(k): n += 1; os.link(f'clips/raw/{s}/{int((a+(b-a)*i/k)*60)+1:04d}.jpg', f'clips/{r}/bg/{n:04d}.jpg')
    print(r, n)
# stickers: official video thumbnails, credited on screen
TH = dict(five='opoTe467H7g', paper='BDde5vwj83E', speak='BgeNDG5jD60', night='n6HRyFh0R94', brain='5KZr_rutFzg', books='GAYkneB2ZXo', cal='Wy7lsdvmWpk', partner='kaY5oXP4Xfk', reset='xeqTobW27yk')
def th(x):
    sp.run(['curl','-sf','--retry','3','-o',f'clips/raw/{x[0]}.jpg',f'https://i.ytimg.com/vi/{x[1]}/maxresdefault.jpg'], check=True)
    sp.run(['ffmpeg','-v','error','-y','-i',f'clips/raw/{x[0]}.jpg','-vf','scale=1280:720',f'clips/{x[0]}.png'], check=True)
list(ThreadPoolExecutor(4).map(th, TH.items()))
shutil.copy('../day-19/clips/page.png', 'clips/')
