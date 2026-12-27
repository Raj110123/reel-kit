#!/bin/bash
# bash clips.sh <uploads folder>   home desk clip, real speed. The laptop screen shows my username, so only the screen is blurred
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/your-20s/bg clips/we-panic/bg
python3 -c "
from PIL import Image, ImageDraw, ImageFilter
m = Image.new('L', (1080, 1920)); ImageDraw.Draw(m).polygon([(0,608),(1080,455),(1080,1500),(1030,1575),(0,1400)], fill=255)
m.filter(ImageFilter.GaussianBlur(4)).save('clips/mask.png')"
cut() { ffmpeg -v error -y -ss $2 -i "$U"/*IMG_8978* -loop 1 -i clips/mask.png -filter_complex "[0]fps=30,scale=1080:1920,format=gbrp,split[a][b];[b]gblur=sigma=11[c];[1]format=gbrp[m];[a][c][m]maskedmerge" -frames:v $3 -q:v 2 clips/$1/bg/%04d.jpg; }
U="$1"; cut your-20s 1 120 & cut we-panic 14 150 & wait
