# python3 clips.py <uploads folder>   builds clips/bg (one frame per video frame) and the dashboard stickers
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: glob.glob(f'{U}/*{k}*')[0]
HDR = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=.6'
shutil.rmtree('clips', ignore_errors=True); os.makedirs('clips/bg')
# desk clip. Skips 16-21 s (side of my face) and everything after 24.6 s (chat list on screen)
SEG = [(0, 60), (5, 54), (8, 60), (10, 48), (14, 60), (12.3, 36), (0, 42)]
n = 1; ps = []
for a, k in SEG:
    if not a: n += k; continue  # typing, filled in below
    ps.append(sp.Popen(['ffmpeg','-v','error','-y','-ss',str(a),'-i',f('IMG_8906'),'-vf','fps=30,scale=1080:1920:flags=lanczos','-frames:v',str(k),'-start_number',str(n),'-q:v','2','clips/bg/%04d.jpg'])); n += k
# sharp frames of the project page: frame number at 30 fps, crop
for o, fr, crop in [('solved',153,'890:215:105:545'), ('page',49,'790:330:245:480,colorlevels=rimax=.72:gimax=.80:bimax=.94'), ('strong',169,'640:395:64:770'), ('weak',221,'757:450:219:620')]:
    ps.append(sp.Popen(['ffmpeg','-v','error','-y','-i',f('IMG_8909'),'-vf',f"fps=30,select='eq(n,{fr-1})',{HDR},crop={crop}",'-frames:v','1',f'clips/{o}.png']))
os.makedirs('clips/raw'); sp.run(['ffmpeg','-v','error','-y','-ss','21','-i',f('IMG_8906'),'-vf','fps=30,scale=1080:1920:flags=lanczos','-t','3.2','-q:v','2','clips/raw/%04d.jpg'], check=True)
def typing(n, bursts):  # (start s, end s, frames): the typing comes in short bursts, played at about half speed
    for a, b, k in bursts:
        for i in range(k): os.link(f'clips/raw/{int((a - 21 + (b - a) * i / k) * 30) + 1:04d}.jpg', f'clips/bg/{n + i:04d}.jpg')
        n += k
typing(1, [(21.05,21.47,26), (22.3,22.5,12), (23.6,24.03,22)]); typing(319, [(22.3,22.5,12), (23.6,24.03,30)])
assert not any([p.wait() for p in ps]); print(len(os.listdir('clips/bg')), 'of', n - 1)
