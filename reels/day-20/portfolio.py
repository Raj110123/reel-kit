# python3 portfolio.py <uploads folder>   portfolio scroll that glides to a stop on Hiring Agent and holds there. No web address, BLACK store or my details
import glob, os, shutil, subprocess as sp, sys, tempfile
from PIL import Image
f = glob.glob(sys.argv[1] + '/*ScreenRecording_12-26*')[0]; out = 'clips/day-20/video'
shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
with tempfile.TemporaryDirectory() as d:
    sp.run(['ffmpeg','-v','error','-t','5.1','-i',f,'-vf','fps=60,crop=1320:1760:0:260','-q:v','2',d+'/%04d.jpg'], check=True)
    for n in range(225):
        k = min(1, n / 147); u = min(1, max(0, (n - 123) / 42)); y = round(340 * u * u * (3 - 2 * u))
        Image.open(f'{d}/{round(30 + 270 * k):04d}.jpg').crop((0, y, 1320, y + 1400)).resize((1000, 1061), Image.LANCZOS).save(f'{out}/{n+1:04d}.jpg', quality=94)
