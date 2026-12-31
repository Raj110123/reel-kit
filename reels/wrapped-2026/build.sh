#!/bin/bash
# bash build.sh <uploads folder> v1   6 s. Home desk clip, laptop screen blurred, graded darker like night
cd "$(dirname "$0")"; export REEL=wrapped-2026; mkdir -p parts clips/$REEL/bg
ffmpeg -v error -y -ss 16 -i "$1"/*IMG_8978* -loop 1 -i clips/mask.png -filter_complex "[0]fps=30,scale=1080:1920,format=gbrp,split[a][b];[b]gblur=sigma=16[c];[1]format=gbrp[m];[a][c][m]maskedmerge,colorlevels=romax=.62:gomax=.58:bomax=.6" -frames:v 180 -q:v 2 clips/$REEL/bg/%04d.jpg
for i in 0 1 2; do node render.js $((i*60)) $((i*60+60)) parts/$i.mp4 & done; wait
printf "file '%s.mp4'\n" 0 1 2 > parts/l.txt
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 6 -movflags +faststart wrapped-2026-$2.mp4
