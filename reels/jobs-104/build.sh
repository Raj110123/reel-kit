#!/bin/bash
# bash build.sh jobs-104 4 v1   or   bash build.sh jobs-caption 6 v1   (reel, seconds, version). Needs clips/apps.png and ../fourteen/clips/raw/desk
cd "$(dirname "$0")"; export REEL=$1 N=$(python3 -c "print(round($2*30))"); mkdir -p parts clips/$REEL/bg
python3 - <<'P'
import os
from PIL import Image
R=os.environ['REEL']; N=int(os.environ['N']); H=N/2; A=611-int(H*5/6)
f=lambda n:Image.open(f'../fourteen/clips/raw/desk/{n:04d}.jpg').convert('RGB')
for i in range(N):  # forward then back: no jump when it loops. Only frames up to 611: nothing private on the laptop
    s=A+(611-A)*(i if i<H else N-i)/H; a=int(s); im=f(a)
    if s-a>.02: im=Image.blend(im,f(a+1),s-a)
    im.save(f'clips/{R}/bg/{i+1:04d}.jpg',quality=94)
P
K=$((N/3)); for i in 0 1 2; do node render.js $((i*K)) $((i*K+K)) parts/$i.mp4 & done; wait
printf "file '%s.mp4'\n" 0 1 2 > parts/l.txt
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t $2 -movflags +faststart $1-$3.mp4
