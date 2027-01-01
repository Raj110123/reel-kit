#!/bin/bash
# bash build.sh v1   6 s. Needs clips/post.png and clips/views.png, and the writing clip from ../read-caption
cd "$(dirname "$0")"; export REEL=reddit-dsa; mkdir -p parts clips/$REEL/bg
python3 - <<'P'
from PIL import Image
for i in range(180):
    s=1+119*i/180; a=int(s); f=lambda n:Image.open(f'../read-caption/clips/mistakes/bg/{n:04d}.jpg').convert('RGB')
    Image.blend(f(a),f(a+1),s-a).save(f'clips/reddit-dsa/bg/{i+1:04d}.jpg',quality=94)
P
for i in 0 1 2; do node render.js $((i*60)) $((i*60+60)) parts/$i.mp4 & done; wait
printf "file '%s.mp4'\n" 0 1 2 > parts/l.txt
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 6 -movflags +faststart reddit-dsa-$1.mp4
