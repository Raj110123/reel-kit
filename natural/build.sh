#!/bin/bash
# bash build.sh <seconds> <output name>    e.g. bash build.sh 16.2 my-reel-v1
cd "$(dirname "$0")"; D=${1:?seconds}; O=${2:?name}; N=$(python3 -c "print(round($D*30))"); mkdir -p parts; pids=()
for i in 0 1 2 3; do node render.js $((i*N/4)) $(((i+1)*N/4)) parts/$i.mp4 & pids+=($!); done
ffmpeg -v error -y -f lavfi -i anullsrc=r=44100:cl=stereo -t $D sfx.wav & pids+=($!); for p in "${pids[@]}"; do wait $p || exit 1; done
for i in 0 1 2 3; do echo "file '$i.mp4'"; done > parts/list.txt
ffmpeg -v error -y -f concat -safe 0 -i parts/list.txt -i sfx.wav -c:v copy -c:a aac -b:a 192k -t $D -movflags +faststart $O.mp4
