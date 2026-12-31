#!/bin/bash
# bash build-mistakes.sh <uploads folder> v1   the 4 s mistakes version, close-up of the writing hand
cd "$(dirname "$0")"; export REEL=dsa-mistakes; mkdir -p parts clips/dsa-mistakes/bg
TM='zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=1.05'
ffmpeg -v error -y -ss 5 -i "$1"/*IMG_8840* -vf "fps=30,$TM,crop=iw*.6:ih*.6:iw*.4:ih*.2,scale=1080:1920:flags=lanczos" -frames:v 120 -q:v 2 clips/dsa-mistakes/bg/%04d.jpg
node render.js 0 60 parts/m0.mp4 & node render.js 60 120 parts/m1.mp4 & wait
printf "file '%s.mp4'\n" m0 m1 > parts/m.txt
ffmpeg -v error -y -f concat -i parts/m.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart dsa-mistakes-$2.mp4
