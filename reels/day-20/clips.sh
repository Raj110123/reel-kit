#!/bin/bash
# bash clips.sh <uploads folder>   home clip with my username blurred in the terminal; portfolio 0.5-4.9 s without the web address, the BLACK store or my details
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/day-20/bg clips/day-20/video
ffmpeg -v error -y -ss 12 -i "$1"/*IMG_8978* -filter_complex "[0]fps=30,scale=1080:1920,split[a][b];[b]crop=330:100:470:1340,boxblur=18:3[c];[a][c]overlay=470:1340" -frames:v 240 -q:v 2 clips/day-20/bg/%04d.jpg
ffmpeg -v error -y -ss 0.5 -t 4.4 -i "$1"/*ScreenRecording_12-26* -vf "setpts=PTS*5.5/4.4,fps=30,crop=1320:1400:0:260,scale=1000:-2" -q:v 2 clips/day-20/video/%04d.jpg
ffmpeg -v error -y -i "$1"/245beb8d* -vf "crop=950:275:0:450" clips/nums.png
