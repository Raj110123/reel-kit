# python3 clips.py <uploads folder>   builds clips/bg (one frame per video frame) and copies the screenshots
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: glob.glob(f'{U}/*{k}*')[0]
HDR = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,scale=1080:1920,eq=saturation=.6'
UP = 'scale=1080:1920:flags=lanczos'
# first 0.2 s of the typing clip shows my name on the laptop: cover the screen with the same clip's screen at 0.5 s
HIDE = "split[a][b];[b]trim=0.5:0.54,setpts=0,crop=364:320:0:352[p];[a][p]overlay=0:352:enable='lt(t,0.2)':eof_action=repeat,"
shutil.rmtree('clips', ignore_errors=True); os.makedirs('clips/bg')
SRC = {'type': ('IMG_8906', HIDE+UP, 21, 3.2, 30), 'desk': ('IMG_8906', UP, 9.45, 3.5, 30), 'note': ('IMG_8870', HDR, 0, 9, 60)}  # file, filter, start, length, fps
ps = []
for n, (k, vf, a, d, r) in SRC.items():
    os.makedirs(f'clips/raw/{n}'); ps.append(sp.Popen(['ffmpeg','-v','error','-y','-ss',str(a),'-i',f(k),'-t',str(d),'-vf',f'fps={r},{vf}','-q:v','2',f'clips/raw/{n}/%04d.jpg']))
assert not any([p.wait() for p in ps])
n = 0
for name, a, b, k in [('type',.05,.47,30), ('type',2.6,3.03,24), ('note',1.25,2.5,99), ('desk',1,3.4,72), ('desk',0,3.4,102)]:
    r = SRC[name][4]; have = len(os.listdir(f'clips/raw/{name}'))
    for i in range(k): n += 1; os.link(f'clips/raw/{name}/{min(have, int((a + (b - a) * i / k) * r) + 1):04d}.jpg', f'clips/bg/{n:04d}.jpg')
for o, k in [('ask','d8ee2233'), ('score','f92ae1b5'), ('table','e6066869')]: shutil.copy(f(k), f'clips/{o}.png')
print(n)
