#!/bin/bash
# bash build.sh v1
cd "$(dirname "$0")"; export REEL=day-21; rm -rf parts; mkdir -p parts
for i in 0 1 2 3 4; do node render.js $((i*57)) $((i*57+57)) parts/p$i.mp4 & echo "file p$i.mp4" >> parts/l.txt; done; wait
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 9.5 -movflags +faststart day-21-$1.mp4
