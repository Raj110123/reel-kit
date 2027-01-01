#!/bin/bash
# bash build.sh v2   20 s. Run clips.py first
cd "$(dirname "$0")"; export REEL=five-things; mkdir -p parts; B=(0 150 300 450 600)
for i in 0 1 2 3; do node render.js ${B[i]} ${B[i+1]} parts/$i.mp4 & done; wait
printf "file '%s.mp4'\n" 0 1 2 3 > parts/l.txt
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 20 -movflags +faststart five-things-$1.mp4
