#!/bin/bash
# bash clips.sh <uploads folder>   home clip with my username blurred in the terminal; portfolio scroll
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/day-20/bg clips/day-20/video
ffmpeg -v error -y -ss 12 -i "$1"/*IMG_8978* -filter_complex "[0]fps=30,scale=1080:1920,split[a][b];[b]crop=330:100:470:1340,boxblur=18:3[c];[a][c]overlay=470:1340" -frames:v 150 -q:v 2 clips/day-20/bg/%04d.jpg
python3 portfolio.py "$1"
