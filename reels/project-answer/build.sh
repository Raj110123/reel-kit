#!/bin/bash
# bash build.sh v1   4 s, one page. Background: 120 frames of ../fourteen/clips/raw/desk (0510 to 0629, half speed)
cd "$(dirname "$0")"; export REEL=project-answer; mkdir -p parts clips/$REEL/bg
for i in $(seq 1 120); do cp ../fourteen/clips/raw/desk/$(printf %04d $((509+i))).jpg clips/$REEL/bg/$(printf %04d $i).jpg; done
node render.js 0 60 parts/0.mp4 & node render.js 60 120 parts/1.mp4 & wait
printf "file '%s.mp4'\n" 0 1 > parts/l.txt
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart project-answer-$1.mp4
