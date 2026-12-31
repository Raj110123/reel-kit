#!/bin/bash
# bash build-short.sh v1   the one-page 4 s version (run clips.sh first)
cd "$(dirname "$0")"; export REEL=habits-short; mkdir -p parts; ln -sfn habits-2027 clips/habits-short
node render.js 0 60 parts/s0.mp4 & node render.js 60 120 parts/s1.mp4 & wait
printf "file '%s.mp4'\n" s0 s1 > parts/s.txt
ffmpeg -v error -y -f concat -i parts/s.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart habits-one-page-$1.mp4
