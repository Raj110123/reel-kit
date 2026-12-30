#!/bin/bash
# bash clips.sh <uploads folder>   shots in story order, 507 frames. Swap a line here when new clips arrive
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/habits-2027/bg clips/raw; U="$1"
TM='zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p'
UP='scale=1080:1920:flags=lanczos'
cut() { ffmpeg -v error -y -ss $3 -i "$U"/*$2* -vf "$4" -frames:v $5 -q:v 2 clips/raw/$1-%04d.jpg; }  # name clip start filter frames
cut a IMG_8840 0 "fps=30,$TM,eq=saturation=1.05,$UP" 189 &                                               # pen: hook, tip 1, ending
cut c IMG_8870 1.25 "setpts=PTS*2.5,fps=30,$TM,eq=saturation=.6,crop=iw*.68:ih*.68:iw*.16:ih*.3,$UP" 84 & # tip 2
cut f IMG_8870 2.6 "setpts=PTS*2.2,fps=30,$TM,eq=saturation=.6,$UP" 78 &                                 # tip 5
cut e IMG_8871 2.45 "setpts=PTS*2.1,fps=30,$TM,eq=saturation=.6,$UP" 78 &                                # tip 4, starts after the strangers' faces
python3 -c "
from PIL import Image, ImageDraw, ImageFilter
m = Image.new('L', (1080, 1920)); ImageDraw.Draw(m).polygon([(0,608),(1080,455),(1080,1500),(1030,1575),(0,1400)], fill=255)
m.filter(ImageFilter.GaussianBlur(4)).save('clips/mask.png')"
# tip 3: home desk, laptop screen blurred because it shows my username
ffmpeg -v error -y -ss 14 -i "$U"/*IMG_8978* -loop 1 -i clips/mask.png -filter_complex "[0]fps=30,scale=1080:1920,format=gbrp,split[a][b];[b]gblur=sigma=11[c];[1]format=gbrp[m];[a][c][m]maskedmerge" -frames:v 78 -q:v 2 clips/raw/d-%04d.jpg &
wait
ffmpeg -v error -y -i "$U"/d8275a9b* -vf "crop=1056:452:64:855" clips/cal.png
python3 - <<'P'
import glob, os
f = {k: sorted(glob.glob(f'clips/raw/{k}-*.jpg')) for k in 'acdef'}; print({k: len(v) for k, v in f.items()})
for i, x in enumerate(f['a'][:144] + f['c'] + f['d'] + f['e'] + f['f'] + f['a'][144:]): os.link(x, f'clips/habits-2027/bg/{i+1:04d}.jpg')
P
