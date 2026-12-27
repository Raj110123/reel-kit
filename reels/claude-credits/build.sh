#!/bin/bash
# bash build.sh v1   builds both reels
cd "$(dirname "$0")"; rm -rf parts; mkdir -p parts
one() { for i in 0 1; do REEL=$1 node render.js $((i*$2/2)) $((i*$2/2+$2/2)) parts/$1-$i.mp4 & echo "file $1-$i.mp4" >> parts/$1.txt; done; wait
ffmpeg -v error -y -f concat -i parts/$1.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t $(($2/30)) -movflags +faststart $1-$3.mp4; }
one your-20s 120 $1 & one we-panic 150 $1 & wait
