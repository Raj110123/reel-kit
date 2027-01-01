#!/bin/bash
# bash build-truth.sh 1 v1   placement truths series, 7 s a part
cd "$(dirname "$0")"; export REEL=truth-$1; mkdir -p parts; python3 clips.py $REEL
for i in 0 1 2; do node render.js $((i*70)) $((i*70+70)) parts/t$i.mp4 & done; wait
printf "file 't%s.mp4'\n" 0 1 2 > parts/t.txt
ffmpeg -v error -y -f concat -i parts/t.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 7 -movflags +faststart placement-truths-$1-$2.mp4
