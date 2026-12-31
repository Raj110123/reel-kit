#!/bin/bash
# bash build-tiers.sh v1   the 4 s tier list, same home desk frames as build-short.sh (run that first)
cd "$(dirname "$0")"; export REEL=prep-tiers; mkdir -p parts; ln -sfn dsa-short clips/prep-tiers
node render.js 0 60 parts/t0.mp4 & node render.js 60 120 parts/t1.mp4 & wait
printf "file '%s.mp4'\n" t0 t1 > parts/t.txt
ffmpeg -v error -y -f concat -i parts/t.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart prep-tiers-$1.mp4
