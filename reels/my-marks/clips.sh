#!/bin/bash
# bash clips.sh <uploads folder>   co-working clip from 1 s, slowed a little, 8 s. The laptop screen shows my name, so only the screen is blurred
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/my-marks/bg
python3 -c "
from PIL import Image, ImageDraw, ImageFilter
m = Image.new('L', (1080, 1920)); ImageDraw.Draw(m).polygon([(78,572),(532,704),(514,996),(66,956)], fill=255)
m.filter(ImageFilter.GaussianBlur(4)).save('clips/mask.png')"
ffmpeg -v error -y -ss 1 -t 7 -i "$1"/f777d98c* -loop 1 -i clips/mask.png -filter_complex "[0]scale=1080:1920:flags=lanczos,setpts=PTS*1.24,fps=30,format=gbrp,split[a][b];[b]gblur=sigma=22[c];[1]format=gbrp[m];[a][c][m]maskedmerge" -frames:v 240 -q:v 2 clips/my-marks/bg/%04d.jpg
