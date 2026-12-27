#!/bin/bash
# bash build.sh v1
cd "$(dirname "$0")"; export REEL=credits-time; rm -rf parts; mkdir -p parts
for i in 0 1 2; do node render.js $((i*40)) $((i*40+40)) parts/p$i.mp4 & echo "file p$i.mp4" >> parts/l.txt; done; wait
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart credits-time-$1.mp4
