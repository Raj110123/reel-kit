#!/bin/bash
# bash build.sh v1   18.6 s, rendered in 3 parts
cd "$(dirname "$0")"; export REEL=habits-2027; rm -rf parts; mkdir -p parts
for i in 0 1 2; do node render.js $((i*186)) $((i*186+186)) parts/$i.mp4 & done; wait
printf "file '%s.mp4'\n" 0 1 2 > parts/l.txt
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 18.6 -movflags +faststart habits-2027-$1.mp4
