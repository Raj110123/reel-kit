#!/bin/bash
# bash build-caption.sh v1   6 s, hook + "Read the caption"
cd "$(dirname "$0")"; export REEL=five-caption; mkdir -p parts; python3 clips.py caption
for i in 0 1 2; do node render.js $((i*60)) $((i*60+60)) parts/c$i.mp4 & done; wait
printf "file 'c%s.mp4'\n" 0 1 2 > parts/c.txt
ffmpeg -v error -y -f concat -i parts/c.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 6 -movflags +faststart five-caption-$1.mp4
