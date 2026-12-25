#!/bin/bash
# bash build.sh v1
cd "$(dirname "$0")"; export REEL=study-hours; mkdir -p parts
node render.js 0 180 parts/v.mp4 && ffmpeg -v error -y -i parts/v.mp4 -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 6 -movflags +faststart study-hours-$1.mp4
