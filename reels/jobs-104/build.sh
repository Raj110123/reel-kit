#!/bin/bash
# bash build.sh v1   4 s loop. Needs clips/apps.png and ../fourteen/clips/raw/desk
cd "$(dirname "$0")"; export REEL=jobs-104; mkdir -p parts clips/$REEL/bg
python3 - <<'P'
from PIL import Image
f=lambda n:Image.open(f'../fourteen/clips/raw/desk/{n:04d}.jpg').convert('RGB')
for i in range(120):  # forward then back: no jump when it loops. Only frames 561 to 611: nothing private on the laptop
    s=561+50*(i if i<60 else 120-i)/60; a=int(s); im=f(a)
    if s-a>.02: im=Image.blend(im,f(a+1),s-a)
    im.save(f'clips/jobs-104/bg/{i+1:04d}.jpg',quality=94)
P
for i in 0 1 2; do node render.js $((i*40)) $((i*40+40)) parts/$i.mp4 & done; wait
printf "file '%s.mp4'\n" 0 1 2 > parts/l.txt
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart jobs-104-$1.mp4
