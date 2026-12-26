#!/bin/bash
# bash build.sh v2   (npm i --no-save @fontsource/barlow-condensed in natural/ first)
cd "$(dirname "$0")"; export REEL=my-marks; rm -rf parts; mkdir -p parts
for i in 0 1 2 3; do node render.js $((i*135)) $((i*135+135)) parts/p$i.mp4 & echo "file p$i.mp4" >> parts/l.txt; done; wait
ffmpeg -v error -y -f concat -i parts/l.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 18 -movflags +faststart my-marks-$1.mp4
