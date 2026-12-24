# python3 clips.py <uploads folder>   builds clips/bg (one frame per video frame) and the stickers
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: sorted(glob.glob(f'{U}/*{k}*'))[0]
HDR = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=.6'
WHITE = 'colorlevels=rimax=.72:gimax=.80:bimax=.94'
shutil.rmtree('clips', ignore_errors=True); os.makedirs('clips/bg'); os.makedirs('clips/raw'); os.makedirs('clips/video')
# desk clip. Skips 16-21 s (side of my face) and everything after 24.6 s (chat list on screen)
SEG = [(0, 60), (5, 78), (8, 78), (12.3, 66), (13.6, 78)]
n = 1; ps = []; run = lambda *a: ps.append(sp.Popen(['ffmpeg','-v','error','-y',*a]))
for a, k in SEG:
    if a: run('-ss',str(a),'-i',f('IMG_8906'),'-vf','fps=30,scale=1080:1920:flags=lanczos','-frames:v',str(k),'-start_number',str(n),'-q:v','2','clips/bg/%04d.jpg')
    n += k
run('-ss','21','-i',f('IMG_8906'),'-vf','fps=30,scale=1080:1920:flags=lanczos','-t','3.2','-q:v','2','clips/raw/%04d.jpg')
for o, fr, vf in [('page',49,'crop=790:330:245:480,'+WHITE), ('links',49,'crop=790:220:245:812,'+WHITE)]:
    run('-i',f('IMG_8909'),'-vf',f"fps=30,select='eq(n,{fr-1})',{HDR},{vf}",'-frames:v','1',f'clips/{o}.png')
# my Instagram grid, slowed down: starts after the unposted draft has scrolled away
run('-ss','4','-i',f('19-42-33'),'-vf','crop=1320:2346:0:210,scale=1080:1920,setpts=2.4*PTS,fps=30','-frames:v','66','clips/raw/i%04d.jpg')
assert not any([p.wait() for p in ps])
n = 1
for a, b, k in [(21.05,21.47,32), (23.6,24.03,28)]:  # typing comes in short bursts, slowed down
    for i in range(k): os.link(f'clips/raw/{int((a - 21 + (b - a) * i / k) * 30) + 1:04d}.jpg', f'clips/bg/{n:04d}.jpg'); n += 1
ins = len(glob.glob('clips/raw/i*'))
for i in range(360): os.link(f'clips/raw/i{min(ins, max(1, i - 215)):04d}.jpg', f'clips/video/{i + 1:04d}.jpg')
print(len(os.listdir('clips/bg')), ins)
