#!/bin/bash
# bash build.sh v1
cd "$(dirname "$0")"; export REEL=my-marks; mkdir -p parts
node render.js 0 600 parts/v.mp4 && ffmpeg -v error -y -i parts/v.mp4 -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 20 -movflags +faststart my-marks-$1.mp4
