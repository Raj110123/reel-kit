# python3 clips.py <uploads folder>   builds clips/bg (one frame per video frame) and the email sticker
import glob, os, shutil, subprocess as sp, sys
U = sys.argv[1]; f = lambda k: sorted(glob.glob(f'{U}/*{k}*'))[0]
# first 0.2 s of the typing clip shows my name on the laptop: cover the screen with the same clip's screen at 0.5 s
HIDE = "split[a][b];[b]trim=0.5:0.54,setpts=0,crop=364:320:0:352[p];[a][p]overlay=0:352:enable='lt(t,0.2)':eof_action=repeat,"
shutil.rmtree('clips', ignore_errors=True); os.makedirs('clips/bg'); os.makedirs('clips/raw')
sp.run(['ffmpeg','-v','error','-y','-ss','21','-i',f('IMG_8906'),'-vf','fps=30,'+HIDE+'scale=1080:1920:flags=lanczos','-t','3.2','-q:v','2','clips/raw/%04d.jpg'], check=True)
# only the top of the email: the form link below it never reaches the clips folder
sp.run(['ffmpeg','-v','error','-y','-i',f('72bb33a1'),'-vf','crop=1320:760:0:358','-frames:v','1','clips/mail.png'], check=True)
n = 1
for a, b, k in [(.05,.47,31), (1.3,1.5,15), (2.6,3.03,34)]:  # typing bursts, slowed down
    for i in range(k): os.link(f'clips/raw/{int((a + (b - a) * i / k) * 30) + 1:04d}.jpg', f'clips/bg/{n:04d}.jpg'); n += 1
sp.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','color=black:s=1080x1920','-frames:v','1','clips/raw/black.jpg'], check=True)
for n in range(n, 151): os.link('clips/raw/black.jpg', f'clips/bg/{n:04d}.jpg')
print(len(os.listdir('clips/bg')))
