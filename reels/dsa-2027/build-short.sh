#!/bin/bash
# bash build-short.sh <uploads folder> v1   the one-page 4 s version, home desk clip with the laptop screen blurred (run clips.sh first)
cd "$(dirname "$0")"; export REEL=dsa-short; mkdir -p parts clips/dsa-short/bg
ffmpeg -v error -y -ss 5 -i "$1"/*IMG_8978* -loop 1 -i clips/mask.png -filter_complex "[0]fps=30,scale=1080:1920,format=gbrp,split[a][b];[b]gblur=sigma=11[c];[1]format=gbrp[m];[a][c][m]maskedmerge" -frames:v 120 -q:v 2 clips/dsa-short/bg/%04d.jpg
node render.js 0 60 parts/s0.mp4 & node render.js 60 120 parts/s1.mp4 & wait
printf "file '%s.mp4'\n" s0 s1 > parts/s.txt
ffmpeg -v error -y -f concat -i parts/s.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart dsa-one-page-$2.mp4
