# python3 clips.py <uploads folder>   builds clips/bg (one frame per video frame) and the stickers
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: sorted(glob.glob(f'{U}/*{k}*'))[0]
HDR = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=.6'
# first 0.2 s of the typing clip shows my name on the laptop: cover the screen with the same clip's screen at 0.5 s
HIDE = "split[a][b];[b]trim=0.5:0.54,setpts=0,crop=364:320:0:352[p];[a][p]overlay=0:352:enable='lt(t,0.2)':eof_action=repeat,"
shutil.rmtree('clips', ignore_errors=True); os.makedirs('clips/bg'); os.makedirs('clips/raw')
ps = []; run = lambda *a: ps.append(sp.Popen(['ffmpeg','-v','error','-y',*a]))
# desk clip. Skips my name on the laptop (5.2-9.45, 13-14.2 s), 0-1 s and 16-21 s (side of my face) and everything after 24.6 s (chat list on screen). None = typing or notebook, filled in below
n = 1
for a, k in [(None, 30), (2.2, 75), (10.2, 75), (None, 66), (9.5, 75), (2.6, 60)]:
    if a is not None: run('-ss',str(a),'-i',f('IMG_8906'),'-vf','fps=30,scale=1080:1920:flags=lanczos','-frames:v',str(k),'-start_number',str(n),'-q:v','2','clips/bg/%04d.jpg')
    n += k
run('-ss','21','-i',f('IMG_8906'),'-vf','fps=30,'+HIDE+'scale=1080:1920:flags=lanczos','-t','3.2','-q:v','2','clips/raw/t%04d.jpg')
run('-i',f('IMG_8870'),'-t','2.6','-vf',f'fps=60,{HDR},scale=1080:1920','-q:v','2','clips/raw/n%04d.jpg')
for o, fr, vf in [('page',49,'crop=790:330:245:480,colorlevels=rimax=.72:gimax=.80:bimax=.94'), ('strong',169,'crop=640:395:64:770')]:
    run('-i',f('IMG_8909'),'-vf',f"fps=30,select='eq(n,{fr-1})',{HDR},{vf}",'-frames:v','1',f'clips/{o}.png')
for o, k in [('course','7131d5f4'), ('sheet','4560948a'), ('leet','e81f2a77')]: run('-i',f(k),'-frames:v','1',f'clips/{o}.png')
assert not any([p.wait() for p in ps])
def fill(n, kind, r, bursts):  # (start s, end s, frames), slowed down
    for a, b, k in bursts:
        for i in range(k): os.link(f'clips/raw/{kind}{int((a + (b - a) * i / k) * r) + 1:04d}.jpg', f'clips/bg/{n:04d}.jpg'); n += 1
fill(1, 't', 30, [(.05,.47,30)]); fill(181, 'n', 60, [(1.25,2.31,66)])
print(len(os.listdir('clips/bg')))
