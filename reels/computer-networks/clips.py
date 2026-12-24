# python3 clips.py <uploads folder>   builds clips/bg (one frame per video frame) and copies the screenshots
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: glob.glob(f'{U}/*{k}*')[0]
HDR = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,scale=1080:1920,eq=saturation=.6'
UP = 'scale=1080:1920:flags=lanczos'
shutil.rmtree('clips', ignore_errors=True); os.makedirs('clips/bg')
SRC = {'type': ('IMG_8906', UP, 21, 3.2, 30), 'desk': ('IMG_8906', UP, 14, 2, 30), 'note': ('IMG_8870', HDR, 0, 9, 60), 'cow': ('IMG_8871', HDR, 0, 9, 60)}  # file, filter, start, length, fps
ps = []
for n, (k, vf, a, d, r) in SRC.items():
    os.makedirs(f'clips/raw/{n}'); ps.append(sp.Popen(['ffmpeg','-v','error','-y','-ss',str(a),'-i',f(k),'-t',str(d),'-vf',f'fps={r},{vf}','-q:v','2',f'clips/raw/{n}/%04d.jpg']))
assert not any([p.wait() for p in ps])
n = 0
for name, a, b, k in [('type',.05,.47,26), ('type',1.3,1.5,12), ('type',2.6,2.86,13), ('note',1.55,2.35,48), ('desk',0,1.5,45), ('cow',2.8,3.7,54), ('type',1.3,1.5,12), ('type',2.6,3.03,30)]:
    r = SRC[name][4]; have = len(os.listdir(f'clips/raw/{name}'))
    for i in range(k): n += 1; os.link(f'clips/raw/{name}/{min(have, int((a + (b - a) * i / k) * r) + 1):04d}.jpg', f'clips/bg/{n:04d}.jpg')
for o, k in [('ask','d8ee2233'), ('score','f92ae1b5'), ('table','e6066869')]: shutil.copy(f(k), f'clips/{o}.png')
print(n)
