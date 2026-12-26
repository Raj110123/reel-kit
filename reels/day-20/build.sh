#!/bin/bash
# bash build.sh v1
cd "$(dirname "$0")"; export REEL=day-20; mkdir -p parts
node render.js 0 225 parts/v.mp4 && ffmpeg -v error -y -i parts/v.mp4 -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 7.5 -movflags +faststart day-20-$1.mp4
