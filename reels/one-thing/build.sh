#!/bin/bash
# bash build.sh v1
cd "$(dirname "$0")"; export REEL=one-thing; mkdir -p parts
node render.js 0 132 parts/v.mp4 && ffmpeg -v error -y -i parts/v.mp4 -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4.4 -movflags +faststart one-thing-$1.mp4
