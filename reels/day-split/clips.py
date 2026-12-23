# python3 clips.py <uploads folder>   builds clips/bg and clips/video, one frame per video frame
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: glob.glob(f'{U}/*{k}*')[0]
HDR = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,scale=1080:1920,eq=saturation=.6'
shutil.rmtree('clips', ignore_errors=True)
SRC = { # name: file, filter, stop at (s)
  'hand': ('IMG_8869', HDR, 9), 'note': ('IMG_8870', HDR, 9), 'cow': ('IMG_8871', HDR, 9),
  'store': ('13-54-50_1.mp4', 'crop=588:1045:0:75,scale=1080:1920:flags=lanczos', 12),  # stops before checkout
  'git': ('19-45-49', 'crop=1320:2346:0:210,scale=1080:1920', 9), 'insta': ('19-42-33', 'crop=1320:2346:0:210,scale=1080:1920', 9)}
ps = []
for n, (k, vf, end) in SRC.items():
    os.makedirs(f'clips/raw/{n}'); ps.append(sp.Popen(['ffmpeg','-v','error','-y','-i',f(k),'-t',str(end),'-vf','fps=60,'+vf,'-q:v','2',f'clips/raw/{n}/%04d.jpg']))
assert not any([p.wait() for p in ps])
def fill(out, segs):
    os.makedirs(f'clips/{out}'); n = 0
    for name, a, b, frames in segs:
        have = len(os.listdir(f'clips/raw/{name}'))
        for i in range(frames):
            n += 1; k = min(have, int((a + (b - a) * i / frames) * 60) + 1); os.link(f'clips/raw/{name}/{k:04d}.jpg', f'clips/{out}/{n:04d}.jpg')
    print(out, n)
fill('bg', [('note',1.25,2.3,75), ('note',2.6,3.6,60), ('cow',2.9,3.7,48), ('hand',0,.683,48), ('insta',4.0,4.9,48), ('cow',0,.45,27), ('cow',2.5,2.85,21)])
fill('video', [('git',2.5,2.51,135), ('git',2.5,3.7,48), ('store',2,3.6,48), ('store',1,1.01,96)])
# stills: LeetCode card, and the two lower parts of the split screen
for src, vf, o in [(f('df8f4054'), 'crop=1224:648:48:178', 'leet'), ('clips/raw/git/0151.jpg', 'null', 'gitstill'), ('clips/raw/store/0061.jpg', 'null', 'storestill')]:
    sp.run(['ffmpeg','-v','error','-y','-i',src,'-vf',vf,'-frames:v','1',f'clips/{o}.png'], check=True)
