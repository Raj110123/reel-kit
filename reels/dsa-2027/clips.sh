#!/bin/bash
# bash clips.sh <uploads folder>   372 frames: pen (hook, tip 1), home desk (tip 2), pen again (tip 3, so it loops)
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/dsa-2027/bg clips/raw; U="$1"
TM='zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=1.05'
python3 -c "
from PIL import Image, ImageDraw, ImageFilter
m = Image.new('L', (1080, 1920)); ImageDraw.Draw(m).polygon([(0,608),(1080,455),(1080,1500),(1030,1575),(0,1400)], fill=255)
m.filter(ImageFilter.GaussianBlur(4)).save('clips/mask.png')"
ffmpeg -v error -y -i "$U"/*IMG_8840* -vf "fps=30,$TM,scale=1080:1920" -frames:v 270 -q:v 2 clips/raw/a-%04d.jpg &
# laptop screen blurred because it shows my username
ffmpeg -v error -y -ss 20 -i "$U"/*IMG_8978* -loop 1 -i clips/mask.png -filter_complex "[0]fps=30,scale=1080:1920,format=gbrp,split[a][b];[b]gblur=sigma=11[c];[1]format=gbrp[m];[a][c][m]maskedmerge" -frames:v 102 -q:v 2 clips/raw/d-%04d.jpg &
wait
python3 - <<'P'
import glob, os
a, d = (sorted(glob.glob(f'clips/raw/{k}-*.jpg')) for k in 'ad'); print(len(a), len(d))
for i, x in enumerate(a[:174] + d + a[174:]): os.link(x, f'clips/dsa-2027/bg/{i+1:04d}.jpg')
P
