# python3 clips.py <uploads folder>   builds clips/bg, clips/video (one frame per video frame) and clips/track.png
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: glob.glob(f'{U}/*{k}*')[0]
HDR = 'zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,scale=1080:1920,eq=saturation=.6'
shutil.rmtree('clips', ignore_errors=True)
def ext(name, src, vf, end):
    os.makedirs(f'clips/raw/{name}'); sp.run(['ffmpeg','-v','error','-y','-i',src,'-t',str(end),'-vf','fps=60,'+vf,'-q:v','2',f'clips/raw/{name}/%04d.jpg'], check=True)
ext('hand', f('IMG_8869'), HDR, 9); ext('note', f('IMG_8870'), HDR, 9); ext('cow', f('IMG_8871'), HDR, 9)
# below the status bar, above the address bar, and stopped before checkout (name, email, address, phone)
ext('store', f('*50_1.mp4'), 'crop=588:1045:0:75,scale=1080:1920:flags=lanczos', 17.2)
def fill(out, segs):
    os.makedirs(f'clips/{out}'); n = 0
    for name, a, b, frames in segs:
        have = len(os.listdir(f'clips/raw/{name}'))
        for i in range(frames):
            n += 1; k = min(have, int((a + (b - a) * i / frames) * 60) + 1); os.link(f'clips/raw/{name}/{k:04d}.jpg', f'clips/{out}/{n:04d}.jpg')
    print(out, n)
fill('bg', [('cow',2.83,3.71,60), ('store',1.2,3.7,75), ('hand',0,.683,41), ('note',0,.32,19), ('note',.75,1.65,60),
            ('note',2.65,4.0,90), ('note',1.65,2.65,75), ('store',9.6,10.6,60), ('cow',0,.45,28), ('cow',2.35,2.83,32)])
fill('video', [('store',4.9,6.9,60), ('store',1,1.01,285), ('store',15.5,17.1,75), ('store',1,1.01,120)])
# tracking page: map blurred (it shows my area); the crop in scene.js stops above the tracking ID
sp.run(['ffmpeg','-v','error','-y','-ss','13.5','-i',f('*50_1.mov'),'-frames:v','1','-filter_complex',
  'scale=921:-2,split[a][b];[b]crop=694:546:110:563,boxblur=22:3[m];[a][m]overlay=110:563,crop=921:1000:0:326','clips/track.png'], check=True)
