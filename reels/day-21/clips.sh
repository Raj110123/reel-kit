#!/bin/bash
# bash clips.sh <uploads folder>   blue pen clip whole clip, real speed
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/day-21/bg
TM='zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=1.05'
ffmpeg -v error -y -i "$1"/*IMG_8840* -vf "fps=30,$TM,scale=1080:1920" -frames:v 285 -q:v 2 clips/day-21/bg/%04d.jpg
